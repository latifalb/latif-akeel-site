/* The page behind the link in Latif's bio: his newest post, the shelves, and the a'mal lanterns (Tonight, and the month).
   A lantern belongs to a night and the day after it (the day starts at Maghrib):
   lantern L = the night acts kept under day L-1 + the day acts kept under day L, the same way the a'mal tracker saves them.
   The months follow each other: each file in data/ hands MONTHS a function that wants the month's length and its dates. */
{
  const $ = id => document.getElementById(id), root = document.documentElement, body = document.body, main = $("main");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), pad = n => String(n).padStart(2, "0"), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches, buzz = p => { try { navigator.vibrate && navigator.vibrate(p) } catch { } };
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } } };
  const OFF = (() => { const t = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]t=(\d{4}-\d\d-\d\dT\d\d:\d\d)/.exec(location.search); return t ? new Date(t[1]) - Date.now() : 0 })(), now = () => new Date(Date.now() + OFF);

  /* ---------- dates, sun, place ---------- */
  const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()), parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d) }, addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const fmt = (d, o = { weekday: "long", day: "numeric", month: "long" }) => d.toLocaleDateString("en-AU", o), tm = d => d.toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" }).replace(/\s/g, " ");
  const CITY = { "Australia/Perth": [-31.95, 115.86], "Australia/Sydney": [-33.87, 151.21], "Australia/Melbourne": [-37.81, 144.96], "Australia/Brisbane": [-27.47, 153.03], "Australia/Adelaide": [-34.93, 138.6], "Australia/Darwin": [-12.46, 130.84], "Pacific/Auckland": [-36.85, 174.76], "Europe/London": [51.51, -.13], "Europe/Dublin": [53.35, -6.26], "Europe/Paris": [48.86, 2.35], "Europe/Berlin": [52.52, 13.4], "Europe/Stockholm": [59.33, 18.07], "Europe/Oslo": [59.91, 10.75], "Europe/Copenhagen": [55.68, 12.57], "Europe/Amsterdam": [52.37, 4.9], "Europe/Brussels": [50.85, 4.35], "Europe/Istanbul": [41.01, 28.98], "Asia/Baghdad": [33.31, 44.36], "Asia/Beirut": [33.89, 35.5], "Asia/Damascus": [33.51, 36.29], "Asia/Tehran": [35.69, 51.39], "Asia/Kuwait": [29.38, 47.98], "Asia/Bahrain": [26.23, 50.59], "Asia/Qatar": [25.29, 51.53], "Asia/Riyadh": [24.71, 46.68], "Asia/Dubai": [25.2, 55.27], "Asia/Muscat": [23.59, 58.41], "Asia/Karachi": [24.86, 67.01], "Asia/Kabul": [34.53, 69.17], "Asia/Singapore": [1.35, 103.82], "Asia/Kuala_Lumpur": [3.14, 101.69], "Asia/Jakarta": [-6.21, 106.85], "Africa/Nairobi": [-1.29, 36.82], "Africa/Dar_es_Salaam": [-6.79, 39.21], "Africa/Johannesburg": [-26.2, 28.05], "Africa/Cairo": [30.04, 31.24], "America/Toronto": [43.65, -79.38], "America/New_York": [40.71, -74.01], "America/Detroit": [42.33, -83.05], "America/Chicago": [41.88, -87.63], "America/Denver": [39.74, -104.99], "America/Los_Angeles": [34.05, -118.24], "America/Vancouver": [49.28, -123.12], "America/Edmonton": [53.55, -113.49] };
  const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "", KNOWN = CITY[TZ], [LAT, LNG] = KNOWN || [30, -new Date().getTimezoneOffset() / 4], TOWN = KNOWN ? TZ.split("/").pop().replace(/_/g, " ") : "";
  const rad = Math.PI / 180, J0 = 9e-4, OB = rad * 23.4397, toDays = x => x / 864e5 - .5 + 2440588 - 2451545;
  const ecl = d => { const M = rad * (357.5291 + .98560028 * d); return [M, M + rad * (1.9148 * Math.sin(M) + .02 * Math.sin(2 * M) + 3e-4 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI] };
  function sun(d) {                                                           // sunrise and sunset, about a minute out for the city itself
    const lw = rad * -LNG, phi = rad * LAT, n = Math.round(toDays(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12)) - J0 - lw / (2 * Math.PI)), ds = J0 + lw / (2 * Math.PI) + n, [M, L] = ecl(ds), dec = Math.asin(Math.sin(OB) * Math.sin(L)), tr = x => 2451545 + x + .0053 * Math.sin(M) - .0069 * Math.sin(2 * L);
    const w = Math.acos(clamp((Math.sin(-.833 * rad) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)), -1, 1)), jn = tr(ds), js = tr(J0 + (w + lw) / (2 * Math.PI) + n), J = j => new Date((j + .5 - 2440588) * 864e5); return { rise: J(jn - (js - jn)), noon: J(jn), set: J(js) };
  }
  function sunAlt(t) { const d = toDays(+t), [, L] = ecl(d), dec = Math.asin(Math.sin(OB) * Math.sin(L)), ra = Math.atan2(Math.sin(L) * Math.cos(OB), Math.cos(L)), H = rad * (280.16 + 360.9856235 * d) + rad * LNG - ra; return Math.asin(Math.sin(rad * LAT) * Math.sin(dec) + Math.cos(rad * LAT) * Math.cos(dec) * Math.cos(H)) / rad }

  /* ---------- the months, and what is saved for each, on this phone only ---------- */
  const EX = {                                                                // what the app adds to a month's own file: names of nights, a line to open with, how it looks
    rajab: {
      names: { 1: "The first night of Rajab", 13: "The first White Night", 14: "The second White Night", 15: "The third White Night", 27: "The night of al-Mab'ath" },
      days: m => [[1, "Rajab begins"], [m.raghaibDay() + 1, "Laylat al-Raghaib", 1], [13, "The White Nights begin"], [15, "A'mal Umm Dawud"], [m.LEN(), "The last day of Rajab"]],
      play: [[1, "Every act lights a lantern."], [12, "The moon grows full, then it fades."], [22, "What you lit stays."]], tot: { ist100: 140, tahlil: 320, ist1000: 210, ikhlas: 100, once_oraghaib: true }
    },
    shaban: {
      names: { 1: "The first night of Sha'ban", 13: "The first White Night", 14: "The second White Night" }, night: { 15: "The night Imam al-Mahdi (a) was born" }, green: [3, 15],
      days: m => [[1, "Sha'ban begins"], [13, "The White Nights begin", 1], [m.LEN(), "The last night of Sha'ban", 1]],
      play: [[1, "Sha'ban, the month of the Prophet (s)."], [3, "The day Imam Husayn (a) was born."], [6, "Every act lights a lantern."], [15, "The night Imam al-Mahdi (a) was born."], [19, "The moon fades. What you lit stays."]], tot: { tahlil: 320, slwm: 1400 },
      note: { 1: ["“Sha'ban is my month”", "The Prophet (s): whoever fasts a day of my month, Paradise is his.", "Mafatih · merits of Sha'ban"], 15: ["The best night after Laylat al-Qadr", "Imam al-Baqir (a): draw near to Allah in it. He has sworn not to turn away anyone who asks Him that night, unless they ask for a sin.", "Mafatih · night of the 15th", 1] },      // last value 1: only while it is night
      moon: "On Friday 8 January the new moon is too thin and too close to the sun to be seen from Perth or Najaf, so Rajab should have 30 days. Go by the announcement you follow."
    }
  };
  const older = m => {                                                        // ticks from the first tracker (/amal), which lived at the same address
    const o = store.get("amal-" + m.MD.key + "-" + m.MD.year, null); if (!o || !o.settings || !o.days) return null; const days = {}; for (const k in o.days) days[k] = { ...o.days[k], done: { ...o.days[k].done }, cnt: { ...o.days[k].cnt } };
    const { at, ...totals } = o.totals || {}, s = { settings: { start: o.settings.start || m.MD.start, len: o.settings.len || m.MD.len }, totals, days }; store.set(m.KEY, s); return s;
  };
  const fresh = m => ({ settings: { start: m.MD.start, len: m.MD.len }, totals: {}, days: {} }), MS = [];
  MONTHS.forEach((make, i) => {
    const m = { i, LEN: () => m.S.settings.len, first: () => i ? addD(MS[i - 1].first(), MS[i - 1].LEN()) : parse(m.S.settings.start), dateOf: n => addD(m.first(), n - 1) }; Object.assign(m, make(m.LEN, m.dateOf));
    m.x = EX[m.MD.key]; m.KEY = "latif-app-" + m.MD.key + "-" + m.MD.year; const s = store.get(m.KEY, null) || older(m); m.S = s || fresh(m); m.blank = !s; MS.push(m);
  });
  let M, S, MD, plan, OCC, SECT, ANYNIGHT, MONTH, ONCE, LEN, dateOf; const use = i => { M = MS[i]; ({ S, MD, plan, OCC, SECT, ANYNIGHT, MONTH, ONCE, LEN, dateOf } = M) }, setS = s => { M.S = S = s };       // the month on the page
  let POS = store.get(MS[0].KEY + "-pos", {}), RD = store.get("latif-app-reader", { size: 27, tr: true }), SAVED = new Set(store.get("latif-app-saved", []));
  const keep = () => store.set(M.KEY, S), day = k => S.days[k] || (S.days[k] = { done: {}, cnt: {} }), today = () => parse(ymd(now()));
  const ord = (m, l) => { while (m) l += MS[--m].LEN(); return l }, where = a => { let m = 0; while (m < MS.length - 1 && a > MS[m].LEN()) a -= MS[m++].LEN(); return { m, L: a } };      // nights counted from 1 Rajab, and back
  function live() { const n = now(), t = Math.round((today() - MS[0].first()) / 864e5) + 1, s = sun(n), late = n < s.rise - 54e5, night = late || n >= s.set, a = night && !late ? t + 1 : t; return { ...where(a), A: a, night, late, s } }
  const isDone = (k, it) => { const o = S.days[k]; return !!o && (!!o.done[it.id] || !!it.n && (o.cnt[it.id] || 0) >= it.n) }, need = L => [...plan(L - 1).night.map(i => [L - 1, i]), ...(L <= LEN() ? plan(L).day.map(i => [L, i]) : [])].filter(x => !x[1].o);
  const stat = L => { const r = need(L); return [r.filter(x => isDone(...x)).length, r.length] }, light = L => { const [a, b] = stat(L); return a ? .34 + .66 * Math.pow(a / b, .8) : S.days[L - 1]?.m ? .3 : 0 }, done = a => a.filter(x => isDone(...x)).length, lights = () => Array.from({ length: 30 }, (_, i) => i < LEN() ? light(i + 1) : 0);
  const any = L => plan(L).day.filter(i => i.id === "munajat").map(i => [L, i]);     // most nights of Sha'ban have no act of their own: then it is the Munajat, for whenever the heart is present
  const part = () => { if (!isLive()) return need(L); const r = need(L).filter(x => (x[0] === L) !== now0.night); return r.length ? r : any(L) };
  function sample(upto) {                                                      // a believable month, so the prototype opens full
    setS({ ...fresh(M), settings: S.settings, sample: 1 }); let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, R = [1, .7, .85, .35, .9, 0, .55, 1, .8, .45, 1, .75, .9, .8, .6, .9, 1, .5, .8, .95, .3, .7, 1, .8, .6, .9, 1, .85, .7, 1];
    for (let L = 1; L < upto; L++) for (const [k, it] of need(L)) if (rnd() < R[L - 1]) { day(k).done[it.id] = true; if (it.n) day(k).cnt[it.id] = it.n } S.totals = { ...M.x.tot };
  }
  use(0); let now0 = live(); if (M.blank && !SITE.pub) sample(now0.m ? LEN() + 1 : clamp(now0.L, 1, LEN())); use(now0.m);
  /* ---------- where we are ---------- */
  let W = 390, SC = 1, tab = "", L = clamp(now0.L, 1, LEN()), shop = 0, fold = {}, cur = {}, glOK = false, stage = 560; const setOf = {}, inYear = () => now0.A >= 1 && now0.L <= MS[now0.m].LEN(), isLive = () => M.i === now0.m && L === now0.L && inYear();
  const nightName = l => M.raghaibDay && l - 1 === M.raghaibDay() ? "Laylat al-Raghaib" : M.x.night?.[l] || M.x.names[l] || (l === LEN() ? "The last night of " + MD.name : "");
  function special(m) {                                                       // the days to look out for: { m, l, t, nt }, nt = it is the night that matters
    const o = {}; for (const k in m.OCC) o[k] = { m: m.i, l: +k, t: m.OCC[k].t, nt: m.x.night?.[k] ? 1 : 0 }; for (const [l, t, nt] of m.x.days(m)) if (o[l]) o[l].t += ". " + t; else o[l] = { m: m.i, l, t, nt }; return o;
  }
  const learnFor = l => { const d = ymd(dateOf(l - 1)), o = LEARN.filter(x => x.on <= d), a = o.length ? o : LEARN; return LEARN.find(x => x.on === d) || a[ord(M.i, l) * 5 % a.length] }, nowOn = () => ymd(MS[now0.m].dateOf(now0.L - 1));

  function measure() {
    const wide = innerWidth >= 900; W = wide ? innerWidth * .44 : innerWidth; SC = W / 390; const H = innerHeight / SC; stage = wide ? H : tab === "month" ? Math.min(625, H - 176) : Math.min(560, H * .755); root.style.setProperty("--stage", stage * SC + "px"); root.style.setProperty("--walk", (wide ? innerHeight : Math.min(470 * SC, innerHeight * .66)) + "px");
    Street.size(); boardAt(); if (glOK) { Scene.size(); Scene.set({ fade: wide ? Math.min(H, 640) : stage }) }
  }
  /* the month: seven to a string, five strings, under the moon */
  const cell = i => { const top = 132, gap = (stage - top - 74) / 5, r = Math.floor(i / 7), c = i % 7; return { x: 195 + (r < 4 ? c - 3 : c - (LEN() - 29) / 2) * 50, y: top + r * gap, h: Math.min(50, gap * .62) } };
  Scene.month((i, u) => { const q = cell(i); return u === undefined ? q : { x: 195 + u * 204, y: q.y - 1 + 7 * (1 - u * u) - 7 } });

  /* the posts: what is out, and which one is on the board */
  const outs = () => { const n = +now(); return POSTS.filter(p => !p.wait || Date.parse(p.on) <= n) }, onStreet = () => tab === "latest" || tab === "resources", stop = () => tab === "latest" ? 0 : shop + 1; let pid = outs()[0].id; const post = () => POSTS.find(p => p.id === pid), when = p => { const d = new Date(p.on); return fmt(d, { weekday: "short", day: "numeric", month: "short" }) + ", " + tm(d) };
  const soon = r => { const p = POSTS.find(q => q.id === r.f); return p && p.wait && Date.parse(p.on) > +now() ? `<p class="wait1">Goes up with your post ${when(p)}. Only you see this.</p>` : "" };
  let timers = [];
  function ambience() {                                                       // the light of this hour, or night when you look at another night
    const dark = tab === "month" || !isLive() && tab === "tonight", a = dark ? -30 : sunAlt(now()), dayT = a > -3; body.classList.toggle("day", dayT); body.classList.toggle("night", !dayT); const g = dayT ? [1, 1, 1] : [.016, .0706, .1686]; document.querySelector('meta[name="theme-color"]').content = dayT ? "#ffffff" : "#04122b";
    Street.ground(g); Street.moon(Scene.moonAt(+now()).k); Street.day(clamp((a + 5) / 14, 0, 1)); if (!glOK) return; const at = tab === "month" && M.i !== now0.m ? new Date(+dateOf(14) + 21 * 36e5) : isLive() || tab !== "tonight" ? now() : new Date(+dateOf(L - 1) + 21 * 36e5), m = Scene.moonAt(+at); Scene.south(LAT < 0); Scene.moon(m); Scene.sunAltitude(a); Scene.ground(g);
  }
  const relight = fast => { if (!glOK) return; const g = M.x.green || []; Scene.green(!g.length ? 0 : tab === "month" ? .6 : g.includes(L) ? 1 : .42, g.map(n => n - 1), fast); Scene.hang(LEN()); Scene.lanterns(lights(), fast); Scene.tonight(M.i === now0.m && inYear() ? now0.L - 1 : -1) };

  /* ---------- rows ---------- */
  const tie = s => s.replace(/\b(a[lnsrztd]|ash)-(?=\S)/gi, "$1-\u2060").replace(/ \((a|s)\)/g, "\u00a0($1)");        // al-Mahdi (a) stays on one line
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.6l4 4L18 8"/></svg>';
  function row(k, it, l) {
    const id = k + "|" + it.id, ok = isDone(k, it), c = S.days[k]?.cnt[it.id] || 0; cur[id] = [k, it, l]; if (it.i) return "";
    return `<li class="act${ok ? " ok" : ""}" data-id="${id}"><button class="tick" data-tick="${id}" aria-pressed="${ok}" aria-label="${esc(it.t)}">${TICK}</button><div><h3>${esc(tie(it.t))}</h3>${it.d ? `<p class="d">${esc(it.d)}</p><p class="ref">${esc(it.ref || "")}</p>` : `<p class="d">${esc(it.ref || "")}</p>`}<div class="do">${it.tx ? `<button class="lk" data-read="${id}">Read</button>` : ""}${it.n ? `<button class="lk" data-count="${id}">Count</button>` : ""}${it.d ? '<button class="lk" data-more>More</button>' : ""}</div></div>${it.n ? `<div class="n"><span>${c}</span><small>of ${it.n}</small></div>` : "<span></span>"}</li>`;
  }
  function rows(key, items, l) {                                              // items: [store day, act]
    const a = items.filter(x => !x[1].o), b = items.filter(x => x[1].o), open = fold[M.i + key] || b.some(x => isDone(...x)); return `<ul>${a.map(x => row(x[0], x[1], l)).join("")}${open ? b.map(x => row(x[0], x[1], l)).join("") : ""}</ul>${b.length && !open ? `<button class="lk" data-fold="${M.i + key}">${b.length} more, if you can</button>` : ""}`;
  }
  let tallies = []; const count1 = r => `${done(r)} of ${r.length}`, tally = items => { const r = items.filter(x => !x[1].o); return `<span data-tl="${tallies.push(r) - 1}">${count1(r)}</span>` };
  const mins = p => Math.max(1, Math.round((p.s.map(s => (s.t || "") + " " + s.x).join(" ") + (p.verse ? p.verse.en : "")).split(/\s+/).length / 190));
  const band = (p, label) => `<section class="band${p.img ? "" : " plain"}">${p.img ? `<div class="face" style="background-image:url(${U(esc(p.img))})"></div>` : ""}<p class="k">${esc(label)}</p><h2>${esc(tie(p.t))}</h2><p>${esc(tie(p.by))}</p><button class="lk" data-learn="${p.id}">Read it, ${mins(p)} minute${mins(p) > 1 ? "s" : ""}</button></section>`;

  /* ---------- tonight ---------- */
  function lead() {
    const lv = isLive(), P = part(), a = done(P), b = P.length, n = lv && !now0.night ? "" : nightName(L), my = lv ? now0.night ? "tonight's lantern" : "today's lantern" : "it", nm = n ? n + ". " : "";
    return esc(tie(nm + (ord(M.i, L) > now0.A ? "Still to come." : b && a === b ? `${b === 1 ? "Done" : `All ${b} done`}. May Allah accept it.` : a ? `${a} of ${b} done. Each one makes ${my} brighter.` : !lv ? "This lantern stayed dark. You can still tick what you did." : light(L) ? now0.night ? "Your lantern is lit. One act makes it brighter." : "Your lantern is already lit. Today's acts make it brighter." : `One act lights ${my}.`)));
  }
  const tots = go => MONTH.map(m => {                                         // the counts that run over the whole month
    const c = S.totals[m.id] || 0, goal = (m.marks || []).find(x => x > c) || m.goal; cur["m|" + m.id] = ["m", m];
    return `<section class="tot"><h3>${esc(m.t)}</h3>${m.d ? `<p class="soft" style="margin-top:3px">${esc(m.d)}</p>` : ""}${go ? `<div class="cn"><b>${c.toLocaleString()}</b><span>of ${goal.toLocaleString()}</span></div><div class="ln"><i style="width:${Math.min(100, c / goal * 100)}%"></i></div><div class="do"><button class="lk" data-count="m|${m.id}">Count</button><button class="lk" data-add="${m.id}">Add 100</button></div>` : ""}</section>`;
  }).join("");
  function drawTonight() {
    const lv = isLive(), nt = lv ? now0.night : true, eve = dateOf(L - 1), dy = dateOf(L), p0 = plan(L - 1), p1 = plan(L), nights = [...p0.night.filter(i => i.sp), ...p0.night.filter(i => !i.sp), ...ANYNIGHT].map(i => [L - 1, i]), days = p1.day.map(i => [L, i]), oc = OCC[L], note = M.x.note?.[L], me = ord(M.i, L); cur = {}; tallies = [];
    const nightS = (t, s) => nights.length ? `<h2 class="s">${t}</h2><p class="soft">${s}${tally(nights)}</p>${rows("n" + L, nights, L)}` : "", dayS = (t, s, items, l) => { let h = `<h2 class="s">${t}</h2><p class="soft">${s}${tally(items)}</p>`; for (const [g, name] of SECT) { const x = items.filter(i => (i[1].g || "day") === g); if (x.length) h += `<h3 class="g">${g === "special" ? "Special to this day" : g === "zawal" && KNOWN ? name + ", about " + tm(sun(dateOf(l)).noon) : name}</h3>` + rows(g + l, x, l) } return h };
    const openS = () => `<h2 class="s">Tonight</h2><p class="soft">Mafatih has no act for this night alone. These are for any time in ${MD.name}, and they light the lantern too.</p>${rows("a" + L, any(L), L)}${tots(true)}`;
    const p = learnFor(L), learn = !p ? "" : band(p, lv ? now0.night ? "One thing to learn tonight" : "One thing to learn today" : "What we learned that night"), up = MS.slice(M.i).flatMap(m => Object.values(special(m))).filter(x => ord(x.m, x.l) > me).slice(0, 4);
    let h = `<div class="hero"><p class="when">${lv ? nt ? fmt(eve, { weekday: "long" }) + " night, " + fmt(eve, { day: "numeric", month: "long" }) : fmt(dy) : fmt(eve, { weekday: "short", day: "numeric", month: "short" }) + " night and " + fmt(dy, { weekday: "short", day: "numeric", month: "short" })}</p><h1><b>${L}</b><span>${MD.name}</span></h1></div><div class="sheet"><p class="lead" id="lead">${lead()}</p>`;
    if (lv) h += `<p class="soft">${now0.night ? "The sun set at" : "Tonight begins at sunset,"} ${KNOWN ? "about " + tm(now0.late ? sun(eve).set : now0.s.set) + " in " + esc(TOWN) : "your local sunset"}.</p>`; else if (inYear()) h += `<button class="lk" data-now>Back to ${now0.night ? "tonight" : "today"}</button>`;
    if (S.sample) h += `<p class="soft">Sample month. <button class="lk" style="min-height:32px" data-mine>Start mine</button></p>`; if (!inYear()) h += `<p class="soft">${now0.A < 1 ? MS[0].MD.name + " has not started yet. This is what is coming." : MS[MS.length - 1].MD.name + " has ended. This is how it went."}</p>`;
    if (note && (nt || !note[3])) h += `<h2 class="s">${esc(tie(note[0]))}</h2><p class="soft">${esc(note[1])} ${esc(note[2])}.</p>`; if (oc) h += `<h2 class="s">${esc(tie(oc.t))}</h2><p class="soft">${esc(oc.d)} ${esc(oc.ref)}.</p>`;
    if (lv && nt) {
      h += (nights.length ? nightS("Tonight", "") : openS()) + learn; const was = now0.late ? "Yesterday" : "Earlier today";
      if (L > 1) { const e = plan(L - 1).day.map(i => [L - 1, i]), k = M.i + "e" + L; h += `<h2 class="s">${was}</h2><p class="soft">${L - 1} ${MD.name}, ${tally(e)} done. Still open to tick.</p>` + (fold[k] ? dayS("", "", e, L - 1).replace(/^<h2.*?<\/p>/, "") : `<button class="lk" data-fold="${k}">Show them</button>`) }
      else if (M.i) { const b = MS[M.i - 1]; h += `<h2 class="s">${was}</h2><p class="soft">The last day of ${b.MD.name}. Still open to tick.</p><button class="lk" data-night="${b.i}:${b.LEN()}">Open it</button>` }
      h += `<h2 class="s">${now0.late ? "In the morning" : "Tomorrow"}</h2><p class="soft">The day of ${L} ${MD.name}, ${fmt(dy)}</p><ul class="dates">${p1.day.filter(i => i.g === "special").slice(0, 5).map(i => `<li style="grid-template-columns:1fr"><span>${esc(i.t)}</span></li>`).join("") || `<li style="grid-template-columns:1fr"><span>The daily acts of ${MD.name}</span></li>`}</ul>`;
    } else if (lv) h += dayS("Today", "", days, L) + learn + nightS("Last night", "Still open to tick. "); else h += nightS("The night", "") + dayS("The day", "", days, L) + learn;
    if (up.length) h += `<h2 class="s">Coming up</h2><ul class="dates">${up.map(date).join("")}</ul>`;
    h += `<p class="src">Acts and duas from Mafatih al-Jinan by Shaykh Abbas al-Qummi. Everything you tick stays on this phone.</p></div>`; main.innerHTML = h;
  }
  const date = x => {
    const m = MS[x.m], d = m.dateOf(x.nt ? x.l - 1 : x.l), g = Math.round((d - today()) / 864e5), n = ord(x.m, x.l) - now0.A; return `<li><b>${x.l}</b><span><button data-night="${x.m}:${x.l}">${esc(tie(x.t))}</button><small>${m === M ? "" : m.MD.name + ", "}${x.nt ? fmt(d, { weekday: "long" }) + " night, " + fmt(d, { day: "numeric", month: "long" }) : fmt(d)}${!n ? ", now" : n < 0 ? "" : g < 1 ? ", tonight" : g === 1 ? ", tomorrow" : `, in ${g} days`}</small></span></li>`;
  };
  /* ---------- month ---------- */
  function drawMonth() {
    const sp = special(M), n = lights(), rel = M.i - now0.m, lit = n.slice(0, rel < 0 ? LEN() : rel ? 0 : clamp(now0.L, 0, LEN())).filter(Boolean).length, to = Math.round((dateOf(0) - today()) / 864e5), off = l => ord(M.i, l) - now0.A; let g = ""; cur = {};
    for (let i = 0; i < LEN(); i++) { const q = cell(i), l = i + 1; g += `<button data-night="${M.i}:${l}" class="${off(l) ? "" : "now "}${off(l) > 0 ? "fut " : ""}${sp[l] ? "sp" : ""}" style="left:${q.x * SC}px;top:${(q.y - 6) * SC}px;height:${(q.h + 28) * SC}px" aria-label="${l} ${MD.name}${sp[l] ? ", " + esc(sp[l].t) : ""}, ${n[i] ? "lit" : "not lit"}">${l}</button>` }
    const opt = (v, on, t) => `<option value="${v}"${on ? " selected" : ""}>${t}</option>`, b = MS[M.i - 1];
    main.innerHTML = `<div class="nights">${g}</div><div class="sheet"><div class="sets">${MS.map(m => `<button data-month="${m.i}" aria-pressed="${m === M}">${m.MD.name}</button>`).join("")}</div><h1 class="big">${rel > 0 ? to < 1 ? "Tonight" : to === 1 ? "Tomorrow" : `In ${to} days` : `${lit} night${lit === 1 ? "" : "s"} lit`}</h1><p class="lead" style="margin-top:12px">${rel > 0 ? `The first night of ${MD.name} is ${fmt(dateOf(0))}. The day after it is the 1st.` : `${MD.name} ${MD.year}. The brighter the lantern, the more you did.`}</p><p class="soft">Tap a night to open it. A blue dot marks a special one${M.x.green ? ", and the two green lanterns are the birth nights" : ""}.</p><button class="lk" data-play>${rel > 0 ? "See the month lit" : "Play the month"}</button>
      <h2 class="s">Special nights and days</h2><ul class="dates">${Object.values(sp).map(date).join("")}</ul>
      <h2 class="s">Over the whole month</h2><p class="soft">Built up a little at a time.</p>${tots(rel <= 0)}
      <h2 class="s">Once this month</h2><ul>${ONCE.map(o => `<li class="act${S.totals["once_" + o.id] ? " ok" : ""}"><button class="tick" data-once="${o.id}" aria-pressed="${!!S.totals["once_" + o.id]}" aria-label="${esc(o.t)}">${TICK}</button><div><h3>${esc(o.t)}</h3><p class="d">${esc(o.d)}</p><p class="ref">${esc(o.ref)}</p><button class="lk" data-more>More</button></div><span></span></li>`).join("")}</ul>
      <h2 class="s">Moon sighting</h2><p class="set">1 ${MD.name} ${b ? `is <select id="st0" aria-label="First day of ${MD.name}">${[30, 29].map(d => opt(d, b.LEN() === d, fmt(addD(b.first(), d)))).join("")}</select>` : `was <input type="date" id="st" value="${S.settings.start}" aria-label="First day of ${MD.name}">`} and the month has <select id="ln" aria-label="Days in the month">${opt(30, LEN() === 30, "30 days")}${opt(29, LEN() === 29, "29 days")}</select></p>${M.x.moon ? `<p class="soft">${esc(M.x.moon)}</p>` : ""}<p class="src">Saved on this phone only.${S.sample ? ` This is a sample month. <button class="lk" data-mine>Start mine</button>` : ""}</p></div>`;
    setTimeout(() => main.querySelector(".nights")?.classList.add("on"), RM ? 0 : 620);
  }
  const redraw = () => { const y = scrollY; if (tab === "month") { drawMonth(); main.querySelector(".nights").classList.add("on") } else drawTonight(); scrollTo(0, y) };
  function month(i) { use(i); L = i === now0.m ? clamp(now0.L, 1, LEN()) : 1; hash(MD.key); relight(); ambience(); redraw() }
  /* ---------- resources ---------- */
  const pos = (name, i) => {                                                   // one picture out of a sheet, a hair inside its edges so the next one never shows
    const s = SHEETS[name], e = .01, at = (c, n) => `${((c + e) / (n - 1 + 2 * e) * 100).toFixed(3)}%`, z = n => (n * 100 / (1 - 2 * e)).toFixed(2) + "%"; return `background-image:url(${U(`r_${name}.${s.x || "jpg"}`)});background-size:${z(s.cols)} ${z(s.rows)};background-position:${at(i % s.cols, s.cols)} ${at(Math.floor(i / s.cols), s.rows)}`;
  };
  const droid = /Android/i.test(navigator.userAgent), dir = r => r.ar ? ' dir="rtl" lang="ar"' : "", saver = r => `<button class="lk" data-save="${esc(r.k)}" aria-pressed="${SAVED.has(r.k)}">${SAVED.has(r.k) ? "Saved" : "Save"}</button>`;
  const does = r => `<div class="do"><a class="lk" href="${esc(r.u)}" target="_blank" rel="noopener">${r.g || "Open"}</a>${r.ig && !r.u.includes("instagram.com") ? `<a class="lk" href="https://www.instagram.com/${esc(r.ig)}/" target="_blank" rel="noopener">Instagram</a>` : ""}${saver(r)}</div>`;
  function item(r, sheet) {
    const latin = !/[؀-ۿ]/.test(r.n), h = `<h3${r.ar && !latin ? dir(r) : ""}>${esc(r.n)}</h3>`, p = `<p${dir(r)}>${esc(r.p ? r.p + ". " + r.d : r.d)}${r.o ? ` ${esc(r.o)}.` : ""}</p>${soon(r)}`;
    if (sheet === "tapes") return `<li class="tape"><i style="${pos(sheet, r.i)}"></i><b>${esc(r.t)}</b>${h}<p>${esc(r.by)}. ${esc(r.d)}</p>${does(r)}</li>`;
    if (sheet === "books") return `<li class="bk"><i style="${pos(sheet, r.i)}"></i><div>${h}${r.p ? `<p class="by"${dir(r)}>${esc(r.p)}</p>` : ""}${r.d ? `<p${dir(r)}>${esc(r.d)}</p>` : ""}${soon(r)}${does(r)}</div></li>`;
    return `<li class="pic"><div class="strip ${sheet === "covers" ? "b" : /pods|chan|kidtv/.test(sheet) ? "v" : "t"}">${Array.from({ length: r.c }, (_, i) => `<i style="${pos(sheet, r.i + i)}"></i>`).join("")}</div>${h}${p}${does(r)}</li>`;
  }
  const ARW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  function drawStreet() {
    main.innerHTML = `<div class="walk" id="walk" tabindex="0" aria-label="The newest post, then ${SHOPS.length} shops. Swipe to walk"><div aria-label="${esc(post().t)}"></div>${SHOPS.map(s => `<div id="shop-${s.id}" aria-label="${s.n}"></div>`).join("")}</div><button class="turn" id="prev" aria-label="Back">${ARW("M15 5l-7 7 7 7")}</button><button class="turn" id="next" aria-label="Next shop">${ARW("M9 5l7 7-7 7")}</button><div class="sheet"><div class="names">${SHOPS.map((s, i) => `<button data-shop="${i}">${s.n}</button>`).join("")}</div><div id="shelf"></div></div>`;
    const w = $("walk"); let raf = 0; w.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; const x = w.scrollLeft / (w.clientWidth || 1); Street.at(x); const n = Math.round(x); if (n !== stop()) { if (n) { shop = n - 1; tab = "resources" } else tab = "latest"; nav(); shelf(true) } }) }, { passive: true }); w.scrollLeft = stop() * w.clientWidth; Street.at(stop()); shelf();
  }
  function shelf(soft) {
    const e = $("shelf"), at = stop(), s = SHOPS[shop], k = setOf[s.id] || 0; if (!e) return; main.querySelector(".names").hidden = !at; main.querySelectorAll("[data-shop]").forEach((b, i) => i === shop ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); $("prev").disabled = !at; $("next").disabled = at === SHOPS.length; hash(at ? s.id : pid === outs()[0].id ? "latest" : pid);
    const src = '<p class="src">Picked by Latif from his posts. The links open the shop, app or channel itself.</p>', put = () => { e.innerHTML = !at ? postPage() : (s.id === "apps" ? wall(s) : `<div class="sets">${s.l.map((x, i) => s.l.length > 1 ? `<button data-set="${i}" aria-pressed="${i === k}">${esc(x[0])}</button>` : `<h2 class="s" style="margin:12px 0 0">${esc(x[0])}</h2>`).join("")}</div><ul class="list">${s.l[k][1].map(r => item(r, s.s[k])).join("")}</ul>`) + src };
    clearTimeout(shelf.t); if (!soft || RM) { e.classList.remove("sw"); return put() } e.classList.add("sw"); shelf.t = setTimeout(() => { put(); requestAnimationFrame(() => requestAnimationFrame(() => e.classList.remove("sw"))) }, 130);
  }
  const walkTo = i => { const w = $("walk"); w && w.scrollTo({ left: clamp(i, 0, SHOPS.length) * w.clientWidth, behavior: RM ? "auto" : "smooth" }) };

  /* ---------- the newest post, on the board and under it ---------- */
  const HAS = SHOPS.flatMap(s => s.l.flatMap(([, l], j) => l.map(r => ({ r, sh: s.s[j] })))), day1 = p => { const d = parse(p.on.slice(0, 10)), g = Math.round((today() - d) / 864e5); return g === 0 ? "Today" : g === 1 ? "Yesterday" : fmt(d) };
  const tile = p => `<li><button data-post="${p.id}" aria-label="${esc(p.t)}"${p.id === pid ? ' aria-current="true"' : ""}><img src="${U(`q_${p.id}.webp`)}" alt="" loading="lazy" width="300" height="375"></button></li>`;
  let more = 0;
  function doors(p) {                                                         // where the post sends you: the talk, the ruling, the acts, the dua
    const a = [], x = LEARN.find(q => q.id === p.id); if (p.go) a.push(`<a class="get" href="${esc(p.go[1])}" target="_blank" rel="noopener">${p.go[0]}</a>`); if (p.dua && DUA[p.dua]) a.push(`<button class="get" data-dua="${p.dua}">Read the dua</button>`);
    if (p.act) { const m = MS.find(q => q.MD.key === p.act[0]), l = m && (p.act[1] === "raghaib" ? m.raghaibDay() + 1 : p.act[1]); a.push(l ? `<button class="get" data-night="${m.i}:${l}">Open the acts for ${p.act[1] === "raghaib" ? "that night" : l + " " + m.MD.name}</button>` : '<button class="get" data-go="tonight">Open the a\'mal lanterns</button>') }
    if (x) a.push(`<button class="${a.length ? "lk" : "get"}" data-learn="${x.id}">Read it here, ${mins(x)} minute${mins(x) > 1 ? "s" : ""}</button>`); if (p.v && !a.length) a.push(`<a class="get" href="${esc(p.u)}" target="_blank" rel="noopener">Watch it on Instagram</a>`); return a.join("");
  }
  function postPage() {
    const p = post(), o = outs(), it = HAS.filter(x => x.r.f === p.id), apps = it.filter(x => x.sh === "icons"), rest = it.filter(x => x.sh !== "icons"), d = doors(p), wait = POSTS.filter(q => !o.includes(q)).reverse(), P = part(), a = done(P), n = 12 + more, dr = p.ar ? ' dir="rtl" lang="ar"' : "";
    return `<p class="soft when">${o.includes(p) ? day1(p) : `Goes up ${when(p)}. Only you see this`}</p><h1 class="ttl${p.t.length > 58 ? " long" : ""}"${dr}>${esc(tie(p.t))}</h1>${d ? `<div class="doors">${d}</div>` : ""}<div id="things">${apps.length ? `<ul class="icons list">${apps.map(({ r }) => `<li><button data-app="${r.i}">${icon(r)}<span${dir(r)}>${esc(tie(r.l))}</span></button></li>`).join("")}</ul>` : ""}${rest.length ? `<ul class="list">${rest.map(x => item(x.r, x.sh)).join("")}</ul>` : ""}</div>${p.x ? `<div class="say">${p.x.map(x => `<p${/^[^A-Za-z]*[\u0600-\u06FF]/.test(x) ? ' dir="rtl" lang="ar"' : ""}>${esc(tie(x)).replace(/\n/g, "<br>")}</p>`).join("")}</div>` : ""}${p.src ? `<p class="src from">${p.src.map(esc).join("<br>")}</p>` : ""}${p.u && !(p.v && d.includes(p.u)) ? `<p><a class="lk" href="${esc(p.u)}" target="_blank" rel="noopener">See the post on Instagram</a></p>` : ""}
      ${inYear() ? `<button class="tonite" data-go="tonight"><i class="fan" style="--f:${light(L)}"></i><span><b>${now0.L} ${MD.name}</b>${a ? `${a} of ${P.length} done ${now0.night ? "tonight" : "today"}` : `${now0.night ? "Tonight" : "Today"}'s acts, and your lantern`}</span></button>` : ""}
      <h2 class="s">Every post</h2><ul class="grid">${o.slice(0, n).map(tile).join("")}</ul>${o.length > n ? '<button class="lk" data-older>Show older posts</button>' : ""}${wait.length ? `<h2 class="s">On a timer</h2><p class="soft">${wait.length} posts. Only you see these. Each one moves to the board by itself when it goes up.</p><ul class="grid">${wait.map(tile).join("")}</ul>` : ""}`;
  }
  /* the board is a real poster in the street picture: 2.2 m wide, 5.7 m away, so it moves with the shop front as you walk */
  let bS = 1, bX = 0; const pw = $("post"), pic = id => { const i = new Image; i.alt = ""; i.decoding = "async"; i.src = U(`p_${id}.webp`); i.dataset.id = id; return i };
  function boardAt() { const w = pw.clientWidth || W, h = pw.clientHeight || 470; bS = Math.max(w / 390, h / 470); bX = (w - 390 * bS) / 2; pw.style.setProperty("--s", bS); pw.firstElementChild.style.top = h - (470 - 117.84) * bS + "px" }
  Street.follow((x, light, d) => { const f = pw.firstElementChild, gone = x > .75; f.style.visibility = gone ? "hidden" : ""; if (gone) return; f.style.transform = `translateX(${(bX + (75.26 - 478.9 * x) * bS).toFixed(2)}px)`; f.style.setProperty("--dim", ((1 - Math.min(1, light)) * (.82 - .45 * d)).toFixed(3)) });
  let rolling = null; function roll(id, still) {                              // the poster turns: the old one leaves at the top, the new one follows it up
    const box = $("roll"), old = box.lastElementChild, neu = pic(id); if (old && old.dataset.id === id) { rolling = old; return } rolling = neu; const only = () => [...box.children].forEach(c => c !== neu && c.remove()), put = () => { if (rolling !== neu) return; box.appendChild(neu); if (!old || RM || still || !neu.animate) return only(); const o = { duration: 950, easing: "cubic-bezier(.62,.02,.18,1)", fill: "both" }; old.animate([{ transform: "none" }, { transform: "translateY(-101.5%)" }], o); neu.animate([{ transform: "translateY(101.5%)" }, { transform: "none" }], o).onfinish = only }; neu.decode().then(put, put);
  }
  function showPost(id) { pid = id; roll(id); if (tab !== "latest") return go("latest"); shelf(); scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }) }
  function tapBoard(e) { const b = pw.firstElementChild.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) return; const d = main.querySelector(".doors .get"); if (d) return d.click(); ($("things").firstElementChild || main.querySelector(".say") || $("things")).scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }) }

  /* ---------- the apps: a wall of every one he has shared, and a phone to swipe through them, the way his posts show them ---------- */
  const ASHOP = SHOPS.find(s => s.id === "apps"), APPS = ASHOP ? ASHOP.l.flatMap(x => x[1]) : [], fits = r => !setOf.apps || !!r.ar === (setOf.apps === 2), icon = r => `<i class="ic" style="${pos("icons", r.i)}"></i>`;
  function wall(s) {
    const n = APPS.filter(r => r.ar).length, k = setOf.apps || 0;
    return `<p class="lead" style="margin-top:14px">Every app from the posts. Tap one, here or in the window, to see what it does.</p><div class="sets">${[["All", APPS.length], ["English", APPS.length - n], ["Arabic", n]].map(([t, c], i) => `<button data-set="${i}" aria-pressed="${i === k}">${t} ${c}</button>`).join("")}</div><div class="list">${s.need.map(([t, a]) => { a = a.map(i => APPS[i]).filter(fits); return a.length ? `<h2 class="s">${esc(t)}</h2><ul class="icons">${a.map(r => `<li><button data-app="${r.i}"${r.ar ? ` aria-label="${esc(r.n)}, in Arabic"` : ""}>${icon(r)}<span${dir(r)}>${esc(tie(r.l))}</span></button></li>`).join("")}</ul>` : "" }).join("")}</div>`;
  }
  function tapWindow(e) {                                                     // which icon of the 3D window is under the finger
    const r = $("walk").getBoundingClientRect(), h = $("street").getBoundingClientRect().height, s = Math.max(r.width / 390, h / 470), x = (e.clientX - r.left - r.width / 2) / s + 195, y = e.clientY / s + 470 - h / s; let b = null, bd = 21;
    for (const q of ASHOP.spot) { const d = Math.hypot(q[1] - x, q[2] - y); if (d < bd) { bd = d; b = q } } if (b) { const z = b[3] || ASHOP.z; buzz(8); showApp(b[0], { left: r.left + r.width / 2 + (b[1] - 195 - z / 2) * s, top: (b[2] - 470 - z / 2) * s + h, width: z * s }) }
  }
  const stores = r => {                                                       // where to get it, the right shop for this phone first
    const a = r.s && ["App Store", "Get it on the App Store", "https://apps.apple.com/app/id" + r.s], g = r.p && ["Google Play", "Get it on Google Play", "https://play.google.com/store/apps/details?id=" + r.p], w = r.w && ["Website", "Open the website", r.w], i = r.ig && ["Instagram", "See it on Instagram", `https://www.instagram.com/${r.ig}/`]; return (droid ? [g, w, a, i] : [a, w, g, i]).filter(Boolean);
  };
  let sh = null, shR = 0; const track = $("sh-t"), COLS = 6, spotAt = k => [k % COLS, Math.floor(k / COLS)];        // six to a row, and the wall goes round, so it always moves the way the finger does
  function fill(n, rows) {                                                    // the wall has no edge: places left over are filled with apps that sit far away from there
    const at = Array.from({ length: n }, (_, k) => [k]), out = [...at.keys()], gap = (a, b) => { const p = spotAt(a), q = spotAt(b), x = Math.abs(p[0] - q[0]), y = Math.abs(p[1] - q[1]); return Math.min(x, COLS - x) + Math.min(y, rows - y) };
    for (let h = n; h < rows * COLS; h++) { let b = 0, bs = -99; at.forEach((c, j) => { const s = Math.min(...c.map(k => gap(k, h))) - 3 * c.length; if (s > bs) { bs = s; b = j } }); at[b].push(h); out.push(b) } return out;
  }
  function showApp(i, from) {
    const all = ASHOP.need.flatMap(x => x[1]).map(j => APPS[j]), some = all.filter(fits), a = some.includes(APPS[i]) ? some : all, k = a.indexOf(APPS[i]); sh = { a, n: a.length, p: -1, r: -1, rows: Math.ceil(Math.max(36, a.length) / COLS) };
    track.innerHTML = a.map(r => { const g = stores(r); return `<article><div><p class="nm"${dir(r)}>${esc(r.ar ? r.l : r.n)}</p><h2${dir(r)}>${esc(r.h)} <b>${esc(r.b)}</b></h2><p class="sub"${dir(r)}>${esc(r.d)}</p>${r.o ? `<p class="sub">${esc(r.o)}</p>` : ""}${soon(r)}<p><a class="get" href="${esc(g[0][2])}" target="_blank" rel="noopener">${g[0][1]}</a></p><p class="do">${g.slice(1).map(x => `<a class="lk" href="${esc(x[2])}" target="_blank" rel="noopener">${x[0]}</a>`).join("")}${saver(r)}</p></div></article>` }).join("");
    $("sh-w").innerHTML = fill(sh.n, sh.rows).map(j => `<li>${icon(a[j])}<span${dir(a[j])}>${esc(a[j].l)}</span></li>`).join(""); open($("show")); sizeShow(); track.scrollLeft = k * track.clientWidth; pan(k); document.fonts && document.fonts.ready.then(() => sh && sh.a === a && reShow());
    if (from && !RM && track.animate) {                                       // the icon you touched flies onto the phone
      const q = $("sh-w").children[k], b = q.firstElementChild.getBoundingClientRect(), f = document.createElement("i"), z = q.firstElementChild.offsetWidth * 1.55; f.className = "ic"; f.style.cssText = pos("icons", APPS[i].i) + `;position:fixed;z-index:26;left:0;top:0;width:${z}px;height:${z}px;transform-origin:0 0`; body.appendChild(f); q.style.visibility = "hidden";
      f.animate([{ transform: `translate(${from.left}px,${from.top}px) rotate(0deg) scale(${from.width / z})` }, { transform: `translate(${b.left + b.width / 2}px,${b.top + b.height / 2}px) rotate(-12deg) translate(${-z / 2}px,${-z / 2}px)` }], { duration: 560, easing: "cubic-bezier(.3,.85,.25,1)", fill: "both" }).onfinish = () => { f.remove(); q.style.visibility = "" };
    }
  }
  /* the page of his posts is 1080 wide: --k is one of its pixels here */
  function sizeShow() { const e = $("show"), w = e.clientWidth, h = Math.max(...[...track.children].map(x => x.firstElementChild.offsetHeight)); sh.k = Math.max(.12, Math.min(w, 620, (e.clientHeight - 56 - h) * 1.27) / 1080); sh.p = -1; e.style.setProperty("--k", sh.k + "px"); e.style.setProperty("--off", (w - sh.k * 1080) / 2 + "px"); e.style.setProperty("--txt", h + "px") }
  const reShow = () => { const r = Math.max(0, sh.r); sizeShow(); track.scrollLeft = r * track.clientWidth; pan(r) };
  function pan(p) {                                                           // p = which app the finger is on, 3.5 = halfway from the fourth to the fifth
    if (!sh || Math.abs(p - sh.p) < .0005) return; sh.p = p; p = clamp(p, 0, sh.n - 1); const i = Math.floor(p), f = p - i, m = f * f * (3 - 2 * f), a = spotAt(i), b = spotAt(Math.min(sh.n - 1, i + 1)), x = a[0] + (b[0] - a[0] + (b[0] < a[0] ? COLS : 0)) * m, y = a[1] + (b[1] - a[1]) * m, X = 357 * sh.k, Y = 400 * sh.k, li = $("sh-w").children;
    for (let j = 0; j < li.length; j++) {
      const c = spotAt(j), e = li[j]; let dx = c[0] - x, dy = c[1] - y; dx -= COLS * Math.round(dx / COLS); dy -= sh.rows * Math.floor((dy + 1.5) / sh.rows); if (Math.abs(dx) > 2.6) { e.style.display = "none"; continue }
      const n = j < sh.n ? Math.max(0, 1 - Math.abs(j - i - m)) : 0, o = 1 + .24 / Math.max(1, Math.hypot(dx, dy)); e.style.display = ""; e.style.transform = `translate(${(dx * X * o).toFixed(1)}px,${(dy * Y * o).toFixed(1)}px) scale(${(1 + .55 * n).toFixed(3)})`; e.style.opacity = (.5 + .5 * n).toFixed(2); e.lastElementChild.style.opacity = ((1 - n) * clamp(1.4 + dy * 2.4, 0, 1)).toFixed(2);
    }
    $("sh-p").style.transform = `rotate(${(-12 - 1.8 * Math.sin(Math.PI * f)).toFixed(2)}deg)`; $("sh-v").style.transform = `translateX(${(-54 * p / Math.max(1, sh.n - 1)).toFixed(2)}%)`; const r = Math.round(p); if (r !== sh.r) { sh.r = r; $("sh-n").textContent = `${r + 1} of ${sh.n}`; $("sh-b").disabled = !r; $("sh-f").disabled = r === sh.n - 1 }
  }
  track.addEventListener("scroll", () => { if (!shR) shR = requestAnimationFrame(() => { shR = 0; pan(track.scrollLeft / (track.clientWidth || 1)) }) }, { passive: true });
  const stepApp = d => sh && track.scrollTo({ left: clamp(sh.r + d, 0, sh.n - 1) * track.clientWidth, behavior: RM ? "auto" : "smooth" }); $("sh-b").onclick = () => stepApp(-1); $("sh-f").onclick = () => stepApp(1);

  /* ---------- moving between the three ---------- */
  const hash = h => { try { history.replaceState(null, "", "#" + h) } catch { } };
  let streetP = null, laneP = null; const street = () => streetP || (streetP = Street.init($("street"), [5, ...SHOPS.map(s => s.c)], U).then(() => { ambience(); Street.snap(); body.classList.add("lit") }).catch(e => { console.warn("no street:", e.message); body.classList.add("nostreet") }));
  let got = 0; const bar = n => { got += n; $("load").lastElementChild.style.transform = `scaleX(${Math.min(1, got / 1.15e6 + .04)})` };
  /* the lane loads the first time you open it. The acts are on the page at once, and the picture comes up behind them */
  const lane = () => laneP || (body.classList.add("wait"), laneP = Scene.init($("lane"), "", bar).then(() => {
    glOK = true; body.classList.remove("wait"); measure(); ambience(); Scene.snap(); relight(true); if (onStreet()) return Scene.show(false); Scene.jump({ up: tab === "month" ? 1 : 0, dolly: 0, glow: 1 }); onScroll();
    if (tab === "tonight" && !store.get("latif-app-seen", 0)) return intro(); if (tab === "tonight" && !RM) { const a = lights(); Scene.lanterns(Array(30).fill(0), true); a.forEach((v, i) => v && setTimeout(() => Scene.lanterns(a.map((x, j) => j <= i ? x : 0)), 250 + i * 55)); setTimeout(() => relight(), 250 + 30 * 55) } setTimeout(here, 900);
  }).catch(e => { console.warn("no lane:", e.message); glOK = false; body.classList.remove("wait"); body.classList.add("nogl") }));
  function nav() { for (const b of $("bar").children) b.dataset.go === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); main.className = onStreet() ? "res" : tab; $("go-tonight").textContent = now0.night ? "Tonight" : "Today"; $("go-month").textContent = MS[now0.m].MD.name }
  function go(t, o = {}) {
    const from = tab, was = onStreet(); tab = t; const st = onStreet(); timers.forEach(clearTimeout); timers = []; now0 = live(); if (o.m !== undefined) use(o.m); if (o.L) L = clamp(o.L, 1, LEN()); else if ((t === "tonight" || st) && from !== t) { use(now0.m); L = clamp(now0.L, 1, LEN()) } nav();
    if (st && was && $("walk") && !o.now) { walkTo(stop()); if (t === from) shelf(); return scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }) }
    measure(); const paint = () => { t === "tonight" ? drawTonight() : t === "month" ? drawMonth() : drawStreet(); scrollTo(0, 0); onScroll(); ambience(); if (!st) hash(t === "month" ? MD.key : t) }; relight();
    if (st) { const enter = () => { body.classList.add("res"); measure(); paint(); street().then(() => { if (!onStreet()) return; if (Street.isReady()) Street.show(true); glOK && timers.push(setTimeout(() => Scene.show(false), 500)) }) }; if (glOK && !was && !o.now && !RM) { Scene.set({ up: 0, dolly: 10, glow: 1.5 }); timers.push(setTimeout(enter, 330)) } else enter() }
    else { body.classList.remove("res"); if (was) timers.push(setTimeout(() => Street.show(false), 500)); lane(); if (glOK) { Scene.show(true); if (was) Scene.jump({ dolly: 8, glow: 1 }); Scene.set({ up: t === "month" ? 1 : 0, dolly: 0, glow: 1 }); if (o.now) Scene.jump({ up: t === "month" ? 1 : 0 }) } paint(); if (glOK && t === "tonight" && !store.get("latif-app-seen", 0)) intro() }
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)), i = SHOPS.findIndex(s => s.id === h), q = POSTS.find(p => p.id === h), m = MS.findIndex(x => x.MD.key === h); if (i >= 0) { shop = i; return go("resources", { now: true }) } if (m >= 0) return go("month", { now: true, m, L: m === now0.m ? now0.L : 1 }); if (/^(month|tonight|resources)$/.test(h)) return go(h, { now: true });
    pid = (q || outs()[0]).id; roll(pid, true); go("latest", { now: true });
  }
  const slim = () => { const P = part(), a = done(P), b = P.length, s = $("slim"); s.children[0].style.setProperty("--f", light(L)); s.children[1].textContent = L + " " + MD.name; s.children[2].textContent = b ? `${a} of ${b}` : "" };
  let hW = 44, hOn = false; const here = () => { const e = $("here"); e.textContent = now0.night ? "tonight" : "today"; hW = e.offsetWidth; hOn = glOK && tab === "tonight" && isLive() && scrollY < 7 && !/intro|play|boot/.test(body.className); e.classList.toggle("on", hOn); if (glOK) Scene.wake() };
  Scene.follow(() => { if (!hOn) return; const q = Scene.place(L - 1); $("here").style.transform = `translate(${clamp(q.x - hW / 2, 6, W - hW - 6).toFixed(1)}px,${(q.y + q.h + 5).toFixed(1)}px)` });
  function onScroll() {
    const y = scrollY, st = stage * SC, wide = innerWidth >= 900, on = !wide && y > (onStreet() ? innerHeight * .45 : st * .60); $("top").classList.toggle("on", on); $("slim").style.visibility = tab === "tonight" ? "" : "hidden"; if (on && tab === "tonight") slim(); if (!glOK) return; if (tab === "tonight") { Scene.set({ dolly: wide ? Math.min(5, y / 300) : clamp(y / st * 9, 0, 9) }) } if (hOn !== (tab === "tonight" && isLive() && y < 7)) here(); if (!onStreet()) Scene.show(wide || y < st);
  }
  addEventListener("scroll", onScroll, { passive: true }); let rT; addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { measure(); if (tab === "month") { drawMonth(); main.querySelector(".nights").classList.add("on") } else if (onStreet()) { const w = $("walk"); if (w) { w.scrollLeft = stop() * w.clientWidth; Street.at(stop()) } } onScroll(); if (sh) reShow() }, 120) });

  /* ---------- a spark leaves the tick and lights the lantern ---------- */
  function fly(el, l, then) {
    if (RM || !el.animate) return then(); const r = el.getBoundingClientRect(), a = [r.left + r.width / 2, r.top + r.height / 2]; let b; if ($("top").classList.contains("on") || !glOK || tab !== "tonight" || l !== L) { const m = $("slim").children[0].getBoundingClientRect(); b = m.width && $("top").classList.contains("on") ? [m.left + m.width / 2, m.top + m.height * .6] : [W / 2, 40] } else { const q = Scene.place(l - 1); b = [q.x, q.y + q.h * .58] }
    const c = [(a[0] + b[0]) / 2 + (a[0] < b[0] ? -84 : 84), b[1] + (a[1] - b[1]) * .32], pts = Array.from({ length: 19 }, (_, i) => { const t = i / 18, u = 1 - t; return `translate(${u * u * a[0] + 2 * u * t * c[0] + t * t * b[0]}px,${u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]}px)` });
    for (let j = 0; j < 12; j++) { const s = document.createElement("i"); s.className = "fly"; body.appendChild(s); const z = 1 - j * .07; const an = s.animate(pts.map((p, i) => ({ transform: `${p} scale(${z * (1.25 - i / 18 * .7)})`, opacity: (j ? .62 - j * .048 : 1) })), { duration: 820, delay: j * 17, easing: "cubic-bezier(.45,.05,.35,1)", fill: "both" }); an.onfinish = () => { s.remove(); if (!j) then() } }
  }
  let undo = null, tT; const toast = (m, u, w = "Undo") => { const t = $("toast"); t.firstElementChild.textContent = m; t.lastElementChild.hidden = !u; t.lastElementChild.textContent = w; undo = u; t.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("on"), 4200) };
  const refresh = id => { const [k, it] = cur[id] || [], e = main.querySelector(`[data-id="${CSS.escape(id)}"]`), l = $("lead"); if (e) { const ok = isDone(k, it); e.classList.toggle("ok", ok); e.querySelector(".tick").setAttribute("aria-pressed", ok); const n = e.querySelector(".n span"); if (n) n.textContent = S.days[k]?.cnt[it.id] || 0 } if (l) l.innerHTML = lead(); main.querySelectorAll("[data-tl]").forEach(s => s.textContent = count1(tallies[s.dataset.tl])); slim() };
  function tick(id, el) {
    const [k, it, l] = cur[id], o = day(k), on = !isDone(k, it); o.done[it.id] = on; if (it.n) o.cnt[it.id] = on ? Math.max(it.n, o.cnt[it.id] || 0) : 0; keep(); refresh(id); buzz(on ? 12 : 0);
    if (on) fly(el, l, () => { relight(); glOK && Scene.flare(l - 1) }); else relight();
  }

  /* ---------- things that open over the page ---------- */
  let openE = null, backTo = null; const open = e => { if (openE && openE !== e) openE.hidden = true; else backTo = document.activeElement; openE = e; e.hidden = false; body.style.overflow = "hidden"; if (glOK && innerWidth < 900) Scene.show(false); $("toast").classList.remove("on"); (e.querySelector("[tabindex='-1'],input") || e).focus({ preventScroll: true }) }; let onClose = null;
  function close() { if (!openE) return; openE.hidden = true; openE = null; sh = null; body.style.overflow = ""; if (glOK && !onStreet()) onScroll(); const f = onClose; onClose = null; f && f(); backTo && backTo.isConnected && backTo.focus({ preventScroll: true }) }
  /* the dua: every line on the page, a gold mark keeps your place */
  let rd = null; const rb = $("rd-b"), mark = i => { rd.i = i; rb.querySelectorAll("li").forEach((p, j) => p.classList.toggle("at", j === i)); $("rd-p").style.transform = `scaleX(${(i + 1) / rd.n})`; if (i < 2 || i > rd.n - 2) delete POS[rd.tx]; else POS[rd.tx] = i; clearTimeout(rd.t); rd.t = setTimeout(() => store.set(MS[0].KEY + "-pos", POS), 250) };
  const goLine = (i, how = "smooth") => { const p = rb.querySelectorAll("li")[i]; if (!p) return; const H = rb.clientHeight, M = Math.max(1, rb.scrollHeight - H); rd.hold = Date.now() + (how === "smooth" ? 600 : 60); mark(i); rb.scrollTo({ top: clamp((p.offsetTop - rb.offsetTop + p.offsetHeight / 2) / (1 + H / M), 0, M), behavior: RM ? "auto" : how }) };
  const TX = {}; for (const m of MS) for (const k in m.TX) TX[k] = { ...m.TX[k], en: m.MD.en };
  function read(tx, title, note, at) {
    const t = TX[tx]; if (!t) return; rd = { tx, n: t.l.length, i: 0, title, note }; $("rd-t").textContent = title; $("rd-tr").setAttribute("aria-pressed", RD.tr); rb.classList.toggle("notr", !RD.tr); rb.style.setProperty("--as", RD.size + "px");
    rb.innerHTML = (note ? `<p class="d">${esc(note)}</p>` : "") + `<ol>${t.l.map(l => `<li><p class="a" lang="ar">${esc(l[0])}</p>${l[1] ? `<p class="tr">${esc(l[1])}</p>` : ""}${l[2] ? `<p class="en">${esc(l[2])}</p>` : ""}</li>`).join("")}</ol><p class="src">${esc(t.src)}. ${esc(t.chk || "Checked against Mafatih and duas.org.")}${t.l.some(l => l[2]) ? "" : ` <a class="lk" href="${t.en}" target="_blank" rel="noopener">English on duas.org</a>`}</p>`;
    open($("read")); const p = at ?? POS[tx] ?? 0; rb.scrollTop = 0; requestAnimationFrame(() => { p >= 2 ? goLine(p, "auto") : mark(0); if (p >= 2 && at === undefined) toast(`Carrying on from line ${p + 1} of ${rd.n}`, () => goLine(0), "Start again") });
  }
  rb.addEventListener("scroll", () => { if (!rd || Date.now() < rd.hold) return; const H = rb.clientHeight, M = Math.max(1, rb.scrollHeight - H), y = rb.scrollTop + H * clamp(rb.scrollTop / M, 0, 1), ps = rb.querySelectorAll("li"); let b = 0; for (let j = 0; j < ps.length; j++) if (ps[j].offsetTop - rb.offsetTop <= y) b = j; if (b !== rd.i) mark(b) }, { passive: true });
  rb.addEventListener("click", e => { const p = e.target.closest("li"); if (!p) return; const i = [...rb.querySelectorAll("li")].indexOf(p); goLine(i === rd.i ? Math.min(rd.n - 1, i + 1) : i); buzz(6) });
  const resize = d => { RD.size = clamp(RD.size + d, 19, 46); store.set("latif-app-reader", RD); rb.style.setProperty("--as", RD.size + "px"); goLine(rd.i, "auto") }; $("rd-m").onclick = () => resize(-3); $("rd-l").onclick = () => resize(3); $("rd-tr").onclick = () => { RD.tr = !RD.tr; store.set("latif-app-reader", RD); rb.classList.toggle("notr", !RD.tr); $("rd-tr").setAttribute("aria-pressed", RD.tr); goLine(rd.i, "auto") };

  /* the counter */
  const IKH = [["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "Bismi llāhi r-raḥmāni r-raḥīm"], ["قُلْ هُوَ اللَّهُ أَحَدٌ", "Qul huwa llāhu aḥad"], ["اللَّهُ الصَّمَدُ", "Allāhu ṣ-ṣamad"], ["لَمْ يَلِدْ وَلَمْ يُولَدْ", "Lam yalid wa lam yūlad"], ["وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", "Wa lam yakun lahū kufuwan aḥad"]], SLW = [["اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ", "Allāhumma ṣalli ʿalā Muḥammadin wa āli Muḥammad"]], SAYS = MS.map(m => ({ slw: SLW, fri100: IKH, ikhlas: IKH, ...m.MD.say() }));
  let ct = null; const val = () => ct.k === "m" ? S.totals[ct.it.id] || 0 : day(ct.k).cnt[ct.it.id] || 0;
  const glow = () => { if (M.i === now0.m && inYear()) day(now0.L - 1).m = 1 };           // a month-long count lights tonight's lantern a little
  function setC(v) { v = Math.max(0, v); if (ct.k === "m") { if (v > val()) glow(); S.totals[ct.it.id] = v } else { day(ct.k).cnt[ct.it.id] = v; if (v < ct.goal) day(ct.k).done[ct.it.id] = false } keep(); showC() }
  function showC() { const c = val(); $("count").style.setProperty("--f", Math.min(1, c / ct.goal)); $("ct-n").textContent = c.toLocaleString(); $("ct-of").textContent = c >= ct.goal ? `of ${ct.goal.toLocaleString()}. Done, may Allah accept it` : c ? `of ${ct.goal.toLocaleString()}` : `of ${ct.goal.toLocaleString()}. Tap anywhere to count` }
  function count(id) {
    const [k, it, l] = cur[id], c = k === "m" ? S.totals[it.id] || 0 : S.days[k]?.cnt[it.id] || 0; ct = { k, it, l, id, goal: k === "m" ? (it.marks || []).find(x => x > c) || it.goal : it.n, was: c }; $("ct-t").textContent = it.t; const say = SAYS[M.i][it.id] || (it.tx && TX[it.tx] ? TX[it.tx].l.slice(0, 4) : []);
    $("ct-say").innerHTML = say.map(x => `<p><span class="a" lang="ar">${esc(x[0])}</span><span class="tr">${esc(x[1])}</span></p>`).join(""); $("ct-say").scrollTop = 0; showC(); open($("count")); $("ct-tap").focus({ preventScroll: true }); onClose = () => { const c = ct, done = val() >= c.goal && c.was < c.goal; ct = null; if (c.k === "m") { redraw(); relight(); if (glOK && (S.totals[c.it.id] || 0) > c.was && M.i === now0.m) Scene.flare(now0.L - 1); return } refresh(c.id); const el = main.querySelector(`[data-id="${CSS.escape(c.id)}"] .tick`); done && el ? fly(el, c.l, () => { relight(); glOK && Scene.flare(c.l - 1) }) : relight() };
  }
  $("ct-tap").onclick = () => { const c = val() + 1, f = $("ct-f"); setC(c); f.classList.add("hit"); setTimeout(() => f.classList.remove("hit"), 60); buzz(c === ct.goal ? [60, 40, 60] : 8) }; $("ct-u").onclick = () => setC(val() - 1); $("ct-z").onclick = () => setC(0);

  /* one thing to learn */
  const rich = s => s.split(/\n\n+/).map(p => `<p>${esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
  function learn(id) {
    const p = LEARN.find(x => x.id === id), t = nowOn(), past = LEARN.filter(x => x.on <= t && x !== p).reverse(), next = LEARN.find(x => x.on > t);
    $("ln-b").innerHTML = band(p, p.r ? "Everyday rulings" : p.id[0] === "E" ? "From the book" : "From the talk").replace("<h2>", '<h2 id="ln-t">').replace(/<button.*?<\/button>/, "") + `<article class="piece">${p.verse ? `<section><p class="a" lang="ar">${esc(p.verse.ar)}</p><p>${esc(p.verse.en)}</p><p class="f">${esc(p.verse.ref)}</p></section>` : ""}${p.s.map(s => `<section>${s.t ? `<h3>${esc(s.t)}</h3>` : ""}${s.q ? `<div class="q">${rich(s.x).replace(/<p>/g, '<p class="q">')}</div>` : rich(s.x)}${s.f ? `<p class="f">${esc(s.f)}</p>` : ""}</section>`).join("")}<div class="end"><p class="f">${esc(p.src)}</p><a class="lk" href="${esc(p.u)}" target="_blank" rel="noopener">${p.v ? /instagram\.com/.test(p.u) ? "Watch the clip" : "Watch the full talk" : p.r ? "Read it on sistani.org" : "Read the whole article"}</a></div>${next ? `<h2 class="s">Tomorrow night</h2><p class="soft">${esc(next.t)}</p>` : ""}${past.length ? `<h2 class="s">Earlier nights</h2><ul class="more">${past.map(x => `<li><button data-learn="${x.id}">${esc(x.t)}<small>${esc(x.by)}</small></button></li>`).join("")}</ul>` : ""}</article>`; open($("learn")); $("ln-b").scrollTop = 0; $("learn").classList.remove("rd");
  }
  $("ln-b").addEventListener("scroll", () => $("learn").classList.toggle("rd", $("ln-b").scrollTop > $("ln-b").firstElementChild.offsetHeight - 58), { passive: true });
  /* search: duas, what we learned, every shop, app, show and tape */
  const ALL = SHOPS.flatMap((s, i) => s.l.flatMap(([n, l], j) => l.map(r => ({ r, s, i, j, n })))), DUAS = MS.map(m => {
    const o = {}, add = (i, w) => i.tx && !o[i.tx] && (o[i.tx] = { t: i.t.replace(/^(Dua|Then): /, ""), w, d: i.d }); m.DAILY.forEach(i => add(i, "Every day")); m.FRIDAY.forEach(i => add(i, "Fridays")); m.NIGHTLY.forEach(i => add(i, "Every night")); m.MONTH.forEach(i => add(i, "Over the month")); for (const k in m.SPEC) m.SPEC[k].forEach(i => add(i, (k[0] === "n" ? "Night of " : "Day of ") + k.slice(1) + " " + m.MD.name)); m.LAST.forEach(i => add(i, "The last day")); m.MD.findExtra.forEach(i => add(i, i.when)); return o;
  }), DUA = Object.assign({}, ...DUAS);
  const flat = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640'’‘`]/g, "").replace(/[-‑]/g, " ");      // Sha'ban = shaban, al-Kafi = al kafi, and Arabic without its marks
  function find() {
    const q = flat($("sr-q").value.trim()), hit = s => flat(s).includes(q), sec = (t, a) => a.length ? `<h2 class="s">${t}</h2><ul>${a.join("")}</ul>` : "", res = x => x.s === ASHOP ? `<li><button data-app="${x.r.i}"${dir(x.r)}>${esc(x.r.ar ? x.r.l : x.r.n)}<small>${esc(x.r.h)} ${esc(x.r.b)}</small></button></li>` : `<li><a href="${esc(x.r.u)}" target="_blank" rel="noopener">${esc(x.r.n)}<small>${esc(x.s.n)}${x.r.by ? ", " + esc(x.r.by) : x.r.p ? ", " + esc(x.r.p) : ""}</small></a></li>`, duas = (D, m) => Object.keys(D).filter(k => !q || hit([D[k].t, D[k].w, TX[k].l[0][0], TX[k].l[0][1], m.MD.name].join(" "))).map(k => `<li><button data-dua="${k}">${esc(D[k].t)}<small>${esc(D[k].w)}</small></button></li>`), d = [...MS.keys()].sort((a, b) => (b === now0.m) - (a === now0.m)).map(i => sec("Duas of " + MS[i].MD.name, duas(DUAS[i], MS[i])) + (q ? sec("Nights and days of " + MS[i].MD.name, Object.values(special(MS[i])).filter(x => hit(x.t + " " + MS[i].MD.name)).map(x => `<li><button data-night="${x.m}:${x.l}">${esc(x.t)}<small>${x.nt ? "Night of " : ""}${x.l} ${MS[i].MD.name}</small></button></li>`)) : "")).join(""), t = nowOn();
    $("sr-b").innerHTML = q ? (sec("Posts", outs().filter(p => hit([p.t, ...(p.x || [])].join(" "))).slice(0, 12).map(p => `<li><button data-post="${p.id}"${p.ar ? ' dir="rtl"' : ""}>${esc(p.t)}<small>${day1(p)}</small></button></li>`)) + d + sec("To learn", LEARN.filter(x => x.on <= t && hit(x.t + " " + x.by + " " + (x.book || ""))).map(x => `<li><button data-learn="${x.id}">${esc(x.t)}<small>${esc(x.by)}</small></button></li>`)) + sec("Resources", ALL.filter(x => hit([x.r.n, x.r.l, x.r.h, x.r.b, x.r.d, x.r.by, x.s === ASHOP ? "" : x.r.p, x.s.n, x.r.ig].join(" "))).slice(0, 40).map(res)) || `<p class="soft" style="padding-top:20px">Nothing by that name.</p>`) : sec("Saved", ALL.filter(x => SAVED.has(x.r.k)).map(res)) + d;
  }
  $("sr-q").addEventListener("input", find); $("find").onclick = () => { $("sr-q").value = ""; find(); open($("search")); $("sr-q").focus() };

  /* ---------- the month in twelve seconds ---------- */
  function play() {
    if (!glOK) return; const back = S, rel = M.i - now0.m, demo = S.sample || rel > 0, ends = demo || rel < 0 ? LEN() : clamp(now0.L, 1, LEN()), G = M.x.green || []; if (demo) sample(LEN() + 1); const lit = lights(); setS(back);      // a month still to come plays with made-up lights, and none of it is kept
    scrollTo(0, 0); body.classList.add("play"); const e = document.createElement("div"); e.id = "play"; e.innerHTML = `<h1><b>1</b><span>${MD.name}</span></h1><p></p>`; body.appendChild(e); Scene.show(true); Scene.tonight(-1); Scene.set({ up: 0, dolly: 0, fade: Math.min(innerHeight / SC, 560) }); Scene.sunAltitude(-30); Scene.lanterns(Array(30).fill(0)); let l = 0, tm2, hold = 0;
    const stop = () => { clearInterval(tm2); removeEventListener("pointerdown", stop); e.remove(); body.classList.remove("play"); go(tab, tab === "tonight" ? { L } : {}) }, step = () => {
      if (hold-- > 0) return; if (l >= ends) { clearInterval(tm2); tm2 = setTimeout(stop, 3200); return } l++; e.querySelector("b").textContent = l; const w = M.x.play.find(x => x[0] === l), q = e.lastElementChild; if (w) { q.classList.remove("on"); setTimeout(() => { q.textContent = tie(w[1]); q.classList.add("on") }, l > 1 && !RM ? 330 : 0) }
      Scene.moon(Scene.moonAt(+dateOf(l - 1) + 21 * 36e5)); Scene.lanterns(lit.map((v, i) => i < l ? v : 0)); if (lit[l - 1]) Scene.flare(l - 1); if (G.length) { Scene.green(G.includes(l) ? 1 : .42, G.map(n => n - 1)); if (G.includes(l)) hold = l === 15 ? 6 : 3 } Scene.set({ dolly: 3.2 * l / 30 });
    };
    setTimeout(() => { if (body.classList.contains("play")) { step(); tm2 = setInterval(step, RM ? 200 : 370); addEventListener("pointerdown", stop) } }, 900);
  }
  /* ---------- first time ---------- */
  function intro() {
    body.classList.add("intro"); const e = $("intro"); e.hidden = false; Scene.lanterns(Array(30).fill(0), true); Scene.tonight(-1); const t = [], at = (ms, f) => t.push(setTimeout(f, RM ? 0 : ms)), on = i => $(i).classList.add("on"); at(700, () => on("in-1")); at(2000, () => on("in-2")); for (let i = 0; i < 30; i++) at(2100 + i * 42, () => Scene.flare(i)); at(4000, () => { on("in-3"); relight() }); at(5000, () => on("in-go"));
    const end = () => { t.forEach(clearTimeout); store.set("latif-app-seen", 1); e.hidden = true; body.classList.remove("intro"); relight(); here() }; $("in-go").onclick = end; e.addEventListener("click", x => { if (x.target.id === "in-go") return; t.forEach(clearTimeout); ["in-1", "in-2", "in-3", "in-go"].forEach(on); relight() });
  }

  /* ---------- taps ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest("button,a"); if (!b) return; const d = b.dataset;
    if (d.go) d.go === "tonight" ? go("tonight", { m: now0.m, L: now0.L }) : d.go === "latest" ? showPost(outs()[0].id) : d.go === tab ? scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }) : go(d.go); else if (d.post) { close(); showPost(d.post) } else if (d.older !== undefined) { more += 24; const y = scrollY; shelf(); scrollTo(0, y) } else if (d.close !== undefined) close(); else if (d.tick) tick(d.tick, b); else if (d.more !== undefined) { const o = b.closest(".act").classList.toggle("open"); b.textContent = o ? "Less" : "More" }
    else if (d.read) { const [, it] = cur[d.read]; read(it.tx, it.t, it.d) } else if (d.count) count(d.count); else if (d.fold) { fold[d.fold] = 1; const y = scrollY; drawTonight(); scrollTo(0, y) } else if (d.learn) learn(d.learn); else if (d.dua) { const x = DUA[d.dua]; read(d.dua, x.t, x.d) } else if (d.app) showApp(+d.app, openE ? null : b.querySelector(".ic")?.getBoundingClientRect())
    else if (d.night) { close(); const [m, l] = d.night.split(":").map(Number); go("tonight", { m, L: l }) } else if (d.month) month(+d.month); else if (d.now !== undefined) go("tonight", { m: now0.m, L: now0.L }); else if (d.play !== undefined) play(); else if (d.shop) walkTo(+d.shop + 1); else if (b.id === "prev") walkTo(stop() - 1); else if (b.id === "next") walkTo(stop() + 1); else if (d.set) { setOf[SHOPS[shop].id] = +d.set; shelf() }
    else if (d.save) { SAVED.has(d.save) ? SAVED.delete(d.save) : SAVED.add(d.save); store.set("latif-app-saved", [...SAVED]); const on = SAVED.has(d.save); b.textContent = on ? "Saved" : "Save"; b.setAttribute("aria-pressed", on); if (on) toast("Saved. Find it under Search") }
    else if (d.add) { S.totals[d.add] = (S.totals[d.add] || 0) + 100; glow(); keep(); redraw(); relight(); toast("Added 100", () => { S.totals[d.add] -= 100; keep(); redraw() }) } else if (d.once) { const k = "once_" + d.once; S.totals[k] = !S.totals[k]; keep(); b.setAttribute("aria-pressed", S.totals[k]); b.closest(".act").classList.toggle("ok", S.totals[k]) }
    else if (d.mine !== undefined) { const old = S, m = M.i; setS({ ...fresh(M), settings: S.settings }); keep(); go(tab, { m, L }); toast("Your month is empty and ready", () => { use(m); setS(old); keep(); go(tab, { m, L }) }) } else if (b.id === "logo") showPost(outs()[0].id); else if (b.id === "slim") scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); else if (b === $("toast").lastElementChild) { undo && undo(); undo = null; $("toast").classList.remove("on") }
  });
  main.addEventListener("click", e => { if (tab === "latest" && e.target.closest("#walk")) return tapBoard(e); if (tab === "resources" && ASHOP && SHOPS[shop] === ASHOP && Street.isReady() && e.target.closest("#walk")) tapWindow(e) });
  main.addEventListener("change", e => { const v = e.target.value, b = MS[M.i - 1]; if (e.target.id === "st" && v) S.settings.start = v; else if (e.target.id === "ln") S.settings.len = +v; else if (e.target.id === "st0") { b.S.settings.len = +v; store.set(b.KEY, b.S) } else return; if (e.target.id !== "st0") keep(); go("month", { m: M.i, L: 1 }) });
  addEventListener("keydown", e => { if (e.key === "Escape") return close(); if (sh && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); return stepApp(e.key === "ArrowRight" ? 1 : -1) } if (openE || /INPUT|SELECT/.test(document.activeElement.tagName)) return; const x = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (x && onStreet()) { e.preventDefault(); walkTo(stop() + x) } }); addEventListener("hashchange", route);
  let newest = pid; setInterval(() => {
    const q = outs()[0].id, was = newest; if (q !== was) { newest = q; if (tab === "latest" && pid === was && !openE) { pid = q; roll(q); shelf() } }
    const n = live(); if (n.A !== now0.A || n.night !== now0.night) { if (!openE && onStreet()) { now0 = n; use(n.m); L = clamp(n.L, 1, LEN()); nav(); ambience(); if (tab === "latest" && scrollY < 80) shelf() } else if (!openE && tab === "tonight" && isLive()) { now0 = n; go("tonight", { m: n.m, L: n.L }) } } else ambience() }, 6e4);

  /* ---------- start ---------- */
  route(); body.classList.remove("boot"); newest = outs()[0].id;
  if (tab === "latest" && pid === newest && outs()[1] && !RM) {               // you arrive as the board turns to the newest one
    const box = $("roll"), was = outs()[1].id, a = pic(was), b = pic(newest); let went = 0; const turn = ok => { if (went++) return; if (pid !== newest || !ok) return roll(pid, true); box.replaceChildren(a); setTimeout(() => pid === newest && roll(newest), 650) }; rolling = null; Promise.all([a.decode(), b.decode()]).then(() => turn(1), () => turn(0)); setTimeout(() => turn(0), 2200);
  }
  /* the lane's files come in quietly once the street is up, so Tonight opens at once */
  streetP && streetP.then(() => Street.rest()).then(() => { if (!navigator.connection?.saveData) setTimeout(() => laneP || ["scene.json", "albedo.jpg", "base.jpg", "glow.jpg", "lanterns.jpg", "mask.png", "shrine.jpg", "fanous.jpg", "moon.jpg"].forEach(n => fetch(U(n)).catch(() => 0)), 2500) });
  /* on the live site: is there a newer post than the copy this phone kept? */
  let asked = 0; const news = () => { if (!SITE.pub || Date.now() - asked < 6e4) return; asked = Date.now(); fetch((SITE.base || "") + "data/latest.json", { cache: "no-store" }).then(x => x.json()).then(({ v }) => { if (v === SITE.v || openE || !onStreet() || scrollY > 80) return; try { if (sessionStorage.getItem("v") === v) return; sessionStorage.setItem("v", v) } catch { return } location.replace(location.pathname + "?n=" + v + (/^#(latest)?$/.test(location.hash) ? "" : location.hash)) }).catch(() => 0) }; news(); document.addEventListener("visibilitychange", () => document.hidden || news());
}
