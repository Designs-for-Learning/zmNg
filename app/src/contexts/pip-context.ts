/**
 * PiP context object, types and hook, kept apart from PipProvider so the
 * provider file only exports components (React Fast Refresh).
 */

import { createContext, useContext } from 'react';
import type videojs from 'video.js';

export type Player = ReturnType<typeof videojs>;

export interface PipState {
  player: Player;
  videoEl: HTMLVideoElement;
  eventId: string;
}

export interface PipContextValue {
  /** Move a player + video element into the PiP portal for persistence */
  adoptForPip: (player: Player, videoEl: HTMLVideoElement, eventId: string) => void;
  /** Reclaim the adopted player + element back for inline playback */
  reclaimFromPip: () => PipState | null;
  /** Close any active PiP, dispose the player, clean up */
  closePip: () => void;
  /** The event ID of the currently active PiP video, or null */
  activePipEventId: string | null;
  /** Enter Android native PiP mode with a video URL */
  enterAndroidPip: (url: string, position: number, eventId: string) => Promise<void>;
  /** Get the last known playback position from Android PiP */
  getAndroidPipPosition: () => number;
  /** Whether the current platform is Android */
  isAndroid: boolean;
}

export const PipContext = createContext<PipContextValue | null>(null);

export function usePip(): PipContextValue {
  const ctx = useContext(PipContext);
  if (!ctx) throw new Error('usePip must be used within PipProvider');
  return ctx;
}
