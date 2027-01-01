/* Liquid glass for the header: a canvas-drawn displacement map feeds an SVG
   feDisplacementMap (one pass per colour channel), applied through
   backdrop-filter. Only Chromium renders url() backdrop filters; elsewhere the
   frosted CSS stays. No inline style attributes, so it runs under the CSP. */
'use strict';
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  /* The light on the header's lower edge follows the pointer. */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let frame = 0, x = 0.5;
    addEventListener('pointermove', event => {
      x = event.clientX / innerWidth;
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        header.style.setProperty('--lg-x', (x * 100).toFixed(1) + '%');
      });
    }, { passive: true });
  }

  /* The user agent, not userAgentData: some Chromium builds report no brands. */
  if (!/Chrome\//.test(navigator.userAgent) || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;

  const NS = 'http://www.w3.org/2000/svg';
  const BEZEL = 20, STRENGTH = 30, ABERRATION = [1, 0.86, 0.72];
  const node = (name, attributes, parent) => {
    const element = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    parent?.appendChild(element);
    return element;
  };

  const svg = node('svg', { 'aria-hidden': 'true', class: 'lg-defs' });
  const filter = node('filter', { id: 'lg-filter', filterUnits: 'userSpaceOnUse', x: 0, y: 0, 'color-interpolation-filters': 'sRGB' }, svg);
  const map = node('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'map' }, filter);
  ABERRATION.forEach((factor, channel) => {
    node('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', xChannelSelector: 'R', yChannelSelector: 'G', scale: STRENGTH * factor, result: 'd' + channel }, filter);
    /* Keep one colour channel plus alpha. */
    const values = Array.from({ length: 20 }, (_, i) => (i === channel * 6 || i === 18 ? 1 : 0)).join(' ');
    node('feColorMatrix', { in: 'd' + channel, values, result: 'c' + channel }, filter);
  });
  node('feBlend', { in: 'c0', in2: 'c1', mode: 'screen', result: 'rg' }, filter);
  node('feBlend', { in: 'rg', in2: 'c2', mode: 'screen' }, filter);
  document.body.appendChild(svg);

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  /* Red is x shift, green is y shift, 128 is neutral. Only the top and bottom
     edges bend, because the sides of a full-width bar are off screen. */
  function build() {
    const width = Math.round(header.offsetWidth), height = Math.round(header.offsetHeight);
    if (!width || !height) return;
    canvas.width = 1;
    canvas.height = height;
    const image = context.createImageData(1, height);
    for (let y = 0; y < height; y++) {
      const edge = Math.min(y, height - 1 - y);
      const magnitude = edge < BEZEL ? Math.pow(1 - edge / BEZEL, 2.2) : 0;
      image.data.set([128, 128 + (y < height / 2 ? 1 : -1) * magnitude * 127, 128, 255], y * 4);
    }
    context.putImageData(image, 0, 0);
    for (const element of [filter, map]) {
      element.setAttribute('width', width);
      element.setAttribute('height', height);
    }
    map.setAttribute('href', canvas.toDataURL());
    header.classList.add('lg-refract');
  }

  let timer;
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(build, 120); }).observe(header);
  build();
})();
