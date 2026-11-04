# UPDATE 2026-10-20 (later): 13 of the 14 shifts are fixed
The true type and answer of every printed question were recovered from the NTA response sheet (aglasem.com copies: a candidate's sheet in master order with Question IDs) and the NTA final key, matched by Question ID: `tools/jee_transcribe/shuffle_fix.py` (OCR + text match + Haiku visual option matching; checked by hand on four questions solved independently), result in `tools/jee_main_keyfix.json`, applied by `tools/jee_main_order_fix.py` (run by build_all). 1,103 of 1,170 questions got their true answer (the numerical answers come straight from the key); 67 whose answer could not be read stay unscored with a flag. 8 Apr 2023 S1 is NOT fixed (no usable response sheet found): it keeps the wrong answers, so it is held back as a draft (`HOLD` in `tools/jee_main_order_fix.py`; not built into the site, and `publish_supabase.py --db` removes its rows). When a response sheet is found, run `shuffle_fix.py`, add the shift to `jee_main_keyfix.json` and drop it from `HOLD`. Text of 1,013 questions of the 13 shifts is applied; the rest keep their image.

# Held: 14 JEE Main 2023 shifts whose printed question order is not the answer-key order (found 2026-10-20)

`R.*.json` here are finished Haiku transcriptions (text + tags + figure markers, `OLDREAD.md` format, 15 questions per part) of these shifts:
20230124s2 20230125s1 20230125s2 20230129s1 20230129s2 20230130s2 20230131s2 20230201s2 20230406s2 20230408s1 20230408s2 20230411s2 20230412s1 20230413s1.
They are **not applied** to `tools/jee_text` on purpose.

## The problem (affects the existing content too)
In the MathonGo PDFs of these shifts, each subject's 30 questions are printed in a shuffled order (20 MCQ and 10 numerical mixed), but the answer key printed at the end is in the official order (per subject Q1-20 MCQ options 1-4, then Q21-30 numerical values). `tools/jee_main.py` reads the key by printed number and types the questions by position, so for these shifts:
- 40-52 of 90 questions per shift have the wrong type (a numerical question typed MCQ with 4 empty options, or a 4-option question typed numerical), and
- the answer attached to a question is the answer of a *different* question. Example, 20230129s2: printed Q22 (inductor, 7 kHz, "1/x F") is the numerical question whose answer is 3872 (= key entry 28), but the content gives Q22 the answer 40.
Detect a shuffled shift with the text layer alone (no model): a question prints "(1)".."(4)" iff it is an MCQ; compare with the position rule (`(n-1) % 30 < 20`). Shifts with 0 mismatches are in true order (all 22 MathonGo shifts of 2022, and 10 of 24 shifts of 2023). Mismatch counts for 2023: 24 Jan S2 40, 25 Jan S1 44, S2 44, 29 Jan S1 44, S2 52, 30 Jan S2 44, 31 Jan S2 44, 1 Feb S2 41, 6 Apr S2 46, 8 Apr S1 44, S2 40, 11 Apr S2 43, 12 Apr S1 42, 13 Apr S1 44.

## What is needed to use them
A correct mapping printed question -> official answer. Sources: the NTA question paper of the shift with Question IDs (official key `sources/jee/main/keys/2023_s*_key.pdf` is by Question ID), or the official key re-matched by solving. Then fix the shift in `tools/jee_main.py` (type by printed options, answer from the matched key, sections), rebuild the paper, and apply these files with `oldpaper.py` (`prep`, `merge`, `apply`).
Until then these 14 shifts should not be offered with answers (their current answers are wrong for most questions).
