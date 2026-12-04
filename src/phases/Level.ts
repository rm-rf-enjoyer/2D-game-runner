import Phaser from 'phaser';
import type { ChunkDefinition } from '../chunks/types.ts';
import { Phase1 } from './Phase1.ts';
import { Phase2 } from './Phase2.ts';
import { Phase3 } from './Phase3.ts';
import { Phase } from './Phase.ts';

/**
 * A Level is a single continuous platform stream built by concatenating the
 * chunk sequences of several phases. Because every phase ends with a wide
 * ground-level landing pad and the next phase begins right after it, the run
 * flows without any visible boundary — transitions between phases are
 * imperceptible to the player.
 */
export class Level extends Phase {
  constructor(
    scene: Phaser.Scene,
    startY: number,
    physicsGroup: Phaser.Physics.Arcade.StaticGroup,
    options = {}
  ) {
    const sequence: ChunkDefinition[] = [
      ...Phase1.sequence,
      ...Phase2.sequence,
      ...Phase3.sequence,
    ];
    super(scene, startY, physicsGroup, sequence, options);
  }
}
