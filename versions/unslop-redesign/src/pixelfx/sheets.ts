// Sprite sheets rendered with pixelfx (MIT, Patch and Hugo Duprez): https://github.com/patch-gg/pixelfx
export type Sheet = { src: string; fps: number; frames: number; w: number; h: number; columns: number; loop: boolean }

export const sheets = {
  "xp-orb": {
    "src": "./fx/xp-orb.png",
    "fps": 30,
    "frames": 54,
    "w": 72,
    "h": 56,
    "columns": 7,
    "loop": true
  },
  "coin-spin": {
    "src": "./fx/coin-spin.png",
    "fps": 30,
    "frames": 48,
    "w": 56,
    "h": 56,
    "columns": 7,
    "loop": true
  },
  "ice-crystal": {
    "src": "./fx/ice-crystal.png",
    "fps": 30,
    "frames": 90,
    "w": 96,
    "h": 100,
    "columns": 10,
    "loop": true
  },
  "key-glint": {
    "src": "./fx/key-glint.png",
    "fps": 30,
    "frames": 60,
    "w": 72,
    "h": 60,
    "columns": 8,
    "loop": true
  },
  "candle": {
    "src": "./fx/candle.png",
    "fps": 30,
    "frames": 120,
    "w": 56,
    "h": 76,
    "columns": 13,
    "loop": true
  },
  "bubbles": {
    "src": "./fx/bubbles.png",
    "fps": 30,
    "frames": 120,
    "w": 104,
    "h": 112,
    "columns": 12,
    "loop": true
  },
  "teleporter-pad": {
    "src": "./fx/teleporter-pad.png",
    "fps": 30,
    "frames": 72,
    "w": 96,
    "h": 104,
    "columns": 9,
    "loop": true
  },
  "tractor-beam": {
    "src": "./fx/tractor-beam.png",
    "fps": 30,
    "frames": 90,
    "w": 120,
    "h": 132,
    "columns": 10,
    "loop": true
  },
  "power-star": {
    "src": "./fx/power-star.png",
    "fps": 30,
    "frames": 48,
    "w": 88,
    "h": 84,
    "columns": 7,
    "loop": true
  },
  "hologram": {
    "src": "./fx/hologram.png",
    "fps": 30,
    "frames": 120,
    "w": 112,
    "h": 104,
    "columns": 11,
    "loop": true
  },
  "collect-burst": {
    "src": "./fx/collect-burst.png",
    "fps": 30,
    "frames": 42,
    "w": 112,
    "h": 108,
    "columns": 7,
    "loop": false
  }
} satisfies Record<string, Sheet>
