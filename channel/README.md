# Channel art

Ready-to-upload art for both name ideas. Pick one name and use its three files.

| File | Size | Use it for |
|---|---|---|
| `fault-pfp.png`, `seal-pfp.png` | 800×800 | Profile picture on YouTube, TikTok, Instagram and Facebook. Each platform crops it to a circle; everything important sits inside it. |
| `fault-yt.png`, `seal-yt.png` | 2560×1440 | YouTube banner. The name, tagline and "free trainer" tag sit inside YouTube's 1546×423 safe area, so they show on phones. The ladder diagrams at the sides only show on TVs and wide screens. |
| `fault-fb.png`, `seal-fb.png` | 1640×624 | Facebook page cover. |

TikTok and Instagram have no banner, only the profile picture.

## Bios

Paste one of these with the trainer link: https://jcains.github.io/motor-control-trainer/

**Find The Fault**

```
Real readings. Real faults. Find it before the reveal.
Motor control troubleshooting for electricians and apprentices.
Practice free, no sign-up 👇
```

**Seal-In**

```
Motor control troubleshooting, one fault at a time.
Real readings from a live simulation. Pause before the reveal.
Practice free, no sign-up 👇
```

**YouTube "About" (longer)**

```
Short troubleshooting puzzles for electricians, apprentices and maintenance techs. Every video is a real fault in a motor control circuit with the meter readings you'd take on the job. Pause before the reveal, comment your answer, then practice the same faults yourself in the free trainer.

New shorts every week. Longer walkthroughs of PLC, pump station and compressor circuits too.

Training simulation. On the job, follow your employer's lockout/tagout procedure and NFPA 70E.
```

## Changing it

Edit `art.html` (open `art.html?name=fault&kind=yt` in a browser to preview), then run `node tools/make-channel-art.js` from the repo root to re-render every file.
