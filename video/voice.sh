#!/bin/sh
# Narration: one wav per scene in public/vo/. Usage: ./voice.sh [voice] [rate] [gap]
#   e.g. ./voice.sh en-IN-NeerjaNeural -4% 0.3
# Each "|"-separated sentence is synthesised alone, its silence trimmed, then joined with exactly GAP seconds,
# because the TTS leaves ~1s after every sentence. Spelling below is for pronunciation; on-screen text lives in src/.
set -e
cd "$(dirname "$0")"
VOICE=${1:-en-IN-NeerjaNeural}
RATE=${2:--4%}
GAP=${3:-0.3}
OUT=public/vo
TMP=$OUT/tmp
mkdir -p "$TMP"
TRIM="silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
i=0
while IFS= read -r line; do
  [ -z "$line" ] && continue
  i=$((i + 1)); n=$(printf %02d $i)
  rm -f "$TMP"/*; list="$TMP/list.txt"; j=0
  ffmpeg -v error -y -f lavfi -t "$GAP" -i anullsrc=r=48000:cl=mono "$TMP/gap.wav"
  printf '%s\n' "$line" | tr '|' '\n' | while IFS= read -r s; do
    s=$(printf '%s' "$s" | sed 's/^ *//; s/ *$//'); [ -z "$s" ] && continue
    j=$((j + 1))
    .venv/bin/edge-tts --voice "$VOICE" --rate="$RATE" --text "$s" --write-media "$TMP/$j.mp3" 2>/dev/null
    ffmpeg -v error -y -i "$TMP/$j.mp3" -af "$TRIM" -ar 48000 -ac 1 "$TMP/$j.wav"
    [ $j -gt 1 ] && echo "file 'gap.wav'" >> "$list"
    echo "file '$j.wav'" >> "$list"
  done
  ffmpeg -v error -y -f concat -safe 0 -i "$list" -c pcm_s16le "$OUT/s$n.wav"
  printf '%s %s\n' "$n" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/s$n.wav")"
done <<'EOF'
Old PDFs. | Endless Telegram groups. | Papers with no solutions. | And no idea where you actually stand.
There's a calmer way to prepare. | Meet Prep Vault.
Seventy-five-plus exams, across every field: engineering, medical, management, law, banking, government and more. | And new exams are added every day.
Over two lakh questions, from previous-year papers and a deep question bank. | JEE Main alone has nearly twenty-eight thousand. | NEET UG, over twelve thousand.
Practise chapter by chapter, and every question comes with a detailed, step-by-step solution.
Attempt six-hundred-plus past papers as full mocks, in a real computer-based test interface: | timer, question palette, mark for review, just like exam day.
Then see exactly where your marks went: | section by section, topic by topic, and the time you spent on every single question.
Choose from thousands of ready-made tests: full syllabus, chapter-wise and topic-wise. | Or build your own. | Pick topics, choose past papers or the bank, set sections, timer and marking, and start.
Your dashboard tracks accuracy, streaks and weak subtopics, so you always know what to revise next.
Exam dates and official notices stay updated live, so you never miss a deadline.
Bookmark questions, report errors, study in dark mode, on any device.
Prep Vault. | Every exam, one place. | Sign up and start your preparation today, at prepvault dot online.
EOF
rm -rf "$TMP"
