// Converts a video for the site's own player (src/components/Video.jsx), in several qualities.
//
//   npm run video -- <project> <name> <file> [--poster 12.5] [--out <folder>]
//
// --poster is the second to use as the still, or an image.
//
// Makes <out>/<project>/<name>/ with one file per quality, a playlist for each that lists its
// segments as byte ranges (so there are only a few files to upload), and a poster.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';

const SEGMENT = 4; // seconds
// By the longest side, so widescreen and portrait videos get the same treatment. Rates are in kbit/s.
const QUALITIES = [
  { side: 1920, crf: 21, maxrate: 6000, audio: 160 },
  { side: 1280, crf: 22, maxrate: 3000, audio: 128 },
  { side: 854, crf: 23, maxrate: 1200, audio: 96 },
  { side: 480, crf: 25, maxrate: 420, audio: 64 },
];

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    poster: { type: 'string' },
    out: { type: 'string', default: path.join(os.homedir(), 'Desktop/Dump/site-videos') },
  },
});
const [project, name, input] = positionals;
if (!input || !/^[\w-]+$/.test(name)) {
  console.error('Usage: npm run video -- <project> <name> <file> [--poster <seconds or image>] [--out <folder>]');
  process.exit(1);
}

const probe = (file) =>
  JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));
function ffmpeg(args) {
  const { status } = spawnSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...args], { stdio: 'inherit' });
  if (status) process.exit(status);
}

/** Whether the sound track has nothing in it. */
function isSilent(file) {
  const args = ['-hide_banner', '-i', file, '-map', '0:a:0', '-af', 'volumedetect', '-f', 'null', '-'];
  const loudest = spawnSync('ffmpeg', args, { encoding: 'utf8' }).stderr.match(/max_volume: (\S+) dB/);
  return Boolean(loudest) && Number(loudest[1]) < -60;
}

const source = probe(input);
const video = source.streams.find((stream) => stream.codec_type === 'video');
const hasAudio = source.streams.some((stream) => stream.codec_type === 'audio') && !isSilent(input);
const duration = Number(source.format.duration);
const [frames, seconds] = video.avg_frame_rate.split('/').map(Number);
const fps = frames / seconds;
const bestFps = Math.min(fps, 60);
const rotated = video.side_data_list?.some(({ rotation }) => Math.abs(rotation) === 90);
// Some cameras and editors save pixels that aren't square.
const [pixelWidth, pixelHeight] = (video.sample_aspect_ratio ?? '1:1').split(':').map(Number);
const shownWidth = video.width * (pixelWidth / pixelHeight || 1);
const [width, height] = rotated ? [video.height, shownWidth] : [shownWidth, video.height];
const longest = Math.max(width, height);

// Never larger than the original; a small original is its own best quality.
const qualities = QUALITIES.filter(({ side }) => side <= longest);
if (!qualities.length || (longest < 1920 && longest > qualities[0].side * 1.1)) {
  const next = QUALITIES[QUALITIES.length - qualities.length - 1];
  qualities.unshift({ ...next, side: longest });
}

const folder = path.join(values.out, project, name);
fs.rmSync(folder, { recursive: true, force: true });
fs.mkdirSync(folder, { recursive: true });

const even = (size) => Math.round(size / 2) * 2;
for (const quality of qualities) {
  quality.width = even((width * quality.side) / longest);
  quality.height = even((height * quality.side) / longest);
  // 60 frames a second only in the best qualities
  quality.fps = fps > 31 && quality.side < 1280 ? bestFps / 2 : bestFps;
}

const split = `[0:v]split=${qualities.length}${qualities.map((_, i) => `[s${i}]`).join('')}`;
const scale = qualities.map(
  (q, i) => `[s${i}]${q.fps < fps ? `fps=${q.fps},` : ''}scale=${q.width}:${q.height}:flags=lanczos,setsar=1,format=yuv420p[v${i}]`
);
ffmpeg([
  '-i', input,
  '-filter_complex', [split, ...scale].join(';'),
  ...qualities.flatMap((q, i) => [
    '-map', `[v${i}]`,
    ...(hasAudio ? ['-map', '0:a:0', '-c:a', 'aac', '-b:a', `${q.audio}k`, '-ac', '2', '-ar', '48000'] : []),
    '-c:v', 'libx264', '-preset', 'medium', '-profile:v', 'high',
    '-crf', String(q.crf), '-maxrate', `${q.maxrate}k`, '-bufsize', `${q.maxrate * 2}k`,
    // Every quality can be switched at the same moments.
    '-force_key_frames', `expr:gte(t,n_forced*${SEGMENT})`, '-sc_threshold', '0',
    '-f', 'hls', '-hls_time', String(SEGMENT), '-hls_playlist_type', 'vod',
    '-hls_segment_type', 'fmp4', '-hls_flags', 'single_file',
    '-hls_segment_filename', path.join(folder, `${q.side}.mp4`),
    path.join(folder, `${q.side}.m3u8`),
  ]),
]);

const variants = qualities.map((q) => {
  const media = path.join(folder, `${q.side}.mp4`);
  const list = path.join(folder, `${q.side}.m3u8`);
  const stream = probe(list).streams.find(({ codec_type }) => codec_type === 'video');
  // The name has a fingerprint of the contents, so browsers can keep the file forever.
  const hash = createHash('sha256').update(fs.readFileSync(media)).digest('hex').slice(0, 8);
  const unique = `${q.side}-${hash}.mp4`;
  fs.renameSync(media, path.join(folder, unique));
  const playlist = fs.readFileSync(list, 'utf8').replaceAll(`${q.side}.mp4`, unique);
  fs.writeFileSync(list, playlist);

  const segments = [...playlist.matchAll(/#EXTINF:([\d.]+),\s*#EXT-X-BYTERANGE:(\d+)/g)];
  const peak = Math.max(...segments.map(([, time, bytes]) => (bytes * 8) / Math.max(time, 1)));
  const size = fs.statSync(path.join(folder, unique)).size;
  const level = stream.level.toString(16).padStart(2, '0');
  return {
    ...q,
    size,
    info: [
      `BANDWIDTH=${Math.ceil(peak)}`,
      `AVERAGE-BANDWIDTH=${Math.ceil((size * 8) / duration)}`,
      `RESOLUTION=${q.width}x${q.height}`,
      `FRAME-RATE=${q.fps.toFixed(3)}`,
      `CODECS="avc1.6400${level}${hasAudio ? ',mp4a.40.2' : ''}"`,
    ].join(','),
  };
});

// Players start with the first one, so that's a middle quality.
const first = variants.find(({ side }) => side <= 1280) ?? variants[0];
const master = [first, ...variants.filter((variant) => variant !== first)]
  .map(({ info, side }) => `#EXT-X-STREAM-INF:${info}\n${side}.m3u8\n`)
  .join('');
fs.writeFileSync(path.join(folder, 'video.m3u8'), `#EXTM3U\n#EXT-X-VERSION:7\n#EXT-X-INDEPENDENT-SEGMENTS\n${master}`);

const poster = values.poster ?? String(Math.min(duration * 0.2, 10));
const size = [width, height].map((length) => even((length * Math.min(longest, 1280)) / longest)).join(':');
ffmpeg([
  ...(fs.existsSync(poster) ? [] : ['-ss', poster]), '-i', fs.existsSync(poster) ? poster : input,
  '-frames:v', '1',
  '-vf', `setsar=1,scale=${size}:flags=lanczos:force_original_aspect_ratio=increase,crop=${size},setsar=1`,
  '-q:v', '4', path.join(folder, 'poster.jpg'),
]);

for (const { side, width: w, height: h, size } of variants) {
  console.log(`${String(side).padStart(5)}  ${w}x${h}  ${(size / 1e6).toFixed(1)} MB  ${Math.round((size * 8) / duration / 1000)} kbit/s`);
}
const ratio = `${qualities[0].width}/${qualities[0].height}`;
console.log(`\n${folder}\n<Video name="${name}" ratio="${ratio}"${hasAudio ? '' : ' silent'} />`);
