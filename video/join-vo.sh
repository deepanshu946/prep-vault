#!/bin/sh
# Joins the scene narration (public/vo/s*.wav) with 0.6s gaps into one mp3 to listen to. Usage: ./join-vo.sh samples/out.mp3
set -e
cd "$(dirname "$0")"
OUT=$1
args=""; n=0
for f in public/vo/s*.wav; do args="$args -i $f -f lavfi -t 0.6 -i anullsrc=r=48000:cl=mono"; n=$((n + 2)); done
mkdir -p "$(dirname "$OUT")"
ffmpeg -v error -y $args -filter_complex "concat=n=$n:v=0:a=1" -b:a 160k "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
