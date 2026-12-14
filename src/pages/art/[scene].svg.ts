import type { APIRoute } from 'astro';

const scenes = { ridges, orbits, strings };
export const getStaticPaths = () => Object.keys(scenes).map(scene => ({ params: { scene } }));

export const GET: APIRoute = ({ params }) => {
  const draw = scenes[params.scene as keyof typeof scenes];
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
    <style>
      @media (prefers-reduced-motion:no-preference) {
        .drift { animation: drift 4.8s ease-out both }
        @keyframes drift { from { transform: translate(-12px,6px); opacity:.55 } }
      }
    </style>
    <defs>
      <linearGradient id="edges">
        <stop stop-color="white" stop-opacity="0"/>
        <stop offset=".15" stop-color="white"/>
        <stop offset=".84" stop-color="white"/>
        <stop offset="1" stop-color="white" stop-opacity="0"/>
      </linearGradient>
      <mask id="fade"><path fill="url(#edges)" d="M0 0H500V300H0Z"/></mask>
    </defs>
    ${draw()}
  </svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
};

const { sin, cos, PI } = Math;
const repeat = (count: number, draw: (i: number) => string) => Array.from({ length: count }, (_, i) => draw(i)).join('');

function ridges() {
  // A stack of contours. Each peak recedes and drifts as the line approaches the shore.
  const peaks = [[108, 78, 52], [185, 86, 33], [306, 147, 56], [403, 79, 48]];
  const lines = repeat(48, i => {
    const t = i / 47;
    const path = repeat(251, j => {
      const x = j * 2;
      const u = x + 52 * t + 6 * sin(x / 36 + t * 8);
      const height = peaks.reduce((sum, [center, h, w]) =>
        sum + h * Math.exp(-(((u - center) / w) ** 2) / 2), 0);
      const texture = 7 * sin(u / 14 + 5 * t) + 3 * sin(x / 5 + 9 * t) + 1.6 * sin(x / 2 + 10 * t);
      const y = 213 + t * 54 - (height + texture) * (1 - t) ** 1.65
        - 33 * sin(x / 52 - 6 * t) * sin(PI * t);
      return (j ? ' ' : 'M') + x + ',' + y.toFixed(1);
    });
    return `<path d="${path}V275H0Z" fill="white" stroke="hsl(${216 + i / 5},65%,${58 - 32 * t}%)" stroke-width="1.1"/>`;
  });
  return `<circle cx="162" cy="83" r="24" fill="#ed7049"/>
    <g class="drift" fill="none" stroke="#233e70" stroke-width="1.6" stroke-linecap="round">
      <path d="M392 47q6 -1 10 4q2 -6 9 -8m7 -15q4 0 7 3q2 -4 6 -5m-9 36q4 -1 7 2q1 -4 6 -6"/>
    </g>
    <g mask="url(#fade)">${lines}<path fill="white" d="M0 269H500V300H0Z"/></g>`;
}

function orbits() {
  const ellipses = repeat(42, i => `<ellipse rx="178" ry="${35 + i * 1.5}"
    transform="rotate(${i * 1.2 - 36})" stroke-opacity="${0.35 + i / 80}"/>`);
  return `<g transform="translate(250 150)">
    <g class="drift" fill="none" stroke="#2254ac">${ellipses}</g>
    <circle r="10" fill="#ed7049"/>
  </g>`;
}

function strings() {
  const waves = repeat(38, i => {
    const path = repeat(126, j => {
      const x = j * 4;
      const phase = (i - 19) / 19;
      const y = 150 + phase * 25 + (90 * sin(x / 41 + phase * 1.9) + 19 * cos(x / 17 + phase)) * sin(x * PI / 500);
      return (j ? ' ' : 'M') + x + ',' + y.toFixed(1);
    });
    return `<path d="${path}" stroke="${i === 19 ? '#ed7049' : '#2354a5'}" stroke-width="${i === 19 ? 2.4 : 1}"/>`;
  });
  return `<g mask="url(#fade)"><g class="drift" fill="none">${waves}</g></g>`;
}
