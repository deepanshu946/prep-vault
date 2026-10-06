#!/bin/bash
# Synthesizes UI SFX into public/sfx/ with ffmpeg lavfi only. Re-runnable.
# Each sound is normalised to -6 dBFS peak, with 2 ms fade-in / 4 ms fade-out (no clicks).
set -e
cd "$(dirname "$0")"
O=public/sfx
mkdir -p $O

# gen NAME DURATION "filtergraph ending in [out]"
gen() {
  local n=$1 d=$2 g=$3 tmp=/tmp/sfx_$1.wav
  local pk gain fo
  fo=$(awk -v d="$d" 'BEGIN{printf "%.4f", d-0.004}')
  ffmpeg -v error -y -filter_complex "$g;[out]afade=t=in:d=0.002,afade=t=out:st=$fo:d=0.004[o2]" -map "[o2]" -t "$d" -ar 48000 -ac 1 -c:a pcm_f32le "$tmp"
  pk=$(ffmpeg -v info -i "$tmp" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(-\{0,1\}[0-9.]*\) dB.*/\1/p')
  gain=$(awk -v p="$pk" 'BEGIN{printf "%.2f", -6-p}')
  ffmpeg -v error -y -i "$tmp" -af "volume=${gain}dB" -ar 48000 -ac 1 -c:a pcm_s16le "$O/$n.wav"
  rm -f "$tmp"
}

# click: noise transient + high tick
gen click 0.040 "anoisesrc=d=0.04:c=white:r=48000,highpass=f=2000,lowpass=f=9000,afade=t=out:d=0.03[a];aevalsrc='0.4*sin(2*PI*3200*t)*exp(-t*120)':d=0.04:s=48000[b];[a][b]amix=inputs=2:normalize=0[out]"
# press: softer, lower, rounder
gen press 0.070 "anoisesrc=d=0.07:c=pink:r=48000,lowpass=f=2500,afade=t=out:d=0.05[a];aevalsrc='0.6*sin(2*PI*700*t)*exp(-t*50)':d=0.07:s=48000[b];[a][b]amix=inputs=2:normalize=0[out]"
# pop: pitch-down blip 900 -> 500 Hz (phase = 500t + 10(1-e^-40t) cycles)
gen pop 0.090 "aevalsrc='sin(2*PI*(500*t+10*(1-exp(-40*t))))*exp(-t*30)':d=0.09:s=48000[out]"
# whoosh: three noise bands (low, mid, high) peaking in turn = upward sweep, then fade
gen whoosh 0.45 "anoisesrc=d=0.45:c=white:r=48000,asplit=3[n1][n2][n3];[n1]bandpass=f=500:w=400:t=h,aeval='val(0)*exp(-pow((t-0.12)/0.08,2))':c=same[b1];[n2]bandpass=f=1600:w=1200:t=h,aeval='val(0)*exp(-pow((t-0.22)/0.09,2))':c=same[b2];[n3]bandpass=f=4500:w=3000:t=h,aeval='val(0)*exp(-pow((t-0.32)/0.09,2))':c=same[b3];[b1][b2][b3]amix=inputs=3:normalize=0[out]"
gen whoosh-soft 0.35 "anoisesrc=d=0.35:c=pink:r=48000,asplit=2[n1][n2];[n1]bandpass=f=900:w=700:t=h,aeval='val(0)*exp(-pow((t-0.12)/0.08,2))':c=same[b1];[n2]bandpass=f=2500:w=1800:t=h,aeval='val(0)*exp(-pow((t-0.22)/0.08,2))':c=same[b2];[b1][b2]amix=inputs=2:normalize=0,volume=0.5[out]"
# thud: 80 Hz thump + paper slap
gen thud 0.22 "aevalsrc='sin(2*PI*80*t)*exp(-t*22)':d=0.22:s=48000[a];anoisesrc=d=0.22:c=pink:r=48000,bandpass=f=3000:w=3000:t=h,aeval='val(0)*exp(-t*70)':c=same,volume=0.5[b];[a][b]amix=inputs=2:normalize=0[out]"
# chime: 880 then 1320 Hz bell tones
gen chime 0.6 "aevalsrc='sin(2*PI*880*t)*exp(-t*7)':d=0.6:s=48000[a];aevalsrc='0.8*sin(2*PI*1320*(t-0.12))*exp(-(t-0.12)*7)*gte(t,0.12)':d=0.6:s=48000[b];[a][b]amix=inputs=2:normalize=0[out]"
gen tick 0.025 "aevalsrc='sin(2*PI*4000*t)*exp(-t*150)':d=0.025:s=48000[out]"
gen key 0.035 "anoisesrc=d=0.035:c=white:r=48000,bandpass=f=2200:w=1800:t=h,aeval='val(0)*exp(-t*90)':c=same[out]"
# impact: 55 Hz boom + airy tail
gen impact 0.9 "aevalsrc='sin(2*PI*55*t)*exp(-t*6)':d=0.9:s=48000[a];anoisesrc=d=0.9:c=white:r=48000,highpass=f=5000,aeval='val(0)*0.15*exp(-t*2.5)':c=same[b];[a][b]amix=inputs=2:normalize=0[out]"
gen shimmer 0.8 "anoisesrc=d=0.8:c=white:r=48000,highpass=f=4000,lowpass=f=11000,aeval='val(0)*pow(sin(PI*t/0.8),2)':c=same[out]"
# rise: sine glide 300 -> 600 Hz with smooth envelope
gen rise 0.5 "aevalsrc='sin(2*PI*(300*t+300*t*t))*sin(PI*t/0.5)':d=0.5:s=48000[out]"
# toggle: two clicks 70 ms apart
gen toggle 0.12 "aevalsrc='0.8*sin(2*PI*2500*t)*exp(-t*300)+sin(2*PI*2500*(t-0.07))*exp(-(t-0.07)*300)*gte(t,0.07)':d=0.12:s=48000[out]"

for f in $O/*.wav; do
  pk=$(ffmpeg -v info -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: //p')
  du=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  echo "$(basename "$f") dur=${du}s peak=${pk}"
done
