"use client";

import { audio } from "./audio";

/** Helper to generate a short noise buffer for breathy / roaring / hissing sounds */
function createNoiseBuffer(ctx: AudioContext, durationSec = 1.0): AudioBuffer {
  const bufferSize = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/** Plays the actual acoustic vocalization/sound for a given animal */
export function playAnimalSound(animalName: string) {
  const a = audio();
  if (!a) return;
  const { ctx, out } = a;
  const t0 = ctx.currentTime + 0.02;
  const name = animalName.toLowerCase().trim();

  switch (name) {
    case "cow": {
      // Warm, deep low-frequency harmonic moo (115Hz -> 90Hz -> 80Hz) with resonant vowel filter
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc2.type = "triangle";
      osc.frequency.setValueAtTime(115, t0);
      osc.frequency.linearRampToValueAtTime(100, t0 + 0.5);
      osc.frequency.exponentialRampToValueAtTime(80, t0 + 1.4);

      osc2.frequency.setValueAtTime(115, t0);
      osc2.frequency.linearRampToValueAtTime(100, t0 + 0.5);
      osc2.frequency.exponentialRampToValueAtTime(80, t0 + 1.4);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(450, t0);
      filter.frequency.linearRampToValueAtTime(650, t0 + 0.4);
      filter.frequency.linearRampToValueAtTime(400, t0 + 1.3);
      filter.Q.value = 3.5;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.4, t0 + 0.25);
      gain.gain.setValueAtTime(0.35, t0 + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(out);

      osc.start(t0);
      osc2.start(t0);
      osc.stop(t0 + 1.55);
      osc2.stop(t0 + 1.55);
      break;
    }

    case "cat": {
      // Characteristic feline meow: rising glide (420Hz -> 720Hz) then downward sigh (720Hz -> 480Hz)
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(420, t0);
      osc.frequency.exponentialRampToValueAtTime(740, t0 + 0.35);
      osc.frequency.exponentialRampToValueAtTime(460, t0 + 0.95);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(700, t0);
      filter.frequency.linearRampToValueAtTime(1400, t0 + 0.35);
      filter.frequency.linearRampToValueAtTime(800, t0 + 0.95);
      filter.Q.value = 4.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);

      osc.start(t0);
      osc.stop(t0 + 1.05);
      break;
    }

    case "dog": {
      // Energetic double bark: quick downward frequency drop with resonant body (320Hz -> 130Hz)
      const playBark = (startAt: number, pitch = 1.0) => {
        const osc = ctx.createOscillator();
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, 0.3);

        const filter = ctx.createBiquadFilter();
        const noiseFilter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        const noiseGain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(320 * pitch, startAt);
        osc.frequency.exponentialRampToValueAtTime(130 * pitch, startAt + 0.16);

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(600 * pitch, startAt);
        filter.frequency.linearRampToValueAtTime(280 * pitch, startAt + 0.16);
        filter.Q.value = 2.5;

        noiseFilter.type = "bandpass";
        noiseFilter.frequency.value = 1100;
        noiseFilter.Q.value = 2.0;

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.45, startAt + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.18);

        noiseGain.gain.setValueAtTime(0.0001, startAt);
        noiseGain.gain.linearRampToValueAtTime(0.18, startAt + 0.02);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.15);

        osc.connect(filter).connect(gain).connect(out);
        noise.connect(noiseFilter).connect(noiseGain).connect(out);

        osc.start(startAt);
        osc.stop(startAt + 0.2);
        noise.start(startAt);
        noise.stop(startAt + 0.2);
      };

      playBark(t0, 1.05);
      playBark(t0 + 0.22, 0.95);
      break;
    }

    case "sheep": {
      // Tremolo modulated Baaa with vocal formants (220Hz with 7Hz pitch/amplitude wobble)
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, t0);
      osc.frequency.linearRampToValueAtTime(195, t0 + 0.9);

      // Vibrato
      lfo.frequency.setValueAtTime(6.5, t0);
      lfoGain.gain.setValueAtTime(14, t0);
      lfo.connect(osc.frequency);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(850, t0);
      filter.frequency.linearRampToValueAtTime(1100, t0 + 0.4);
      filter.frequency.linearRampToValueAtTime(750, t0 + 0.9);
      filter.Q.value = 3.5;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);

      lfo.start(t0);
      osc.start(t0);
      lfo.stop(t0 + 1.05);
      osc.stop(t0 + 1.05);
      break;
    }

    case "duck": {
      // Nasal resonant double Quack (380Hz -> 230Hz downward sweep with tight resonance)
      const playQuack = (startAt: number, pitch = 1.0) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(380 * pitch, startAt);
        osc.frequency.exponentialRampToValueAtTime(220 * pitch, startAt + 0.22);

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1300 * pitch, startAt);
        filter.frequency.linearRampToValueAtTime(800 * pitch, startAt + 0.22);
        filter.Q.value = 5.0;

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.4, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.24);

        osc.connect(filter).connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + 0.26);
      };

      playQuack(t0, 1.0);
      playQuack(t0 + 0.26, 0.92);
      break;
    }

    case "frog": {
      // Guttural Ribbit: rapid low frequency modulation (90Hz + 35Hz AM) sweeping up to 260Hz
      const osc = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(95, t0);
      osc.frequency.exponentialRampToValueAtTime(270, t0 + 0.28);
      osc.frequency.exponentialRampToValueAtTime(120, t0 + 0.45);

      mod.type = "square";
      mod.frequency.setValueAtTime(32, t0);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(550, t0);
      filter.frequency.linearRampToValueAtTime(900, t0 + 0.28);
      filter.frequency.linearRampToValueAtTime(450, t0 + 0.45);
      filter.Q.value = 4.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);

      mod.connect(modGain.gain);
      osc.connect(filter).connect(gain).connect(out);

      mod.start(t0);
      osc.start(t0);
      mod.stop(t0 + 0.52);
      osc.stop(t0 + 0.52);
      break;
    }

    case "horse": {
      // Neigh / Whinny: high frequency flutter sweeping down (850Hz -> 1350Hz -> 500Hz with 14Hz tremolo)
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(800, t0);
      osc.frequency.exponentialRampToValueAtTime(1400, t0 + 0.3);
      osc.frequency.exponentialRampToValueAtTime(550, t0 + 1.2);

      lfo.frequency.setValueAtTime(14, t0);
      lfoGain.gain.setValueAtTime(60, t0);
      lfo.connect(osc.frequency);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1200, t0);
      filter.frequency.linearRampToValueAtTime(1800, t0 + 0.3);
      filter.frequency.linearRampToValueAtTime(700, t0 + 1.2);
      filter.Q.value = 3.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.3);

      osc.connect(filter).connect(gain).connect(out);

      lfo.start(t0);
      osc.start(t0);
      lfo.stop(t0 + 1.35);
      osc.stop(t0 + 1.35);
      break;
    }

    case "pig": {
      // Snorting Oink: low AM pulse (120Hz with 22Hz square modulator and snort resonance)
      const playOink = (startAt: number, pitch = 1.0) => {
        const osc = ctx.createOscillator();
        const mod = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(140 * pitch, startAt);
        osc.frequency.exponentialRampToValueAtTime(95 * pitch, startAt + 0.22);

        mod.type = "sawtooth";
        mod.frequency.setValueAtTime(24, startAt);

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(450, startAt);
        filter.Q.value = 3.0;

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.38, startAt + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.25);

        osc.connect(filter).connect(gain).connect(out);
        mod.connect(osc.frequency);

        mod.start(startAt);
        osc.start(startAt);
        mod.stop(startAt + 0.26);
        osc.stop(startAt + 0.26);
      };

      playOink(t0, 1.0);
      playOink(t0 + 0.26, 0.95);
      break;
    }

    case "rooster": {
      // Cock-a-doodle-doo: 4 melodic ascending/descending notes with vocal crow
      const notes = [
        { freq: 420, dur: 0.16, pause: 0.02 },
        { freq: 520, dur: 0.18, pause: 0.03 },
        { freq: 650, dur: 0.22, pause: 0.03 },
        { freq: 560, endFreq: 400, dur: 0.7, pause: 0 },
      ];

      let curTime = t0;
      notes.forEach((n, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(n.freq, curTime);
        if (n.endFreq) {
          osc.frequency.linearRampToValueAtTime(n.endFreq, curTime + n.dur);
        }

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(n.freq * 2.2, curTime);
        filter.Q.value = 4.0;

        gain.gain.setValueAtTime(0.0001, curTime);
        gain.gain.linearRampToValueAtTime(idx === 3 ? 0.38 : 0.3, curTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, curTime + n.dur);

        osc.connect(filter).connect(gain).connect(out);
        osc.start(curTime);
        osc.stop(curTime + n.dur + 0.02);

        curTime += n.dur + n.pause;
      });
      break;
    }

    case "lion": {
      // Deep powerful Roar: heavy low-frequency noise rumble + sweeping sawtooth growl
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 1.8);

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const noiseFilter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const noiseGain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(95, t0);
      osc.frequency.exponentialRampToValueAtTime(55, t0 + 1.4);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(350, t0);
      filter.frequency.linearRampToValueAtTime(600, t0 + 0.5);
      filter.frequency.linearRampToValueAtTime(250, t0 + 1.4);
      filter.Q.value = 5.0;

      noiseFilter.type = "bandpass";
      noiseFilter.frequency.setValueAtTime(400, t0);
      noiseFilter.frequency.linearRampToValueAtTime(750, t0 + 0.5);
      noiseFilter.frequency.linearRampToValueAtTime(250, t0 + 1.4);
      noiseFilter.Q.value = 2.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5);

      noiseGain.gain.setValueAtTime(0.0001, t0);
      noiseGain.gain.linearRampToValueAtTime(0.35, t0 + 0.35);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5);

      osc.connect(filter).connect(gain).connect(out);
      noise.connect(noiseFilter).connect(noiseGain).connect(out);

      osc.start(t0);
      noise.start(t0);
      osc.stop(t0 + 1.55);
      noise.stop(t0 + 1.55);
      break;
    }

    case "bee": {
      // High harmonic Buzz: 210Hz sawtooth with rapid AM vibrato
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(215, t0);
      osc.frequency.linearRampToValueAtTime(245, t0 + 0.6);
      osc.frequency.linearRampToValueAtTime(195, t0 + 1.1);

      lfo.frequency.setValueAtTime(45, t0);
      lfoGain.gain.setValueAtTime(25, t0);
      lfo.connect(osc.frequency);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1200, t0);
      filter.Q.value = 3.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.3, t0 + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);

      osc.connect(filter).connect(gain).connect(out);
      lfo.start(t0);
      osc.start(t0);
      lfo.stop(t0 + 1.25);
      osc.stop(t0 + 1.25);
      break;
    }

    case "snake": {
      // Hiss: high-pass filtered white noise with breathy swelling envelope
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 1.2);

      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(4500, t0);
      filter.frequency.linearRampToValueAtTime(5500, t0 + 0.5);
      filter.frequency.linearRampToValueAtTime(3800, t0 + 1.0);
      filter.Q.value = 2.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.3, t0 + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);

      noise.connect(filter).connect(gain).connect(out);
      noise.start(t0);
      noise.stop(t0 + 1.15);
      break;
    }

    case "owl": {
      // Warm resonant Hoot: pure sine wave "Hooo... Hoo-hooo"
      const playHoot = (startAt: number, dur: number, freq: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startAt);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.9, startAt + dur);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.35, startAt + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);

        osc.connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + dur + 0.02);
      };

      playHoot(t0, 0.45, 330);
      playHoot(t0 + 0.55, 0.25, 340);
      playHoot(t0 + 0.85, 0.55, 310);
      break;
    }

    case "mouse": {
      // High-pitched Squeak: fast chirping sine glides (2600Hz -> 3800Hz -> 2200Hz)
      const playSqueak = (startAt: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(2600, startAt);
        osc.frequency.exponentialRampToValueAtTime(3900, startAt + 0.06);
        osc.frequency.exponentialRampToValueAtTime(2400, startAt + 0.14);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.28, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.15);

        osc.connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + 0.16);
      };

      playSqueak(t0);
      playSqueak(t0 + 0.2);
      playSqueak(t0 + 0.38);
      break;
    }

    case "wolf": {
      // Eerie, soaring Howl: slow rise from low to high (240Hz -> 540Hz) with smooth vibrato
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, t0);
      osc.frequency.exponentialRampToValueAtTime(540, t0 + 0.7);
      osc.frequency.linearRampToValueAtTime(490, t0 + 1.4);
      osc.frequency.exponentialRampToValueAtTime(300, t0 + 2.0);

      lfo.frequency.setValueAtTime(4.5, t0);
      lfoGain.gain.setValueAtTime(10, t0);
      lfo.connect(osc.frequency);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.5);
      gain.gain.setValueAtTime(0.3, t0 + 1.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.1);

      osc.connect(gain).connect(out);
      lfo.start(t0);
      osc.start(t0);
      lfo.stop(t0 + 2.15);
      osc.stop(t0 + 2.15);
      break;
    }

    case "elephant": {
      // Trumpet / Pawoo: bright brassy upward sweep (360Hz -> 820Hz) with strong resonant formant
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, t0);
      osc.frequency.exponentialRampToValueAtTime(840, t0 + 0.35);
      osc.frequency.linearRampToValueAtTime(680, t0 + 1.1);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(900, t0);
      filter.frequency.linearRampToValueAtTime(1700, t0 + 0.35);
      filter.frequency.linearRampToValueAtTime(1200, t0 + 1.1);
      filter.Q.value = 4.5;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.4, t0 + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);

      osc.connect(filter).connect(gain).connect(out);
      osc.start(t0);
      osc.stop(t0 + 1.25);
      break;
    }

    case "turkey": {
      // Gobble: fast flutter frequency modulation (LFO 18Hz) sweeping 420Hz -> 280Hz
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(420, t0);
      osc.frequency.linearRampToValueAtTime(260, t0 + 0.8);

      lfo.frequency.setValueAtTime(19, t0);
      lfoGain.gain.setValueAtTime(90, t0);
      lfo.connect(osc.frequency);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(950, t0);
      filter.Q.value = 3.5;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);

      osc.connect(filter).connect(gain).connect(out);
      lfo.start(t0);
      osc.start(t0);
      lfo.stop(t0 + 0.9);
      osc.stop(t0 + 0.9);
      break;
    }

    case "bird": {
      // Cheerful multi-tone Chirp flourish (2200Hz -> 3600Hz -> 2800Hz)
      const playChirp = (startAt: number, f1: number, f2: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(f1, startAt);
        osc.frequency.exponentialRampToValueAtTime(f2, startAt + 0.08);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.3, startAt + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.1);

        osc.connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + 0.11);
      };

      playChirp(t0, 2400, 3800);
      playChirp(t0 + 0.12, 3800, 2600);
      playChirp(t0 + 0.24, 2800, 4200);
      playChirp(t0 + 0.38, 4200, 3100);
      break;
    }

    case "monkey": {
      // Ooh ooh aah aah: rhythmic hooting pulses (alternating 260Hz hollow and 520Hz bright)
      const playHoot = (startAt: number, freq: number, dur: number) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, startAt);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.3, startAt + dur * 0.5);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.9, startAt + dur);

        filter.type = "bandpass";
        filter.frequency.setValueAtTime(freq * 2.0, startAt);
        filter.Q.value = 3.0;

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.35, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);

        osc.connect(filter).connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + dur + 0.02);
      };

      playHoot(t0, 280, 0.14);
      playHoot(t0 + 0.18, 280, 0.14);
      playHoot(t0 + 0.38, 520, 0.22);
      playHoot(t0 + 0.64, 520, 0.22);
      break;
    }

    case "dolphin": {
      // Click-whistle: ultrasonic click pulses followed by soaring whistle (1800Hz -> 3400Hz -> 2200Hz)
      const playClick = (startAt: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 4500;
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.2, startAt + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.02);
        osc.connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + 0.03);
      };

      playClick(t0);
      playClick(t0 + 0.05);
      playClick(t0 + 0.1);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1800, t0 + 0.15);
      osc.frequency.exponentialRampToValueAtTime(3400, t0 + 0.45);
      osc.frequency.exponentialRampToValueAtTime(2200, t0 + 0.8);

      gain.gain.setValueAtTime(0.0001, t0 + 0.15);
      gain.gain.linearRampToValueAtTime(0.3, t0 + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);

      osc.connect(gain).connect(out);
      osc.start(t0 + 0.15);
      osc.stop(t0 + 0.9);
      break;
    }

    case "penguin": {
      // Honk: short resonant nasal brassy chirp (320Hz -> 210Hz)
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(320, t0);
      osc.frequency.exponentialRampToValueAtTime(210, t0 + 0.3);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800, t0);
      filter.Q.value = 4.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.35, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35);

      osc.connect(filter).connect(gain).connect(out);
      osc.start(t0);
      osc.stop(t0 + 0.38);
      break;
    }

    case "bear": {
      // Deep guttural Growl: low frequency rumbling saw (75Hz -> 48Hz) with aggressive low-pass filter
      const osc = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(75, t0);
      osc.frequency.exponentialRampToValueAtTime(48, t0 + 1.2);

      mod.type = "sawtooth";
      mod.frequency.setValueAtTime(28, t0);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(280, t0);
      filter.Q.value = 4.0;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.38, t0 + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.3);

      mod.connect(osc.frequency);
      osc.connect(filter).connect(gain).connect(out);

      mod.start(t0);
      osc.start(t0);
      mod.stop(t0 + 1.35);
      osc.stop(t0 + 1.35);
      break;
    }

    case "cricket": {
      // Rapid high-frequency Chirp pulses (4600Hz in 3 bursts)
      const playChirp = (startAt: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(4600, startAt);
        osc.frequency.linearRampToValueAtTime(4400, startAt + 0.05);

        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(0.25, startAt + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.06);

        osc.connect(gain).connect(out);
        osc.start(startAt);
        osc.stop(startAt + 0.07);
      };

      playChirp(t0);
      playChirp(t0 + 0.08);
      playChirp(t0 + 0.16);

      playChirp(t0 + 0.35);
      playChirp(t0 + 0.43);
      playChirp(t0 + 0.51);
      break;
    }

    case "eagle": {
      // Screech: piercing downward frequency sweep (2800Hz -> 1300Hz) with resonant distortion
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(2800, t0);
      osc.frequency.exponentialRampToValueAtTime(1300, t0 + 0.7);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(3200, t0);
      filter.frequency.linearRampToValueAtTime(1600, t0 + 0.7);
      filter.Q.value = 3.5;

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.32, t0 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.75);

      osc.connect(filter).connect(gain).connect(out);
      osc.start(t0);
      osc.stop(t0 + 0.8);
      break;
    }

    default: {
      // Fallback pleasant animal chirp
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, t0);
      osc.frequency.exponentialRampToValueAtTime(220, t0 + 0.3);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.3, t0 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
      osc.connect(gain).connect(out);
      osc.start(t0);
      osc.stop(t0 + 0.35);
      break;
    }
  }
}
