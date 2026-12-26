#!/usr/bin/env node
/**
 * Automated welcome email sender for PrepVault new sign-ups.
 *
 * Checks Firebase Auth users against Firestore users/{uid}:
 *   - Waits MIN_AGE_MINUTES (default: 15) after sign-up so users have time to pick their target exam.
 *   - Skips anyone already marked welcomeEmailSent === true, disabled, or in EXCLUDED_EMAILS.
 *   - Sends a personalized Email A (target exam set) or Email B (target exam not set)
 *     via Gmail SMTP (prepvault.admin@gmail.com + App Password).
 *   - Marks welcomeEmailSent: true in Firestore immediately after sending.
 *
 * Required env vars (unless --dry-run):
 *   FIREBASE_SERVICE_ACCOUNT_JSON  (raw JSON string of the service account key)
 *     -- OR -- GOOGLE_APPLICATION_CREDENTIALS / --key <path>
 *   GMAIL_USER                     (e.g. prepvault.admin@gmail.com)
 *   GMAIL_APP_PASSWORD             (16-char Google App Password)
 *
 * Optional env vars:
 *   MIN_AGE_MINUTES                (default: 15)
 *   MAX_SEND_PER_RUN               (default: 30)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

// Load firebase-admin and nodemailer from local install or web/node_modules
function loadDep(name) {
  try {
    return require(name);
  } catch {
    if (name.startsWith('firebase-admin/')) {
      const sub = name.slice('firebase-admin/'.length);
      return require(path.join(REPO_ROOT, 'web', 'node_modules', 'firebase-admin', 'lib', sub));
    }
    return require(path.join(REPO_ROOT, 'web', 'node_modules', name));
  }
}

const EXCLUDED_EMAILS = new Set([
  'deepanshuagarwal946@gmail.com',
  'deepanshuagarwal649@gmail.com',
  'deepanshuagarwal_23cs121@dtu.ac.in',
  'test@prepvault.online',
  'test@gmail.com',
  'deepansh@gmail.com',
  'prepvault.admin@gmail.com',
]);

// Rich display names for common slugs; any new exam falls back to web/public/content/taxonomy.json
const EXAM_NAMES = {
  afcat: 'AFCAT',
  ailet: 'AILET',
  ca_foundation: 'CA Foundation',
  capf_ac: 'CAPF AC',
  cat: 'CAT',
  cds: 'CDS',
  clat: 'CLAT UG',
  clat_pg: 'CLAT PG',
  csir_net: 'CSIR NET Physical Sciences',
  cuet_ug: 'CUET UG',
  gatb: 'GAT-B',
  gate_bt: 'GATE Biotechnology',
  gate_cs: 'GATE CS',
  gate_ec: 'GATE EC',
  gate_in: 'GATE IN',
  gate_ph: 'GATE Physics',
  gate_xl: 'GATE Life Sciences (XL)',
  ib_acio: 'IB ACIO',
  jam_bt: 'IIT JAM Biotechnology',
  jam_cy: 'IIT JAM Chemistry',
  jam_en: 'IIT JAM English',
  jam_gg: 'IIT JAM Geology',
  jam_ma: 'IIT JAM Mathematics',
  jam_ms: 'IIT JAM Mathematical Statistics',
  jam_ph: 'IIT JAM Physics',
  jee_adv: 'JEE Advanced',
  jee_main: 'JEE Main',
  jest: 'JEST',
  kcet: 'KCET',
  nda: 'NDA',
  neet_pg: 'NEET PG',
  neet_ug: 'NEET UG',
  rrb_group_d: 'RRB Group D',
  rrb_ntpc: 'RRB NTPC',
  ssc_cgl: 'SSC CGL',
  ssc_chsl: 'SSC CHSL',
  ssc_cpo: 'SSC CPO',
  ssc_gd: 'SSC GD',
  ssc_je: 'SSC JE',
  ssc_mts: 'SSC MTS',
  tifr: 'TIFR',
  tifr_ph: 'TIFR Physics',
  uppsc_pcs: 'UPPSC PCS',
  upsc_cse: 'UPSC CSE',
  upsc_ese: 'UPSC ESE',
  wbjee: 'WBJEE',
};

const EXAM_SHORT = {
  csir_net: 'CSIR NET',
  gate_bt: 'GATE BT',
  gate_ph: 'GATE Physics',
  gate_xl: 'GATE XL',
  jam_bt: 'JAM BT',
  jam_cy: 'JAM CY',
  jam_en: 'JAM EN',
  jam_gg: 'JAM GG',
  jam_ma: 'JAM MA',
  jam_ms: 'JAM MS',
  jam_ph: 'JAM Physics',
  jee_adv: 'JEE Advanced',
  tifr_ph: 'TIFR Physics',
};

const BAD_FIRST_NAMES = new Set([
  'test', 'admin', 'user', 'student', 'guest', 'physics', 'dee',
  'berojgar', 'chatpati', 'creatorsodh', 'june', 'haruhi', 'tesla',
]);

function loadTaxonomyShortNames() {
  const taxPath = path.join(REPO_ROOT, 'web', 'public', 'content', 'taxonomy.json');
  try {
    const tax = JSON.parse(fs.readFileSync(taxPath, 'utf8'));
    const out = {};
    for (const [slug, entry] of Object.entries(tax.exam_syllabus || {})) {
      if (entry && (entry.short || entry.name)) {
        out[slug] = entry.short || entry.name;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function cleanFirstName(raw) {
  if (!raw || typeof raw !== 'string') return 'there';
  const token = raw.trim().split(/\s+/)[0] || '';
  if (!/^[A-Za-z]{2,20}$/.test(token)) return 'there';
  if (BAD_FIRST_NAMES.has(token.toLowerCase())) return 'there';
  return token[0].toUpperCase() + token.slice(1).toLowerCase();
}

function formatExamList(targets, taxNames, short = false) {
  const names = [...new Set(targets)].map((slug) => {
    if (short && EXAM_SHORT[slug]) return EXAM_SHORT[slug];
    if (!short && EXAM_NAMES[slug]) return EXAM_NAMES[slug];
    return taxNames[slug] || slug.replace(/_/g, ' ').toUpperCase();
  });
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} & ${names[1]}`;
  if (names.length === 3) return `${names[0]}, ${names[1]} & ${names[2]}`;
  return null;
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildEmail(user, taxNames) {
  const firstName = cleanFirstName(user.name);
  const hasTargets = Array.isArray(user.targets) && user.targets.length > 0;

  if (hasTargets) {
    const phrase = formatExamList(user.targets, taxNames, false);
    const subjectList = formatExamList(user.targets, taxNames, true);
    const subject = subjectList
      ? `Welcome to PrepVault — your ${subjectList} prep starts here`
      : 'Welcome to PrepVault — your exam prep starts here';
    const examText = phrase
      ? `Thank you for signing up and choosing ${phrase} as your target exam!`
      : 'Thank you for signing up and choosing your target exams!';
    const examHtml = phrase
      ? `Thank you for signing up and choosing <strong>${escapeHtml(phrase)}</strong> as your target exam!`
      : 'Thank you for signing up and choosing your target exams!';

    const text = `Hi ${firstName},

Welcome to PrepVault! ${examText}

I built PrepVault to make serious exam preparation simpler and more focused — so whether you're revising past questions, practicing topic-wise, or building a daily streak, I hope it helps you stay on track.

Start practicing anytime:
https://prepvault.online

A quick favor — if PrepVault is useful to you, please share it with your friends who are also preparing. Word of mouth from students like you is the biggest way we grow.

Also, if you have any problem with the content, spot an error, miss a paper/topic, or anything else about the site, just reply directly to this email. I read every reply personally.

Wishing you the very best with your preparation!

Warm regards,
Deepanshu Agarwal
Founder, PrepVault`;

    const html = `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 1.6; color: #1f2937;">
<p>Hi ${escapeHtml(firstName)},</p>
<p>Welcome to PrepVault! ${examHtml}</p>
<p>I built PrepVault to make serious exam preparation simpler and more focused — so whether you're revising past questions, practicing topic-wise, or building a daily streak, I hope it helps you stay on track.</p>
<p>Start practicing anytime:<br><a href="https://prepvault.online">https://prepvault.online</a></p>
<p>A quick favor — if PrepVault is useful to you, please <strong>share it with your friends</strong> who are also preparing. Word of mouth from students like you is the biggest way we grow.</p>
<p>Also, if you have any problem with the content, spot an error, miss a paper/topic, or anything else about the site, <strong>just reply directly to this email</strong>. I read every reply personally.</p>
<p>Wishing you the very best with your preparation!</p>
<p>Warm regards,<br><strong>Deepanshu Agarwal</strong><br>Founder, PrepVault</p>
</div>`;

    return { type: 'A', subject, text, html, firstName };
  }

  const subject = 'Welcome to PrepVault — pick your target exam to get started';
  const text = `Hi ${firstName},

Welcome to PrepVault!

I noticed you haven't selected your target exam yet. Whenever you get a minute, please log in, pick your target exam, and start your preparation — it only takes a few seconds and tailors your practice right away:
https://prepvault.online

If you're preparing alongside friends, feel free to share PrepVault with them too — studying together makes consistency much easier.

And if you can't find the exam you're looking for, have any problem with the content, or anything else about the site, just reply directly to this email and I'll be happy to help.

Wishing you all the best with your prep!

Warm regards,
Deepanshu Agarwal
Founder, PrepVault`;

  const html = `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 1.6; color: #1f2937;">
<p>Hi ${escapeHtml(firstName)},</p>
<p>Welcome to PrepVault!</p>
<p>I noticed you haven't selected your target exam yet. Whenever you get a minute, please log in, <strong>pick your target exam</strong>, and start your preparation — it only takes a few seconds and tailors your practice right away:<br><a href="https://prepvault.online">https://prepvault.online</a></p>
<p>If you're preparing alongside friends, feel free to <strong>share PrepVault with them</strong> too — studying together makes consistency much easier.</p>
<p>And if you can't find the exam you're looking for, have any problem with the content, or anything else about the site, <strong>just reply directly to this email</strong> and I'll be happy to help.</p>
<p>Wishing you all the best with your prep!</p>
<p>Warm regards,<br><strong>Deepanshu Agarwal</strong><br>Founder, PrepVault</p>
</div>`;

  return { type: 'B', subject, text, html, firstName };
}

function getServiceAccount() {
  const keyIdx = process.argv.indexOf('--key');
  if (keyIdx >= 0 && process.argv[keyIdx + 1]) {
    return JSON.parse(fs.readFileSync(process.argv[keyIdx + 1], 'utf8'));
  }
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    return JSON.parse(fs.readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8'));
  }
  throw new Error('Missing Firebase credentials. Set FIREBASE_SERVICE_ACCOUNT_JSON, GOOGLE_APPLICATION_CREDENTIALS, or pass --key <path>.');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const dryRun = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true';
  const minAgeMinutes = Number(process.env.MIN_AGE_MINUTES ?? 15);
  const maxSend = Number(process.env.MAX_SEND_PER_RUN ?? 30);
  const nowMs = Date.now();
  const minAgeMs = minAgeMinutes * 60 * 1000;

  const adminApp = loadDep('firebase-admin/app');
  const adminAuth = loadDep('firebase-admin/auth');
  const adminFirestore = loadDep('firebase-admin/firestore');

  adminApp.initializeApp({
    credential: adminApp.cert(getServiceAccount()),
  });

  const auth = adminAuth.getAuth();
  const db = adminFirestore.getFirestore();
  const taxNames = loadTaxonomyShortNames();

  // Fetch all Firebase Auth users
  const authUsers = [];
  let pageToken;
  do {
    const res = await auth.listUsers(1000, pageToken);
    authUsers.push(...res.users);
    pageToken = res.pageToken;
  } while (pageToken);

  // Fetch all Firestore users/{uid} docs
  const snap = await db.collection('users').get();
  const profiles = new Map();
  for (const doc of snap.docs) {
    profiles.set(doc.id, doc.data());
  }

  let skippedAlreadySent = 0;
  let skippedExcluded = 0;
  let skippedTooNew = 0;
  const pending = [];

  for (const u of authUsers) {
    const email = (u.email || '').trim().toLowerCase();
    if (!email || u.disabled || EXCLUDED_EMAILS.has(email)) {
      skippedExcluded++;
      continue;
    }
    const p = profiles.get(u.uid) || {};
    if (p.welcomeEmailSent === true) {
      skippedAlreadySent++;
      continue;
    }
    const createdMs = u.metadata?.creationTime ? Date.parse(u.metadata.creationTime) : 0;
    if (!createdMs || nowMs - createdMs < minAgeMs) {
      skippedTooNew++;
      continue;
    }
    pending.push({
      uid: u.uid,
      email: u.email.trim(),
      name: p.name || u.displayName || null,
      targets: Array.isArray(p.targets) ? p.targets : [],
      createdAt: u.metadata.creationTime,
    });
  }

  const batch = pending.slice(0, maxSend);
  console.log(JSON.stringify({
    mode: dryRun ? 'DRY_RUN' : 'SEND',
    minAgeMinutes,
    totalAuthUsers: authUsers.length,
    skippedAlreadySent,
    skippedExcluded,
    skippedTooNew,
    pendingToSend: pending.length,
    processingNow: batch.length,
  }));

  if (batch.length === 0) {
    console.log('No new users need a welcome email right now.');
    return;
  }

  if (dryRun) {
    for (const u of batch) {
      const mail = buildEmail(u, taxNames);
      console.log(`[DRY-RUN] (${mail.type}) ${u.email} | Hi ${mail.firstName}, | ${mail.subject}`);
    }
    return;
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  if (!gmailUser || !gmailPass) {
    throw new Error('Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars.');
  }

  const nodemailer = loadDep('nodemailer');
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  let sent = 0;
  let failed = 0;
  for (const u of batch) {
    const mail = buildEmail(u, taxNames);
    try {
      await transporter.sendMail({
        from: `Deepanshu Agarwal — PrepVault <${gmailUser}>`,
        replyTo: gmailUser,
        to: u.email,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      });

      await db.collection('users').doc(u.uid).set({
        welcomeEmailSent: true,
        welcomeEmailSentAt: new Date().toISOString(),
        welcomeEmailType: mail.type,
      }, { merge: true });

      sent++;
      console.log(`SENT [${sent}/${batch.length}] (${mail.type}) ${u.email}`);
    } catch (err) {
      failed++;
      console.error(`FAIL (${mail.type}) ${u.email}: ${err.message}`);
    }
    if (batch.length > 1) await sleep(3000);
  }

  console.log(`DONE: sent=${sent}, failed=${failed}`);
  if (failed > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
