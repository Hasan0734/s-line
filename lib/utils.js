import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const LAMPORTS_PER_SOL = 1_000_000_000;
export const toSOL = lamports => lamports / LAMPORTS_PER_SOL;
export const toLamports = sol => Math.round(sol * LAMPORTS_PER_SOL);