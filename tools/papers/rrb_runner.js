// Browser runner for the RRB Prepp scrape. Paste it into the console of a prepp.in tab (or run it with the Chrome extension's javascript tool) while
// tools/papers/rrb_recv.py is running. It lists papers (window.__rrb.list), then fetches one paper at a time (window.__rrb.run) and POSTs a slimmed copy to the receiver.
//
// RATE LIMITING (Prepp answers HTTP 202 with an empty body when it is hit too fast; it clears after a pause):
//   * one request at a time, one tab, `base` ms + random 0-3 s between requests (starts at 6.5 s);
//   * any 202 / 429 / 403 / 5xx / empty or marker-less page = throttled, never "missing data": the SAME request is retried after a growing pause
//     (30 s, 60 s, 2 m, 4 m, 8 m, then 15 m; Retry-After wins when sent) and the base delay grows by 1.5 s (max 15 s), so the run slows down by itself;
//   * after 60 clean requests in a row the base delay shrinks again by 1 s (min 6.5 s);
//   * only a 404 or a page with no test data is a permanent failure; after 8 throttled tries a slug is skipped for now and retried on a later run.
//   * progress lives in the receiver (sources/rrb_work), so a closed tab or a crash costs nothing: re-inject and window.__rrb.run() continues.
// Usage:  const R = window.__rrb; R.list(['rrb-ntpc','rrb-group-d','rrb-alp'], [2018,2019,2020,2021,2022,2023,2024,2025,2026]) -> fills the queue;
//         R.run('rrb-', 3) -> scrape slugs matching the regex;  R.stop = true
(() => {
  if (window.__rrb && window.__rrb.running) return 'already running: ' + JSON.stringify(window.__rrb.status());
  const R = 'http://127.0.0.1:8779';
  const S = window.__rrb = { running: false, stop: false, ok: 0, perm: 0, skipped: 0, throttles: 0, level: 0, base: 6500, streak: 0, cur: null, resumeAt: 0, log: [], phase: 'idle', started: Date.now() };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const say = m => { S.log.push(new Date().toISOString().slice(11, 19) + ' ' + m); if (S.log.length > 40) S.log.shift(); };
  const nap = async ms => { const end = Date.now() + ms; while (!S.stop && Date.now() < end) await sleep(Math.min(1000, end - Date.now())); };
  const post = (path, body) => fetch(R + path, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(body) }).then(r => r.json());
  S.status = () => ({ phase: S.phase, cur: S.cur && S.cur.slice(0, 70), ok: S.ok, perm: S.perm, skipped: S.skipped, throttles: S.throttles, level: S.level, baseSec: S.base / 1000, resumeInSec: Math.max(0, Math.round((S.resumeAt - Date.now()) / 1000)), up: Math.round((Date.now() - S.started) / 60000) + ' min', log: S.log.slice(-8) });

  S.backoff = async (why, retryAfter) => {
    S.level++; S.throttles++; S.streak = 0; S.base = Math.min(S.base + 1500, 15000);
    const w = retryAfter > 0 ? retryAfter * 1000 : Math.min(30000 * 2 ** (S.level - 1), 900000);
    S.resumeAt = Date.now() + w; say(`THROTTLED ${why}: pause ${Math.round(w / 1000)}s, base now ${S.base / 1000}s`);
    await nap(w);
  };
  // GET with throttle handling. valid(txt) says whether the body is the real page. -> {status:200,txt} | {status:404} | {status:0} (gave up for now)
  S.get = async (url, valid, tries = 8) => {
    for (let i = 0; i < tries && !S.stop; i++) {
      let r, txt = '';
      try { r = await fetch(url, { credentials: 'same-origin' }); txt = await r.text(); } catch (e) { await S.backoff('network ' + e, 0); continue; }
      if (r.status === 404) return { status: 404 };
      if (r.status === 200 && valid(txt)) { S.level = 0; if (++S.streak >= 60 && S.base > 6500) { S.base = Math.max(6500, S.base - 1000); S.streak = 0; } return { status: 200, txt }; }
      await S.backoff(`HTTP ${r.status} len ${txt.length}`, parseInt(r.headers.get('retry-after') || '0'));
    }
    return { status: 0 };
  };
  const L = x => (x ? (x.en || x.default || '') : '');
  const slim = t => ({
    id: t.id, name: L(t.name).trim(), totalMarks: t.totalMarks, totalTime: t.totalTime, totalQuestions: t.totalQuestions, languages: (t.languages || []).map(l => l.code || l.name),
    sections: t.sections.map(s => ({ name: L(s.name).trim(), questions: s.questions.map(q => ({
      qIndex: q.qIndex, slug: q.slug, type: q.type, pm: q.positiveMarks, nm: q.negativeMarks, ans: q.answer, pub: q.isPublic,
      text: L(q.text), hn: L(q.text) ? '' : (q.text && q.text.hn) || '', parent: q.parent ? (L(q.parent.text) || L(q.parent)) : '', pkeys: q.parent ? Object.keys(q.parent).join() : '',
      options: q.options.map(o => ({ c: L(o.content), ok: !!o.isCorrect })), sol: L(q.solution && q.solution.text) })) })),
  });
  const nextData = txt => { const m = txt.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/); return m && JSON.parse(m[1]); };

  S.one = async slug => {
    S.cur = slug;
    const g = await S.get('/paper/' + slug, txt => txt.length > 5000 && txt.includes('__NEXT_DATA__'));
    if (g.status === 404) { S.perm++; await post('/fail', { slug, why: '404', permanent: true }); return; }
    if (g.status === 0) { S.skipped++; await post('/fail', { slug, why: 'throttled 8x', permanent: false }); return; }
    let t = null;
    try { const d = nextData(g.txt); t = d.props.initialProps.pageProps.testData.testBySlug; } catch (e) { /* falls through */ }
    if (!t || !t.sections || !t.sections.length) { S.perm++; await post('/fail', { slug, why: 'no test data', permanent: true }); say('no test data ' + slug.slice(0, 50)); return; }
    await post('/paper', { slug, data: slim(t) }); S.ok++;
  };

  // pages: papers of the listed exams/years (+ the exam's practice-papers and question-paper pages). Slugs go to the receiver's queue.
  S.list = async (exams = ['rrb-ntpc', 'rrb-group-d', 'rrb-alp'], years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]) => {
    S.running = true; S.phase = 'list';
    const pages = exams.flatMap(e => [`/${e}-exam/practice-papers`, `/${e}-exam/question-paper`, ...years.map(y => `/${e}-exam/question-paper-${y}`)]);
    for (const p of pages) {
      if (S.stop) break; S.cur = p;
      const g = await S.get(p, txt => txt.length > 50000);
      if (g.status === 200) { const slugs = [...new Set([...g.txt.matchAll(/\/paper\/([A-Za-z0-9-]+)/g)].map(m => m[1]))]; await post('/queue', { slugs }); say(`${p}: ${slugs.length} slugs`); }
      else say(`${p}: ${g.status}`);
      await nap(S.base + Math.random() * 3000);
    }
    S.running = false; S.phase = 'idle'; say('list done');
  };

  // scrape: slugs from the receiver's todo list matching the regex; `limit` papers at most (omit = all)
  S.run = async (filter = '', limit = 1e9) => {
    S.running = true; S.phase = 'run'; let n = 0;
    while (!S.stop && n < limit) {
      let todo = [];
      try { todo = await fetch(`${R}/todo?filter=${encodeURIComponent(filter)}&limit=20`).then(r => r.json()); } catch (e) { say('receiver unreachable: ' + e); await nap(30000); continue; }
      if (!todo.length) { say('nothing left for ' + filter); break; }
      for (const slug of todo) {
        if (S.stop || n >= limit) break;
        await S.one(slug); n++;
        await nap(S.base + Math.random() * 3000);
      }
    }
    S.running = false; S.phase = S.stop ? 'stopped' : 'idle'; S.cur = null;
  };
  return 'runner ready';
})();
