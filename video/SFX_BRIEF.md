# SFX brief: synthesize UI sound effects with ffmpeg (free, licence-clean)

Write `video/sfx.sh` that generates these files into `video/public/sfx/` using only ffmpeg's lavfi sources (sine, anoisesrc, aevalsrc) and filters (afade, lowpass, highpass, bandpass, aecho, volume, adelay, amix, atempo...). 48 kHz, mono, 16-bit WAV. Each sound must be clean (no clicks at start or end: use short fades), short, and sit at about -6 dBFS peak (normalise with `loudnorm` or `volume`). The script must be re-runnable and print each file's duration and peak (`volumedetect`).

| file | character | length |
|---|---|---|
| click.wav | crisp mouse click: very short filtered noise transient plus a tiny high sine tick | ~40 ms |
| press.wav | softer UI button press, slightly lower and rounder than click | ~70 ms |
| pop.wav | chat bubble pop: quick pitch-down sine blip (~900 Hz to 500 Hz) | ~90 ms |
| whoosh.wav | transition swish: band-passed noise sweeping up then fading | ~450 ms |
| whoosh-soft.wav | gentler, quieter version of whoosh | ~350 ms |
| thud.wav | rubber stamp hitting paper: low thump (~80 Hz) plus a short paper-noise slap | ~220 ms |
| chime.wav | "correct answer": two soft bell tones a fifth apart (e.g. 880 then 1320 Hz), gentle decay | ~600 ms |
| tick.wav | counter tick: tiny high blip | ~25 ms |
| key.wav | keyboard key tap (for typing): short mid noise click | ~35 ms |
| impact.wav | logo slam: deep soft boom (~55 Hz sine with fast decay) plus a subtle airy shimmer tail | ~900 ms |
| shimmer.wav | light sweep: airy high filtered noise swell and fade | ~800 ms |
| rise.wav | soft upward tone swell for reveals (sine glide 300 to 600 Hz, quiet) | ~500 ms |
| toggle.wav | theme switch: two quick clicks close together | ~120 ms |

When done, report the list with durations and peaks, nothing else. Do not edit any other file. Do not commit.
