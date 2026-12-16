# Find the Fault shorts

Nineteen vertical shorts (1080×1920, under 60 seconds), one per work order in the trainer. Every reading on screen is a real reading from the simulation.

Each short comes with:

- `find-the-fault-NN.mp4`: the video, with a silent audio track ready for your voice.
- `find-the-fault-NN.srt`: captions timed to the video. Upload it to YouTube, or import it in CapCut.
- The voiceover script and post text below.

## How to finish one

1. Open the MP4 in CapCut (free, phone or desktop).
2. Record your voiceover over it, reading the lines below at the times shown. Say it your own way: the lines are a guide.
3. During the 5-second countdown, stay quiet or read the four choices. That pause is what gets comments.
4. Optional: add a low music bed from CapCut's royalty-free library at about 10% volume.
5. Export at 1080×1920, 30 fps, and post with the title, description and hashtags below.

Post the same video to YouTube Shorts, TikTok, Instagram Reels and Facebook Reels. Put the trainer link in each profile's bio, because Shorts and TikTok descriptions don't make links clickable.

To change a script, edit `VID` in `index.html`, then run `node tools/make-shorts.js 7` to re-render short 7 (needs Node, Playwright and ffmpeg). Open `index.html#video=7` in a browser to watch it play live.

---

## #1: Dead starter. No click, no hum. Find it in three readings.

**Length:** 45.6 s · **Answer:** D, Control fuse FU

**Title:** Can you find the fault? #1 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Dead starter. No click, no hum. Find it in three readings. |
| 0:03.4 | Conveyor 3 is dead. The operator pressed START: no click from the starter, nothing moves. The disconnect is on. |
| 0:12.0 | Prove control power first: X1 to X2. |
| 0:16.0 | Hold START. Red on 1, black on X2. |
| 0:20.4 | Nothing at 1. Now read across the fuse: X1 to 1. |
| 0:25.9 | Where's the fault? A, STOP button. B, START button. C, M coil open. D, Control fuse FU. |
| 0:30.9 | It's D: Control fuse FU. Full voltage across a fuse means it's open. A good fuse drops almost nothing. Before you replace it, find out why it blew. |
| 0:42.2 | Practice all 19 faults free. Link in bio. |

**Description**

```
Dead starter. No click, no hum. Find it in three readings. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #2: It quit right after someone slammed the STOP button.

**Length:** 43.3 s · **Answer:** C, STOP button

**Title:** Can you find the fault? #2 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | It quit right after someone slammed the STOP button. |
| 0:03.4 | Mixer won't start. It quit mid-shift right after someone hit the STOP button hard. |
| 0:10.1 | Hold START. Red on 1, black on X2. |
| 0:14.5 | Move red to 2. |
| 0:17.3 | 120 V at 1, nothing at 2. Read across STOP: 1 to 2. |
| 0:23.6 | Where's the fault? A, START button. B, Control fuse FU. C, STOP button. D, Overload contact. |
| 0:28.6 | It's C: STOP button. STOP is normally closed and should drop about 0 V. Full voltage across it means the contact is open. Replace the contact block. |
| 0:39.9 | Practice all 19 faults free. Link in bio. |

**Description**

```
It quit right after someone slammed the STOP button. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #3: Press START all day long. Not a sound from the starter.

**Length:** 43.4 s · **Answer:** B, START button

**Title:** Can you find the fault? #3 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Press START all day long. Not a sound from the starter. |
| 0:03.4 | Pump won't start. The operator pressed START over and over. Not a sound from the starter. |
| 0:10.9 | Hold START. Red on 2, black on X2. |
| 0:15.3 | Move red to 3. |
| 0:18.1 | 120 V at 2, nothing at 3. Read across START: 2 to 3. |
| 0:24.4 | Where's the fault? A, STOP button. B, START button. C, M coil open. D, M aux (seal-in). |
| 0:29.4 | It's B: START button. A closed contact drops about 0 V. With START held there's still 120 V across it, so the contact isn't making. |
| 0:40.0 | Practice all 19 faults free. Link in bio. |

**Description**

```
Press START all day long. Not a sound from the starter. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #4: It runs only while you hold START. Let go and it dies.

**Length:** 47.6 s · **Answer:** A, M aux (seal-in)

**Title:** Can you find the fault? #4 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | It runs only while you hold START. Let go and it dies. |
| 0:03.4 | Exhaust fan runs only while the operator holds START. The moment they let go, it stops. |
| 0:10.9 | Hold START: it runs. |
| 0:13.7 | Let go: it stops. So START, the coil and the overload all work. |
| 0:20.0 | Lock out. Push the contactor in by hand. Ohms across the seal-in: 2 to 3. |
| 0:27.1 | Where's the fault? A, M aux (seal-in). B, START button. C, M coil open. D, Overload contact. |
| 0:32.1 | It's A: M aux (seal-in). Pushed in by hand, the seal-in contact should read about 0 Ω. It reads OL, so nothing holds the coil in once START is released. |
| 0:44.2 | Practice all 19 faults free. Link in bio. |

**Description**

```
It runs only while you hold START. Let go and it dies. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #5: The controls have power. The contactor won't pull in.

**Length:** 44.8 s · **Answer:** D, M coil open

**Title:** Can you find the fault? #5 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | The controls have power. The contactor won't pull in. |
| 0:03.4 | Conveyor won't start. You hold START and hear nothing from the starter, but the controls clearly have power. |
| 0:11.6 | Hold START. Read across the coil: 3 to 4. |
| 0:16.4 | Full voltage at the coil and still no pull-in. Lock out. Ohms, 3 to 4. |
| 0:23.5 | Where's the fault? A, START button. B, Overload contact. C, Control fuse FU. D, M coil open. |
| 0:28.5 | It's D: M coil open. The voltage was at the coil, so the coil itself is open. A good one reads about 14 Ω. Replace it with one of the same voltage. |
| 0:41.4 | Practice all 19 faults free. Link in bio. |

**Description**

```
The controls have power. The contactor won't pull in. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #6: OL reset does nothing. The trip flag says normal.

**Length:** 45.3 s · **Answer:** C, Overload contact

**Title:** Can you find the fault? #6 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | OL reset does nothing. The trip flag says normal. |
| 0:03.4 | Press won't start. The operator already pushed OL reset, and the overload's trip flag shows normal. |
| 0:10.9 | Hold START. Red on 3, black on X2. |
| 0:15.3 | Across the coil: 3 to 4. |
| 0:18.9 | Zero across the coil. Now across the overload: 4 to X2. |
| 0:24.4 | Where's the fault? A, M coil open. B, START button. C, Overload contact. D, STOP button. |
| 0:29.4 | It's C: Overload contact. Full control voltage across a contact that should be closed. The overload contact has failed open. Replace the relay and set it to the motor FLA. |
| 0:41.9 | Practice all 19 faults free. Link in bio. |

**Description**

```
OL reset does nothing. The trip flag says normal. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #7: Motor hums and won't turn. The overload tripped twice today.

**Length:** 48.4 s · **Answer:** B, Fuse F2

**Title:** Can you find the fault? #7 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Motor hums and won't turn. The overload tripped twice today. |
| 0:03.4 | Compressor motor hums and won't turn. The overload has tripped twice today. |
| 0:09.3 | Motor off. Check below the fuses: B1 to B3. |
| 0:14.1 | B1 to B2. |
| 0:16.9 | B2 to B3. |
| 0:19.7 | Reset and start it. B1 to B2 now reads 240: the motor is backfeeding the dead leg. Don't be fooled. |
| 0:28.7 | Where's the fault? A, Fuse F1. B, Fuse F2. C, M pole L2. D, Motor winding open. |
| 0:33.7 | It's B: Fuse F2. Nothing below F2 with the motor off. The overload did its job: the motor was single-phasing. Megger the motor, then replace the fuse. |
| 0:45.0 | Practice all 19 faults free. Link in bio. |

**Description**

```
Motor hums and won't turn. The overload tripped twice today. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #8: Hums, then trips the overload. The fuses are brand new.

**Length:** 49.8 s · **Answer:** A, M pole L3

**Title:** Can you find the fault? #8 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Hums, then trips the overload. The fuses are brand new. |
| 0:03.4 | Exhaust fan hums for a few seconds, then the overload trips. The fuses were replaced last week. |
| 0:11.2 | Motor off. B1 to B3: 480 V. All three pairs below the fuses check good. |
| 0:18.3 | Reset and start it. Across contactor pole 1: B1 to T1. |
| 0:23.8 | About 0 V, closed. Now pole 3: B3 to T3. |
| 0:28.9 | Where's the fault? A, M pole L3. B, Fuse F3. C, Motor winding open. D, Overload contact. |
| 0:33.9 | It's A: M pole L3. A closed pole drops about 0 V. 416 V across pole 3 means it isn't making. The motor backfeeds T3, so it isn't dead, just wrong. |
| 0:46.4 | Practice all 19 faults free. Link in bio. |

**Description**

```
Hums, then trips the overload. The fuses are brand new. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #9: 480 V on every motor lead. It still just hums.

**Length:** 49.1 s · **Answer:** D, Motor winding open

**Title:** Can you find the fault? #9 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | 480 V on every motor lead. It still just hums. |
| 0:03.4 | Agitator motor hums and trips the overload. An apprentice already checked T1, T2 and T3 while it ran: 480 V on every pair. |
| 0:13.5 | Reset and start it. T1 to T2. |
| 0:17.5 | Good voltage at the leads points at the motor. Lock out. Ohms, T1 to T3. |
| 0:24.6 | Now T1 to T2. They should match. |
| 0:28.6 | Where's the fault? A, M pole L2. B, Fuse F2. C, Overload contact. D, Motor winding open. |
| 0:33.6 | It's D: Motor winding open. T1 to T3 reads 2.4 Ω but T1 to T2 reads OL: an open winding. The starter is fine. The motor goes to the shop. |
| 0:45.7 | Practice all 19 faults free. Link in bio. |

**Description**

```
480 V on every motor lead. It still just hums. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #10: New control fuse. Press START. Pop. Twice.

**Length:** 44.3 s · **Answer:** C, M coil shorted

**Title:** Can you find the fault? #10 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | New control fuse. Press START. Pop. Twice. |
| 0:03.4 | Conveyor won't start. Night shift replaced the control fuse twice, and it blows the moment someone presses START. |
| 0:11.6 | Don't feed it a third fuse. Lock out and switch to ohms. |
| 0:17.5 | Across the coil: 3 to 4. A good coil reads about 14 Ω. |
| 0:23.8 | Where's the fault? A, Wire grounded. B, START button. C, M coil shorted. D, Control fuse FU. |
| 0:28.8 | It's C: M coil shorted. It blows only when START closes, so the short is in what START connects: the coil. 0.3 Ω is a dead short across 120 V. |
| 0:40.9 | Practice all 19 faults free. Link in bio. |

**Description**

```
New control fuse. Press START. Pop. Twice. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #11: New fuse, disconnect on: it blows instantly. Nobody touched START.

**Length:** 47.7 s · **Answer:** B, Wire grounded

**Title:** Can you find the fault? #11 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | New fuse, disconnect on: it blows instantly. Nobody touched START. |
| 0:03.4 | Packaging line: put a new control fuse in, turn the disconnect on, and it blows instantly. Nobody touched START. |
| 0:12.0 | Lock out. Ohms, wire 1 to ground. |
| 0:16.0 | Wire 2 to ground. |
| 0:18.8 | Hold STOP to split them. 1 to G. |
| 0:23.2 | 2 to G, STOP still held. |
| 0:26.8 | Where's the fault? A, M coil shorted. B, Wire grounded. C, STOP button. D, Control fuse FU. |
| 0:31.8 | It's B: Wire grounded. Wire 2 is touching ground. X2 is bonded to ground, so that's a dead short across the transformer. Look for nicked insulation at the door hinge. |
| 0:44.3 | Practice all 19 faults free. Link in bio. |

**Description**

```
New fuse, disconnect on: it blows instantly. Nobody touched START. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #12: Drops out at random, twice a minute. Nothing trips.

**Length:** 59 s · **Answer:** A, Loose wire

**Title:** Can you find the fault? #12 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Drops out at random, twice a minute. Nothing trips. |
| 0:03.4 | Conveyor drops out at random, sometimes twice a minute, then starts fine again. It's worse when the press next to it is running. |
| 0:13.5 | Hold START: it runs. Leads across the fuse, X1 to 1. Watch MAX. |
| 0:19.8 | Nothing. Move across STOP: 1 to 2. |
| 0:23.8 | There. It dropped out. |
| 0:26.6 | Back to 0 V, but MAX caught 120. It's opening between 1 and 2. |
| 0:33.3 | Lock out. Tug-test wire 2. It pulls right out of the STOP terminal. |
| 0:39.6 | Where's the fault? A, Loose wire. B, STOP button. C, Overload contact. D, Control fuse FU. |
| 0:44.6 | It's A: Loose wire. Every part reads fine at rest. MAX jumping across one section was the clue. Re-terminate, torque to spec, and tug-test the neighbours. |
| 0:55.6 | Practice all 19 faults free. Link in bio. |

**Description**

```
Drops out at random, twice a minute. Nothing trips. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #13: F1 blew. They replaced it. It blew again on start.

**Length:** 48.4 s · **Answer:** D, Motor grounded

**Title:** Can you find the fault? #13 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | F1 blew. They replaced it. It blew again on start. |
| 0:03.4 | Well pump hums and trips the overload. Maintenance found F1 blown, replaced it, and it blew again the moment the pump started. |
| 0:13.2 | A fuse that blows when the contactor closes points past the contactor. Lock out. |
| 0:19.9 | Ohms, T1 to the motor frame. |
| 0:23.5 | Megger it. Good insulation reads over 2000 MΩ. |
| 0:27.9 | Where's the fault? A, Fuse F1. B, M pole L1. C, Motor winding open. D, Motor grounded. |
| 0:32.9 | It's D: Motor grounded. The insulation has broken down to the frame. Lift the leads at the motor to tell motor from cable, and fix it before new fuses. |
| 0:45.0 | Practice all 19 faults free. Link in bio. |

**Description**

```
F1 blew. They replaced it. It blew again on start. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #14: Runs in reverse. Press FORWARD: nothing.

**Length:** 47.2 s · **Answer:** C, R interlock (FWD rung)

**Title:** Can you find the fault? #14 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Runs in reverse. Press FORWARD: nothing. |
| 0:03.4 | Conveyor runs in reverse but not forward. Press FWD and nothing happens: no click. |
| 0:10.1 | Reverse runs fine, so power, STOP and the overload are good. |
| 0:15.6 | Stop it. Hold FWD. Red on 3, black on X2. |
| 0:20.7 | Move red to 4. |
| 0:23.5 | Across the R interlock: 3 to 4. |
| 0:27.5 | Where's the fault? A, FWD button. B, F coil. C, R interlock (FWD rung). D, F seal-in. |
| 0:32.5 | It's C: R interlock (FWD rung). The R interlock is normally closed and only opens when R pulls in. Full voltage across it with R out means it's open. |
| 0:43.8 | Practice all 19 faults free. Link in bio. |

**Description**

```
Runs in reverse. Press FORWARD: nothing. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #15: Forward runs only while you hold the button. Reverse is fine.

**Length:** 47.6 s · **Answer:** B, F seal-in

**Title:** Can you find the fault? #15 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Forward runs only while you hold the button. Reverse is fine. |
| 0:03.4 | Hoist runs forward only while the operator holds FWD. Reverse starts and keeps running on its own. |
| 0:11.2 | Hold FWD: it runs forward. |
| 0:14.4 | Let go: it stops. |
| 0:17.2 | REV starts and keeps running. Reverse seals in fine. |
| 0:22.0 | Lock out. Push F in by hand. Ohms, 2 to 3. |
| 0:27.5 | Where's the fault? A, FWD button. B, F seal-in. C, R interlock (FWD rung). D, F coil. |
| 0:32.5 | It's B: F seal-in. Pushed in by hand, the F seal-in should read about 0 Ω. It reads OL, so nothing holds F in once FWD is released. |
| 0:44.2 | Practice all 19 faults free. Link in bio. |

**Description**

```
Forward runs only while you hold the button. Reverse is fine. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #16: Forward works. Press REVERSE: not even a click.

**Length:** 43.4 s · **Answer:** A, R coil

**Title:** Can you find the fault? #16 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Forward works. Press REVERSE: not even a click. |
| 0:03.4 | Mixer runs forward fine. Press REV and nothing happens. No click from either contactor. |
| 0:10.1 | Hold REV. Red on 6, black on X2. |
| 0:14.5 | Across the R coil: 7 to 5. |
| 0:18.5 | Full voltage at the coil, no pull-in. Lock out. Ohms, 7 to 5. |
| 0:24.8 | Where's the fault? A, R coil. B, REV button. C, F interlock (REV rung). D, R seal-in. |
| 0:29.8 | It's A: R coil. The voltage was at the coil, so the coil is open. A good one reads about 14 Ω. Replace it. |
| 0:40.0 | Practice all 19 faults free. Link in bio. |

**Description**

```
Forward works. Press REVERSE: not even a click. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #17: Forward runs. Reverse hums and trips the overload.

**Length:** 49.4 s · **Answer:** D, R pole L3

**Title:** Can you find the fault? #17 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Forward runs. Reverse hums and trips the overload. |
| 0:03.4 | Conveyor runs forward fine. In reverse the motor hums, then the overload trips. |
| 0:09.7 | Reset the overload and run it forward. It runs. |
| 0:14.5 | Stop. Now run it in reverse: it hums. |
| 0:18.9 | R feeds B1 to T3. Across that pole. |
| 0:23.3 | About 0 V. R also feeds B3 to T1. |
| 0:28.1 | Where's the fault? A, F pole L3. B, Motor winding. C, Fuse F3. D, R pole L3. |
| 0:33.1 | It's D: R pole L3. In reverse, R swaps L1 and L3. 416 V across the pole from B3 to T1 means it isn't closing. Forward already cleared the fuses and motor. |
| 0:46.0 | Practice all 19 faults free. Link in bio. |

**Description**

```
Forward runs. Reverse hums and trips the overload. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #18: Forward to reverse without STOP. Bang. Two fuses gone.

**Length:** 54.9 s · **Answer:** C, F interlock (REV rung)

**Title:** Can you find the fault? #18 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Forward to reverse without STOP. Bang. Two fuses gone. |
| 0:03.4 | The operator went straight from forward to reverse without pressing STOP. There was a bang. Now F1 and F3 are blown and it won't run either way. |
| 0:15.1 | REV should do nothing while F is in: the F interlock holds R out. Lock out. |
| 0:22.6 | Ohms across the F interlock: 6 to 7. F is out, so it's closed. |
| 0:29.3 | Push F in by hand. It should open and read OL. |
| 0:34.8 | Where's the fault? A, R interlock (FWD rung). B, REV button. C, F interlock (REV rung). D, R seal-in. |
| 0:39.8 | It's C: F interlock (REV rung). It never opens: someone jumpered a bad contact. R pulled in with F still in and shorted L1 to L3. Never jumper an interlock. |
| 0:51.5 | Practice all 19 faults free. Link in bio. |

**Description**

```
Forward to reverse without STOP. Bang. Two fuses gone. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---

## #19: Drops out in forward only. Reverse runs all shift.

**Length:** 53.4 s · **Answer:** B, Loose wire

**Title:** Can you find the fault? #19 · Motor control troubleshooting

**Voiceover**

| Time | Say |
|---|---|
| 0:00.0 | Drops out in forward only. Reverse runs all shift. |
| 0:03.4 | Conveyor drops out at random, but only in forward. Reverse runs all shift without a hiccup. |
| 0:10.9 | Forward only, so watch what only forward uses. Hold FWD. Across the R interlock: 3 to 4. |
| 0:18.7 | There. It dropped out. |
| 0:21.5 | Back to 0 V, but MAX caught 120. It's opening right there. |
| 0:27.4 | Lock out. Tug-test wire 3. It pulls out of the R interlock terminal. |
| 0:33.7 | Where's the fault? A, R interlock (FWD rung). B, Loose wire. C, FWD button. D, F coil. |
| 0:38.7 | It's B: Loose wire. Only forward dropped out, so the open had to be in a part only the forward rung uses. Re-terminate and tug-test the neighbours. |
| 0:50.0 | Practice all 19 faults free. Link in bio. |

**Description**

```
Drops out in forward only. Reverse runs all shift. Pause before the reveal and comment A, B, C or D.

Practice all 19 faults free (link in bio): https://jcains.github.io/motor-control-trainer/

Training simulation for learning to troubleshoot. On the job, follow your employer's lockout/tagout procedure and NFPA 70E, and verify zero energy before you touch anything.

#electrician #electricalapprentice #motorcontrol #troubleshooting #electricaltraining #industrialelectrician #shorts
```

**Pinned comment:** Did you get it before the reveal? All 19 faults are free to practice, link in bio.

---
