// Shaders GLSL de l'écran du robot : le visage d'Aminata avec un effet « écran de robot »
// (lignes de balayage, reflet qui passe, petit bug visuel quand on clique).

export const ecranVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const ecranFragment = /* glsl */ `
  uniform sampler2D uVisage;
  uniform float uTemps;
  uniform float uParle;
  uniform float uGlitch;
  uniform vec3 uBord;
  uniform vec2 uTaille;
  varying vec2 vUv;

  // distance à un rectangle aux coins arrondis
  float rectArrondi(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  float hasard(float x) { return fract(sin(x) * 43758.5453); }

  void main() {
    vec2 uv = vUv;
    float bande = step(0.9, hasard(floor(uv.y * 16.0) + floor(uTemps * 12.0)));
    uv.x += bande * uGlitch * 0.06;

    // la photo est carrée : on la recadre pour remplir l'écran
    vec2 t = vec2(uv.x, (uv.y - 0.5) * (uTaille.y / uTaille.x) + 0.52);
    float decalage = 0.003 + uGlitch * 0.025;
    vec3 c;
    c.r = texture2D(uVisage, t + vec2(decalage, 0.0)).r;
    c.g = texture2D(uVisage, t).g;
    c.b = texture2D(uVisage, t - vec2(decalage, 0.0)).b;

    c = mix(c, c * vec3(1.08, 0.97, 0.88), 0.5);
    c *= 0.95 + 0.05 * sin(vUv.y * 260.0 - uTemps * 5.0);
    c += exp(-pow((fract(uTemps * 0.16) * 1.4 - 0.2 - vUv.y) * 12.0, 2.0)) * 0.10;
    c += uParle * 0.06 * vec3(1.0, 0.45, 0.15);

    vec2 p = (vUv - 0.5) * uTaille;
    float d = rectArrondi(p, uTaille * 0.5, 0.12);
    float alpha = 1.0 - smoothstep(-0.006, 0.0, d);
    c = mix(c, uBord, smoothstep(-0.045, 0.0, d) * 0.9);

    gl_FragColor = vec4(c, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
