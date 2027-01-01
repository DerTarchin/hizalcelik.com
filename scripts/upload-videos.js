// Uploads the videos made by scripts/video.js to Cloudflare R2, where media.hiz.al serves them.
//
//   npm run video:upload [-- <folder>]
//
// Needs rclone with a remote named "r2". Only adds and updates files; it never deletes any.
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';

const folder = process.argv[2] ?? path.join(os.homedir(), 'Desktop/Dump/site-videos');

// The playlists go last, so they never point to a file that isn't there yet.
const KINDS = [
  // The names of these change with their contents.
  { files: '*.mp4', type: 'video/mp4', cache: 'public, max-age=31536000, immutable' },
  { files: '*.jpg', type: 'image/jpeg', cache: 'public, max-age=86400' },
  { files: '*.m3u8', type: 'application/vnd.apple.mpegurl', cache: 'public, max-age=300' },
];

for (const { files, type, cache } of KINDS) {
  const { status } = spawnSync(
    'rclone',
    [
      'copy', folder, 'r2:media', '--include', files, '--checksum', '--transfers', '4',
      '--header-upload', `Content-Type: ${type}`, '--header-upload', `Cache-Control: ${cache}`,
      '--stats', '15s', '--stats-one-line', '-v',
    ],
    { stdio: 'inherit' }
  );
  if (status !== 0) process.exit(status ?? 1);
}
