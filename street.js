/* The street: the poster board with the newest post (scene/board.py), then the shops (scene/street.py). You walk as you swipe:
   each shop is a real 3D picture with depth, and its lights come up as you arrive.
   Frame: 390 x 470 px per shop. x = where you stand, 0 (the first shop) to N (the last). There is room for six;
   `cells` says which are open, in order. Each has its own small files, st<cell>_*, so the board is there first and the rest follow. */
const Street = (() => {
  const TW = 462, TH = 470, PX = 390, HOR = 292, FOC = 390 / 4.4 * 7, P = 4.4, REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gl, cv, pr, ready = false, visible = false, raf = 0, last = 0, dirty = true, vw = 390, vh = 470, S = 1, dpr = 2, slow = 0, slowN = 0;
  const st = { x: 0, day: 0, night: 1, k: 1, fadeIn: 1 }, to = { ...st }, on = new Float32Array(6), cells = new Float32Array(6), seen = new Float32Array(6), seenTo = new Float32Array(6); let hook = null, all = Promise.resolve(), N = 5, bg = [.016, .07, .17], glowNow = 1;
  const VS = "attribute vec2 a;varying vec2 v;uniform vec2 uR;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5)*uR;gl_Position=vec4(a,0.,1.);}";
  const FS = `precision highp float;varying vec2 v;uniform sampler2D tA,tG,tB,tD;uniform float uX,uH,uOff,uDip,uN;uniform float uOn[6],uC[6],uIn[6];uniform vec3 uSky,uSun,uMoo,uBg;uniform float uGlow;
vec3 tone(vec3 x){x=max(x,0.);return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 at(float i,vec2 t){vec2 c=vec2(mod(i,3.),floor(i/3.));return (c*vec2(${TW}.,${TH}.)+clamp(t,vec2(.8),vec2(${TW}.,${TH}.)-.8))/vec2(${3 * TW}.,${2 * TH}.);}
float inv(float i,vec2 t){return mix(1./9.4,1./4.9,texture2D(tD,at(i,t)).r);}
float wt(float i){for(int k=0;k<6;k++)if(float(k)==i)return uOn[k];return .16;}
float cell(float i){for(int k=0;k<6;k++)if(float(k)==i)return uC[k];return 0.;}
float here(float i){for(int k=0;k<6;k++)if(float(k)==i)return uIn[k];return 0.;}
void main(){
 vec2 p=vec2(v.x-uOff,v.y+${TH}.-uH);if(p.y<0.){p.y=-p.y;}
 float X=uX+(p.x-195.)/${PX}.,i=clamp(floor(X+.5),0.,uN),f=X-i,o=cell(i),m=(uX-i)*${P.toFixed(3)},bx=${TW / 2}.+p.x-195.;
 /* look along the line of sight, near to far, until it meets something. A ray that slips behind an object goes on to the
    wall at the back; where the picture never saw that wall, the last bit seen beside the object fills in. */
 float t=bx;if(abs(m)>.004){float F=${FOC.toFixed(3)}*m,q0=1./5.3,dq=(q0-1./9.4)/40.,q=q0,qf=q0,a,b;bool hit=false;
  for(int k=0;k<41;k++){q=q0-dq*float(k);float s=inv(o,vec2(bx+F*q,p.y)),e=s-q;if(e<0.)qf=q;else if(e<dq*1.5&&s-inv(o,vec2(bx+F*s,p.y))<dq*1.3){hit=true;q=s;break;}}
  if(!hit){a=qf;b=qf-dq;for(int k=0;k<4;k++){q=(a+b)*.5;if(inv(o,vec2(bx+F*q,p.y))<q)a=q;else b=q;}q=a;}
  t=bx+F*q;}
 vec2 uv=at(o,vec2(t,p.y));vec3 A=pow(texture2D(tA,uv).rgb,vec3(2.2)),G=texture2D(tG,uv).rgb,B=texture2D(tB,uv).rgb;G*=G*9.;B*=B*vec3(1.4,1.6,1.6);
 float j=clamp(i+sign(f),0.,uN),w=mix(wt(i),wt(j),smoothstep(.40,.5,abs(f))*.5);
 vec3 c=A*(B.r*uSky+B.g*uSun+B.b*uMoo+G*uGlow*w);c=mix(uBg*.6,tone(c*uDip),here(i));
 c=mix(c,uBg,smoothstep(${TH - 62}.,${TH - 3}.,p.y));c=mix(c,uBg,(1.-smoothstep(4.,66.,v.y))*.62);c+=(h1(v)-.5)/170.;gl_FragColor=vec4(c,1.);}`;
  const image = async (src, tick) => { const r = await fetch(src); if (!r.ok) throw Error(src + " " + r.status); const b = await r.blob(), u = URL.createObjectURL(b); tick && tick(b.size); return new Promise((ok, no) => { const i = new Image; i.onload = () => { ok(i); URL.revokeObjectURL(u) }; i.onerror = no; i.src = u }) };
  async function init(canvas, open, url) {
    cv = canvas; N = open.length - 1; cells.set(open); gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!gl) throw Error("no webgl");
    const names = { tA: "a.jpg", tG: "g.jpg", tB: "b.jpg", tD: "d.png" }, get = c => Promise.all(Object.values(names).map(n => image(url(`st${c}_${n}`)))), first = await get(open[0]);
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o) } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); gl.useProgram(p);
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x) } pr = { p, u };
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); Object.keys(names).forEach((k, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); const c = k === "tD" ? gl.LUMINANCE : gl.RGB; gl.texImage2D(gl.TEXTURE_2D, 0, c, 3 * first[i].naturalWidth, 2 * first[i].naturalHeight, 0, c, gl.UNSIGNED_BYTE, null); const f = k === "tD" ? gl.NEAREST : gl.LINEAR; for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(u[k], i) }); gl.uniform1f(u.uN, N); gl.uniform1fv(u.uC, cells);
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); 
    const put = (c, im) => { im.forEach((m, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.texSubImage2D(gl.TEXTURE_2D, 0, c % 3 * m.naturalWidth, Math.floor(c / 3) * m.naturalHeight, i === 3 ? gl.LUMINANCE : gl.RGB, gl.UNSIGNED_BYTE, m) }); seenTo[open.indexOf(c)] = 1; wake() };
    ready = true; size(); put(open[0], first); all = Promise.all(open.slice(1).map(c => get(c).then(m => put(c, m)).catch(e => console.warn("shop", c, e.message))));
  }
  function size() { if (!cv) return; const r = cv.getBoundingClientRect(); vw = r.width || 390; vh = r.height || 470; S = Math.max(vw / PX, vh / TH); dpr = Math.min(devicePixelRatio || 1, slow > 1 ? 1.3 : slow ? 1.8 : 2.6); const w = Math.round(vw * dpr), h = Math.round(vh * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h } dirty = true; wake() }
  function frame(ts) {
    raf = 0; if (!ready || !visible) return; const gap = ts - last, dt = Math.min(.05, Math.max(.001, gap / 1000)); last = ts; let mv = dirty; dirty = false;
    for (const k in st) { const d = to[k] - st[k]; if (Math.abs(d) > .0005) { st[k] += d * (REDUCED || k === "x" ? 1 : 1 - Math.exp(-dt * 6)); mv = true } }
    for (let i = 0; i < 6; i++) { const z = seenTo[i] - seen[i]; if (z > .002) { seen[i] += z * (REDUCED ? 1 : 1 - Math.exp(-dt * 4)); mv = true } const a = Math.max(0, 1 - Math.abs(st.x - i) * 1.55), g = (.15 + .85 * a * a * (3 - 2 * a)) * st.fadeIn, d = g - on[i]; if (Math.abs(d) > .002) { on[i] += d * (REDUCED ? 1 : 1 - Math.exp(-dt * (d > 0 ? 5.5 : 9))); mv = true } }
    if (mv) { draw(); if (gap > 42 && gap < 400) { if (++slowN > 20 && slow < 2) { slow++; slowN = 0; size(); draw() } } else if (slowN > 0) slowN -= .25 } if (mv) raf = requestAnimationFrame(frame);
  }
  function draw() {
    const u = pr.u, n = 1 - st.day, k = st.k; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.uR, vw / S, vh / S); gl.uniform1f(u.uH, vh / S); gl.uniform1f(u.uOff, (vw / S - PX) / 2); gl.uniform1f(u.uX, st.x); gl.uniform1fv(u.uOn, on); gl.uniform1fv(u.uIn, seen); gl.uniform1f(u.uDip, 1.12); gl.uniform1f(u.uGlow, (.62 * n + .20 * st.day) * glowNow);
    gl.uniform3fv(u.uSky, [.030 + .012 * k, .060 + .024 * k, .150 + .04 * k].map((v, i) => v * n * 1.3 + [.78, .88, 1.05][i] * st.day)); gl.uniform3fv(u.uSun, [1.5, 1.25, .92].map(v => v * st.day)); gl.uniform3fv(u.uMoo, [.07, .11, .20].map(v => v * k * n)); gl.uniform3fv(u.uBg, bg); gl.drawArrays(gl.TRIANGLES, 0, 3); hook && hook(st.x, on[0], st.day);
  }
  function wake() { if (!raf && ready && visible) { last = performance.now() - 16; raf = requestAnimationFrame(frame) } dirty = true }
  return { init, size, wake, follow: f => { hook = f }, rest: () => all, at: x => { to.x = st.x = Math.min(N, Math.max(0, x)); if (!ready || !visible) hook && hook(st.x, 1, to.day); wake() }, day: d => { to.day = d; wake() }, moon: k => { to.k = k; wake() }, ground: c => { bg = c; wake() }, snap: () => { Object.assign(st, to); wake() }, show: v => { visible = v; if (v) { on.fill(0); wake() } }, still: () => { on.forEach((_, i) => { const a = Math.max(0, 1 - Math.abs(st.x - i) * 1.55); on[i] = .15 + .85 * a * a * (3 - 2 * a) }); seen.set(seenTo); Object.assign(st, to); draw() }, isReady: () => ready };
})();
