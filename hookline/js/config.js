// Distances are in pixels of world space, times in seconds.
export const TILE = 32;
export const DT = 1 / 60;
export const VIEW = { w: 2200, h: 1237.5 }; // how much of the track is on screen
export const HUD = { w: 1760, h: 990 };

export const BODY = { halfW: 13, stand: 44, slide: 24 };

export const MOVE = {
  gravity: 2500, maxFall: 1500, maxSpeed: 1700,
  run: 860, groundAccel: 2300, airAccel: 1600, friction: 480, overspeedDrag: 150,
  jump: 1120, airJump: 1000, jumpCut: 0.5, coyote: 0.1,
  wallJumpX: 780, wallJumpY: 1000, wallSlide: 300,
  slideKick: 300, slideTop: 1250, slideRest: 0.7, slideSlope: 1700, slopeRun: 200, slideDrag: 110, crawl: 300,
  boostAccel: 1700, boostSpeed: 1100, boostDrain: 0.55, boostPad: 1.8,
  catchUp: 0.3, catchUpAt: 800, launch: 1720,
  hookRange: 560, hookPump: 650, hookReel: 520, hookMinScale: 0.6,
};

export const RACE = {
  maxPlayers: 8, minRunners: 4, winsNeeded: 3,
  countdown: 3, roundEnd: 2.5, matchEnd: 6,
  closeAfter: 25, closeRate: 0.022, closeMin: 0.3, saves: 1, grace: 0.8, trip: 0.6, freeze: 0.75,
  boxRespawn: 4, rocketSpeed: 1050, crateLife: 25,
};

const local = ['127.0.0.1', 'localhost'].includes(globalThis.location?.hostname);
export const RELAY = local ? 'ws://127.0.0.1:8932' : 'wss://workhorse-1.tail7b7b47.ts.net';
