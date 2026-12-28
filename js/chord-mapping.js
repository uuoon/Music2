export const CHORDS = {
  C: { name: 'C', notesText: '도 · 미 · 솔', freqs: [261.63, 329.63, 392.00], fingers: 1 },
  G: { name: 'G', notesText: '솔 · 시 · 레', freqs: [196.00, 246.94, 293.66], fingers: 2 },
  Am: { name: 'Am', notesText: '라 · 도 · 미', freqs: [220.00, 261.63, 329.63], fingers: 3 },
  F: { name: 'F', notesText: '파 · 라 · 도', freqs: [174.61, 220.00, 261.63], fingers: 4 },
  Dm: { name: 'Dm', notesText: '레 · 파 · 라', freqs: [293.66, 349.23, 440.00], fingers: 0 },
  Em: { name: 'Em', notesText: '미 · 솔 · 시', freqs: [329.63, 392.00, 493.88], fingers: 5 },
  A7: { name: 'A7', notesText: '라 · 도# · 미 · 솔', freqs: [220.00, 277.18, 329.63, 392.00], fingers: null },
  D: { name: 'D', notesText: '레 · 파# · 라', freqs: [293.66, 369.99, 440.00], fingers: null },
};

export const CHORD_ORDER = ['C', 'G', 'Am', 'F', 'Dm', 'Em', 'A7', 'D'];

export function fingerCountToChord(count) {
  switch (count) {
    case 0: return 'Dm';
    case 1: return 'C';
    case 2: return 'G';
    case 3: return 'Am';
    case 4: return 'F';
    case 5: return 'Em';
    default: return null;
  }
}
