export const TOTAL_HORSES = 20 as const;

export const ROUND_SPECS = [
  { round: 1, distance: 1200 },
  { round: 2, distance: 1400 },
  { round: 3, distance: 1600 },
  { round: 4, distance: 1800 },
  { round: 5, distance: 2000 },
  { round: 6, distance: 2200 },
] as const;

export const HORSE_COLORS = [
  "#E74C3C","#8E44AD","#3498DB","#1ABC9C","#2ECC71",
  "#F1C40F","#E67E22","#D35400","#2C3E50","#7F8C8D",
  "#16A085","#27AE60","#2980B9","#9B59B6","#C0392B",
  "#34495E","#95A5A6","#F39C12","#BDC3C7","#FF6B6B",
] as const;

/**
 * Magic number buradan yönetmek için
 */
export const ANIMATION_MS = 4500;     // store’daki round süresiyle aynı olmalı
export const RUNNER_ICON_PX = 22;     // emoji genişliği
export const SPEED_BONUS_MAX = 0.10;  // condition etkisi (%10). 0.25 çok hızlıydı.
