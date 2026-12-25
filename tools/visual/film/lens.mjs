/**
 * Page side: the film in the camera. Exposures are added up in linear light on the GPU, then developed (halation,
 * chromatic softness at the edges, grade, vignette) and sent to node as raw RGBA, top row first. Self-contained.
 * `withoutMultisampling` turns the pipeline's multisampling off: the exposures, each a fraction of a pixel aside, smooth the edges.
 */
export function withoutMultisampling() {
  const gl = WebGL2RenderingContext.prototype;
  gl.renderbufferStorageMultisample = function (target, _samples, format, w, h) { this.renderbufferStorage(target, format, w, h); };
}

export function installLens() {
  const { ctx } = window.__game, gl = ctx.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight;
  if (!gl.getExtension('EXT_color_buffer_float')) throw new Error('no float targets');
  const VERT = '#version 300 es\nout vec2 uv; void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }';
  const HEAD = '#version 300 es\nprecision highp float; in vec2 uv; out vec4 o; uniform sampler2D tA, tB; uniform vec4 u, v;\n';
  const program = (body) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, HEAD + body]]) {
      const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p);
    return { p, u: gl.getUniformLocation(p, 'u'), v: gl.getUniformLocation(p, 'v'), a: gl.getUniformLocation(p, 'tA'), b: gl.getUniformLocation(p, 'tB') };
  };
  const ADD = program(`void main() { vec3 c = texelFetch(tA, ivec2(gl_FragCoord.xy), 0).rgb;
    o = vec4(mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)) * u.x, 1.0); }`);
  // The brightest only, at a quarter of the size.
  const BRIGHT = program(`void main() { vec2 d = u.xy; vec3 c = (texture(tA, uv - d).rgb + texture(tA, uv + d).rgb + texture(tA, uv + vec2(d.x, -d.y)).rgb + texture(tA, uv + vec2(-d.x, d.y)).rgb) * 0.25;
    o = vec4(c * smoothstep(0.55, 1.0, max(c.r, max(c.g, c.b))), 1.0); }`);
  const BLUR = program(`void main() { vec3 c = texture(tA, uv).rgb * 0.227;
    c += (texture(tA, uv + u.xy * 1.385).rgb + texture(tA, uv - u.xy * 1.385).rgb) * 0.316;
    c += (texture(tA, uv + u.xy * 3.231).rgb + texture(tA, uv - u.xy * 3.231).rgb) * 0.070; o = vec4(c, 1.0); }`);
  // u: pixel size, halation, vignette. v: gain, gamma, saturation.
  const DEVELOP = program(`void main() {
    vec2 at = vec2(uv.x, 1.0 - uv.y), d = at - 0.5; float r = length(d) * 1.4142;
    vec2 off = d * r * r * u.xy * 2.2;
    vec3 c = texture(tA, at).rgb, out_ = texture(tA, at + off).rgb, in_ = texture(tA, at - off).rgb;
    c.r = mix(c.r, out_.r, 0.75); c.b = mix(c.b, in_.b, 0.75);
    c += texture(tB, at).rgb * vec3(1.0, 0.42, 0.16) * u.z * max(1.0 - c, 0.0);
    c = pow(max(c * v.x, 0.0), vec3(1.0 / v.y));
    c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, v.z), 0.0);
    c *= 1.0 - u.w * smoothstep(0.35, 1.05, r);
    c = clamp(c, 0.0, 1.0);
    o = vec4(mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)), 1.0); }`);
  const target = (w, h, format) => {
    const t = gl.createTexture(), f = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h };
  };
  const shot = target(W, H, gl.RGB8), sum = target(W, H, gl.RGBA16F), qw = W >> 2, qh = H >> 2;
  const glow = [target(qw, qh, gl.RGBA16F), target(qw, qh, gl.RGBA16F)], print = target(W, H, gl.RGBA8), pixels = new Uint8Array(W * H * 4), vao = gl.createVertexArray();
  ctx.renderer.resetState();
  const ready = () => {
    for (const cap of [gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST, gl.BLEND, gl.DITHER]) gl.disable(cap);
    gl.colorMask(true, true, true, true); gl.bindVertexArray(vao);
    for (const unit of [1, 0]) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindSampler(unit, null); }
  };
  const draw = (prog, to, a, b, u = [0, 0, 0, 0], v = [0, 0, 0, 0]) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h); gl.useProgram(prog.p);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b ? b.t : null);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.t);
    gl.uniform1i(prog.a, 0); gl.uniform1i(prog.b, 1); gl.uniform4fv(prog.u, u); gl.uniform4fv(prog.v, v);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  window.__lens = {
    clear() { ready(); gl.bindFramebuffer(gl.FRAMEBUFFER, sum.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); ctx.renderer.resetState(); },
    /** Call straight after a render, while the canvas still holds it. */
    add(weight) {
      ready();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, shot.t); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, W, H);
      gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE);
      draw(ADD, sum, shot, null, [weight, 0, 0, 0]);
      ctx.renderer.resetState();
    },
    async develop({ gain = 1, gamma = 1, sat = 1 }) {
      ready();
      draw(BRIGHT, glow[0], sum, null, [1 / W, 1 / H, 0, 0]);
      for (const spread of [1, 2, 3.5]) {
        draw(BLUR, glow[1], glow[0], null, [(spread * W) / 1920 / qw, 0, 0, 0]);
        draw(BLUR, glow[0], glow[1], null, [0, (spread * W) / 1920 / qh, 0, 0]);
      }
      draw(DEVELOP, print, sum, glow[0], [1 / W, 1 / H, 0.32, 0.22], [gain, gamma, sat, 0]);
      gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      ctx.renderer.resetState();
      await fetch('/__frame', { method: 'POST', body: pixels });
    },
  };
}
