import { ChunkTemplate } from './ChunkTemplate.ts';
import type { ChunkDefinition } from './types.ts';

export const PHASE3_PIPE_40_WITH_GAP_5_CHUNK: ChunkDefinition = ChunkTemplate.create({
  id: 'phase3-pipe-40-gap-5',
  widthTiles: 45,
  platforms: [{ xTiles: 0, yTiles: 0, widthTiles: 40 }],
});

export const PHASE3_PIPE_20_WITH_GAP_5_CHUNK: ChunkDefinition = ChunkTemplate.create({
  id: 'phase3-pipe-20-gap-5',
  widthTiles: 25,
  platforms: [{ xTiles: 0, yTiles: 0, widthTiles: 20 }],
});
