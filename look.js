// PODM character styling: warm peach skin, chestnut hair, cream tank top, charcoal shorts with gold piping,
// cream socks with two gold stripes, cream/black/gold trainers. Colours only + small shader paint, so the .glb stays untouched.
import * as THREE from 'three';
import { bindVarying, softGlow } from './face.js';
export const PALETTE = {
  skin: '#f4a986', hair: '#63371f', brow: '#4a2515', lash: '#2a1510',
  top: '#ecd9c0', shorts: '#2d2a29', gold: '#d9a441', sock: '#f0e2cf', shoe: '#eedfcb', sole: '#1f1c1b',
};
const lin = (hex) => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const paint = (o, bind, body, vert = '') => {
  const m = o.material = o.material.clone();
  m.onBeforeCompile = (sh) => {
    bindVarying(sh, bind, vert); softGlow(sh, [1, .84, .7], .14);
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${body}`);
  };
  m.customProgramCacheKey = () => 'podm-' + o.material.name; // same function text, different paint: keep the programs apart
};
export function applyLook(root) { // call before createFace: the eyelids copy the skin colour
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), P = PALETTE;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const n = o.material.name || '', m = o.material, bind = inv.clone().multiply(o.matrixWorld);
    if (/\| Body$/.test(n)) { m.color.set(P.skin); m.roughness = .6; }
    else if (/Hair/.test(n)) { m.color.set(P.hair); m.roughness = .42; }
    else if (/Brow_/.test(n)) { m.color.set(P.brow); m.roughness = .8; }
    else if (/Gold/.test(n)) { m.color.set(P.gold); m.metalness = .35; m.roughness = .42; }
    else if (/Shorts/.test(n)) { m.color.set(P.shorts); m.roughness = .8; paint(o, bind, ''); }
    else if (/\| Top/.test(n)) { m.color.set(P.top); m.roughness = .85;
      paint(o, bind, '', 'bp.xz -= normalize(bp.xz - vec2(0., .04)) * .007 * (1. - smoothstep(.742, .775, vBP.y));'); } // tuck the cropped hem into the painted waist (face.js), so the two read as one tank top
    else if (/Socks/.test(n)) { m.color.set(P.sock); m.roughness = .9;
      paint(o, bind, `  { float a = fwidth(vBP.y) + 1e-5, d = min(abs(vBP.y - .208), abs(vBP.y - .189));
    diffuseColor.rgb = mix(${lin(P.gold)}, diffuseColor.rgb, smoothstep(.0038 - a, .0038 + a, d)); }`); }
    else if (/Shoes/.test(n)) { m.color.set(P.shoe); m.roughness = .6;
      paint(o, bind, `  { float a = fwidth(vBP.y) + 1e-5, b = fwidth(vBP.z) + 1e-5;
    float side = smoothstep(.028, .034, vBP.y) * (1. - smoothstep(.074, .08, vBP.y + vBP.z * .25)) * smoothstep(-.045 - b, -.045 + b, vBP.z + vBP.y * .4) * (1. - smoothstep(.05 - b, .05 + b, vBP.z + vBP.y * .5));
    diffuseColor.rgb = mix(diffuseColor.rgb, ${lin(P.sole)}, side);
    diffuseColor.rgb = mix(${lin(P.sole)}, diffuseColor.rgb, smoothstep(.010 - a, .010 + a, vBP.y)); }`); }
  });
}
