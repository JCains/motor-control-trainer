# Motor Control Trainer

**[Open the trainer →](https://jcains.github.io/motor-control-trainer/)** (works on phones, tablets and computers; nothing to install)

<p align="center">
  <img src="docs/screenshots/workorder.jpg" width="200" alt="Work order describing the symptom above the starter schematic" />
  <img src="docs/screenshots/meter.jpg" width="200" alt="Meter reading 120 V across the STOP button while START is held" />
  <img src="docs/screenshots/panel.jpg" width="200" alt="Starter panel with the motor humming, F2 blown and the overload heating" />
</p>
<p align="center">
  <img src="docs/screenshots/backfeed.jpg" width="200" alt="Live wires shown, with the dead phase backfed through the motor and 415 V across the blown fuse" />
  <img src="docs/screenshots/solved.jpg" width="200" alt="Fault found: the megger reads 0.00 MΩ from T1 to the motor frame, with the explanation" />
  <img src="docs/screenshots/guide.jpg" width="200" alt="Guide to what each meter reading means" />
</p>
<p align="center">
  <img src="docs/screenshots/reverse.jpg" width="200" alt="Forward/reverse starter running in reverse with live wires shown: the R contactor swaps L1 and L3, and a closed R pole reads 0 V" />
</p>

An interactive troubleshooting trainer for new electricians. It simulates 480 V motor starters (across-the-line and forward/reverse) with a 120 V control circuit and hides one fault per work order. Trainees run the starter, take readings with a virtual meter, and prove what's broken before they name the part.

It's a single HTML file with no build step and no server. It's served with GitHub Pages from the `main` branch, or you can open `index.html` directly in a browser.

## What's in it

- **Two starters:** an across-the-line starter, and a forward/reverse starter with F and R contactors, electrical interlocks (each contactor's NC aux in the other's rung) and a mechanical interlock. Each work order picks its starter.
- **Live schematic:** power circuit (disconnect, fuses F1–F3, contactors, overload, motor) and control ladder, with clickable test points.
- **Virtual meter:** AC volts, ohms and a 500 V megger, with a MAX reading for catching intermittent faults. Readings come from a circuit model, including voltage backfed through the motor windings when a phase is lost.
- **Starter panel:** START/STOP or FWD/REV/STOP (latching, so you can hold one and probe), disconnect, overload reset, push the contactor in by hand, replace the control fuse or power fuses, and tug-test a wire.
- **Safety built in:** ohms and megger refuse to read while the disconnect is on, and the line side of the disconnect stays live.
- **19 faults.** Across-the-line:
  1. Control fuse FU blown
  2. STOP contact stuck open
  3. START contact won't close
  4. M auxiliary (seal-in) contact bad
  5. M coil open
  6. Overload contact failed open
  7. Power fuse F2 blown (motor single-phasing)
  8. Contactor pole L3 burned open
  9. Motor winding open
  10. M coil shorted (blows FU on START)
  11. Control wire 2 grounded (blows FU at power-on)
  12. Loose wire (intermittent dropouts; location changes every attempt)
  13. Motor winding grounded to frame (blows F1 when the contactor closes)

  Forward/reverse:

  14. R interlock stuck open in the forward rung (reverse works, forward dead)
  15. F seal-in bad (forward runs only while FWD is held)
  16. R coil open (forward works, reverse dead)
  17. R pole on L3 burned open (forward runs, reverse hums)
  18. F interlock jumpered out (straight from forward to reverse shorts L1 to L3 and blows F1 and F3)
  19. Loose wire (intermittent dropouts in forward, reverse or both, depending on where it is; location changes every attempt)
- **Lessons:** how the starter works, how forward/reverse and its interlocks work, a six-step troubleshooting method, what each meter reading means, and safety (NFPA 70E, LOTO, live-dead-live).

Progress is saved in the browser's local storage.

## Study guide

[`guide/study-guide.pdf`](guide/study-guide.pdf) is a 12-page printable guide: the troubleshooting method, what each meter reading means, both schematics, all 19 work orders with space to write your readings, the answers, and a quick card for your meter case. Give it away as a free download, or print it for a class.

To rebuild it after changing a fault, run `node tools/make-guide.js` (needs Node and Playwright).

## Find the Fault shorts

Add `#video=N` to the address (for example `index.html#video=7`) and the trainer plays work order N as a vertical 1080×1920 short. It shows a hook, the work order and real meter readings from the simulation, then four choices with a countdown and the answer.

The [shorts](shorts/) folder has all 19 rendered as MP4s with timed captions. [shorts/SCRIPTS.md](shorts/SCRIPTS.md) has the voiceover lines, titles and descriptions. `node tools/make-shorts.js` re-renders them; it needs Node, Playwright and ffmpeg.

## Simplifications

Voltages are ideal (no meter noise), the coil reads about 14 Ω, a motor ground fault only blows F1, and the trainer can't tell a grounded motor from a grounded feeder cable.

This trainer is practice for reasoning. It doesn't replace supervised time in a real panel.

## License

MIT. See [LICENSE](LICENSE).
