// PODM face rig: real jaw, eyelids that close over the eyeball (with the liner + lashes riding on lid bones),
// painted eyes (sclera / iris / pupil / catchlights), mouth interior, teeth, tongue, lips, blush.
import * as THREE from 'three';
import { PALETTE } from './look.js';
const V3 = THREE.Vector3;
const RIM = {"L": {"c": [0.04526, 1.0668, 0.07914], "R": 0.03434, "up": [[-0.01484, -0.01346, -0.01207, -0.01068, -0.0093, -0.00791, -0.00653, -0.00514, -0.00375, -0.00237, -0.00098, 0.00041, 0.00179, 0.00318, 0.00457, 0.00595, 0.00734, 0.00873, 0.01011, 0.0115, 0.01289, 0.01427, 0.01566, 0.01705, 0.01843, 0.01982, 0.0212, 0.02259, 0.02398, 0.02536, 0.02675, 0.02814], [-0.00789, -0.00335, 8e-05, 0.00251, 0.00451, 0.00622, 0.00762, 0.00878, 0.00975, 0.01055, 0.0112, 0.01168, 0.01201, 0.01226, 0.0125, 0.01273, 0.01291, 0.01301, 0.013, 0.01288, 0.01262, 0.01223, 0.01176, 0.01123, 0.0106, 0.00986, 0.00902, 0.00807, 0.00694, 0.00558, 0.00391, 0.00197], [0.03363, 0.03527, 0.03616, 0.03658, 0.03699, 0.03738, 0.03766, 0.03776, 0.03745, 0.03658, 0.0354, 0.03441, 0.03384, 0.03356, 0.03336, 0.03313, 0.03284, 0.03246, 0.03201, 0.03147, 0.03087, 0.03021, 0.0295, 0.02871, 0.0278, 0.02681, 0.02584, 0.02491, 0.02396, 0.0228, 0.02128, 0.01946]], "lo": [[-0.01445, -0.01308, -0.01171, -0.01033, -0.00896, -0.00759, -0.00621, -0.00484, -0.00347, -0.00209, -0.00072, 0.00065, 0.00203, 0.0034, 0.00477, 0.00615, 0.00752, 0.00889, 0.01026, 0.01164, 0.01301, 0.01438, 0.01576, 0.01713, 0.0185, 0.01988, 0.02125, 0.02262, 0.024, 0.02537, 0.02674, 0.02812], [-0.01131, -0.01224, -0.01307, -0.01373, -0.01425, -0.0147, -0.01513, -0.0155, -0.0158, -0.01605, -0.01627, -0.01645, -0.0165, -0.0164, -0.01621, -0.01598, -0.0157, -0.01533, -0.01484, -0.01424, -0.01358, -0.01291, -0.01223, -0.01151, -0.01069, -0.00978, -0.00884, -0.00785, -0.00665, -0.00486, -0.00197, 0.00196], [0.0336, 0.03409, 0.03449, 0.0347, 0.03474, 0.03473, 0.03472, 0.03473, 0.03474, 0.03473, 0.03457, 0.03399, 0.03301, 0.03217, 0.03175, 0.03144, 0.03098, 0.03038, 0.02976, 0.02921, 0.02873, 0.02826, 0.02774, 0.02718, 0.02659, 0.02597, 0.02531, 0.0247, 0.0243, 0.02369, 0.02208, 0.01946]]}, "R": {"c": [-0.04536, 1.0668, 0.07914], "R": 0.03434, "up": [[-0.01484, -0.01346, -0.01207, -0.01069, -0.0093, -0.00792, -0.00653, -0.00514, -0.00376, -0.00237, -0.00099, 0.0004, 0.00178, 0.00317, 0.00456, 0.00594, 0.00733, 0.00871, 0.0101, 0.01148, 0.01287, 0.01426, 0.01564, 0.01703, 0.01841, 0.0198, 0.02118, 0.02257, 0.02396, 0.02534, 0.02673, 0.02811], [-0.00789, -0.00335, 8e-05, 0.00251, 0.00451, 0.00622, 0.00762, 0.00878, 0.00975, 0.01055, 0.01119, 0.01168, 0.01201, 0.01226, 0.0125, 0.01273, 0.01291, 0.013, 0.01301, 0.01289, 0.01262, 0.01224, 0.01177, 0.01124, 0.01061, 0.00987, 0.00904, 0.0081, 0.00699, 0.00564, 0.00396, 0.00197], [0.03363, 0.03527, 0.03616, 0.03658, 0.03698, 0.03734, 0.03759, 0.03768, 0.03741, 0.03657, 0.0354, 0.03441, 0.03384, 0.03357, 0.03338, 0.03316, 0.03286, 0.03247, 0.03201, 0.03148, 0.03088, 0.03022, 0.02951, 0.02872, 0.02782, 0.02683, 0.02586, 0.02495, 0.02401, 0.02285, 0.02133, 0.01951]], "lo": [[-0.01392, -0.01256, -0.01121, -0.00985, -0.0085, -0.00714, -0.00579, -0.00443, -0.00308, -0.00172, -0.00036, 0.00099, 0.00235, 0.0037, 0.00506, 0.00641, 0.00777, 0.00912, 0.01048, 0.01183, 0.01319, 0.01454, 0.0159, 0.01725, 0.01861, 0.01996, 0.02132, 0.02267, 0.02403, 0.02538, 0.02674, 0.02809], [-0.0117, -0.01258, -0.01334, -0.01393, -0.01441, -0.01484, -0.01525, -0.01559, -0.01587, -0.01612, -0.01634, -0.0165, -0.01651, -0.01637, -0.01617, -0.01593, -0.01564, -0.01526, -0.01475, -0.01415, -0.01352, -0.01288, -0.01221, -0.0115, -0.01074, -0.00991, -0.00899, -0.00797, -0.00671, -0.00488, -0.00197, 0.00195], [0.03387, 0.03423, 0.0343, 0.03414, 0.03411, 0.0343, 0.03454, 0.03469, 0.03474, 0.03473, 0.03454, 0.03382, 0.03272, 0.03195, 0.03164, 0.03135, 0.03086, 0.03025, 0.02962, 0.02908, 0.02863, 0.02822, 0.02773, 0.02716, 0.02657, 0.02596, 0.02531, 0.02469, 0.02422, 0.02359, 0.02204, 0.0195]]}};
export const EXPR = {
  normal: { m: {}, jaw: 0, up: 0, lo: 0 },
  smile: { m: { mSmile: 2.1, bUp: .2 }, jaw: 0, up: 0, lo: .06 },
  joy: { m: { mSmile: 1, bUp: .6 }, jaw: .23, up: .46, lo: .36 },
  angry: { m: { mFrown: 2.4, bAngry: 1.5 }, jaw: .045, up: .22, lo: .1 },
  tired: { m: { mFrown: 3.4, bSad: 1.1 }, jaw: .05, up: .42, lo: .04, pant: 1 },
  sad: { m: { mFrown: 2.8, bSad: 1.5 }, jaw: 0, up: .24, lo: 0 },
};
const glArr = (a) => a.map((v) => v.toFixed(5)).join(',');
const IRIS = .41; // iris radius on the eyeball, radians
// cuter proportions, done in the vertex shader so every face part moves together:
// big round eyes, a smooth button nose and a round, full face
export const mouthU = { value: 1 }; // 1 = small closed mouth, 0 = natural width (open, laughing)
const WARP = `
uniform float smallK;
// the sculpted nostrils read as a dent at this size: rebuild the nose as one soft bump. x = weight, yzw = (dz/dx, dz/dy, z)
vec4 button(vec3 p) {
  float w = (1. - smoothstep(.72, 1., length(vec2(p.x / .0205, (p.y - 1.0285) / .0195)))) * smoothstep(.112, .12, p.z);
  float dy = p.y - 1.0275, s = dy > 0. ? .0118 : .0078, b = .0092 * exp(-p.x * p.x / (.0088 * .0088) - dy * dy / (s * s));
  return vec4(w, -32. * p.x - 2. * p.x / (.0088 * .0088) * b, -.14 - 2. * dy / (s * s) * b, .1315 + (1.047 - p.y) * .14 - 16. * p.x * p.x + b);
}
// a gentle nose bridge running up between the eyes. x = height, yz = slope
vec3 bridge(vec3 p) {
  float s = .0092, up = smoothstep(1.024, 1.042, p.y), dn = 1. - smoothstep(1.05, 1.088, p.y);
  float h = .0029 * up * dn * exp(-p.x * p.x / (s * s)) * smoothstep(.105, .12, p.z);
  return vec3(h, -2. * p.x / (s * s) * h, 0.);
}
vec3 cute(vec3 p) {
  float sg = p.x < 0. ? -1. : 1., front = smoothstep(.04, .07, p.z);
  vec2 e = vec2(p.x * sg - .0453, p.y - 1.0655);
  float w = (1. - smoothstep(.022, .05, length(e))) * front;
  vec4 bn = button(p); float br = bridge(p).x;
  float cheek = (1. - smoothstep(.0, .042, length(vec2(p.x * sg - .07, p.y - 1.012)))) * smoothstep(.02, .06, p.z);
  float jaw = (1. - smoothstep(.985, 1.045, p.y)) * smoothstep(.945, .972, p.y) * smoothstep(-.02, .05, p.z);
  float chin = (1. - smoothstep(.955, .995, p.y)) * smoothstep(.935, .95, p.y) * smoothstep(.05, .09, p.z);
  p.x += sg * (e.x * .2 + .003) * w; p.y += e.y * .42 * w;
  p.z = mix(p.z, bn.w, bn.x) + br;
  p.x *= 1. - .04 * smallK * (1. - smoothstep(.01, .024, abs(p.y - 1.))) * smoothstep(.09, .115, p.z) * (1. - smoothstep(.03, .06, abs(p.x))); // a small mouth
  p.x *= 1. - .05 * jaw;
  p.x += sg * .0045 * cheek; p.z += .003 * cheek;
  p.y += .007 * chin;
  return p;
}
vec3 lash(vec3 p) { // shorter, softer lashes: pull the tips back toward the eye opening
  float sg = p.x < 0. ? -1. : 1.; vec2 q = vec2(p.x * sg - .052, p.y - 1.0648), r = vec2(.0215, .0145);
  float d = length(q / r); if (d > 1.15) q *= (1.15 + (d - 1.15) * .55) / d;
  return vec3((q.x + .052) * sg, q.y + 1.0648, p.z);
}
vec3 brow(vec3 p) { // softly arched full brows that taper to the tail
  float x = abs(p.x) - .054, mid = 1.1187 - x * x * (x > 0. ? 9. : 3.6);
  p.y = mid + (p.y - mid) * mix(.92, .55, smoothstep(-.005, .036, x)) - .001;
  return p;
}
`;
// vBP = position in the un-warped bind pose (all the painted details use it); vert may move `bp` further
export function bindVarying(sh, bindM, vert = '') {
  sh.uniforms.smallK = mouthU; sh.uniforms.bindM = { value: bindM }; sh.uniforms.bindI = { value: bindM.clone().invert() };
  sh.vertexShader = 'varying vec3 vBP;\nuniform mat4 bindM, bindI;\n' + WARP + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  vBP = (bindM * vec4(position, 1.)).xyz;
  { vec3 bp = cute(vBP); ${vert} transformed = (bindI * vec4(bp, 1.)).xyz; }`);
  sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
  { vec3 q = (bindM * vec4(position, 1.)).xyz; vec4 bn = button(q); objectNormal = normalize(mix(normalize(objectNormal), normalize(mat3(bindI) * vec3(-bn.y, -bn.z, 1.)), bn.x));
    vec3 br = bridge(q); if (br.x > 0.) objectNormal = normalize(objectNormal - normalize(mat3(bindI) * vec3(1., 0., 0.)) * br.y); }`);
  sh.fragmentShader = 'varying vec3 vBP;\n' + sh.fragmentShader;
}
// soft glow around the silhouette, scaled by the ambient light that reaches her (so it dims with the scene); skin also keeps its shadows rosy
export function softGlow(sh, tint, k, skin = 0) {
  sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `{
    vec3 base = max(diffuseColor.rgb, vec3(.03)), W = vec3(.3, .59, .11);
    float shade = 1. - smoothstep(.35, 1.1, dot(totalDiffuse, W) / dot(base, W));
    outgoingLight *= mix(vec3(1.), vec3(1.07, .985, .94), shade * ${skin.toFixed(2)});
    float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.6);
    outgoingLight += fr * ${k.toFixed(3)} * vec3(${tint.map((v) => v.toFixed(3)).join(',')}) * reflectedLight.indirectDiffuse / base;
  }
  #include <opaque_fragment>`);
}
export function createFace(root) {
  root.updateMatrixWorld(true);
  const rootInv = root.matrixWorld.clone().invert();
  const BIND = new Map();   // model-space matrix of every mesh, captured NOW (the app moves/scales the character before shaders compile)
  root.traverse((o) => { if (o.isMesh) BIND.set(o, rootInv.clone().multiply(o.matrixWorld)); });
  const bindOf = (m) => BIND.get(m) || new THREE.Matrix4();
  const bones = {}, morphMeshes = [], U = {};
  let skinCol = new THREE.Color(0.95, 0.80, 0.71);
  root.traverse((o) => { if (o.isBone) bones[o.name] = o; if (o.isMesh && o.morphTargetDictionary) morphMeshes.push(o); });
  root.traverse((o) => { if (o.isMesh && /\| Body$/.test(o.material.name || '')) skinCol = o.material.color.clone(); });
  const eyeUniforms = {}, eyeBase = {}, gaze = { x: 0, y: 0 };
  function eyeMat(mesh, side) {
    const r = RIM[side], sg = side === 'L' ? 1 : -1, m = mesh.material = mesh.material.clone();
    m.color.set(0xffffff); m.roughness = .1; m.metalness = 0;
    const gz = new V3(sg * Math.sin(.14), -Math.sin(.035), 1).normalize();   // iris centred in the (outward-skewed) opening
    const base = gz.clone(); eyeBase[side] = base;
    const u = eyeUniforms[side] = { eC: { value: new V3(...r.c) }, eSg: { value: sg }, eUa: { value: 0 }, eLa: { value: 0 }, eF: { value: gz }, skinC: { value: skinCol.clone() } };
    m.onBeforeCompile = (sh) => {
      bindVarying(sh, bindOf(mesh)); Object.assign(sh.uniforms, u);
      const A = (n, a) => `const float ${n}[32] = float[32](${glArr(a)});\n`;
      sh.fragmentShader = 'uniform vec3 eC, eF, skinC; uniform float eSg, eUa, eLa;\n' + A('rUX', r.up[0]) + A('rUY', r.up[1]) + A('rUZ', r.up[2]) + A('rLX', r.lo[0]) + A('rLY', r.lo[1]) + A('rLZ', r.lo[2]) + `
float rimY(float X, bool upper) {
  float a = upper ? eUa : -eLa, ca = cos(a), sa = sin(a);
  float px = upper ? rUX[0] : rLX[0], py = upper ? rUY[0]*ca - rUZ[0]*sa : rLY[0]*ca - rLZ[0]*sa;
  if (X <= px) return py;
  for (int i = 1; i < 32; i++) {
    float x = upper ? rUX[i] : rLX[i], y = upper ? rUY[i]*ca - rUZ[i]*sa : rLY[i]*ca - rLZ[i]*sa;
    if (X <= x) return mix(py, y, (X - px) / max(x - px, 1e-6));
    px = x; py = y;
  }
  return py;
}
` + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  vec3 q = vBP - eC; vec3 d = normalize(q);
  vec3 eU = vec3(0., 1., 0.), eS = normalize(cross(eU, eF)); eU = cross(eF, eS);
  float eA = acos(clamp(dot(d, eF), -1., 1.)), eT = eA / ${IRIS.toFixed(3)}, eAng = atan(dot(d, eU), dot(d, eS));
  vec3 iris = mix(vec3(.17, .07, .028), vec3(.085, .036, .016), smoothstep(.55, 1., eT));
  iris = mix(iris, vec3(.33, .145, .055), .6 * smoothstep(.75, .2, eT) * (1. - smoothstep(.0, -.6, dot(d, eU))));  // lit lower half
  iris *= .9 + .1 * sin(eAng * 40.) * smoothstep(.3, .62, eT);
  iris = mix(iris, vec3(.06, .035, .02), smoothstep(.84, .99, eT));
  vec3 scl = vec3(.975, .965, .955);
  vec3 col = mix(iris, scl, smoothstep(.985, 1.035, eT));
  col = mix(vec3(.01), col, smoothstep(.54, .62, eT));
  vec3 h1 = normalize(eF + vec3(-.085, .165, 0.)), h2 = normalize(eF + vec3(.13, -.17, 0.));
  col = mix(col, vec3(1.), smoothstep(.9925, .9955, dot(d, h1)));
  col = mix(col, vec3(1.), .25 * smoothstep(.9968, .9985, dot(d, h2)));
  float X = eSg * q.x, Y = q.y, aa = fwidth(Y) * 1.2 + 1e-5;
  float yu = rimY(X, true) - .0008 * smoothstep(0., .08, eUa), yl = rimY(X, false) + .0005 * smoothstep(0., .08, eLa);
  float lid = max(smoothstep(yu - aa, yu + aa, Y) * step(.001, eUa), (1. - smoothstep(yl - aa, yl + aa, Y)) * step(.001, eLa));
  float corner = max(1. - smoothstep(rUX[0] + .0004, rUX[0] + .0022, X), smoothstep(rUX[31] - .0022, rUX[31] - .0004, X));
  lid = max(lid, corner * smoothstep(.25, .6, eUa + eLa));
  float sh = (1. - smoothstep(0., .0042, rimY(X, true) - Y)) * .42 + (1. - smoothstep(0., .002, Y - rimY(X, false))) * .12;
  col *= 1. - sh * (1. - lid);
  col = mix(col, skinC, lid);
  diffuseColor.rgb = col;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, .6, lid);');
    };
    m.needsUpdate = true;
  }
  const lidU = { value: 0 };
  function skinMat(mesh) {
    const m = mesh.material; m.side = THREE.FrontSide;
    m.onBeforeCompile = (sh) => {
      // the tank top reaches the shorts: the waist under it is painted as the same fabric, a hair thicker than skin
      bindVarying(sh, bindOf(mesh), 'if (abs(vBP.x) < .16) bp += normalize(mat3(bindM) * normal) * .0035 * smoothstep(.698, .712, vBP.y) * (1. - smoothstep(.76, .8, vBP.y));'); sh.uniforms.lidClose = lidU; sh.uniforms.topC = { value: new THREE.Color(PALETTE.top) };
      sh.fragmentShader = 'uniform float lidClose; uniform vec3 topC;\n' + sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  {
    vec2 e = vec2(abs(vBP.x) - .0453, vBP.y - 1.0668);
    float lidZone = (1. - smoothstep(.55, 1., length(e / vec2(.036, .03)))) * smoothstep(-.02, .004, e.y) * smoothstep(.04, .07, vBP.z);
    normal = normalize(mix(normal, vec3(0., .25, 1.), lidZone * smoothstep(.05, .8, lidClose) * .75));
  }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  {
    float sx = vBP.x / .036, seam = .9995 + .007 * min(sx * sx, 1.3);
    float up = smoothstep(.0068, .0012, vBP.y - seam) * step(0., vBP.y - seam + .0004);
    float dn = smoothstep(.0085, .0015, seam - vBP.y) * step(0., seam - vBP.y + .0004);
    float lip = max(up * .85, dn) * smoothstep(.034, .022, abs(vBP.x)) * smoothstep(.112, .124, vBP.z);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .25, .20), lip * .7);
    float bl = 0.;
    for (int s = 0; s < 2; s++) { vec2 cc = vec2(s == 0 ? .069 : -.069, 1.019); bl = max(bl, 1. - smoothstep(0., .038, length(vBP.xy - cc))); }
    bl *= smoothstep(.06, .09, vBP.z);
    float ax = abs(vBP.x), rosy = 0.;   // a little extra pink where skin is thin: nose, ears, fingertips, elbows, knees
    rosy = max(rosy, 1. * (1. - smoothstep(.004, .02, length(vBP.xy - vec2(0., 1.028)))) * smoothstep(.11, .13, vBP.z));
    rosy = max(rosy, .5 * smoothstep(.098, .118, ax) * smoothstep(.99, 1.01, vBP.y) * (1. - smoothstep(1.08, 1.1, vBP.y)));
    rosy = max(rosy, .5 * smoothstep(.5, .57, ax));
    rosy = max(rosy, .4 * (1. - smoothstep(.0, .045, abs(ax - .27))) * smoothstep(.0, -.04, vBP.z));
    rosy = max(rosy, .4 * (1. - smoothstep(.0, .05, abs(vBP.y - .36))) * smoothstep(.0, .05, vBP.z) * step(ax, .2));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .24, .17), max(bl * .62, rosy * .36));
    if (abs(vBP.x) < .16 && vBP.y > .64 && vBP.y < .8) diffuseColor.rgb = topC;
  }`);
      softGlow(sh, [1, .7, .52], .3, 1);
    };
    m.needsUpdate = true;
  }
  function insideMat(mesh) {
    const m = mesh.material; m.side = THREE.FrontSide; m.color.set(0xffffff); m.roughness = .65;
    m.onBeforeCompile = (sh) => {
      bindVarying(sh, bindOf(mesh));
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  diffuseColor.rgb = mix(vec3(.13, .025, .04), vec3(.62, .2, .25), smoothstep(.1, .128, vBP.z));`);
    };
    m.needsUpdate = true;
  }
  function teethMat(mesh, upper) {
    const m = mesh.material; m.color.set(0xffffff); m.roughness = .22; m.metalness = 0;
    m.onBeforeCompile = (sh) => {
      // a short even row: the side teeth stay behind the lip instead of poking out like fangs
      bindVarying(sh, bindOf(mesh), upper ? 'bp.x *= .8; bp.z -= .002; bp.y += 10. * bp.x * bp.x - .0075;' : 'bp.x *= .6; bp.z -= .006; bp.y -= .012;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  float f = abs(fract(vBP.x / .0056 + .5) - .5);
  vec3 tc = mix(vec3(.985, .975, .95), vec3(.8, .76, .74), smoothstep(.4, .5, f));
  tc *= mix(.72, 1., smoothstep(.108, .122, vBP.z));
  diffuseColor.rgb = tc;`);
    };
    m.customProgramCacheKey = () => 'podm-teeth' + upper;
    m.needsUpdate = true;
  }
  function tongueMat(mesh) {
    const m = mesh.material; m.color.set(0xffffff); m.roughness = .42;
    m.onBeforeCompile = (sh) => {
      bindVarying(sh, bindOf(mesh));
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  vec3 tg = mix(vec3(.5, .12, .17), vec3(.92, .42, .47), smoothstep(.085, .12, vBP.z));
  tg *= .82 - .2 * (1. - smoothstep(0., .0035, abs(vBP.x)));
  diffuseColor.rgb = tg;`);
    };
    m.needsUpdate = true;
  }
  const plain = (mesh, vert = '', glow = .12) => { const m = mesh.material; m.onBeforeCompile = (sh) => { bindVarying(sh, bindOf(mesh), vert); softGlow(sh, [1, .62, .4], glow); }; m.customProgramCacheKey = () => 'podm-face' + glow + vert; m.needsUpdate = true; };
  // fine painted strands. They follow the hair: round the arc of the ponytail, away from the parting on the fringe, toward the hair tie on the crown
  function hairMat(mesh) {
    const g = mesh.geometry, a = g.attributes.position, ix = g.index.array, n = a.count, par = new Uint32Array(n), seen = new Map();
    for (let i = 0; i < n; i++) par[i] = i;
    const top = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
    let low = 0; // the ponytail is the separate piece that hangs lowest
    for (let i = 0; i < n; i++) { const k = a.getX(i) + ',' + a.getY(i) + ',' + a.getZ(i); if (seen.has(k)) par[top(i)] = top(seen.get(k)); else seen.set(k, i); if (a.getY(i) < a.getY(low)) low = i; }
    for (let i = 0; i < ix.length; i += 3) { par[top(ix[i])] = top(ix[i + 1]); par[top(ix[i + 1])] = top(ix[i + 2]); }
    const tail = new Float32Array(n), r = top(low); for (let i = 0; i < n; i++) tail[i] = top(i) === r ? 1 : 0;
    g.setAttribute('aTail', new THREE.BufferAttribute(tail, 1));
    const m = mesh.material; m.onBeforeCompile = (sh) => {
      bindVarying(sh, bindOf(mesh), 'vTail = aTail;'); sh.vertexShader = 'attribute float aTail; varying float vTail;\n' + sh.vertexShader;
      sh.fragmentShader = `varying float vTail; float strandF;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.), f * f * (3. - 2. * f)); }
float strands(float q) { float w = fwidth(q); return (n1(q) - .5) * (1. - smoothstep(.3, 1., w)) + .7 * (n1(q * 2.7 + 9.) - .5) * (1. - smoothstep(.12, .45, w)); }
` + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  {
    vec2 c = vBP.xy - vec2(-.085, 1.2);
    float qt = (c.y > 0. ? -length(c) : c.x * (c.x < 0. ? 1. : -1.)) * 260. + vBP.z * 120.;
    vec2 f = vBP.xy - vec2(.052, 1.21), b = vec2(length(vBP.xy - vec2(-.03, 1.26)), vBP.z + .09);
    float front = smoothstep(.02, .06, vBP.z);
    float sf = strands(atan(f.y, f.x) * 26.), sb = strands(atan(b.y, b.x) * 30.);
    strandF = mix(mix(sb, sf, front), strands(qt), vTail);
    diffuseColor.rgb *= 1. + .32 * strandF;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.35, 1.22, 1.08), smoothstep(.05, .5, strandF) * .4);
  }`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = clamp(roughnessFactor - strandF * .18, .2, 1.);');
      softGlow(sh, [1, .62, .4], .1);
    };
    m.customProgramCacheKey = () => 'podm-hair'; m.needsUpdate = true;
  }
  const lineMat = (mesh, col, rough) => { const m = mesh.material; m.color.setRGB(...col); m.roughness = rough; m.metalness = 0; m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -2; plain(mesh, 'bp = cute(lash(vBP));'); };
  root.traverse((o) => {
    if (!o.isMesh) return; const n = o.material.name || '';
    if (/Eye_L/.test(n)) eyeMat(o, 'L'); else if (/Eye_R/.test(n)) eyeMat(o, 'R');
    else if (/Mouth_Part_3/.test(n)) teethMat(o, true); else if (/Mouth_Part_2/.test(n)) teethMat(o, false);
    else if (/Mouth_Part_1/.test(n)) tongueMat(o);
    else if (/MouthInside/.test(n)) insideMat(o);
    else if (/LinerLow/.test(n)) lineMat(o, [.17, .095, .075], .6);
    else if (/Liner/.test(n) || /Eyelashes/.test(n)) lineMat(o, [.05, .026, .018], .6);
    else if (/\| Body$/.test(n)) skinMat(o);
    else if (/Brow_/.test(n)) plain(o, 'bp = cute(brow(vBP));');
    else if (/Hair/.test(n)) hairMat(o);
  });
  // ---- bones: rotations about the head's lateral axis, measured in the parent (head) frame so any head pose works ----
  const rest = {}, axis = {};
  const RB = ['Jaw', 'LidUp_L', 'LidUp_R', 'LidLo_L', 'LidLo_R'];
  const rq = root.getWorldQuaternion(new THREE.Quaternion());
  for (const n of RB) { const b = bones[n]; if (!b) continue; rest[n] = b.quaternion.clone(); const pq = b.parent.getWorldQuaternion(new THREE.Quaternion()); axis[n] = new V3(1, 0, 0).applyQuaternion(rq).applyQuaternion(pq.invert()).normalize(); }
  const tq = new THREE.Quaternion();
  const rot = (n, a) => { const b = bones[n]; if (!b) return; b.quaternion.copy(tq.setFromAxisAngle(axis[n], a).multiply(rest[n])); };
  const cur = { m: {}, jaw: 0, up: 0, lo: 0 };
  let target = EXPR.smile, blinkT = 2, blinkPh = -1;
  const MK = ['mSmile', 'mFrown', 'bAngry', 'bSad', 'bUp'];
  return {
    ok: !!bones.Jaw && !!bones.LidUp_L,
    set(name) { target = EXPR[name] || EXPR.normal; },
    // eye direction in model space: x + = toward the character's left (screen right when she faces the camera), y + = up
    look(x, y) { gaze.x = x; gaze.y = y; for (const s of ['L', 'R']) { const u = eyeUniforms[s]; if (u) u.eF.value.set(eyeBase[s].x + x * .34, eyeBase[s].y + y * .22, eyeBase[s].z).normalize(); } },
    // dt: seconds; blink: allow automatic blinking; instant: jump straight to the target
    update(dt, t, { blink = true, instant = false } = {}) {
      const k = instant ? 1 : 1 - Math.exp(-dt * 10);
      for (const n of MK) cur.m[n] = (cur.m[n] || 0) + ((target.m[n] || 0) - (cur.m[n] || 0)) * k;
      cur.jaw += (target.jaw - cur.jaw) * k; cur.up += (target.up - cur.up) * k; cur.lo += (target.lo - cur.lo) * k;
      let bl = 0;
      if (blink && !instant) {
        blinkT -= dt;
        if (blinkT <= 0 && blinkPh < 0) { blinkPh = 0; blinkT = 2.2 + Math.random() * 3.2; }
        if (blinkPh >= 0) { blinkPh += dt / .16; bl = Math.sin(Math.min(blinkPh, 1) * Math.PI); if (blinkPh >= 1) blinkPh = -1; }
      }
      const up = Math.max(cur.up, bl * .84), lo = cur.lo + bl * .04;
      const jaw = cur.jaw + (target.pant ? .035 * (.5 + .5 * Math.sin(t * 5.5)) : 0);
      for (const m of morphMeshes) {
        const d = m.morphTargetDictionary, inf = m.morphTargetInfluences;
        for (const n in d) inf[d[n]] = cur.m[n] || 0;
      }
      mouthU.value = 1 - 1.6 * Math.min(1, jaw / .2); // opens into a wide happy smile
      rot('Jaw', jaw); rot('LidUp_L', up); rot('LidUp_R', up); rot('LidLo_L', -lo); rot('LidLo_R', -lo);
      for (const s of ['L', 'R']) { const u = eyeUniforms[s]; if (u) { u.eUa.value = up; u.eLa.value = lo; } }
      lidU.value = up;
    },
  };
}
