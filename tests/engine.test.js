// Tests du moteur de détection (sans Premiere ni FFmpeg) : node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseFfmpegOutput, buildSegments, invert } = require('../SilenceCutter/js/engine.js');

const SORTIE_FFMPEG = `
  Duration: 00:00:10.00, start: 0.000000, bitrate: 128 kb/s
[silencedetect @ 0x1] silence_start: 2
[silencedetect @ 0x1] silence_end: 4 | silence_duration: 2
[silencedetect @ 0x1] silence_start: 8.5
`;

test('lit la durée et les silences de la sortie FFmpeg', () => {
  const r = parseFfmpegOutput(SORTIE_FFMPEG);
  assert.equal(r.duration, 10);
  // le dernier silence n'a pas de fin : il va jusqu'à la fin du fichier
  assert.deepEqual(r.silences, [[2, 4], [8.5, 10]]);
});

test('garde la parole et laisse une marge autour', () => {
  const seg = buildSegments([[2, 4], [8.5, 10]], 0, 10, 0.1, 0.2);
  assert.deepEqual(seg.map(s => s.map(x => +x.toFixed(2))), [[0, 2.1], [3.9, 8.6]]);
});

test('supprime les bouts de parole trop courts (clics, bruits)', () => {
  const seg = buildSegments([[1, 3], [3.1, 6]], 0, 6, 0, 0.5);
  assert.deepEqual(seg, [[0, 1]]);
});

test('les trous entre segments correspondent aux silences retirés', () => {
  assert.deepEqual(invert([[0, 2], [4, 8]], 0, 10), [[2, 4], [8, 10]]);
});
