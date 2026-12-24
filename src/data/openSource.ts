import type { OpenSourceRepo } from '@/types';

/** All merged PRs, including private repositories, so no public link can show this number. */
export const MERGED_PR_COUNT = '140+';

const LDR = 'https://github.com/LearningCircuit/local-deep-research';

export const OPEN_SOURCE: OpenSourceRepo[] = [
  {
    name: 'Local Deep Research',
    url: LDR,
    description: 'AI research assistant with 9k+ GitHub stars.',
    summary: '1 merged, more in review',
    pullRequests: [
      { number: 11537, title: 'Fix upgrade snapshot comparisons for binary SQLite keys' },
    ],
    openUrl: `${LDR}/pulls/Anuradhatiwari01`,
  },
  {
    name: 'WhisperKey',
    url: 'https://github.com/ozkanerbatuhan/whisperkey',
    description: 'Offline Whisper dictation for Windows.',
    summary: '6 merged',
    pullRequests: [
      { number: 202, title: 'Edit the initial prompt and word replacements in Settings' },
      { number: 201, title: 'Keep active dictation intact when saving settings' },
      { number: 200, title: 'Move Paste again and slow shortcut work off the keyboard hook' },
      { number: 198, title: 'Place the recording overlay and tray panel on the correct monitor' },
      { number: 197, title: 'Show first-run Whisper model download progress' },
      { number: 187, title: 'Detect microphones connected after WhisperKey starts' },
    ],
  },
];
