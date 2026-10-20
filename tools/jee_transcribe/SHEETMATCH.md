# Match the options of a printed JEE Main question to the NTA response sheet (one agent, one shift)

The same exam question appears twice: once in a printed paper (clean image, options numbered 1-4 in the printed order) and once in an NTA response sheet (its own option numbering 1-4, in a different order, and an ID box listing the Question ID and the four Option IDs). The two show the **same four options in different orders**. Your job is to say which printed option equals which sheet option, and to read the IDs. A wrong answer here gives students a wrong answer key, so look carefully.

## Input
Your task names a `vtasks.json`: a list of `{key, image, sheet_label, ocr_sheet_option}`. View every `image` with the Read tool (5 per turn: 5 Read calls in one message). Each image is a montage:
- **Top, "PRINTED QUESTION"**: the printed question with its options numbered (1)-(4), possibly in two columns.
- **Bottom, "SHEET"**: the sheet's block for the same question: the question text, its options "Options 1. 2. 3. 4." and, in the box at the right, `Question Type`, `Question ID`, `Option 1 ID` ... `Option 4 ID`. (The sheet may be a whole page with two questions: use the one whose number is `sheet_label` and whose text matches the printed question.)

## For every task output
```json
{"q21": {"ids": ["366694866", "366694865", "366694864", "366694863"], "perm": [2, 4, 1, 3]}}
```
- `ids`: the four Option IDs exactly as printed in the sheet box, in the order Option 1, Option 2, Option 3, Option 4 (digits only). Use `null` for one you cannot read.
- `perm`: four numbers. `perm[i]` is the number of the **printed** option that has the same content as **sheet option i+1**. It must be a permutation of 1, 2, 3, 4. Compare the options by their full content (wording, formulae, signs, exponents, numbers, structures or pictures), not by position. Options often differ by a single sign, number or word: check each one. If the sheet is too blurred to tell for an option, write `0` for it and add `"note"` saying why. Never guess.
- If the montage does not show the sheet question that matches the printed one, write `{"ids": [null, null, null, null], "perm": [0, 0, 0, 0], "note": "sheet question not shown"}`.

Write ONE JSON file (path in your task) with every `key`, valid JSON (check with `python3 -m json.tool`). Reply with one line: the output path and how many tasks you wrote.
