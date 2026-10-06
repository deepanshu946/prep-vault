# Recording the voice with Gemini TTS (free, about 10 minutes)

## 1 · Open the speech tool
1. Go to **https://aistudio.google.com** and sign in with your Google account.
2. In the left menu open **Generate speech** (sometimes listed under *Playground*, then *Speech*).
3. Pick **Single-speaker audio**.
4. Model: **Gemini 2.5 Pro Preview TTS** if it's listed (best quality). Otherwise use **Gemini 2.5 Flash Preview TTS**.

## 2 · Choose a voice (test with the short sample first)
Paste only the **Sample** text below and try these voices. Pick the one that sounds most natural to you:
- **Sulafat**: warm
- **Kore**: firm and confident
- **Aoede**: breezy, light
- **Achernar**: soft
- **Leda**: youthful

Sample:
```
Old PDFs. Endless Telegram groups. Answer keys with no solutions. And no real idea where you stand.
There's a calmer way to prepare. Meet Prep Vault.
```

## 3 · Style instructions (paste into the style / instructions box)
```
You are the narrator of a premium product launch video for Indian students preparing for competitive exams.
Speak natural Indian English, like a young Indian woman: warm, confident and clear, like a trusted senior who has cleared these exams.
Pace: brisk but never rushed. Land each short phrase crisply, with a short natural beat between sentences.
In the opening, sound a little tired of the chaos; on "Meet Prep Vault", lift with quiet excitement.
Say numbers proudly. Keep it genuine and conversational, not salesy, not dramatic.
Pronounce: "JEE" as J-E-E, "NEET UG" as neet U-G, "prepvault dot online" as prep vault dot online.
```

## 4 · Full script (generate in one take)
```
Old PDFs. Endless Telegram groups. Answer keys with no solutions. And no real idea where you stand.

There's a calmer way to prepare. Meet Prep Vault.

Seventy-five-plus exams, in one place. Engineering. Medical. Management. Law. Banking. Government jobs. And new exams are added every day.

Over two lakh questions: previous-year papers, plus a deep question bank. JEE Main alone has nearly twenty-eight thousand. NEET UG, over twelve thousand.

Practise chapter by chapter. And every question comes with a detailed, step-by-step solution.

Take six-hundred-plus past papers as full mocks, in a real exam-style interface. The timer. The question palette. Mark for review. Just like exam day.

Then see exactly where your marks went. Section by section. Topic by topic. Even the time on every single question.

Pick from thousands of ready-made tests: full syllabus, chapter-wise, topic-wise. Or build your own. Choose your topics, your source, your sections, your timer. Then start.

Your dashboard tracks your accuracy, your streak, and your weak topics, so you always know what to revise next.

Exam dates and official notices update live, so you never miss a deadline.

Bookmark questions. Report errors. Switch to dark mode. On any device.

Prep Vault. Every exam, one place. Sign up and start your preparation, at prepvault dot online.
```
If it cuts off or the voice drifts partway through, generate it in three parts instead: paragraphs 1–4, 5–8 and 9–12.

## 5 · Hand it over
- Download the audio. Generate it 2–3 times and keep the best take; each take is slightly different.
- Put the file or files in `video/public/vo/gemini/` (any file name).
- Tell me the voice you used. I'll cut it into scenes, time every visual to the words, and tell you if any word sounds off so you can regenerate just that line.

Note: before publishing, check Google's current terms for commercial use of audio made on the free tier.
