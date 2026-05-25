// Cozy Adventure Generative Soundtrack Synthesizer
// Synthesizes beautiful, procedural, nostalgic background soundtracks in multiple styles.
// 100% synthesized clientside with the Web Audio API (no external file load, robust and lightweight).

class AdventureSoundtrack {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.instrumentsGain = null;
    this.crackleGain = null;
    this.filterNode = null;

    this.isPlaying = false;
    this.currentStyle = 'campfire'; // 'campfire' | 'mountain' | 'night' | 'seabase'
    this.volume = 0.25; // default scale
    this.stepIndex = 0;
    this.schedulerTimerId = null;
    this.nextNoteTime = 0.0;
    this.scheduleAheadTime = 0.1; // How far ahead to schedule audio (sec)
    this.lookahead = 25.0; // How frequently to call scheduling function (ms)

    // STYLES DEFINITION
    this.styles = {
      campfire: {
        name: "Cozy Campfire Whispers",
        bpm: 82,
        lowpassFreq: 1300,
        crackleVolume: 0.05,
        instVolume: 0.09,
        progression: [
          {
            bass: 82.41, // E2
            arpeggio: [164.81, 196.00, 246.94, 293.66, 329.63, 392.00] // Em9 notes
          },
          {
            bass: 110.00, // A2
            arpeggio: [220.00, 277.18, 329.63, 392.00, 440.00, 493.88] // A7/9 notes
          },
          {
            bass: 65.41, // C2
            arpeggio: [130.81, 164.81, 196.00, 246.94, 261.63, 329.63] // Cmaj7 notes
          },
          {
            bass: 73.42, // D2
            arpeggio: [146.83, 174.61, 220.00, 293.66, 329.63, 369.99] // Dadd9 notes
          }
        ]
      },
      mountain: {
        name: "High-Adventure Woodsy March",
        bpm: 105,
        lowpassFreq: 1800,
        crackleVolume: 0.012,
        instVolume: 0.07,
        progression: [
          {
            bass: 98.00, // G2
            arpeggio: [196.00, 246.94, 293.66, 392.00, 440.00, 493.88] // G Major Pentatonic
          },
          {
            bass: 65.41, // C2
            arpeggio: [130.81, 164.81, 196.00, 261.63, 329.63, 392.00] // C Major Triad/Add9
          },
          {
            bass: 73.42, // D2
            arpeggio: [146.83, 220.00, 293.66, 369.99, 440.00, 587.33] // D Major / Lydian
          },
          {
            bass: 82.41, // E2
            arpeggio: [164.81, 196.00, 246.94, 329.63, 392.00, 493.88] // E minor pentatonic
          }
        ]
      },
      night: {
        name: "Wilderness Mystic Night",
        bpm: 60,
        lowpassFreq: 900,
        crackleVolume: 0.03,
        instVolume: 0.12,
        progression: [
          {
            bass: 55.00, // A1 (Sub bass)
            arpeggio: [110.00, 164.81, 220.00, 293.66, 349.23, 440.00] // Am(add9) / slow shimmering chords
          },
          {
            bass: 65.41, // C2
            arpeggio: [130.81, 196.00, 261.63, 329.63, 392.00, 523.25] // Cmaj7/9 ambient swell
          },
          {
            bass: 58.27, // A#1
            arpeggio: [116.54, 174.61, 233.08, 293.66, 349.23, 466.16] // Bb Lydian
          },
          {
            bass: 73.42, // D2
            arpeggio: [146.83, 220.00, 293.66, 369.99, 440.00, 587.33] // Dsus4/add9 ambient
          }
        ]
      },
      seabase: {
        name: "Keys Reef Calypso Chill",
        bpm: 114,
        lowpassFreq: 2400,
        crackleVolume: 0.005, // ocean splash instead
        instVolume: 0.08,
        progression: [
          {
            bass: 65.41, // C2
            arpeggio: [261.63, 329.63, 392.00, 523.25, 659.25, 783.99] // High Marimba C Major
          },
          {
            bass: 55.00, // A1
            arpeggio: [220.00, 261.63, 329.63, 440.00, 523.25, 659.25] // High Marimba A minor
          },
          {
            bass: 43.65, // F1
            arpeggio: [174.61, 218.27, 261.63, 349.23, 436.54, 523.25] // High Marimba F Major
          },
          {
            bass: 49.00, // G1
            arpeggio: [196.00, 246.94, 293.66, 392.00, 493.88, 587.33] // High Marimba G Major
          }
        ]
      }
    };

    this.currentChordIndex = 0;
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.connect(this.masterGain);

      this.instrumentsGain = this.ctx.createGain();
      this.instrumentsGain.connect(this.filterNode);

      this.crackleGain = this.ctx.createGain();
      this.crackleGain.connect(this.masterGain);

      this.applyStyleSettings();
    } catch (e) {
      console.error("Failed to initialize adventure soundtrack AudioContext:", e);
    }
  }

  applyStyleSettings() {
    if (!this.ctx) return;
    const styleData = this.styles[this.currentStyle] || this.styles.campfire;
    const now = this.ctx.currentTime;

    // Smoothly interpolate filter frequency & gains
    this.filterNode.frequency.exponentialRampToValueAtTime(styleData.lowpassFreq, now + 0.3);
    this.instrumentsGain.gain.linearRampToValueAtTime(styleData.instVolume, now + 0.2);
    this.crackleGain.gain.linearRampToValueAtTime(styleData.crackleVolume, now + 0.2);
  }

  setStyle(styleId) {
    if (!this.styles[styleId]) return;
    this.currentStyle = styleId;
    if (this.ctx) {
      this.applyStyleSettings();
    }
  }

  setVolume(newVal) {
    this.volume = Math.max(0, Math.min(1, newVal));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.1);
    }
  }

  synthesizeCampfireCrackle(time) {
    if (!this.ctx || !this.crackleGain) return;
    
    // Crackle depends on style
    if (this.currentStyle === 'seabase') {
      // Simulate soft ocean splash / wave swoosh
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(120 + Math.random() * 40, time);
      osc.connect(gain);
      gain.connect(this.crackleGain);

      const duration = 0.4 + Math.random() * 0.4;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.12, time + duration / 2);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      
      osc.start(time);
      osc.stop(time + duration + 0.1);
      return;
    }

    // Normal campfire snaps and crackles
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.crackleGain);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400 + Math.random() * 1800, time);
    
    const duration = 0.004 + Math.random() * 0.012;
    gain.gain.setValueAtTime(0.24 * (Math.random() * 0.3 + 0.7), time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    
    osc.start(time);
    osc.stop(time + duration + 0.01);
  }

  playPluckScoutNote(freq, time, isBass = false) {
    if (!this.ctx || !this.instrumentsGain) return;

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(this.instrumentsGain);

    if (isBass) {
      // Smooth bass drone
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      
      const duration = this.currentStyle === 'night' ? 2.8 : this.currentStyle === 'mountain' ? 0.9 : 1.35;
      const targetGain = this.currentStyle === 'night' ? 0.95 : 0.65;
      
      gain.gain.setValueAtTime(0.0, time);
      gain.gain.linearRampToValueAtTime(targetGain, time + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      
      osc.start(time);
      osc.stop(time + duration + 0.1);
    } else {
      // Timbre tweaks based on soundtrack styles!
      if (this.currentStyle === 'seabase') {
        // Bright pure marimba pluck
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);

        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(freq * 3.0, time); // 12th/harmonic pluck

        const duration = 0.16 + Math.random() * 0.08;
        gain.gain.setValueAtTime(0.0, time);
        gain.gain.linearRampToValueAtTime(0.35, time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.start(time);
        subOsc.start(time);
        osc.stop(time + duration + 0.05);
        subOsc.stop(time + duration + 0.05);
      } else if (this.currentStyle === 'night') {
        // Celestial wind chimes
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);

        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(freq * 4.0, time); // Extremely high bell harmonic

        const duration = 0.8 + Math.random() * 0.3;
        gain.gain.setValueAtTime(0.0, time);
        gain.gain.linearRampToValueAtTime(0.22, time + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.start(time);
        subOsc.start(time);
        osc.stop(time + duration + 0.05);
        subOsc.stop(time + duration + 0.05);
      } else if (this.currentStyle === 'mountain') {
        // Crisp energetic march pluck
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);

        subOsc.type = 'sawtooth'; // adds nice brassy woodwind grit
        subOsc.frequency.setValueAtTime(freq / 2, time); // sub harmonic

        const duration = 0.18 + Math.random() * 0.05;
        gain.gain.setValueAtTime(0.0, time);
        gain.gain.linearRampToValueAtTime(0.26, time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.start(time);
        subOsc.start(time);
        osc.stop(time + duration + 0.05);
        subOsc.stop(time + duration + 0.05);
      } else {
        // Standard campfire: warm, classical woodwind
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, time);

        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(freq * 2.0, time);

        const duration = 0.35 + Math.random() * 0.15;
        gain.gain.setValueAtTime(0.0, time);
        gain.gain.linearRampToValueAtTime(0.4, time + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        osc.start(time);
        subOsc.start(time);
        osc.stop(time + duration + 0.05);
        subOsc.stop(time + duration + 0.05);
      }
    }
  }

  playBeatStep(time) {
    const styleData = this.styles[this.currentStyle] || this.styles.campfire;
    const chord = styleData.progression[this.currentChordIndex];

    // BASS DRONE TRIGGERING
    if (this.currentStyle === 'night') {
      // Very slow tempo: bass drone every 16 steps (once every 4 measures/long swell)
      if (this.stepIndex === 0) {
        this.playPluckScoutNote(chord.bass, time, true);
      }
    } else {
      // Standard: bass drone at step 0 of each bar (every 16 steps)
      if (this.stepIndex % 16 === 0) {
        this.playPluckScoutNote(chord.bass, time, true);
      }
    }

    // MELODY LEAD TRIGGERING
    if (this.currentStyle === 'seabase') {
      // Lively beach calypso bounce rhythm (steps 0, 3, 6, 8, 11, 14, etc.)
      const calypsoSteps = [0, 3, 6, 8, 11, 14];
      if (calypsoSteps.includes(this.stepIndex)) {
        const melodics = [0, 2, 4, 3, 5, 1];
        const melodyIndex = melodics[this.stepIndex % melodics.length];
        const noteFreq = chord.arpeggio[melodyIndex % chord.arpeggio.length];
        this.playPluckScoutNote(noteFreq, time, false);
      }
    } else if (this.currentStyle === 'night') {
      // Slow crystal stars
      if (this.stepIndex % 4 === 0 && Math.random() < 0.7) {
        const noteFreq = chord.arpeggio[Math.floor(Math.random() * chord.arpeggio.length)];
        this.playPluckScoutNote(noteFreq, time, false);
      }
    } else if (this.currentStyle === 'mountain') {
      // March rhythm pattern (step 0, 2, 4, 6, 8, 10, 12, 14, with double plucks at 15)
      if (this.stepIndex % 2 === 0 || this.stepIndex === 15) {
        const melodyIndex = [0, 1, 3, 2, 4, 3, 5, 4, 2][Math.floor((this.stepIndex / 1.7) % 9)];
        const noteFreq = chord.arpeggio[melodyIndex % chord.arpeggio.length];
        this.playPluckScoutNote(noteFreq, time, false);
      }
    } else {
      // Cozy Campfire classic: eighth-notes
      if (this.stepIndex % 2 === 0) {
        const melodicIndices = [0, 2, 4, 3, 5, 2, 4, 1];
        const melodyIndex = melodicIndices[(this.stepIndex / 2) % melodicIndices.length];
        const noteFreq = chord.arpeggio[melodyIndex % chord.arpeggio.length];
        this.playPluckScoutNote(noteFreq, time, false);
      }
    }

    // CAMPFIRE SNAP / WATER SWOOSH BACKGROUND GENERATION
    const crackleProb = this.currentStyle === 'seabase' ? 0.15 : this.currentStyle === 'night' ? 0.25 : 0.45;
    if (Math.random() < crackleProb) {
      this.synthesizeCampfireCrackle(time + Math.random() * 0.1);
    }

    // PROGRESION TIMELINE SHIFT
    const beatsPerChordChange = this.currentStyle === 'night' ? 4 : 16;
    if (this.stepIndex % beatsPerChordChange === (beatsPerChordChange - 1)) {
      this.currentChordIndex = (this.currentChordIndex + 1) % chordDataLength(styleData.progression);
    }

    this.stepIndex = (this.stepIndex + 1) % 16;
  }

  scheduler() {
    if (!this.isPlaying) return;
    
    const styleData = this.styles[this.currentStyle] || this.styles.campfire;
    while (this.nextNoteTime < this.ctx.currentTime + this.scheduleAheadTime) {
      this.playBeatStep(this.nextNoteTime);
      
      const secondsPerBeat = 60.0 / styleData.bpm;
      const secondsPerStep = secondsPerBeat / 2; // Eighth note duration
      this.nextNoteTime += secondsPerStep;
    }

    this.schedulerTimerId = setTimeout(() => this.scheduler(), this.lookahead);
  }

  start() {
    this.init();
    if (this.isPlaying) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.scheduler();
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerTimerId) {
      clearTimeout(this.schedulerTimerId);
      this.schedulerTimerId = null;
    }
  }
}

function chordDataLength(arr) {
  return Array.isArray(arr) ? arr.length : 4;
}

export const soundtrackManager = new AdventureSoundtrack();
