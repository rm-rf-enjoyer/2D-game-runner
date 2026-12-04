import Phaser from 'phaser';
import type { ChunkDefinition } from '../chunks/types.ts';
import {
  PHASE3_PIPE_40_WITH_GAP_5_CHUNK,
  PHASE3_PIPE_20_WITH_GAP_5_CHUNK,
  PHASE3_PIPE_20_WITH_GAP_5_FINAL_CHUNK,
} from '../chunks/phase3Chunks.ts';
import { Phase, PhaseOptions } from './Phase.ts';

export type Phase3Options = PhaseOptions;

export class Phase3 extends Phase {
  constructor(
    scene: Phaser.Scene,
    startY: number,
    physicsGroup: Phaser.Physics.Arcade.StaticGroup,
    options: Phase3Options = {}
  ) {
    super(scene, startY, physicsGroup, Phase3.sequence, options);
  }

  /** Ordered chunk definitions of phase 3. */
  public static get sequence(): ChunkDefinition[] {
    return Phase3._createSequence();
  }

  private static _createSequence(): ChunkDefinition[] {
    return [
      PHASE3_PIPE_40_WITH_GAP_5_CHUNK,
      PHASE3_PIPE_20_WITH_GAP_5_CHUNK,
      PHASE3_PIPE_20_WITH_GAP_5_FINAL_CHUNK,
    ];
  }
}
