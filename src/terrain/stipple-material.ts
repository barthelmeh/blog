import * as THREE from 'three';

const vertexShader = /* glsl */ `
uniform float uReliefScale;
varying float vShade;

void main() {
  vShade = clamp(instanceMatrix[1][1] / uReliefScale, 0.0, 1.0);
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uInk;
uniform vec3 uPaper;
uniform float uDotPitch;
uniform float uDotRadius;
varying float vShade;

float bayer4(vec2 ip) {
  vec2 p = mod(floor(ip), 4.0);
  int i = int(p.x + p.y * 4.0);
  const float m[16] = float[16](
    0.0, 0.5, 0.125, 0.625,
    0.75, 0.25, 0.875, 0.375,
    0.1875, 0.6875, 0.0625, 0.5625,
    0.9375, 0.4375, 0.8125, 0.3125
  );
  return m[i];
}

void main() {
  vec2 stippleCoord = gl_FragCoord.xy / uDotPitch;
  vec2 stippleUv = fract(stippleCoord) - 0.5;
  float inDot = 1.0 - step(uDotRadius, length(stippleUv));
  float threshold = bayer4(floor(stippleCoord));

  float tone = pow(clamp(vShade, 0.0, 1.0), 0.92);
  float print = step(threshold, tone) * inDot;
  vec3 color = mix(uPaper, uInk, print);
  gl_FragColor = vec4(color, 1.0);
}
`;

export const STIPPLE_PALETTES = {
	'light-on-dark': { ink: 0xf0f0ec, paper: 0x121212 },
	'dark-on-light': { ink: 0x1a1a18, paper: 0xffffff },
} as const;

export type StipplePalette = keyof typeof STIPPLE_PALETTES;

export function createStippleMaterial({
	palette = 'dark-on-light',
	ink,
	paper,
	dotPitch = 4.5,
	dotRadius = 0.4,
	reliefScale = 0.35,
}: {
	palette?: StipplePalette;
	ink?: THREE.ColorRepresentation;
	paper?: THREE.ColorRepresentation;
	dotPitch?: number;
	dotRadius?: number;
	reliefScale?: number;
} = {}): THREE.ShaderMaterial {
	const colors = STIPPLE_PALETTES[palette];
	const uInk = ink instanceof THREE.Color ? ink.clone() : new THREE.Color(ink ?? colors.ink);
	const uPaper = paper instanceof THREE.Color ? paper.clone() : new THREE.Color(paper ?? colors.paper);
	return new THREE.ShaderMaterial({
		uniforms: {
			uInk: { value: uInk },
			uPaper: { value: uPaper },
			uDotPitch: { value: dotPitch },
			uDotRadius: { value: dotRadius },
			uReliefScale: { value: reliefScale },
		},
		vertexShader,
		fragmentShader,
		toneMapped: false,
	});
}
