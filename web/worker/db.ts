/**
 * Zero-dependency Turso Hrana HTTP v2 client + content formatting/locking helpers for Cloudflare Workers.
 */

export interface DbEnv {
  TURSO_DATABASE_URL: string
  TURSO_AUTH_TOKEN: string
}

export type ArgVal = string | number | boolean | null | Uint8Array
export interface Stmt { sql: string; args?: ArgVal[] }

function normalizeUrl(raw: string): string {
  const u = raw.trim().replace(/\/+$/, '')
  return u.startsWith('libsql://') ? `https://${u.slice('libsql://'.length)}` : u
}

function toBase64(bytes: Uint8Array): string {
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin)
}

function fromBase64(b64: string): Uint8Array {
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4)
  const bin = atob(padded)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

export function encodeArg(v: ArgVal): Record<string, unknown> {
  if (v === null || v === undefined) return { type: 'null' }
  if (typeof v === 'boolean') return { type: 'integer', value: v ? '1' : '0' }
  if (typeof v === 'number') {
    return Number.isInteger(v) ? { type: 'integer', value: String(v) } : { type: 'float', value: v }
  }
  if (v instanceof Uint8Array) return { type: 'blob', base64: toBase64(v) }
  return { type: 'text', value: String(v) }
}

export function decodeCell(c: { type: string; value?: unknown; base64?: string }): unknown {
  if (c.type === 'null') return null
  if (c.type === 'integer') return Number(c.value)
  if (c.type === 'float') return Number(c.value)
  if (c.type === 'blob') return fromBase64(c.base64 ?? '')
  return c.value ?? null
}

interface HranaResult {
  type: string
  error?: { message?: string }
  response?: {
    result?: {
      cols?: { name: string }[]
      rows?: { type: string; value?: unknown; base64?: string }[][]
    }
  }
}

export async function pipeline(env: DbEnv, stmts: Stmt[]): Promise<Record<string, unknown>[][]> {
  if (!stmts.length) return []
  const endpoint = `${normalizeUrl(env.TURSO_DATABASE_URL)}/v2/pipeline`
  const requests = [
    ...stmts.map((s) => ({ type: 'execute', stmt: { sql: s.sql, args: (s.args ?? []).map(encodeArg) } })),
    { type: 'close' },
  ]
  const r = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.TURSO_AUTH_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ requests }),
  })
  if (!r.ok) throw new Error(`Turso HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`)
  const payload = (await r.json()) as { results?: HranaResult[] }
  const results = (payload.results ?? []).slice(0, stmts.length)
  return results.map((res, idx) => {
    if (res.type === 'error') throw new Error(`Turso SQL error in stmt ${idx}: ${res.error?.message ?? 'unknown'}`)
    const result = res.response?.result
    const cols = (result?.cols ?? []).map((c) => c.name)
    return (result?.rows ?? []).map((row) => {
      const obj: Record<string, unknown> = {}
      for (let i = 0; i < cols.length; i++) obj[cols[i]] = decodeCell(row[i])
      return obj
    })
  })
}

export async function query<T = Record<string, unknown>>(env: DbEnv, sql: string, args: ArgVal[] = []): Promise<T[]> {
  const [rows] = await pipeline(env, [{ sql, args }])
  return (rows ?? []) as T[]
}

export async function execTx(env: DbEnv, stmts: Stmt[]): Promise<Record<string, unknown>[][]> {
  if (!stmts.length) return []
  const res = await pipeline(env, [{ sql: 'BEGIN' }, ...stmts, { sql: 'COMMIT' }])
  return res.slice(1, -1)
}

/** Decompresses RFC 1950 zlib-compressed UTF-8 JSON (matching Python's zlib.compress). */
export async function inflateSolution(blob: Uint8Array): Promise<unknown> {
  const ds = new DecompressionStream('deflate')
  const writer = ds.writable.getWriter()
  await writer.write(blob as unknown as BufferSource)
  await writer.close()
  const text = await new Response(ds.readable).text()
  return JSON.parse(text)
}

const STUB_FIELDS = [
  'id', 'number', 'section', 'subject', 'chapter', 'subtopic',
  'type', 'exam_tags', 'file', 'verified', 'source_label',
] as const

/** Mirrors public_doc() in supabase/schema.sql: unlocked/free_mock = full, free = no solution, else stub. */
export function publicDoc(
  doc: Record<string, unknown>,
  free: boolean,
  freeMock: boolean,
  unlocked: boolean,
): Record<string, unknown> {
  if (unlocked || freeMock) return doc
  if (free) {
    const out = { ...doc }
    delete out.solution
    return out
  }
  const stub: Record<string, unknown> = {
    stem: 'Locked. Unlock this exam to see the question.',
    locked: true,
  }
  for (const k of STUB_FIELDS) {
    if (doc[k] !== undefined && doc[k] !== null) stub[k] = doc[k]
  }
  return stub
}

/** Mirrors list_doc() in supabase/schema.sql: drops solution + empty images array, sets slim: true. */
export function toListDoc(doc: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...doc, slim: true }
  delete out.solution
  if (Array.isArray(out.images) && out.images.length === 0) delete out.images
  return out
}

export function buildContentStmt(args: Record<string, unknown>, offset: number): Stmt {
  const limit = Math.min(Math.max(Number(args.p_limit ?? 1000), 1), 1000)
  if (typeof args.p_file === 'string') {
    return {
      sql: 'SELECT q.seq, q.list_doc, s.solution, q.exams, q.free, q.free_mock FROM questions q LEFT JOIN question_solutions s ON s.id = q.id WHERE q.file = ? ORDER BY q.seq LIMIT ? OFFSET ?',
      args: [args.p_file, limit, offset],
    }
  }
  if (typeof args.p_id === 'string') {
    return {
      sql: 'SELECT q.seq, q.list_doc, s.solution, q.exams, q.free, q.free_mock FROM questions q LEFT JOIN question_solutions s ON s.id = q.id WHERE q.id = ? ORDER BY q.seq LIMIT 1',
      args: [args.p_id],
    }
  }
  if (Array.isArray(args.p_ids)) {
    const ids = args.p_ids as string[]
    const ph = ids.map(() => '?').join(',')
    return {
      sql: `SELECT q.seq, q.list_doc, s.solution, q.exams, q.free, q.free_mock FROM questions q LEFT JOIN question_solutions s ON s.id = q.id WHERE q.id IN (${ph}) ORDER BY q.seq LIMIT ? OFFSET ?`,
      args: [...ids, limit, offset],
    }
  }

  const subject = String(args.p_subject)
  const chapter = String(args.p_chapter)
  const slim = Boolean(args.p_slim)
  const after = args.p_after !== undefined ? Number(args.p_after) : -1
  const exams = Array.isArray(args.p_exams) && args.p_exams.length ? (args.p_exams as string[]) : undefined
  const subtopics = Array.isArray(args.p_subtopics) && args.p_subtopics.length ? (args.p_subtopics as string[]) : undefined
  const kind = typeof args.p_kind === 'string' ? args.p_kind : undefined

  const solSel = slim ? '' : ', s.solution'
  const solJoin = slim ? '' : ' LEFT JOIN question_solutions s ON s.id = q.id'

  if (exams) {
    const exPh = exams.map(() => '?').join(',')
    const conds = [`qe.exam IN (${exPh})`, 'qe.subject = ?', 'qe.chapter = ?', 'qe.seq > ?']
    const qArgs: ArgVal[] = [...exams, subject, chapter, after]
    if (kind) {
      conds.push('qe.kind = ?')
      qArgs.push(kind)
    }
    if (subtopics) {
      conds.push(`q.subtopic IN (${subtopics.map(() => '?').join(',')})`)
      qArgs.push(...subtopics)
    }
    const groupBy = exams.length > 1 ? ' GROUP BY q.id' : ''
    qArgs.push(limit, offset)
    return {
      sql: `SELECT q.seq, q.list_doc${solSel}, q.exams, q.free, q.free_mock FROM question_exams qe JOIN questions q ON q.id = qe.question_id${solJoin} WHERE ${conds.join(' AND ')}${groupBy} ORDER BY qe.seq LIMIT ? OFFSET ?`,
      args: qArgs,
    }
  }

  const conds = ['q.live = 1', 'q.subject = ?', 'q.chapter = ?', 'q.seq > ?']
  const qArgs: ArgVal[] = [subject, chapter, after]
  if (kind) {
    conds.push('q.kind = ?')
    qArgs.push(kind)
  }
  if (subtopics) {
    conds.push(`q.subtopic IN (${subtopics.map(() => '?').join(',')})`)
    qArgs.push(...subtopics)
  }
  qArgs.push(limit, offset)
  return {
    sql: `SELECT q.seq, q.list_doc${solSel}, q.exams, q.free, q.free_mock FROM questions q${solJoin} WHERE ${conds.join(' AND ')} ORDER BY q.seq LIMIT ? OFFSET ?`,
    args: qArgs,
  }
}

export interface RawContentRow {
  seq: number
  list_doc: string
  solution?: Uint8Array | null
  exams: string
  free: number
  free_mock: number
}

export async function formatContentRows(
  rows: RawContentRow[],
  rights: { owned: string[]; everything: boolean },
  slim: boolean,
): Promise<{ doc: Record<string, unknown>; seq: number }[]> {
  const ownedSet = new Set(rights.owned)
  return Promise.all(rows.map(async (r) => {
    const doc = JSON.parse(r.list_doc) as Record<string, unknown>
    const exams = JSON.parse(r.exams) as string[]
    const free = Boolean(r.free)
    const freeMock = Boolean(r.free_mock)
    const unlocked = rights.everything || exams.some((e) => ownedSet.has(e))
    if (!slim && (unlocked || freeMock) && r.solution instanceof Uint8Array) {
      doc.solution = await inflateSolution(r.solution)
    }
    const masked = publicDoc(doc, free, freeMock, unlocked)
    return { doc: slim ? toListDoc(masked) : masked, seq: r.seq }
  }))
}
