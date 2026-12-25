/* The lane. Every light in it was ray traced on its own (scene/bake.py); this file mixes them live:
   the sky of the hour, the real moon, the shops, and 30 lanterns, one for each night. In Sha'ban small green
   lights hang on the strings, as a shrine is lit for a birth, and the lanterns of the birth nights burn green.
   Coordinates are "frame pixels": 390 x 560, the picture as designed for a phone. */
const Scene = (() => {
  const FW = 390, FH = 560, PAD = 12, VPX = 195, HOR = 400, FOC = 950, EYE = 1.7, HALF = 3;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gl, cv, P1, P2, buf2, tex = {}, meta, ready = false, raf = 0, last = 0, t0 = performance.now(), dirty = true, vw = 390, vh = 560, S = 1, dpr = 2, visible = true, slow = 0;

  /* what the scene is showing now (cur) and where it is heading (to) */
  const st = { sky: 0, day: 0, dusk: 0, glow: 1, moonA: 1, dolly: 0, up: 0, ex: 1, fade: 560 }, to = { ...st }, RATE = { sky: 2, day: 2, dusk: 2, glow: 1.6, moonA: 2.5, dolly: 7, up: 5.2, ex: 3, fade: 5.2 };
  const lit = new Float32Array(30), want = new Float32Array(30), flare = new Float32Array(30), gem = new Float32Array(30), gemTo = new Float32Array(30), gar = new Float32Array(5), G = []; let garTo = 0;           // lantern light, target light, short flares, which lanterns are green, the green lights string by string
  let phase = { k: 1, dir: [0, 0, 1], rot: 0 }, tonight = -1, bg = [0.016, 0.07, 0.17], south = true, grid = null, follow = null, hung = 30;             // hung = nights in this month, so a month of 29 has 29 lanterns

  const VS = "attribute vec2 a;varying vec2 v;uniform vec2 uR;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5)*uR;gl_Position=vec4(a,0.,1.);}";
  const TONE = "vec3 tone(vec3 x){x=max(x,0.);return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}";
  const FS = `precision highp float;varying vec2 v;
uniform sampler2D tA,tB,tG,tL,tM,tS,tO;uniform vec3 uL[10],uE[10];uniform vec3 uSky,uSun,uMoo,uTop,uHor,uBg,uDir;uniform float uGlow,uDz,uDx,uTilt,uT,uNight,uDay,uK,uMA,uEx,uFade,uRot,uH;uniform vec3 uM;
${TONE}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 U(vec2 p){return clamp((p+${PAD}.)/vec2(${FW + 2 * PAD}.,${FH + 2 * PAD}.),.0015,.9985);}
void main(){if(v.y>uFade){gl_FragColor=vec4(uBg,1.);return;}
 vec2 p=v,vp=vec2(${VPX}.,${HOR}.);
 /* sky, stars, moon */
 float up=clamp((${HOR}.-p.y+uTilt)/${HOR}.,0.,1.);vec3 c=mix(uHor,uTop,pow(up,.72));
 vec2 q=p+vec2(0.,-uTilt*.16);vec2 g=floor(q/11.),f=fract(q/11.);float r=h1(g);
 if(r>.80){vec2 o=vec2(h1(g+3.1),h1(g+7.7))*.7+.15;float d=length(f-o)*11.,b=h1(g+1.7);float s=smoothstep(.95*(.5+b*.7),0.,d)*(.25+.75*b*b)*(.72+.28*sin(uT*(.7+b*1.7)+r*40.));c+=vec3(.80,.88,1.)*s*uNight*(1.-.62*uK*uMA)*smoothstep(.12,.55,up)*1.1;}
 vec2 m=(p-uM.xy)/uM.z;float R=length(m);
 c+=vec3(.40,.54,.86)*uK*uMA*uNight*(.17*exp(-max(R-1.,0.)*1.05)+.10*exp(-max(R-1.,0.)*.28));
 if(R<1.03){vec3 n=vec3(m.x,-m.y,sqrt(max(0.,1.-R*R)));float l=smoothstep(-.05,.20,dot(n,uDir));float a=smoothstep(1.02,.985,R)*uMA;
  float cs=cos(uRot),sn=sin(uRot);vec3 t=texture2D(tO,(mat2(cs,sn,-sn,cs)*m)*.5+.5).rgb;t*=t;
  vec3 night=c*(1.-l)+t*vec3(1.,.985,.94)*(l*1.55+.018),dayc=c+t*l*vec3(.55,.58,.62);c=mix(c,mix(night,dayc,uDay),a*mix(1.,l,uDay));}
 /* the shrine, about 75 m away */
 vec2 s=vp+(p-vec2(0.,uTilt)-vp)*(1.-uDz/75.);s=(s-vec2(90.,214.))/vec2(210.,212.);
 if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){float y=clamp(s.y,.004,.996);vec3 n=texture2D(tS,vec2(s.x,y/3.)).rgb,d=texture2D(tS,vec2(s.x,(y+1.)/3.)).rgb;float a=texture2D(tS,vec2(s.x,(y+2.)/3.)).g;c=c*(1.-a)+(n*n*(1.-uDay)*(.55+.45*uGlow)+d*d*uDay*.95)*3.2;}
 /* the lane: walk the ray to the right depth, then add up the lights */
 vec2 b=p-vec2(0.,uTilt),w=b;float z=.3;
 for(int i=0;i<4;i++){z=texture2D(tM,U(w)).b;w=vp+(b-vp)*(1.-uDz*z/9.)-vec2(uDx*${FOC}.*z/9.,0.);}
 vec2 uv=U(w);float cov=texture2D(tM,uv).g;
 if(cov>.004){vec3 A=pow(texture2D(tA,uv).rgb,vec3(2.2)),B=texture2D(tB,uv).rgb,g2=texture2D(tG,uv).rgb;B*=B*vec3(1.4,1.6,2.4);g2*=g2*9.;
  vec3 L=B.r*uSky+B.g*uSun+B.b*uMoo+g2*uGlow;float e=0.,e2=0.;vec2 tu=vec2(clamp(uv.x,.004,.996),clamp(uv.y,.003,.997));
  for(int i=0;i<10;i++){float k=float(i);float row=floor(k/5.);vec3 t=texture2D(tL,vec2((k-row*5.+tu.x)/5.,(row+tu.y)/2.)).rgb;t*=t;e+=dot(t,uL[i]);e2+=dot(t,uE[i]);}
  L+=e*6.*vec3(1.,.545,.195)+e2*6.*vec3(.05,.80,.36);vec3 lane=A*L;lane=mix(lane,mix(uHor,uTop,.25)*.8+vec3(.10,.05,.015)*uGlow*uNight,(1.-z)*.10);
  /* above the picture the walls carry on up, out of the light */
  float hi=1.-exp(min(w.y+4.,0.)/62.);lane=mix(lane,mix(uHor,uTop,.7)*(.34*uNight+.80*uDay),hi);c=c*(1.-cov)+lane*cov;}
 c=tone(c*uEx);c=mix(c,uBg,smoothstep(uFade-128.,uFade-6.,p.y));c+=(h1(v+uT)-.5)/160.;gl_FragColor=vec4(c,1.);}`;
  const VS2 = "attribute vec2 a;attribute vec4 u;attribute vec4 c;varying vec4 q,k;uniform vec2 uR;void main(){q=u;k=c;gl_Position=vec4(a.x/uR.x*2.-1.,1.-a.y/uR.y*2.,0.,1.);}";
  const FS2 = `precision highp float;varying vec4 q,k;uniform sampler2D tF;uniform vec3 uAmb;uniform float uEx;${TONE}
void main(){
 if(q.w<.5){float a=k.a;gl_FragColor=vec4(tone(k.rgb*uAmb*uEx)*a,a);}                                   /* cable */
 else if(q.w<1.5){float a=texture2D(tF,vec2((q.x+2.)/3.,q.y)).g;vec3 o=texture2D(tF,vec2(q.x/3.,q.y)).rgb,l=texture2D(tF,vec2((q.x+1.)/3.,q.y)).rgb;float w=k.r;
  l*=l*8.;float Y=dot(l,vec3(.30,.56,.14));l=mix(l,Y*vec3(.08,1.05,.46)+max(Y-.9,0.)*vec3(.60,.25,.45),k.b);vec3 c=o*o*8.*uAmb*(1.-w*.75)+l*w*k.g;a=smoothstep(.06,.62,a);gl_FragColor=vec4(tone(c*uEx)*a*k.a,a*k.a);}       /* lantern: dark side + lit side */
 else{float d=length(q.xy*2.-1.);float g=exp(-d*d*5.5)*(1.-smoothstep(.82,1.,d));gl_FragColor=vec4(k.rgb*g,min(1.,k.a)*g);}  /* glow */
}`;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o) } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const x = gl.getActiveUniform(p, i).name; u[x.replace("[0]", "")] = gl.getUniformLocation(p, x) } return { p, u } };
  const upload = (n, img, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); tex[n] = i };
  const image = async (src, tick) => { const r = await fetch(src); if (!r.ok) throw Error(src + " " + r.status); const b = await r.blob(), u = URL.createObjectURL(b); tick && tick(b.size); return new Promise((ok, no) => { const i = new Image; i.onload = () => { ok(i); URL.revokeObjectURL(u) }; i.onerror = no; i.src = u }) };

  async function init(canvas, base = "img/", tick) {
    cv = canvas; gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!gl) throw Error("no webgl");
    const names = { tA: "albedo.jpg", tB: "base.jpg", tG: "glow.jpg", tL: "lanterns.jpg", tM: "mask.png", tS: "shrine.jpg", tF: "fanous.jpg", tO: "moon.jpg" };
    const [m, ...im] = await Promise.all([fetch(U("scene.json")).then(r => r.json()), ...Object.values(names).map(n => image(U(n), tick))]); meta = m;
    P1 = prog(VS, FS); P2 = prog(VS2, FS2); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); Object.keys(names).forEach((n, i) => upload(n, im[i], i));
    const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); P1.q = q; buf2 = gl.createBuffer();
    for (const P of [P1, P2]) { gl.useProgram(P.p); for (const n in tex) if (P.u[n]) gl.uniform1i(P.u[n], tex[n]) }
    meta.lanterns.forEach(([x, y, z], i) => G.push({ x, y: y + .36, d: -z, row: Math.floor(i / 7), col: i % 7, ph: i * 2.399 % 6.283, sp: .8 + (i * .37 % 1) * .5 })); ready = true; size(); wake();
  }
  function size() { if (!cv) return; const r = cv.getBoundingClientRect(); vw = r.width || 390; vh = r.height || 560; S = vw / FW; dpr = Math.min(devicePixelRatio || 1, slow > 1 ? 1.3 : slow ? 1.8 : 2.6); const w = Math.round(vw * dpr), h = Math.round(vh * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h } dirty = true }

  /* ---------- light of the hour ---------- */
  const lerp = (a, b, t) => a + (b - a) * t, mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) };
  function sunAltitude(alt) { to.day = smooth(-5, 9, alt); to.dusk = Math.exp(-Math.pow((alt + 1.5) / 6, 2)); if (!ready) Object.assign(st, { day: to.day, dusk: to.dusk }); wake() }
  function light() {
    const n = 1 - st.day, k = phase.k * st.moonA, d = st.dusk;
    return { night: n, sky: [.030 + .016 * k, .066 + .030 * k, .165 + .045 * k].map(v => v * n * 1.25).map((v, i) => v + [.80, .90, 1.10][i] * st.day + [.20, .11, .15][i] * d), sun: [1.75, 1.42, 1.0].map((v, i) => v * st.day * [1, 1 - .22 * d, 1 - .5 * d][i]), moo: [.085, .135, .25].map(v => v * k * n * (1 - .7 * d)),
      top: mix3([.0035, .012, .046], [.02, .20, .80], st.day).map((v, i) => v + [.02, .012, .05][i] * d), hor: mix3([.016 + .008 * k, .058 + .02 * k, .180 + .045 * k], [.46, .70, 1.0], st.day).map((v, i) => v + [.62, .23, .10][i] * d * .9), glow: st.glow * (.42 * n + .05 * st.day) * (1 + .5 * d), lan: 2.1 * (n * .94 + .06) };
  }

  /* ---------- lanterns: hung in the lane, or gathered into the month ---------- */
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  function place(i, t) {
    const g = G[i], d = Math.max(3, g.d - st.dolly), px = VPX + FOC * g.x / d, py = HOR + st.up * tiltPx() - FOC * (g.y - EYE) / d, hh = FOC * .633 / d; if (!grid || st.up < .001) return { x: px, y: py, h: hh };
    const k = ease(Math.min(1, Math.max(0, st.up * 1.5 - g.row * .07 - Math.abs(g.col - 3) * .035))), q = grid(i); return { x: lerp(px, q.x, k), y: lerp(py, q.y, k) - Math.sin(k * Math.PI) * 16, h: lerp(hh, q.h, k), k };
  }
  const ember = (i, t) => (i === tonight || gem[i] > .5) && want[i] < .05 ? (.10 + (REDUCED ? 0 : .07 * Math.sin(t * 1.9 + (i === tonight ? 0 : i)))) * (1 - st.day * .5) : 0;
  const tiltPx = () => FH * .98;
  function wire(r, u) {                                                       // a point on string r, u from -1 to 1 across the lane; k = how far it has moved into the month
    const [d0, h0] = meta.strings[r], d = Math.max(3, d0 - st.dolly), y0 = EYE + h0 * d0 / FOC, k = grid ? ease(Math.min(1, Math.max(0, st.up * 1.5 - r * .07))) : 0, x = VPX + FOC * u * HALF / d, y = HOR + st.up * tiltPx() - FOC * (y0 - .36 * (1 - u * u) - EYE) / d;
    if (!k) return { x, y, d, k }; const b = grid(r * 7, u); return { x: lerp(x, b.x, k), y: lerp(y, b.y, k), d, k };
  }
  const fest = r => smooth(.62, 1, gar[r]);                                   // 0 on an ordinary night of Sha'ban, 1 on a birth night
  function sprites(t, li) {
    const v = [], quad = (p, uv, c) => { for (const i of [0, 1, 2, 0, 2, 3]) v.push(...p[i], ...uv[i], ...c) }, UV = w => [[0, 0, 0, w], [1, 0, 0, w], [1, 1, 0, w], [0, 1, 0, w]];
    /* cables: five strings, sagging */
    meta.strings.forEach((_, r) => {
      const n = 14, pts = Array.from({ length: n + 1 }, (_, i) => { const p = wire(r, i / n * 2 - 1); return [p.x, p.y] }), d = Math.max(3, meta.strings[r][0] - st.dolly);
      const w = Math.max(.45, 9 / d) * .62; for (let i = 0; i < n; i++) { const [a, b] = [pts[i], pts[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w; quad([[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]], UV(0), [.09, .09, .10, .85]) }
    });
    /* the green lights of Sha'ban; on the birth nights every second one is warm white, and they are all brighter */
    const N = 25; for (let r = 4; r >= 0; r--) if (gar[r] > .01) for (let i = 0; i < N; i++) {
      const p = wire(r, (i + .5) / N * 2 - 1); if (p.x < -24 || p.x > FW + 24) continue; const s = lerp(Math.max(.55, FOC * .021 / p.d), 1.45, p.k), y = p.y + s * .9, tw = REDUCED ? .9 : .74 + .26 * Math.sin(t * (1.1 + gar[r]) - i * .8 - r * 1.3), b = gar[r] * tw * (1 - .72 * st.day), sq = q => [[p.x - q, y - q], [p.x + q, y - q], [p.x + q, y + q], [p.x - q, y + q]];
      const f = fest(r), m = (a, c) => i % 2 ? lerp(a, c, f) : a; quad(sq(s * (7 + 6 * f)), UV(2), [m(.02, .36) * b, m(.30, .27) * b, m(.13, .12) * b, .10 * b]); quad(sq(s * (2.1 + .5 * f)), UV(2), [m((.42 + .30 * gar[r]) * b + .05, 1.7 * b), m(1.15 * b + .22, 1.4 * b), m(.62 * b + .13, .95 * b), .92 * Math.min(1, gar[r] * 3)]);
    }
    const order = [...G.keys()].filter(i => i < hung).sort((a, b) => G[b].d - G[a].d), W = 252 / 408;
    for (const i of order) {
      const g = G[i], q = place(i, t), a = REDUCED ? 0 : Math.sin(t * g.sp + g.ph) * .035 + Math.sin(t * .43 * g.sp + g.ph * 2) * .02 + flare[i] * Math.sin(t * 9) * .05, cs = Math.cos(a), sn = Math.sin(a), h = q.h, w = h * W, top = q.y - h * .024, fl = ember(i, t) + lit[i] * (REDUCED ? 1 : 1 + .07 * Math.sin(t * (5 + g.sp) + g.ph) * Math.sin(t * 2.3 + g.ph)) + flare[i] * .8, R = (x, y) => [q.x + x * cs - y * sn, q.y + x * sn + y * cs], y0 = top - q.y;
      quad([R(-w / 2, y0), R(w / 2, y0), R(w / 2, y0 + h), R(-w / 2, y0 + h)], UV(1), [Math.min(1, fl), .55 + .6 * fl, gem[i], 1]); if (fl > .02) { const m = (a, b) => a + (b - a) * gem[i]; const [gx, gy] = R(0, h * .58), f = Math.min(1.6, fl) * (1 - .62 * st.day) * (1 - .30 * st.up), sq = r => [[gx - r, gy - r], [gx + r, gy - r], [gx + r, gy + r], [gx - r, gy + r]]; quad(sq(h * (1.05 + .35 * fl)), UV(2), [m(.42, .03) * f, m(.205, .36) * f, m(.045, .16) * f, .30 * f]); quad(sq(h * .56), UV(2), [m(.42, .15) * f, m(.30, .44) * f, m(.13, .25) * f, 0]) }
    }
    for (const p of sparks) { const r = p.r, s = p.a; quad([[p.x - r, p.y - r], [p.x + r, p.y - r], [p.x + r, p.y + r], [p.x - r, p.y + r]], UV(2), [1.6 * s, 1.0 * s, .45 * s, 0]) }
    return new Float32Array(v);
  }

  /* ---------- a spark flies from a tick to its lantern ---------- */
  const sparks = [];
  function spark(x, y, i, then) {                                        // x, y in css px from the canvas corner
    if (REDUCED || !ready) { then && then(); return } const a = { x: x / S, y: y / S }, q = place(i, 0), b = { x: q.x, y: q.y + q.h * .55 }, c = { x: (a.x + b.x) / 2 + (a.x < b.x ? -70 : 70), y: Math.min(a.y, b.y) - 30 + (a.y - b.y) * .25 }; flights.push({ a, b, c, t: 0, i, then }); wake();
  }
  const flights = [];
  function fly(dt) {
    for (let j = flights.length - 1; j >= 0; j--) { const f = flights[j]; f.t += dt / .78; const k = Math.min(1, f.t), e = 1 - Math.pow(1 - k, 2.2), x = (1 - e) * (1 - e) * f.a.x + 2 * (1 - e) * e * f.c.x + e * e * f.b.x, y = (1 - e) * (1 - e) * f.a.y + 2 * (1 - e) * e * f.c.y + e * e * f.b.y; sparks.push({ x, y, r: 13 * (1 - .35 * k), a: 1, life: .34, max: .34 }); if (k >= 1) { flare[f.i] = 1; f.then && f.then(); flights.splice(j, 1) } }
    for (let j = sparks.length - 1; j >= 0; j--) { const p = sparks[j]; p.life -= dt; p.a = Math.max(0, p.life / p.max) * .55; p.r *= 1 - dt * 1.6; p.y += dt * 9; if (p.life <= 0) sparks.splice(j, 1) }
  }

  /* ---------- drawing ---------- */
  function frame(ts) {
    raf = 0; if (!ready || !visible) return; const busy = dirty || flights.length || sparks.length || moving(), gap = ts - last; if (!busy && gap < 33) { raf = requestAnimationFrame(frame); return }
    const dt = Math.min(.05, Math.max(.001, gap / 1000)); last = ts; dirty = false; const t = (ts - t0) / 1000;
    for (const k in st) st[k] += (to[k] - st[k]) * (REDUCED ? 1 : 1 - Math.exp(-dt * RATE[k])); for (let i = 0; i < 30; i++) { lit[i] += (want[i] - lit[i]) * (REDUCED ? 1 : 1 - Math.exp(-dt * 4.5)); flare[i] *= Math.exp(-dt * 2.6); gem[i] += (gemTo[i] - gem[i]) * (REDUCED ? 1 : 1 - Math.exp(-dt * 3)) } for (let r = 0; r < 5; r++) gar[r] += (garTo - gar[r]) * (REDUCED ? 1 : 1 - Math.exp(-dt * 3.4 / (1 + r * .6))); fly(dt); draw(t); watch(gap, busy); if (!REDUCED || moving()) raf = requestAnimationFrame(frame);
  }
  const moving = () => { for (const k in st) if (Math.abs(to[k] - st[k]) > .002) return true; for (let i = 0; i < 30; i++) if (Math.abs(want[i] - lit[i]) > .01 || flare[i] > .02 || Math.abs(gemTo[i] - gem[i]) > .01) return true; return gar.some(v => Math.abs(v - garTo) > .004) };
  let slowN = 0; function watch(gap, busy) { if (busy && gap > 42 && gap < 400) { if (++slowN > 24 && slow < 2) { slow++; slowN = 0; size(); draw((last - t0) / 1000) } } else if (slowN > 0) slowN -= .25 }
  function draw(t) {
    const R = [vw / S, vh / S], L = light(), u = P1.u; gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.BLEND); gl.useProgram(P1.p); gl.bindBuffer(gl.ARRAY_BUFFER, P1.q); const a = gl.getAttribLocation(P1.p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const w = new Float32Array(30), g = new Float32Array(30); for (let i = 0; i < 30; i++) { const v = (ember(i, t) + lit[i] * (1 + (REDUCED ? 0 : .05 * Math.sin(t * 6.1 + i * 2.4) * Math.sin(t * 2.7 + i))) + flare[i] * .9) * L.lan; const r = G[i].row, f = fest(r); w[i] = v * (1 - gem[i]) + f * .07 * L.lan; g[i] = v * gem[i] * 1.1 + gar[r] * (.17 + .16 * f) * L.lan }
    const sway = REDUCED ? 0 : Math.sin(t * .21) * .07; gl.uniform2f(u.uR, ...R); gl.uniform3fv(u.uL, w); gl.uniform3fv(u.uE, g); gl.uniform3fv(u.uSky, L.sky); gl.uniform3fv(u.uSun, L.sun); gl.uniform3fv(u.uMoo, L.moo); gl.uniform3fv(u.uTop, L.top); gl.uniform3fv(u.uHor, L.hor); gl.uniform3fv(u.uBg, bg); gl.uniform3fv(u.uDir, phase.dir);
    gl.uniform1f(u.uGlow, L.glow); gl.uniform1f(u.uDz, st.dolly); gl.uniform1f(u.uDx, sway); gl.uniform1f(u.uTilt, ease(st.up) * tiltPx()); gl.uniform1f(u.uT, t % 1000); gl.uniform1f(u.uNight, L.night); gl.uniform1f(u.uDay, st.day); gl.uniform1f(u.uK, phase.k); gl.uniform1f(u.uMA, st.moonA * (1 - .35 * st.day)); gl.uniform1f(u.uEx, st.ex * (1 + .10 * st.day)); gl.uniform1f(u.uFade, Math.min(st.fade, R[1])); gl.uniform1f(u.uRot, phase.rot);
    const e = ease(st.up); gl.uniform3f(u.uM, VPX, 62 + st.dolly * 1.2 + e * 26, 35 - e * 4); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const v = sprites(t, L), b = P2.u; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(P2.p); gl.bindBuffer(gl.ARRAY_BUFFER, buf2); gl.bufferData(gl.ARRAY_BUFFER, v, gl.DYNAMIC_DRAW); [["a", 2, 0], ["u", 4, 8], ["c", 4, 24]].forEach(([n, c, o]) => { const l = gl.getAttribLocation(P2.p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 40, o) });
    gl.uniform2f(b.uR, ...R); gl.uniform1f(b.uEx, st.ex); gl.uniform3fv(b.uAmb, L.sky.map((s, i) => s * 2.0 + L.moo[i] * 1.2 + L.sun[i] * .55 + .012)); gl.drawArrays(gl.TRIANGLES, 0, v.length / 10); follow && follow();
  }
  function wake() { if (!raf && ready && visible) { last = performance.now() - 16; raf = requestAnimationFrame(frame) } dirty = true }

  /* the real moon: how much is lit and from which side (Meeus, chapter 48) */
  function moonAt(date) {
    const T = (date / 864e5 + 2440587.5 - 2451545) / 36525, r = Math.PI / 180, D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, m = 134.9633964 + 477198.8675055 * T;
    const i = 180 - D - 6.289 * Math.sin(m * r) + 2.1 * Math.sin(M * r) - 1.274 * Math.sin((2 * D - m) * r) - .658 * Math.sin(2 * D * r) - .214 * Math.sin(2 * m * r) - .11 * Math.sin(D * r), a = ((180 - i) % 360 + 360) % 360; return { k: (1 + Math.cos(i * r)) / 2, el: a };   // el: 0 new, 90 first quarter, 180 full
  }
  function moon(m) { const r = Math.PI / 180, e = m.el * r, side = south ? -1 : 1, x = side * Math.sin(e), z = -Math.cos(e), l = Math.hypot(x, .16, z); phase = { k: m.k, dir: [x / l, .16 / l * (south ? 1 : -1), z / l], rot: south ? Math.PI * .86 : .3 }; wake() }

  return {
    init, size, wake, moonAt, moon, sunAltitude, spark, place: i => { const q = place(i, 0); return { x: q.x * S, y: q.y * S, h: q.h * S } }, scale: () => S,
    set: o => { Object.assign(to, o); wake() }, jump: o => { Object.assign(to, o); Object.assign(st, o); wake() }, get: k => st[k], snap: () => { Object.assign(st, to); wake() },
    lanterns: (a, now) => { for (let i = 0; i < 30; i++) { want[i] = a[i] || 0; if (now) lit[i] = want[i] } wake() }, flare: i => { if (!REDUCED) flare[i] = 1; wake() },
    green: (v, nights = [], now) => { garTo = v; gemTo.fill(0); for (const i of nights) gemTo[i] = 1; if (now) { gar.fill(v); gem.set(gemTo) } wake() },
    ground: c => { bg = c; wake() }, tonight: i => { tonight = i; wake() }, south: v => { south = v }, month: f => { grid = f }, hang: n => { hung = n; wake() }, follow: f => { follow = f }, show: v => { visible = v; if (v) wake() }, still: t => { dirty = true; draw(t) }, isReady: () => ready
  };
})();
