import { CHORDS } from './chord-mapping.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.activeOscillators = [];
    this.currentChord = null;
    this.volume = 0.4;
    this.muted = false;
    this.instrument = 'piano';
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = val;
    if (this.masterGain && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  setMuted(isMuted) {
    this.muted = isMuted;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
  }

  setInstrument(name) {
    this.instrument = name;
    if (this.currentChord) {
      const prev = this.currentChord;
      this.stopChord();
      this.playChord(prev);
    }
  }

  getWaveType() {
    if (this.instrument === 'guitar') return 'sawtooth';
    if (this.instrument === 'synth') return 'square';
    return 'triangle';
  }

  playChord(chordName) {
    if (!chordName || !CHORDS[chordName]) return;
    if (this.currentChord === chordName) return;

    this.ensureContext();
    this.stopChord();

    const now = this.ctx.currentTime;
    const chord = CHORDS[chordName];
    const wave = this.getWaveType();

    const voiceGroup = [];
    chord.freqs.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.instrument === 'synth' ? 1400 : 2200, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.28, now + 0.06);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);
      osc.start(now);

      voiceGroup.push({ osc, noteGain });
    });

    this.activeOscillators = voiceGroup;
    this.currentChord = chordName;
  }

  stopChord() {
    if (!this.ctx || this.activeOscillators.length === 0) {
      this.currentChord = null;
      return;
    }
    const now = this.ctx.currentTime;
    const oldVoices = this.activeOscillators;
    this.activeOscillators = [];
    this.currentChord = null;

    oldVoices.forEach(({ osc, noteGain }) => {
      try {
        noteGain.gain.cancelScheduledValues(now);
        noteGain.gain.setValueAtTime(Math.max(noteGain.gain.value, 0.0001), now);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.stop(now + 0.22);
      } catch (e) {
        // Ignore already stopped oscillators
      }
    });
  }
}
