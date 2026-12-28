export const CHORDS = {
  C: { name: 'C', notesText: '도 · 미 · 솔', freqs: [261.63, 329.63, 392.00], fingers: 1 },
  G: { name: 'G', notesText: '솔 · 시 · 레', freqs: [196.00, 246.94, 293.66], fingers: 2 },
  Am: { name: 'Am', notesText: '라 · 도 · 미', freqs: [220.00, 261.63, 329.63], fingers: 3 },
  F: { name: 'F', notesText: '파 · 라 · 도', freqs: [174.61, 220.00, 261.63], fingers: 4 },
};

export const CHORD_ORDER = ['C', 'G', 'Am', 'F'];

export function fingerCountToChord(count) {
  switch (count) {
    case 1: return 'C';
    case 2: return 'G';
    case 3: return 'Am';
    case 4: return 'F';
    default: return null;
  }
}
