// Distances are in pixels of world space, times in seconds.
export const TILE = 32;
export const DT = 1 / 60;
export const VIEW = { w: 1600, h: 900 };

export const BODY = { halfW: 13, stand: 44, slide: 24 };

export const MOVE = {
  gravity: 2200, maxFall: 1100, maxSpeed: 1050,
  run: 620, groundAccel: 1700, airAccel: 1100, friction: 1800, overspeedDrag: 260,
  jump: 780, airJump: 690, jumpCut: 0.5, coyote: 0.08,
  wallJumpX: 560, wallJumpY: 720, wallSlide: 260,
  slopeSlide: 1100, slopeRun: 260, slideDrag: 220, crawl: 220,
  boostAccel: 1500, boostSpeed: 820, boostDrain: 0.6, boostPad: 1.6,
  catchUp: 0.22, catchUpAt: 650,
  hookRange: 430, hookPump: 520, hookReel: 420, hookMinScale: 0.6,
};

export const RACE = {
  maxPlayers: 8, minRunners: 4, winsNeeded: 3,
  countdown: 3, roundEnd: 2.5, matchEnd: 6,
  closeAfter: 40, closeRate: 0.022, closeMin: 0.3, trip: 0.6, freeze: 0.75,
  boxRespawn: 4, rocketSpeed: 1050, crateLife: 25,
};
