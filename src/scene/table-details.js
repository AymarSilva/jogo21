import { TABLE_DEPTH, TABLE_TOP, TABLE_WIDTH } from '../config.js';
import { addBox, addPoolPocket } from './geometry.js';

export function addTableDetails(scene, wood, cushion, trim, legs) {
  const railHeight = 0.34;
  const railWidth = 0.46;
  const railY = TABLE_TOP + railHeight / 2;
  addBox(scene, TABLE_WIDTH + .65, railHeight, railWidth, wood,
    [0, railY, TABLE_DEPTH / 2 + railWidth / 2 - .06]);
  addBox(scene, TABLE_WIDTH + .65, railHeight, railWidth, wood,
    [0, railY, -TABLE_DEPTH / 2 - railWidth / 2 + .06]);
  addBox(scene, railWidth, railHeight, TABLE_DEPTH + .4, wood,
    [TABLE_WIDTH / 2 + railWidth / 2 - .06, railY, 0]);
  addBox(scene, railWidth, railHeight, TABLE_DEPTH + .4, wood,
    [-TABLE_WIDTH / 2 - railWidth / 2 + .06, railY, 0]);
  addCushions(scene, cushion, railWidth);
  addTrim(scene, trim, railHeight, railWidth);
  addLegs(scene, legs, trim);
  addPockets(scene);
}

function addCushions(scene, material, railWidth) {
  const y = TABLE_TOP + .055;
  const x = TABLE_WIDTH / 2 - railWidth / 2 - .05;
  const z = TABLE_DEPTH / 2 - railWidth / 2 - .05;
  addBox(scene, .16, .18, TABLE_DEPTH - .55, material, [x, y, 0]);
  addBox(scene, .16, .18, TABLE_DEPTH - .55, material, [-x, y, 0]);
  addBox(scene, TABLE_WIDTH - .55, .18, .16, material, [0, y, z]);
  addBox(scene, TABLE_WIDTH - .55, .18, .16, material, [0, y, -z]);
}

function addTrim(scene, material, railHeight, railWidth) {
  const y = TABLE_TOP + railHeight - .018;
  addBox(scene, TABLE_WIDTH + .58, .035, .035, material,
    [0, y, TABLE_DEPTH / 2 + railWidth - .12], { castShadow: false });
  addBox(scene, TABLE_WIDTH + .58, .035, .035, material,
    [0, y, -TABLE_DEPTH / 2 - railWidth + .12], { castShadow: false });
  addBox(scene, .035, .035, TABLE_DEPTH + .2, material,
    [TABLE_WIDTH / 2 + railWidth - .12, y, 0], { castShadow: false });
  addBox(scene, .035, .035, TABLE_DEPTH + .2, material,
    [-TABLE_WIDTH / 2 - railWidth + .12, y, 0], { castShadow: false });
}

function addLegs(scene, wood, trim) {
  for (const x of [-5.55, 5.55]) {
    for (const z of [-3.1, 3.1]) {
      addBox(scene, .62, 1.42, .62, wood, [x, .16, z]);
      addBox(scene, .8, .11, .8, trim, [x, .08, z]);
    }
  }
}

function addPockets(scene) {
  const x = TABLE_WIDTH / 2 + .08;
  const z = TABLE_DEPTH / 2 + .08;
  [[-x, -z, .38], [x, -z, .38], [-x, z, .38], [x, z, .38],
    [-x, 0, .33], [x, 0, .33]].forEach(([px, pz, radius]) =>
    addPoolPocket(scene, px, pz, radius));
}
