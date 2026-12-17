import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from './PortfolioContext';

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform float iTime;
  uniform vec3 iResolution;
  uniform float hue;
  uniform float hover;
  uniform float rot;
  uniform float hoverIntensity;
  uniform vec2 uPointer;
  uniform float uTouchPulse;
  uniform vec3 baseColor1;
  uniform vec3 baseColor2;
  uniform vec3 baseColor3;

  varying vec2 vUv;

  vec3 rgb2yiq(vec3 c) {
    float y = dot(c, vec3(0.299, 0.587, 0.114));
    float i = dot(c, vec3(0.596, -0.274, -0.322));
    float q = dot(c, vec3(0.211, -0.523, 0.312));
    return vec3(y, i, q);
  }

  vec3 yiq2rgb(vec3 c) {
    float r = c.x + 0.956 * c.y + 0.621 * c.z;
    float g = c.x - 0.272 * c.y - 0.647 * c.z;
    float b = c.x - 1.107 * c.y + 1.704 * c.z;
    return vec3(r, g, b);
  }

  vec3 adjustHue(vec3 color, float hueDeg) {
    float hueRad = hueDeg * 3.14159265 / 180.0;
    vec3 yiq = rgb2yiq(color);
    float cosA = cos(hueRad);
    float sinA = sin(hueRad);
    float i = yiq.y * cosA - yiq.z * sinA;
    float q = yiq.y * sinA + yiq.z * cosA;
    yiq.y = i;
    yiq.z = q;
    return yiq2rgb(yiq);
  }

  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
    p3 += dot(p3, p3.yxz + 19.19);
    return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
  }

  float snoise3(vec3 p) {
    const float K1 = 0.333333333;
    const float K2 = 0.166666667;
    vec3 i = floor(p + (p.x + p.y + p.z) * K1);
    vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
    vec3 e = step(vec3(0.0), d0 - d0.yzx);
    vec3 i1 = e * (1.0 - e.zxy);
    vec3 i2 = 1.0 - e.zxy * (1.0 - e);
    vec3 d1 = d0 - (i1 - K2);
    vec3 d2 = d0 - (i2 - K1);
    vec3 d3 = d0 - 0.5;
    vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
    vec4 n = h * h * h * h * vec4(
      dot(d0, hash33(i)),
      dot(d1, hash33(i + i1)),
      dot(d2, hash33(i + i2)),
      dot(d3, hash33(i + 1.0))
    );
    return dot(vec4(31.316), n);
  }

  vec4 extractAlpha(vec3 colorIn) {
    float a = max(max(colorIn.r, colorIn.g), colorIn.b);
    return vec4(colorIn.rgb / (a + 1e-5), a);
  }

  const float innerRadius = 0.6;
  const float noiseScale = 0.65;

  float light1(float intensity, float attenuation, float dist) {
    return intensity / (1.0 + dist * attenuation);
  }

  float light2(float intensity, float attenuation, float dist) {
    return intensity / (1.0 + dist * dist * attenuation);
  }

  vec4 draw(vec2 uv) {
    vec3 color1 = adjustHue(baseColor1, hue);
    vec3 color2 = adjustHue(baseColor2, hue);
    vec3 color3 = adjustHue(baseColor3, hue);

    float ang = atan(uv.y, uv.x);
    float len = length(uv);
    float invLen = len > 0.0 ? 1.0 / len : 0.0;

    float n0 = snoise3(vec3(uv * noiseScale, iTime * 0.5)) * 0.5 + 0.5;
    float r0 = mix(mix(innerRadius, 1.0, 0.4), mix(innerRadius, 1.0, 0.6), n0);
    float d0 = distance(uv, (r0 * invLen) * uv);
    float v0 = light1(1.0, 10.0, d0);
    v0 *= smoothstep(r0 * 1.05, r0, len);
    float cl = cos(ang + iTime * 2.0) * 0.5 + 0.5;

    float a = iTime * -1.0;
    vec2 orbitPos = vec2(cos(a), sin(a)) * r0;
    float dOrbit = distance(uv, orbitPos);
    float v1 = light2(1.5, 5.0, dOrbit);
    v1 *= light1(1.0, 50.0, d0);

    float pointerDist = distance(uv, uPointer);
    float touchGlow = light2(0.85 * (hover + uTouchPulse), 6.0, pointerDist) * smoothstep(1.05, 0.5, len);

    float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
    float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);

    vec3 col = mix(color1, color2, cl);
    col = mix(color3, col, v0);
    col = (col + v1 + touchGlow * color2) * v2 * v3;
    col = clamp(col, 0.0, 1.0);

    return extractAlpha(col);
  }

  vec4 mainImage(vec2 fragCoord) {
    vec2 center = iResolution.xy * 0.5;
    float size = min(iResolution.x, iResolution.y);
    vec2 uv = (fragCoord - center) / size * 2.0;

    float angle = rot;
    float s = sin(angle);
    float c = cos(angle);
    uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

    float wobbleStrength = hover * hoverIntensity + uTouchPulse * 0.12;
    uv.x += wobbleStrength * 0.1 * sin(uv.y * 10.0 + iTime * 1.4);
    uv.y += wobbleStrength * 0.1 * sin(uv.x * 10.0 + iTime * 1.4);

    return draw(uv);
  }

  void main() {
    vec2 fragCoord = vUv * iResolution.xy;
    vec4 col = mainImage(fragCoord);
    gl_FragColor = vec4(col.rgb * col.a, col.a);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function InteractiveOrb({ label, hint }) {
  const { theme } = usePortfolio();
  const containerRef = useRef(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  const themeColorsRef = useRef({
    c1: [0.13, 0.83, 0.93],
    c2: [0.85, 0.47, 0.14],
    c3: [0.14, 0.08, 0.24],
  });

  useEffect(() => {
    if (theme === 'light') {
      themeColorsRef.current = {
        c1: [0.02, 0.58, 0.86],
        c2: [0.22, 0.74, 0.97],
        c3: [0.25, 0.34, 0.82],
      };
    } else {
      themeColorsRef.current = {
        c1: [0.13, 0.83, 0.93],
        c2: [0.85, 0.47, 0.14],
        c3: [0.15, 0.09, 0.28],
      };
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const canvas = document.createElement('canvas');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'none';

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
    });

    if (!gl) {
      setWebglUnsupported(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglUnsupported(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglUnsupported(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglUnsupported(true);
      return;
    }

    container.appendChild(canvas);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'iTime');
    const uResolution = gl.getUniformLocation(program, 'iResolution');
    const uHue = gl.getUniformLocation(program, 'hue');
    const uHover = gl.getUniformLocation(program, 'hover');
    const uRot = gl.getUniformLocation(program, 'rot');
    const uHoverIntensity = gl.getUniformLocation(program, 'hoverIntensity');
    const uPointer = gl.getUniformLocation(program, 'uPointer');
    const uTouchPulse = gl.getUniformLocation(program, 'uTouchPulse');
    const uBase1 = gl.getUniformLocation(program, 'baseColor1');
    const uBase2 = gl.getUniformLocation(program, 'baseColor2');
    const uBase3 = gl.getUniformLocation(program, 'baseColor3');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 320;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    let targetHover = 0;
    let currentHover = 0;
    let currentRot = 0;
    let touchPulse = 0;
    let pointerX = 0.6;
    let pointerY = -0.6;
    let targetPointerX = 0.6;
    let targetPointerY = -0.6;

    const updatePointer = (clientX, clientY, isTouch = false) => {
      const rect = container.getBoundingClientRect();
      const size = Math.min(rect.width, rect.height);
      if (size <= 0) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const uvX = ((clientX - cx) / size) * 2.0;
      const uvY = -((clientY - cy) / size) * 2.0;

      targetPointerX = uvX;
      targetPointerY = uvY;

      const dist = Math.hypot(uvX, uvY);
      targetHover = dist < 1.05 ? 1 : 0;
      if (isTouch) {
        touchPulse = 1.0;
      }
    };

    const onPointerMove = (e) => {
      updatePointer(e.clientX, e.clientY, e.pointerType === 'touch');
    };

    const onPointerDown = (e) => {
      updatePointer(e.clientX, e.clientY, true);
      targetHover = 1;
      touchPulse = 1.25;
    };

    const onPointerLeave = () => {
      targetHover = 0;
    };

    const onTouchStart = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      updatePointer(touch.clientX, touch.clientY, true);
      targetHover = 1;
      touchPulse = 1.25;
    };

    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      updatePointer(touch.clientX, touch.clientY, true);
      targetHover = 1;
    };

    const onTouchEnd = () => {
      targetHover = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointercancel', onPointerLeave);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd);

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      const time = prefersReducedMotion ? 1.5 : now * 0.001;
      currentHover += (targetHover - currentHover) * 0.1;
      touchPulse *= 0.94;
      pointerX += (targetPointerX - pointerX) * 0.12;
      pointerY += (targetPointerY - pointerY) * 0.12;

      if (!prefersReducedMotion && currentHover > 0.2) {
        currentRot += dt * 0.35 * currentHover;
      }

      const { c1, c2, c3 } = themeColorsRef.current;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      gl.uniform1f(uTime, time);
      gl.uniform3f(
        uResolution,
        canvas.width,
        canvas.height,
        canvas.width / Math.max(1, canvas.height)
      );
      gl.uniform1f(uHue, 0.0);
      gl.uniform1f(uHover, prefersReducedMotion ? 0.0 : currentHover);
      gl.uniform1f(uRot, currentRot);
      gl.uniform1f(uHoverIntensity, 0.26);
      gl.uniform2f(uPointer, pointerX, pointerY);
      gl.uniform1f(uTouchPulse, prefersReducedMotion ? 0.0 : touchPulse);
      gl.uniform3f(uBase1, c1[0], c1[1], c1[2]);
      gl.uniform3f(uBase2, c2[0], c2[1], c2[2]);
      gl.uniform3f(uBase3, c3[0], c3[1], c3[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointercancel', onPointerLeave);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglUnsupported) {
    return (
      <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
        <div
          className="ambient-halo h-60 w-60 rounded-full p-[3px]"
          style={{
            background:
              'conic-gradient(from 0deg, #22d3ee, var(--primary), #f43f5e, #38bdf8, #22d3ee)',
          }}
        >
          <div className="h-full w-full rounded-full bg-background/90" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        role="img"
        aria-label={label}
        className="relative h-72 w-72 cursor-pointer select-none sm:h-96 sm:w-96"
      />
      <span className="mt-1 font-mono text-[11px] text-muted-foreground/80">
        {hint}
      </span>
    </div>
  );
}
