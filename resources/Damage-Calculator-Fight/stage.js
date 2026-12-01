/* The game's stage for the Damage Calculator's Fight tab: how an attack plays out frame by frame, and how the game
   draws it. The IAS Calculator's attack preview, made to take its setup as arguments (website/resources/
   IAS-Calculator.html keeps its own copy until the fight's branch is merged), and the fight's own monsters, floors and
   palettes (Fight-Sprites/, written from the game's files). Served on the website as it is, comments too. */
(function () {
  "use strict";

  /* One attack, a game frame at a time (the IAS Calculator's timeline(), traced 2026-11-18): each entry the animation
     frame (or sequence step) drawn and whether a hit lands. Game frame i draws the animation where it stands at that
     frame's start, start x 256 + i x rate, so a held Amazon's thrust shows its frame 2 (the frame it starts at) first;
     a hit lands on the first game frame that draws its hit frame, ceil((hit - start) x 256 / rate) in, as the server
     schedules it. An attack that rolls back draws its next swing a step past the frame it goes back to, so each hit
     lands on its swing's last frame. A hit the attack ends before drawing is marked on its last frame; a hit a held
     Strafe or Fend loses is marked lost. A cooldown still running when the attack is over: the figure stands (its
     standing animation, at the other animation rate) until the next attack can start.
     R: the IAS engine's result ({p, t}); A: the engine's animations (A[key] = [frames, speed, ...]); other: the other
     animation rate in % (100; the slows that take it lower it) */
  function timeline(R, A, other) {
    if (!R || R.why) return [];
    const p = R.p, t = R.t, part = t.parts[0];
    const hitAt = (h, start, rate, n) => Math.min(n - 1, Math.max(0, Math.ceil((h - start) * 256 / rate)));
    const landedOf = q => (q.landed !== undefined ? q.landed : q.hits);
    if (p.fixed) {  // a hit each time the timer allows (the spin goes on by itself, a step a game frame)
      // (the Act 5 mercenary's spin goes back to its first step at each hit: steps 1 to the hit step)
      const steps = p.seq.steps, loop = p.merc ? steps.slice(1, p.fixed + 1) : steps.slice(4, 8);
      return Array.from({ length: part.frames }, (_, i) => {
        const pos = Math.trunc(i * t.rate / 256) % loop.length;
        return { f: i, hit: i === part.frames - 1, step: loop[pos] || steps[0] };
      });
    }
    const out = [];
    if (p.channel) {
      const steps = p.seq.steps.slice(0, p.channel.at + 1);
      for (let i = 0; i < part.frames; i++) {
        const pos = Math.min(steps.length - 1, Math.trunc((i % t.loop) * t.rate / 256));
        out.push({ f: pos, hit: i === part.frames - 1, step: steps[pos] });
      }
      return out;
    }
    if (p.charge !== undefined) {  // the strike, its last 7 steps; the hit "N frames in" (its own trace)
      const steps = p.seq.steps.slice(8), rate = t.rate, last = steps.length - 1;
      const reach = (at, from, i) => at <= from + rate && (i === 0 || at > from);
      for (let i = 0; i < part.frames; i++) {
        const from = i * rate, pos = Math.min(last, (from + rate) >> 8);
        out.push({ f: pos, hit: steps.some((x, k) => x[2] === 1 && reach(k * 256, from, i)), step: steps[pos] });
      }
      return out;
    }
    if (p.seq) {  // its steps, each step's event on the first frame that draws the step
      const steps = p.seq.steps, rate = t.rate, last = steps.length - 1, n = part.frames;
      const marks = new Set(steps.map((x, k) => (x[2] === 1 ? hitAt(k, 0, rate, n) : -1)));
      for (let i = 0; i < n; i++) {
        const pos = Math.min(last, (i * rate) >> 8);
        out.push({ f: pos, hit: marks.has(i), step: steps[pos] });
      }
      return out;
    }
    if (t.avg) {
      // attack 1, then attack 2: the game draws either, half the time each, and makes the hit at attack 1's hit frame
      // (attack 2 loses it when it ends first: t.parts[1].lost)
      const a1 = t.parts[0];
      t.parts.forEach(q => {
        const marks = new Set(q === a1 || !q.lost ? a1.anim.hits.map(h => hitAt(h, a1.anim.start, a1.srate || a1.rate, q.frames)) : []);
        for (let i = 0; i < q.frames; i++) {
          out.push({ f: Math.min(q.anim.frames - 1, (q.anim.start * 256 + i * q.rate) >> 8), key: q.anim.code, part: q.label, hit: marks.has(i) });
        }
      });
      return out;
    }
    const a = part.anim, rate = part.rate;
    if (part.swings) {
      // runs to its hit, on the frame that draws the hit frame; the swing goes back and the next frame draws a step
      // past where it went back to. The last hit runs on to the end.
      const act = p.rollback.action * 256, keep = landedOf(part);
      let left = p.rollback.hits, pos = a.start * 256, made = 0;
      for (let i = 0; i < part.frames; i++) {
        const hit = left > 0 && pos >= act;
        if (hit) made++;
        out.push({ f: Math.min(a.frames - 1, pos >> 8), hit: hit && made <= keep, lost: hit && made > keep });
        // Fury as a werewolf: faster from its `from`th frame, once the game has finished its own (the engine's timing)
        const r = part.from !== undefined && i + 1 >= part.from ? part.rate2 : rate;
        pos = hit && --left > 0 ? Math.trunc(((pos >> 8) * (100 - p.rollback.pct)) / 100) * 256 + r : pos + r;
      }
      return out;
    }
    if (p.merc && part.arrows) {  // the Rogue's Strafe: the animation frame by frame as the game schedules it (mercRollback)
      const at = new Set(part.arrows.map(g => g - 1));
      return part.draw.map((f, i) => ({ f: Math.min(a.frames - 1, f), hit: at.has(i) }));
    }
    // in a form the game makes the hit at its own rate (srate: from the attack's own length), sooner than your swing
    // draws it; Feral Rage's swing runs faster from its `from`th frame once the hit is known (the engine's timing)
    const own = part.wait ? part.own : part.frames, marks = new Set(a.hits.map(h => hitAt(h, a.start, part.srate || rate, own)));
    for (let i = 0, pos = a.start * 256; i < own; i++) {
      out.push({ f: Math.min(a.frames - 1, pos >> 8), hit: marks.has(i) });
      pos += part.from !== undefined && i + 1 >= part.from ? part.rate2 : rate;
    }
    if (part.wait) {
      const key = p.tok + "NU" + p.wc.toUpperCase(), nu = A && A[key];
      const nr = nu ? Math.max(1, Math.trunc(nu[1] * Math.max(0, other === undefined ? 100 : other) / 100)) : 0;
      for (let k = 0; k < part.wait; k++) {
        out.push(nu ? { f: Math.trunc(k * nr / 256) % nu[0], key, wait: true } : { f: a.frames - 1, wait: true });
      }
    }
    return out;
  }
  /* what the attacker shows on an entry of the timeline: an animation and its frame (the IAS Calculator's shownFrame).
     steps: game frames since the fight began (Whirlwind's and Blade Dance's spin keeps turning across hits: the
     sequence's steps 0-7 once, then 4-7) */
  function shown(R, e, steps) {
    if (!R || R.why || !e) return null;
    const p = R.p;
    if (p.fixed && p.seq) {
      const st = p.seq.steps, n = steps, step = p.merc ? st[n <= p.fixed ? n : 1 + (n - p.fixed - 1) % p.fixed] :
        st[n < st.length ? n : 4 + (n - st.length) % (st.length - 4)];
      if (step) return { key: p.tok + step[0] + p.wc.toUpperCase(), f: step[1] };
    }
    if (e.step) return { key: p.tok + e.step[0] + p.wc.toUpperCase(), f: e.step[1] };
    return { key: e.key || p.anims[0].code, f: e.f };
  }

  // ================================================================== pictures
  /* Each picture is a layout script and an atlas, loaded once: the IAS Calculator's attack animations and missiles
     (IAS-Calculator-Sprites/: window.IAS_SPRITES[key] = {f, o: each frame's drawing order, p: {part: [[atlas x, y, w,
     h, x and y from the feet], ...]}}) and the fight's monsters (Fight-Sprites/mon-<set>.js: window.EZ_MON[set], an
     indexed picture as base64 that takes the act's palette and the monster's color table). onload: called when one
     arrives, or fails (to draw again). v: the files' version (the site's build puts it in), asked for with every file
     so a browser never mixes an old picture with a new fight. Every load is counted while it is under way (pending():
     the fight holds its clock until the first frame's pictures are in) and a failed one is kept (failed()) until
     retry() asks for it again (the audit of 2026-11-27, CO-07 / PE-02) */
  const ST = { ias: "", fight: "", v: "", onload: null, state: {}, img: {}, mon: {}, dead: {}, deadWait: {}, pics: {}, floors: {}, fails: new Set() };
  let busy = 0;
  const begin = () => { busy++; };
  const end = () => { busy = Math.max(0, busy - 1); };
  const ver = () => (ST.v ? "?v=" + encodeURIComponent(ST.v) : "");
  // (gl: false, the canvas's own drawing; "copy", WebGL's frames copied onto the lanes; glForce, WebGL even without the
  // graphics card: the self-test's, headless. The WebGL block below)
  function config(o) { if (o && o.glForce && !ST.glForce) GL.failed = false; Object.assign(ST, o); }
  function loadScript(src, done, fail) {
    const s = document.createElement("script");
    s.src = src; s.onload = done; s.onerror = fail;
    document.head.appendChild(s);
  }
  /* a picture, decoded before it is handed over (decode() works off the page's main thread: Baal's atlas had stalled
     it for 0.35-0.65 s on a slow phone, the audit's PE-05) */
  function loadImage(src, done, fail) {
    const im = new Image(), ok = () => done(im);
    im.src = src;
    if (im.decode) im.decode().then(ok, () => { if (im.complete && im.naturalWidth) ok(); else if (fail) fail(); });
    else { im.onload = ok; im.onerror = fail; }
  }
  const ready = () => { if (ST.onload) ST.onload(); };
  const failed = key => { ST.fails.add(key); ready(); };
  // the loads under way, and the pictures that couldn't load
  const pending = () => busy;
  const failures = () => ST.fails.size;
  // ask again for every picture that failed (Fight again, a rebuilt lane)
  function retry() {
    ST.fails.forEach(key => {
      const [kind, k] = [key.slice(0, key.indexOf(":")), key.slice(key.indexOf(":") + 1)];
      if (kind === "s") delete ST.state[k];
      else if (kind === "m") delete ST.mon[k];
      else if (kind === "d") delete ST.dead[k];
      else if (kind === "f") delete ST.floors[k];
      else if (kind === "p") delete ST.pics[k];
      else if (kind === "g") delete ST.gear;
    });
    ST.fails.clear();
  }
  // (the fight's own sprites in the same format: the casting and standing animations, the spells' missiles and
  // overlays, Fight-Sprites/, listed in its index; the rest are the IAS Calculator's)
  let own = null;
  const dirOf = key => (own && own.has(key) ? ST.fight : ST.ias);
  function iasSprite(key) {
    if (!key) return null;
    if (!own && window.EZ_FIGHT) own = new Set(window.EZ_FIGHT.sprites || []);
    if (!ST.state[key]) {
      ST.state[key] = "loading";
      const dir = dirOf(key), miss = () => { ST.state[key] = "missing"; end(); failed("s:" + key); };
      begin();
      loadScript(dir + key + ".js" + ver(),
        () => loadImage(dir + key + ".png" + ver(), im => { ST.img[key] = im; ST.state[key] = "ready"; end(); ready(); }, miss), miss);
    }
    return ST.state[key] === "ready" ? { geo: (window.IAS_SPRITES || {})[key], img: ST.img[key] } : null;
  }
  /* A loaded character's gear (traced 2026-11-27): gear.js (IAS-Calculator-Sprites/, window.EZ_GEAR: what a worn item
     draws and its color tables) and each animation's look-<key> atlas beside its own (window.IAS_LOOKS[key] = {p:
     {"HD:CAP": frames, "TR:MED": ..., "SH:TOW": ...}}), loaded only for a build that wears something */
  function gearData() {
    if (window.EZ_GEAR) return window.EZ_GEAR;
    if (!ST.gear) {
      ST.gear = "loading";
      begin();
      loadScript(ST.ias + "gear.js" + ver(), () => { ST.gear = "ready"; end(); ready(); }, () => { ST.gear = "missing"; end(); failed("g:gear"); });
    }
    return null;
  }
  let lookKeys = null, fightLooks = null;
  /* an animation's look atlas: the fight's own (index looks) in its folder, else the IAS Calculator's (gear.js k), where
     a look the same as another animation's is that one's file (gear.js as: {key: the key whose file it is}); the fight
     leaves out the looks the IAS Calculator has the same, so a player using both pages loads them once (the push
     audit's GR-06). {p, img, file, dir} */
  function lookSprite(key) {
    const E = gearData();
    if (!key || !E) return null;
    if (!lookKeys) {
      fightLooks = new Set((window.EZ_FIGHT && window.EZ_FIGHT.looks) || []);
      lookKeys = new Set([...(E.k || []), ...fightLooks]);
    }
    if (!lookKeys.has(key)) return null;
    const mine = fightLooks.has(key), f = mine ? key : (E.as && E.as[key]) || key, k = "look-" + f, dir = mine ? ST.fight : ST.ias;
    if (!ST.state[k]) {
      ST.state[k] = "loading";
      const miss = () => { ST.state[k] = "missing"; end(); failed("s:" + k); };
      begin();
      loadScript(dir + k + ".js" + ver(),
        () => loadImage(dir + k + ".png" + ver(), im => { ST.img[k] = im; ST.state[k] = "ready"; end(); ready(); }, miss), miss);
    }
    return ST.state[k] === "ready" && window.IAS_LOOKS && window.IAS_LOOKS[f] ? { p: window.IAS_LOOKS[f].p, img: ST.img[k], file: k, dir } : null;
  }
  /* what a build's worn items put on the character (look.lk: {h: helm, a: body armor, s: shield, w / o: the weapons},
     each {c: base code, n: a set item's or unique's name, g: a normal / superior item's first socketed gem, d: a dye,
     e: ethereal}): {part: look token} (HD; TR, LG, RA, LA, S1, S2 by the armor's levels; SH), tint: {part: an item
     color table}, alpha: {SH: an ethereal shield's}, worn: a helm, armor or shield in it. The six body parts all take
     the armor's color, a circlet (token LIT) none; a dye first, then (for a weapon) a buff's color, then the item's own
     (the caller's) */
  const BODY_PARTS = ["TR", "LG", "RA", "LA", "S1", "S2"];
  // (washes for a page opened as a file, by Colors.txt row: it can't read the pictures' colors there)
  const COLOR_WASH = ["#fff", "#bbb", "#555", "#111", "#7af", "#24c", "#4cf", "#f77", "#a11", "#f22", "#7e7", "#161", "#2f6",
    "#ff8", "#cc2", "#ec6", "#a72", "#c8f", "#62a", "#f81", "#fff"];
  function gearTint(E, pal, c, dye) {
    if (!pal || c === null || c === undefined || !E.t[pal]) return null;
    E._t = E._t || {};
    const all = E._t[pal] || (E._t[pal] = unb64(E.t[pal]));
    return { k: `g${pal}-${c}`, tab: all.subarray(c * 256, c * 256 + 256), wash: (COLOR_WASH[c] || "#fff") + "8", dye: !!dye };
  }
  function itemTint(E, it, pal) {
    if (!it) return null;
    if (+it.d > 0) return gearTint(E, pal, +it.d - 1 <= 20 ? +it.d - 1 : 0, true);   // PD2's dye, before all else
    if (it.n && E.u[it.n] !== undefined) return gearTint(E, pal, E.u[it.n]);
    if (it.g && E.g[it.g] !== undefined) return gearTint(E, pal, E.g[it.g]);
    return null;
  }
  function gearOf(look) {
    if (!look || !look.lk) return null;
    if (look._g !== undefined) return look._g;
    const E = gearData();
    if (!E) return null;   // (drawn bare until gear.js is in)
    const L = look.lk, g = { part: {}, tint: {}, alpha: {} }, row = it => (it && it.c && E.a[it.c]) || null;
    const h = row(L.h), a = row(L.a), s = row(L.s);
    if (h && h[0] === "h") { g.part.HD = h[1]; if (h[1] !== "LIT") g.tint.HD = itemTint(E, L.h, h[2]); }
    if (a && a[0] === "a") {
      const t = itemTint(E, L.a, a[2]);
      BODY_PARTS.forEach((p, i) => { g.part[p] = E.lv[a[1][i]] || "LIT"; g.tint[p] = t; });
    }
    if (s && s[0] === "s") { g.part.SH = s[1]; g.tint.SH = itemTint(E, L.s, s[2]); if (L.s.e) g.alpha.SH = 0.75; }
    // the weapons' own colors (only on the base the look names: another column's weapon is plain); an ethereal one's
    // see-through is the build's own Ethereal (look.eth / eth2, drawAttacker: the push audit's GR-02)
    [["RH", L.w, look.code], ["LH", L.o, look.code2]].forEach(([p, it, code]) => {
      if (!it || !it.c || it.c !== code) return;
      g.tint[p] = itemTint(E, it, E.w[it.c]);
    });
    // (no second weapon: the left hand draws the main one's own pieces, a bow, a crossbow's stock, a claw in the
    // Assassin's S4, so it takes its color too, as the buff's tint does; the push audit's GR-01, the color only)
    if (!look.code2 && g.tint.RH) g.tint.LH = g.tint.RH;
    // (a helm, armor or shield drawn from the animation's look atlas: only then is the atlas asked for, GR-03)
    g.worn = Object.values(g.part).some(t => t && t !== "LIT");
    return (look._g = g);
  }
  function monster(set) {
    if (!set) return null;
    if (!ST.mon[set]) {
      ST.mon[set] = "loading";
      begin();
      loadScript(ST.fight + "mon-" + set + ".js" + ver(), () => { ST.mon[set] = "ready"; end(); ready(); },
        () => { ST.mon[set] = "missing"; end(); failed("m:" + set); });
    }
    return ST.mon[set] === "ready" ? (window.EZ_MON || {})[set] || null : null;
  }
  // where a monster's picture is: "loading", "ready", "missing" (failed), or not asked for yet
  const monState = set => ST.mon[set];
  /* a big set's death (DT, DD) in a file of its own (Fight-Sprites/mon-<set>-dt.js: window.EZ_MON_DT[set], its picture
     as base64; the audit of 2026-11-27, PE-05: Baal's 200 death frames were most of his 2 MB), asked for once the set is
     drawn. It counts as a load under way (pending()) only once a death is to be drawn before it has come, so the
     fight's first frame doesn't wait for it */
  function death(set) {
    if (!ST.dead[set]) {
      ST.dead[set] = "loading";
      const done = st => { ST.dead[set] = st; if (ST.deadWait[set]) { delete ST.deadWait[set]; end(); } if (st === "missing") failed("d:" + set); else ready(); };
      loadScript(ST.fight + "mon-" + set + "-dt.js" + ver(), () => done((window.EZ_MON_DT || {})[set] ? "ready" : "missing"), () => done("missing"));
    }
    return ST.dead[set] === "ready";
  }
  const deathWanted = set => { if (ST.dead[set] === "loading" && !ST.deadWait[set]) { ST.deadWait[set] = true; begin(); } };
  function floor(act) {
    const f = ST.floors[act];
    if (f === undefined) {
      ST.floors[act] = null;
      const I = window.EZ_FIGHT;
      if (I && I.floor[act]) {
        begin();
        loadImage(ST.fight + I.floor[act] + ver(), im => { ST.floors[act] = im; end(); ready(); }, () => { end(); failed("f:" + act); });
      }
      return null;
    }
    return f;
  }
  // a PNG's palette replaced (an indexed atlas: palette entry i becomes the act's color of the monster's table[i]),
  // as a picture the canvas can draw; index 0 stays see-through
  const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t.push(c >>> 0); } return t; })();
  const crc32 = (u, a, b) => { let c = 0xffffffff; for (let i = a; i < b; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const unb64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
  function repaint(png, pal, table, color) {
    const u = png.slice();
    for (let p = 8; p + 8 <= u.length;) {
      const len = ((u[p] << 24) | (u[p + 1] << 16) | (u[p + 2] << 8) | u[p + 3]) >>> 0;
      if (u[p + 4] === 0x50 && u[p + 5] === 0x4c && u[p + 6] === 0x54 && u[p + 7] === 0x45) {  // PLTE
        for (let i = 0; i < len / 3; i++) {
          let s = table ? table[i] : i;
          if (color) s = color[s];   // a state's color shift on top (chilled, poisoned)
          u[p + 8 + i * 3] = pal[s * 3]; u[p + 9 + i * 3] = pal[s * 3 + 1]; u[p + 10 + i * 3] = pal[s * 3 + 2];
        }
        const c = crc32(u, p + 4, p + 8 + len);
        u[p + 8 + len] = c >>> 24; u[p + 9 + len] = (c >>> 16) & 255; u[p + 10 + len] = (c >>> 8) & 255; u[p + 11 + len] = c & 255;
        break;
      }
      p += 12 + len;
    }
    return URL.createObjectURL(new Blob([u], { type: "image/png" }));
  }
  // a made picture (a blob URL) handed to its image, the URL let go once it has loaded (the decoded image stays)
  function loadMade(url, done, fail) {
    loadImage(url, im => { URL.revokeObjectURL(url); done(im); }, () => { URL.revokeObjectURL(url); if (fail) fail(); });
  }
  /* a monster's atlas in its act's palette and its color table (the client's palette shift: table TransLvl + 2 of its
     folder's palshift.dat; an identity table is left out of the data), and a state's color shift on top (color: "cold"
     or "poison", pal.pl2's tables, as the IAS Calculator draws a chilled unit) */
  function monsterPicture(set, table, act, color, part) {
    const M = monster(set), I = window.EZ_FIGHT;
    if (!M || !I) return null;
    const src = part ? (window.EZ_MON_DT || {})[set] : M.png;   // (part 1: a big set's death, PE-05)
    if (!src) return null;
    const k = `${set}|${table}|${act}|${color || ""}` + (part ? "|1" : "");
    if (ST.pics[k] === undefined) {
      ST.pics[k] = null;
      // (its own table, or one of the game's shared ones a unique can take: "r" and its number)
      const r = typeof table === "string" && table[0] === "r" && I.rand ? +table.slice(1) : -1;
      const pal = unb64(I.pal[act] || I.pal[1]), tb = r >= 0 ? unb64(I.rand).slice(r * 256, r * 256 + 256) : M.shift[String(table)] ? unb64(M.shift[String(table)]) : null;
      // (the act's own table: GA-01; an older index had one, Act 1's)
      const sh = color && I.shift ? I.shift[color] : null, cs = sh ? unb64(typeof sh === "string" ? sh : sh[act] || sh[1]) : null;
      begin();
      // (a picture let go while it was being made is dropped when it arrives)
      loadMade(repaint(unb64(src), pal, tb, cs), im => { if (ST.pics[k] === null) ST.pics[k] = im; end(); ready(); },
        () => { end(); if (ST.pics[k] === null) failed("p:" + k); });
    }
    return ST.pics[k];
  }
  /* let go of the monsters' pictures no lane shows any more (each monster in each color table it was drawn in, its
     chilled and poisoned looks: Baal's is 30 MB decoded, the audit's CO-16): keep the ones of these monsters, each
     "set|table|act" */
  function keepPictures(keep) {
    const on = new Set(keep);
    Object.keys(ST.pics).forEach(k => { if (!on.has(k.split("|").slice(0, 3).join("|"))) delete ST.pics[k]; });
  }

  // ================================================================== light
  /* The game's lights (traced 2026-11-27, trace T5). The client rebuilds a light map every frame: 48 x 48
     points, one on each sub-tile corner, round the player's sub-tile. Each point starts at the area's light (its
     intensity x its color), then every light within its radius r adds its color x 255 x (r - d) / r at distance d (the
     game's octagonal distance: 0.960 x the longer side + 0.398 x the shorter, in sub-tiles, from the middle of the
     light's sub-tile), each channel at most 255. The floor takes the points' light across each sub-tile; a unit (the
     character, the monster, a missile, an overlay on it) the one point at its feet; a picture shows its colors x light /
     255, never brighter than its own. The lights: the character's own, a monster's, a champion's, each missile's (full
     from its start, flickering by its Flicker, shrinking a sub-tile a frame where it ended), each overlay's (InitRadius
     growing to Radius a sub-tile a frame, gone with the overlay), a spell's cast glow (from 1 to its radius while the
     cast plays). A lane's looks are worked out once a frame: its draw calls gather the lights and are recorded
     (lightsBegin ... lightsEnd, on REC_CTX), then the floor is lit and the recording played on the lane's canvas, each
     unit lit (replay). Until 2026-11-27 a lane was worked out twice a frame, once on a canvas that drew nothing for its
     lights, then again to draw (the author: "stuttering and choppy frames", three lanes with Fire Claws'). */
  const LT = { collect: false, on: false, white: true, list: [], mem: null, ox: 0, oy: 0, amb: [255, 255, 255, 255], gamma: 1,
               lin: null, cv: null, gcv: null, tcv: null, g0: [-24, -24], rec: null, acc: null, img: null, lut: null, lutG: null };
  const N_LIGHT = 48;
  const noop = () => {};
  // a canvas that draws nothing
  const NULL_CTX = new Proxy({}, { get: (t, k) => (k in t ? t[k] : noop), set: (t, k, v) => { t[k] = v; return true; } });
  /* the canvas a lane is drawn on while its lights are gathered: a call or setting on it is recorded as it was made,
     played on the lane's canvas by replay (the stage's own drawing calls record themselves whole: later) */
  const REC_CTX = new Proxy({}, {
    get: (t, k) => (...a) => { if (LT.rec) LT.rec.push(c => { settle(c); c[k](...a); }); },
    set: (t, k, v) => { if (LT.rec) LT.rec.push(c => { settle(c); c[k] = v; }); return true; } });
  // a stage drawing call while the lights are gathered: recorded, and made again on the lane's canvas once they are known
  const later = (fn, args) => { LT.rec.push(c => { args[0] = c; fn.apply(null, args); }); };
  function replay(ctx) {
    const ops = LT.rec || [];
    LT.rec = null;
    for (let i = 0; i < ops.length; i++) ops[i](ctx);
    settle(ctx);
  }
  // where a screen point is in the light map: sub-tiles from the corner of the player's sub-tile (the player's feet
  // are its middle)
  const lmOf = (x, y) => { const [wx, wy] = toWorld(x - LT.ox, y - LT.oy); return [wx + 0.5, wy + 0.5]; };
  /* a light at the screen point (x, y) (the unit's feet), while the lights are gathered: {r: radius, c: [R, G, B], f:
     flicker, s: its radius as it starts, fade: shrinks where it ended (a missile's), n: its name, id: a unit's own} */
  function light(x, y, q) {
    if (!LT.collect || !q || !(q.r > 0)) return;
    const [wx, wy] = lmOf(x, y);
    LT.list.push(Object.assign({}, q, { wx: Math.floor(wx) + 0.5, wy: Math.floor(wy) + 0.5 }));
    if (ST.onLight && q.n) ST.onLight(q.n);
  }
  // a missile's light (its row's li: [radius, R, G, B, flicker, name]) or an overlay's (lo: [start, radius, R, G, B, name])
  const misLight = li => (li ? { r: li[0], c: [li[1], li[2], li[3]], f: li[4], s: li[0], fade: true, n: li[5] } : null);
  const ovLight = lo => (lo ? { r: lo[1], c: [lo[2], lo[3], lo[4]], f: 0, s: lo[0], fade: false, n: lo[5] } : null);
  const rowLight = k => (k && typeof k === "object" ? (k.li ? misLight(k.li) : k.lo ? ovLight(k.lo) : null) : null);
  /* the lights of one lane's frame: mem (the lane's own, kept between frames), (ox, oy) the player's feet on the stage,
     amb the area's light [intensity, R, G, B], gamma the floor picture's */
  function lightsBegin(mem, ox, oy, amb, gamma) {
    Object.assign(LT, { collect: true, on: true, list: [], rec: [], mem, ox, oy, amb: amb || [255, 255, 255, 255], gamma: gamma || 1 });
  }
  const mul32 = a => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* the frame's lights as the game steps them (a sub-tile a frame): a light seen last frame (its name, nearest within
     3 sub-tiles) goes on from its radius, a new one starts at its start radius, one gone fades if it is a missile's;
     then the light map */
  function lightsEnd(frame, seed) {
    LT.collect = false;
    const mem = LT.mem || {}, rnd = mul32((frame * 7919 + (seed | 0)) | 0);
    const base = mem.f === frame ? mem.base || [] : mem.f === frame - 1 ? mem.now || [] : [];
    const used = new Set(), now = [];
    /* (the last frame's lights by name, unit and place, 3 x 3 sub-tile squares: a light is looked for only among its own
       kind in the squares round it, the nearest, the first of base's order at a tie, as when every one was compared:
       400 flames of one name on a Fire Claws lane had been 160,000 comparisons a frame) */
    const kinds = new Map(), sq = v => Math.floor(v / 3) + 4096, at = (a, b) => a * 8192 + b;
    base.forEach((p, i) => {
      if (p.dying) return;
      let ids = kinds.get(p.n);
      if (!ids) kinds.set(p.n, ids = new Map());
      let sqs = ids.get(p.id);
      if (!sqs) ids.set(p.id, sqs = new Map());
      const k = at(sq(p.wx), sq(p.wy)), l = sqs.get(k);
      if (l) l.push(i); else sqs.set(k, [i]);
    });
    LT.list.forEach(q => {
      let best = -1, bd = 3;
      const ids = kinds.get(q.n), sqs = ids && ids.get(q.id);
      if (sqs) {
        const a0 = sq(q.wx), b0 = sq(q.wy);
        for (let a = a0 - 1; a <= a0 + 1; a++) for (let b = b0 - 1; b <= b0 + 1; b++) {
          const l = sqs.get(at(a, b));
          if (l) for (let j = 0; j < l.length; j++) {
            const i = l[j];
            if (used.has(i)) continue;
            const p = base[i], d = Math.max(Math.abs(p.wx - q.wx), Math.abs(p.wy - q.wy));
            if (d < bd || (d === bd && i < best)) { bd = d; best = i; }
          }
        }
      }
      let cur = q.s;
      if (best >= 0) {
        used.add(best);
        const p = base[best];
        // (a flickering light, once at its radius: a new aim of radius + 0 to Flicker - 1 each frame)
        const aim = q.f > 0 && p.cur >= q.r ? q.r + Math.floor(rnd() * q.f) : q.r;
        cur = p.cur + Math.sign(aim - p.cur);
      }
      now.push(Object.assign(q, { cur: Math.max(0, Math.min(31, cur)) }));
    });
    base.forEach((p, i) => { if (!used.has(i) && p.fade && p.cur > 1) now.push(Object.assign({}, p, { dying: true, cur: p.cur - 1 })); });
    if (mem.f !== frame) { mem.base = base; mem.f = frame; }
    mem.now = now;
    lightMap(now);
  }
  function lightMap(list) {
    const N = N_LIGHT, A = LT.amb, g0 = LT.g0, acc = LT.acc || (LT.acc = new Float32Array(N * N * 3));   // (every point set anew)
    for (let i = 0; i < N * N; i++) { acc[i * 3] = A[1] * A[0]; acc[i * 3 + 1] = A[2] * A[0]; acc[i * 3 + 2] = A[3] * A[0]; }
    list.forEach(q => {
      const r = q.cur;
      if (!(r > 0)) return;
      const x0 = Math.max(0, Math.floor(q.wx - r) - g0[0]), x1 = Math.min(N - 1, Math.ceil(q.wx + r) - g0[0]);
      const y0 = Math.max(0, Math.floor(q.wy - r) - g0[1]), y1 = Math.min(N - 1, Math.ceil(q.wy + r) - g0[1]);
      for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
        const dx = Math.abs(i + g0[0] - q.wx), dy = Math.abs(j + g0[1] - q.wy);
        const d = 0.960 * Math.max(dx, dy) + 0.398 * Math.min(dx, dy);
        if (d >= r) continue;
        const v = Math.floor(255 * (r - d) / r), k = (j * N + i) * 3;
        acc[k] += q.c[0] * v; acc[k + 1] += q.c[1] * v; acc[k + 2] += q.c[2] * v;
      }
    });
    const lin = LT.lin && LT.lin.length === N * N * 3 ? LT.lin : (LT.lin = new Uint8ClampedArray(N * N * 3));
    let white = true;
    for (let i = 0; i < N * N * 3; i++) { const v = Math.min(255, Math.floor(acc[i] / 255)); lin[i] = v; if (v < 255) white = false; }
    LT.white = white;
  }
  // the light at a screen point: the map's point at the corner of its sub-tile ([R, G, B], 0-255)
  function lightAt(x, y) {
    if (!LT.on || LT.white || !LT.lin) return null;
    const [wx, wy] = lmOf(x, y), N = N_LIGHT;
    const i = Math.max(0, Math.min(N - 1, Math.floor(wx) - LT.g0[0])), j = Math.max(0, Math.min(N - 1, Math.floor(wy) - LT.g0[1])), k = (j * N + i) * 3;
    return [LT.lin[k], LT.lin[k + 1], LT.lin[k + 2]];
  }
  /* the floor lit: the light map's points across each sub-tile (smoothed between them, as the game shades a floor
     tile's sub-tiles between their corners), times the floor's colors; in the floor picture's gamma */
  function lightFloor(ctx, w, h) {
    if (!LT.on || LT.white || !LT.lin) return;
    const N = N_LIGHT, g = LT.gamma;
    if (!LT.gcv) { LT.gcv = document.createElement("canvas"); LT.gcv.width = N; LT.gcv.height = N; }
    const gx = LT.gcv.getContext("2d"), img = LT.img || (LT.img = gx.createImageData(N, N));
    if (LT.lutG !== g) { LT.lut = new Uint8ClampedArray(256); LT.lutG = g; for (let v = 0; v < 256; v++) LT.lut[v] = Math.round(255 * Math.pow(v / 255, g)); }
    const lut = LT.lut;
    for (let i = 0; i < N * N; i++) { img.data[i * 4] = lut[LT.lin[i * 3]]; img.data[i * 4 + 1] = lut[LT.lin[i * 3 + 1]]; img.data[i * 4 + 2] = lut[LT.lin[i * 3 + 2]]; img.data[i * 4 + 3] = 255; }
    if (ctx.gl) {   // (WebGL: the points as a texture, the transform below, the area's light past the map)
      const A = LT.amb, far = k => lut[Math.min(255, Math.floor(A[k] * A[0] / 255))], [sx, sy] = toScreen(LT.g0[0] - 0.5, LT.g0[1] - 0.5);
      ctx.lightMap(img.data, N, [16, 8, -16, 8, LT.ox + sx, LT.oy + sy], [far(1), far(2), far(3)]);
      return;
    }
    gx.putImageData(img, 0, 0);
    if (!LT.cv) LT.cv = document.createElement("canvas");
    if (LT.cv.width !== w || LT.cv.height !== h) { LT.cv.width = w; LT.cv.height = h; }
    const c = LT.cv.getContext("2d"), A = LT.amb, far = k => lut[Math.min(255, Math.floor(A[k] * A[0] / 255))];
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = `rgb(${far(1)}, ${far(2)}, ${far(3)})`;
    c.fillRect(0, 0, w, h);
    // (point i, j of the map at its corner: the corner g0 + (i, j), half a sub-tile up and left of the feet's middle)
    const [sx, sy] = toScreen(LT.g0[0] - 0.5, LT.g0[1] - 0.5);
    c.setTransform(16, 8, -16, 8, LT.ox + sx, LT.oy + sy);
    c.imageSmoothingEnabled = true;
    c.drawImage(LT.gcv, -0.5, -0.5);
    c.setTransform(1, 0, 0, 1, 0, 0);
    blend(ctx, "multiply", null, () => ctx.drawImage(LT.cv, 0, 0));
  }
  function lightsOff() { LT.on = false; LT.collect = false; LT.rec = null; }
  /* a picture's part drawn lit by the light at (fx, fy) (its unit's feet): its colors x light / 255, on a canvas of its
     own (the canvas's own blend, its see-through and its added light, then apply as the unit's) */
  function blit(ctx, img, sx, sy, sw, sh, dx, dy, dw, dh, L) {
    if (ctx.gl) { ctx.lit(img, sx, sy, sw, sh, dx, dy, dw, dh, L && !(L[0] >= 255 && L[1] >= 255 && L[2] >= 255) ? L : null, null); return; }
    if (!L || (L[0] >= 255 && L[1] >= 255 && L[2] >= 255)) { ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); return; }
    if (!LT.tcv) LT.tcv = document.createElement("canvas");
    const c = LT.tcv;
    if (c.width < sw) c.width = sw;
    if (c.height < sh) c.height = sh;
    const g = c.getContext("2d");
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, sw, sh);
    g.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    g.globalCompositeOperation = "multiply";
    g.fillStyle = `rgb(${L[0]}, ${L[1]}, ${L[2]})`;
    g.fillRect(0, 0, sw, sh);
    g.globalCompositeOperation = "destination-in";
    g.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    g.globalCompositeOperation = "source-over";
    ctx.drawImage(c, 0, 0, sw, sh, dx, dy, dw, dh);
  }
  // a look's picture key: a missile's row (c), an overlay's (key), or the key itself
  const keyOf = k => (k && typeof k === "object" ? k.c || k.key || "" : k);
  /* a blend for one picture, set by hand (the audit of 2026-11-27, PE-07: a save() and restore() around each picture
     took two thirds of a software canvas's time, Hydra's and Fire Wall's lanes stalling once a second), and only where
     it changes: it stays on until a picture drawn without one or a call on the canvas itself puts the canvas's own back
     (settle), so a run of flames adding their light sets it once (2026-11-27: set and set back round every picture, a
     Fire Claws lane's 800 pictures a frame). OUT: a canvas's own blend and alpha, then the ones on it, while a picture's
     are on. Nothing else changes them meanwhile: the stage's pictures go through blend or settle, a lane's other calls
     through REC_CTX (settle first) */
  const OUT = new WeakMap();
  function blend(ctx, op, alpha, draw) {
    let o = OUT.get(ctx);
    if (!o) { const g0 = ctx.globalCompositeOperation, a0 = ctx.globalAlpha; o = [g0, a0, g0, a0]; OUT.set(ctx, o); }
    const g = op || o[0], a = alpha !== null ? alpha : o[1];
    if (o[2] !== g) { ctx.globalCompositeOperation = g; o[2] = g; }
    if (o[3] !== a) { ctx.globalAlpha = a; o[3] = a; }
    draw();
  }
  function settle(ctx) {
    const o = OUT.get(ctx);
    if (!o) return;
    OUT.delete(ctx);
    if (o[2] !== o[0]) ctx.globalCompositeOperation = o[0];
    if (o[3] !== o[1]) ctx.globalAlpha = o[1];
  }

  // ================================================================== WebGL
  /* The lanes drawn on the graphics card (2026-11-27, the author: "Proceed with WebGL"; the canvas's own drawing of a
     Fire Claws lane's 800 pictures a frame had taken about 10 ms in Firefox). Each lane's canvas has a WebGL context of
     its own (a renderer, made at its first frame), so its frame shows as drawn: a frame drawn on one WebGL canvas and
     copied or handed to the lanes had cost Firefox 2.7 ms a lane (it reads the picture back). GLC stands in for a
     lane's canvas: the calls the stage and the Fight make on one (pictures, the blends source-over, lighter and
     multiply, the alpha, save / restore and the transform, a filled rectangle, the shadow's ellipse), a picture lit by
     the light at its feet and a weapon's wash (blit, washed: lit), and the lit floor (lightFloor: lightMap). Each
     picture is a quad; up to 8 pictures' textures go in one draw call, which ends only where the blend changes or a
     texture more is needed, so a frame of 800 flames is a few draw calls. The canvas's own drawing stays for a browser
     without WebGL (or one that would draw it without the graphics card), a lost context and config({ gl: false });
     config({ gl: "copy" }) draws on one WebGL canvas and copies each frame onto lanes drawn the canvas's way (the
     self-test compares the two on one canvas), glForce: true makes WebGL even without the graphics card (headless). */
  const GL = { forced: false, failed: false, R: null, shared: null, lanes: new Set(), data: null, idx: null };
  const GL_QUADS = 4096, GL_F = 13;   // (a vertex: x, y, u, v, its color's r, g, b, a, the wash's r, g, b, a, the texture's unit)
  const GL_VS = "attribute vec2 p; attribute vec2 t; attribute vec4 m; attribute vec4 w; attribute float k; uniform vec2 s;" +
    "varying highp vec2 vt; varying vec4 vm; varying vec4 vw; varying float vk;" +
    "void main() { vt = t; vm = m; vw = w; vk = k; gl_Position = vec4(p.x / s.x * 2.0 - 1.0, 1.0 - p.y / s.y * 2.0, 0.0, 1.0); }";
  // (k: the texture's unit 0-7, 8 a filled rectangle, 9 an ellipse, vt from -1 to 1 across it; a picture's colors are
  // premultiplied: the wash goes over them as a fill "source-atop" would, then the light, then the alpha)
  const GL_FS = (n, d) => (d ? "#extension GL_OES_standard_derivatives : enable\n" : "") + "precision highp float;" +
    `uniform sampler2D u[${n}]; varying highp vec2 vt; varying vec4 vm; varying vec4 vw; varying float vk;` +
    "vec4 pick(float i) {" + Array.from({ length: n }, (_, i) => `${i ? " else " : ""}if (i < ${i}.5) return texture2D(u[${i}], vt);`).join("") + " return vec4(0.0); }" +
    "void main() {" +
    `  if (vk > 8.5) { float r = length(vt); float e = ${d ? "max(fwidth(r), 1e-4)" : "0.05"}; gl_FragColor = vec4(vm.rgb * vm.a, vm.a) * clamp((1.0 - r) / e + 0.5, 0.0, 1.0); return; }` +
    "  if (vk > 7.5) { gl_FragColor = vec4(vm.rgb * vm.a, vm.a); return; }" +
    "  vec4 c = pick(vk); c.rgb = c.rgb * (1.0 - vw.a) + vw.rgb * vw.a * c.a; c.rgb *= vm.rgb; gl_FragColor = c * vm.a; }";
  // the lit floor: each pixel's point of the light map (its inverse transform: m, o), smoothed between the points, the
  // area's own light (far) past the map's edge; drawn multiplying
  const GL_LVS = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  const GL_LFS = "precision highp float; uniform sampler2D u; uniform vec3 far; uniform vec4 m; uniform vec2 o; uniform float h; uniform float n;" +
    "void main() { vec2 s = vec2(gl_FragCoord.x, h - gl_FragCoord.y) - o; vec2 x = vec2(m.x * s.x + m.z * s.y, m.y * s.x + m.w * s.y);" +
    "  vec2 q = (x + 0.5) / n; vec3 c = (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) ? far : texture2D(u, q).rgb; gl_FragColor = vec4(c, 1.0); }";
  function glProgram(g, vs, fs) {
    const p = g.createProgram();
    [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = g.createShader(type);
      g.shaderSource(s, src); g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s));
      g.attachShader(p, s);
    });
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    return p;
  }
  /* a renderer on the canvas cv: its WebGL context, programs, buffers and textures; null where WebGL can't be had, or
     the browser would draw it without the graphics card (failIfMajorPerformanceCaveat: a software WebGL is slower than
     the canvas's own drawing), unless config({ glForce: true }) */
  function glMake(cv) {
    let g = null;
    try {
      g = cv.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: true,
        preserveDrawingBuffer: false, failIfMajorPerformanceCaveat: !ST.glForce });
      if (!g) return null;
      const d = !!g.getExtension("OES_standard_derivatives"), units = Math.max(1, Math.min(8, g.getParameter(g.MAX_TEXTURE_IMAGE_UNITS)));
      const P = glProgram(g, GL_VS, GL_FS(units, d)), LP = glProgram(g, GL_LVS, GL_LFS);
      const R = { cv, g, P, LP, units, max: Math.min(8192, g.getParameter(g.MAX_TEXTURE_SIZE)), vb: g.createBuffer(), ib: g.createBuffer(),
                  lb: g.createBuffer(), tex: new Map(), ltex: null, n: 0, op: "", bound: [], w: 0, h: 0, lost: false };
      if (!GL.data) {
        GL.data = new Float32Array(GL_QUADS * 4 * GL_F);
        GL.idx = new Uint16Array(GL_QUADS * 6);
        for (let i = 0, v = 0; i < GL.idx.length; i += 6, v += 4) GL.idx.set([v, v + 1, v + 2, v + 2, v + 1, v + 3], i);
      }
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, R.ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, GL.idx, g.STATIC_DRAW);
      g.bindBuffer(g.ARRAY_BUFFER, R.lb); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
      g.bindBuffer(g.ARRAY_BUFFER, R.vb); g.bufferData(g.ARRAY_BUFFER, GL.data.byteLength, g.DYNAMIC_DRAW);
      R.loc = { p: g.getAttribLocation(P, "p"), t: g.getAttribLocation(P, "t"), m: g.getAttribLocation(P, "m"), w: g.getAttribLocation(P, "w"),
                k: g.getAttribLocation(P, "k"), s: g.getUniformLocation(P, "s"), lp: g.getAttribLocation(LP, "p") };
      R.lu = ["u", "far", "m", "o", "h", "n"].reduce((o, k) => (o[k] = g.getUniformLocation(LP, k), o), {});
      g.useProgram(P);
      g.uniform1iv(g.getUniformLocation(P, "u"), Array.from({ length: units }, (_, i) => i));
      g.enable(g.BLEND);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      /* (a context lost: the lane gets a new canvas at its next frame, laneContext's; that frame is asked for here, as
         a stopped clock makes none: the push audit's GL-02, 2026-11-28, a lane lost while paused or finished stayed
         black until the player pressed something) */
      cv.addEventListener("webglcontextlost", e => { e.preventDefault(); R.lost = true; R.tex.clear(); setTimeout(ready, 0); });
      return R;
    } catch (e) {
      const lose = g && g.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      return null;
    }
  }
  function glMain(R) {
    const g = R.g, L = R.loc, B = GL_F * 4;
    g.useProgram(R.P);
    g.bindBuffer(g.ARRAY_BUFFER, R.vb);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, R.ib);
    [[L.p, 2, 0], [L.t, 2, 8], [L.m, 4, 16], [L.w, 4, 32], [L.k, 1, 48]].forEach(([a, n, off]) => { g.enableVertexAttribArray(a); g.vertexAttribPointer(a, n, g.FLOAT, false, B, off); });
    g.uniform2f(L.s, R.w, R.h);
  }
  const GL_BLEND = { "source-over": [1, 0x0303], lighter: [1, 1], multiply: [0x0306, 0x0303] };   // (ONE, ONE_MINUS_SRC_ALPHA, DST_COLOR)
  function glFlush() {
    const R = GL.R;
    if (!R || !R.n) return;
    const g = R.g, b = GL_BLEND[R.op] || GL_BLEND["source-over"];
    g.blendFunc(b[0], b[1]);
    R.bound.forEach((t, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); });
    g.bufferSubData(g.ARRAY_BUFFER, 0, GL.data.subarray(0, R.n * 4 * GL_F));
    g.drawElements(g.TRIANGLES, R.n * 6, g.UNSIGNED_SHORT, 0);
    R.n = 0; R.bound = [];
  }
  // a texture's unit in this draw call (a new draw call when all are taken)
  function glUnit(t) {
    const R = GL.R;
    let i = R.bound.indexOf(t);
    if (i >= 0) return i;
    if (R.bound.length >= R.units) glFlush();
    R.bound.push(t);
    return R.bound.length - 1;
  }
  // a picture's textures, made once (a picture taller than the card takes is cut in bands); a canvas's made anew each time
  function glTex(img) {
    const R = GL.R, g = R.g, w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    if (!w || !h) return null;
    let e = R.tex.get(img);
    const live = typeof HTMLCanvasElement !== "undefined" && img instanceof HTMLCanvasElement;
    if (!e || live) {
      if (e) { glFlush(); e.parts.forEach(p => g.deleteTexture(p.t)); }
      e = { w, h, parts: [] };
      for (let y0 = 0; y0 < h; y0 += R.max) {
        const ph = Math.min(R.max, h - y0);
        let src = img;
        if (h > R.max) { src = document.createElement("canvas"); src.width = w; src.height = ph; src.getContext("2d").drawImage(img, 0, y0, w, ph, 0, 0, w, ph); }
        const t = g.createTexture();
        g.bindTexture(g.TEXTURE_2D, t);
        [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(([k, v]) => g.texParameteri(g.TEXTURE_2D, k, v));
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
        e.parts.push({ y0, h: ph, t });
      }
      R.tex.set(img, e);
    }
    e.last = R.frame;
    return e;
  }
  /* the textures a renderer hasn't drawn for 1,500 of its own frames (a minute of its lane at 1x) let go: a monster or
     a look no longer shown; a renderer whose lane is gone let go whole (glDrop). Counted per renderer since the push
     audit's GL-04 (2026-11-28): one count for all lanes made it 15 seconds with four */
  function glSweep(R) {
    if (!R || R.lost || R.frame % 500) return;
    R.tex.forEach((e, img) => { if (R.frame - e.last > 1500) { e.parts.forEach(p => R.g.deleteTexture(p.t)); R.tex.delete(img); } });
  }
  function glDrop() {
    GL.lanes.forEach(R => {
      if (R.cv.isConnected) return;
      GL.lanes.delete(R);
      const lose = !R.lost && R.g.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
    });
  }
  // one quad: its four corners through the transform m, a texture's unit (or 8 / 9: a fill, an ellipse), its uv
  function glQuad(m, x0, y0, x1, y1, k, u0, v0, u1, v1, c, w) {
    const R = GL.R;
    if (R.n >= GL_QUADS) glFlush();
    const d = GL.data;
    let o = R.n * 4 * GL_F;
    [[x0, y0, u0, v0], [x1, y0, u1, v0], [x0, y1, u0, v1], [x1, y1, u1, v1]].forEach(([x, y, u, v]) => {
      d[o] = m[0] * x + m[2] * y + m[4]; d[o + 1] = m[1] * x + m[3] * y + m[5]; d[o + 2] = u; d[o + 3] = v;
      d[o + 4] = c[0]; d[o + 5] = c[1]; d[o + 6] = c[2]; d[o + 7] = c[3];
      d[o + 8] = w ? w[0] : 0; d[o + 9] = w ? w[1] : 0; d[o + 10] = w ? w[2] : 0; d[o + 11] = w ? w[3] : 0;
      d[o + 12] = k;
      o += GL_F;
    });
    R.n++;
  }
  // a CSS color as [r, g, b, a] 0-1 (#rgb, #rgba, #rrggbb, rgb(), rgba(): the ones the stage uses)
  const glColors = {};
  function glColor(s) {
    if (glColors[s]) return glColors[s];
    let c = null, m;
    if ((m = /^#([0-9a-f]{3,8})$/i.exec(s))) {
      const h = m[1], x = h.length <= 4 ? h.split("").map(q => parseInt(q + q, 16)) : h.match(/../g).map(q => parseInt(q, 16));
      c = [x[0] / 255, x[1] / 255, x[2] / 255, x.length > 3 ? x[3] / 255 : 1];
    } else if ((m = /^rgba?\(([^)]*)\)$/i.exec(s))) {
      const x = m[1].split(",").map(Number);
      c = [x[0] / 255, x[1] / 255, x[2] / 255, x.length > 3 ? x[3] : 1];
    }
    return (glColors[s] = c || [0, 0, 0, 1]);
  }
  const GL_ONE = [1, 1, 1, 1];
  const GLC = (() => {
    let m = [1, 0, 0, 1, 0, 0], a = 1, op = "source-over", fill = "#000", path = null;
    const stack = [];
    const mul = (m2) => { const [p, q, r, s, t, u] = m; m = [p * m2[0] + r * m2[1], q * m2[0] + s * m2[1], p * m2[2] + r * m2[3], q * m2[2] + s * m2[3], p * m2[4] + r * m2[5] + t, q * m2[4] + s * m2[5] + u]; };
    const use = () => { const R = GL.R; if (R.op !== op) { glFlush(); R.op = op; } };
    // a picture's part (sx, sy, sw, sh) into (dx, dy, dw, dh): light L ([R, G, B] 0-255 or null), wash a CSS color or null
    function pic(img, sx, sy, sw, sh, dx, dy, dw, dh, L, wash) {
      const e = glTex(img);
      if (!e || !sw || !sh) return;
      use();
      const c = L ? [L[0] / 255, L[1] / 255, L[2] / 255, a] : a === 1 ? GL_ONE : [1, 1, 1, a], w = wash ? glColor(wash) : null;
      e.parts.forEach(p => {
        const t0 = Math.max(sy, p.y0), t1 = Math.min(sy + sh, p.y0 + p.h);
        if (t1 <= t0) return;
        if (GL.R.n >= GL_QUADS) glFlush();
        const k = glUnit(p.t), y0 = dy + (t0 - sy) * dh / sh, y1 = dy + (t1 - sy) * dh / sh;
        glQuad(m, dx, y0, dx + dw, y1, k, sx / e.w, (t0 - p.y0) / p.h, (sx + sw) / e.w, (t1 - p.y0) / p.h, c, w);
      });
    }
    return {
      gl: true,
      get globalAlpha() { return a; }, set globalAlpha(v) { v = +v; if (v >= 0 && v <= 1) a = v; },
      get globalCompositeOperation() { return op; }, set globalCompositeOperation(v) { op = String(v); },
      get fillStyle() { return fill; }, set fillStyle(v) { fill = String(v); },
      imageSmoothingEnabled: false,
      begin() { m = [1, 0, 0, 1, 0, 0]; a = 1; op = "source-over"; fill = "#000"; path = null; stack.length = 0; },
      save() { stack.push([m, a, op, fill]); },
      restore() { const s = stack.pop(); if (s) [m, a, op, fill] = s; },
      translate(x, y) { mul([1, 0, 0, 1, x, y]); },
      rotate(r) { const c = Math.cos(r), s = Math.sin(r); mul([c, s, -s, c, 0, 0]); },
      getTransform() { return { a: m[0], b: m[1], c: m[2], d: m[3], e: m[4], f: m[5] }; },
      setTransform(p, q, r, s, t, u) { m = typeof p === "object" ? [p.a, p.b, p.c, p.d, p.e, p.f] : [p, q, r, s, t, u]; },
      drawImage(img, ...v) {
        const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        if (v.length === 2) pic(img, 0, 0, w, h, v[0], v[1], w, h, null, null);
        else if (v.length === 4) pic(img, 0, 0, w, h, v[0], v[1], v[2], v[3], null, null);
        else pic(img, ...v, null, null);
      },
      lit: pic,
      fillRect(x, y, w, h) { use(); const c = glColor(fill); glQuad(m, x, y, x + w, y + h, 8, 0, 0, 0, 0, [c[0], c[1], c[2], c[3] * a], null); },
      clearRect() {},
      beginPath() { path = null; },
      ellipse(x, y, rx, ry) { path = [x, y, rx, ry]; },
      fill() {
        if (!path) return;
        use();
        const [x, y, rx, ry] = path, c = glColor(fill), ex = 1 + 1 / rx, ey = 1 + 1 / ry;
        glQuad(m, x - rx - 1, y - ry - 1, x + rx + 1, y + ry + 1, 9, -ex, -ey, ex, ey, [c[0], c[1], c[2], c[3] * a], null);
      },
      // the lit floor: the light map's points (rgba, n x n) through the transform t, the area's light far ([R, G, B] 0-255)
      lightMap(rgba, n, t, far) {
        glFlush();
        const R = GL.R, g = R.g, det = t[0] * t[3] - t[1] * t[2], U = R.lu;
        if (!R.ltex) {
          R.ltex = g.createTexture();
          g.bindTexture(g.TEXTURE_2D, R.ltex);
          [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(([k, v]) => g.texParameteri(g.TEXTURE_2D, k, v));
        }
        g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, R.ltex);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, n, n, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(rgba.buffer, rgba.byteOffset, n * n * 4));
        g.useProgram(R.LP);
        [R.loc.p, R.loc.t, R.loc.m, R.loc.w, R.loc.k].forEach(l => g.disableVertexAttribArray(l));
        g.bindBuffer(g.ARRAY_BUFFER, R.lb);
        g.enableVertexAttribArray(R.loc.lp); g.vertexAttribPointer(R.loc.lp, 2, g.FLOAT, false, 8, 0);
        g.uniform1i(U.u, 0); g.uniform3f(U.far, far[0] / 255, far[1] / 255, far[2] / 255);
        g.uniform4f(U.m, t[3] / det, -t[1] / det, -t[2] / det, t[0] / det); g.uniform2f(U.o, t[4], t[5]);
        g.uniform1f(U.h, R.h); g.uniform1f(U.n, n);
        g.blendFunc(g.DST_COLOR, g.ZERO);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        g.disableVertexAttribArray(R.loc.lp);
        glMain(R);
        R.op = "";
      },
    };
  })();
  /* the canvas a lane is drawn on this frame. A lane's canvas takes one kind of context for good, chosen at its first
     frame (cv.ezKind): "gl", a renderer of its own; or "2d", the canvas's own drawing, WebGL's frame copied on with
     config({ gl: "copy" }). A "gl" lane whose context is lost, or drawn with config({ gl: false }), gets a new canvas in
     its place (the scene's observer watches the scene, and the Fight finds the canvas by its id) */
  function laneContext(cv, w, h) {
    glDrop();
    const mode = ST.gl === false ? "" : ST.gl === "copy" ? "copy" : "lane";
    // (a "gl" canvas serves the lanes' own mode alone: kept through a rebuild since GL-05, it is made anew for "copy" too)
    if (cv.ezKind === "gl" && (cv.ezGL.lost || mode !== "lane")) {
      const n = cv.cloneNode(false);
      cv.replaceWith(n);
      cv = n;
    }
    if (!cv.ezKind) {
      const R = mode === "lane" && !GL.failed ? glMake(cv) : null;
      if (R) { cv.ezKind = "gl"; cv.ezGL = R; GL.lanes.add(R); }
      else {
        /* (a canvas glMake tried may hold a WebGL context already, its shader refused or the context lost as it was
           made: that canvas never gives a "2d" one, so a new canvas takes its place for the canvas's own drawing; the
           push audit's GL-01, 2026-11-28: the Fight tab threw at every frame instead) */
        if (mode === "lane" && !GL.failed) { const n = cv.cloneNode(false); cv.replaceWith(n); cv = n; }
        cv.ezKind = "2d";
        if (mode === "lane") GL.failed = true;
      }
    }
    let R = null;
    if (cv.ezKind === "gl") R = cv.ezGL;
    else if (mode === "copy" && !GL.failed) {
      if (!GL.shared || GL.shared.lost) GL.shared = glMake(document.createElement("canvas"));
      if (!GL.shared) GL.failed = true;
      R = GL.shared;
    }
    if (!R) return cv.getContext("2d");
    if (R.cv.width !== w || R.cv.height !== h) { R.cv.width = w; R.cv.height = h; }
    GL.R = R; R.frame = (R.frame || 0) + 1;
    R.w = w; R.h = h; R.n = 0; R.bound = []; R.op = "";
    R.g.viewport(0, 0, w, h);
    glMain(R);
    GLC.begin();
    return GLC;
  }
  // a lane's frame done: drawn (WebGL's on its own canvas shows as is; copied onto a "2d" lane with config({ gl: "copy" }))
  function present(ctx, cv) {
    if (!ctx || !ctx.gl) return;
    glFlush();
    const R = GL.R;
    cv = document.getElementById(cv.id) || cv;   // (a lane's new canvas: laneContext's)
    if (R === GL.shared && cv.ezKind === "2d") {
      const c = cv.getContext("2d");
      c.globalCompositeOperation = "copy";
      c.drawImage(R.cv, 0, 0);
      c.globalCompositeOperation = "source-over";
    }
    GL.R = null;
    glSweep(R);
  }

  // ================================================================== drawing
  /* which weapon, shield or body part draws each layer of an attack animation: look = {g: the weapon's graphic, g2:
     the second weapon's (two weapons), shield: whether a shield is held} */
  function layerPart(comp, geo, look) {
    if (geo.p[comp]) return comp;
    if (comp === "SH") return look.shield ? Object.keys(geo.p).find(k => k.startsWith("SH:")) : null;
    if (comp === "RH" || comp === "LH") {
      const g = comp === "LH" && look.g2 ? look.g2 : look.g;
      return g && geo.p[`${comp}:${g}`] ? `${comp}:${g}` : null;
    }
    return null;
  }
  function drawAttacker(ctx, key, frame, x, y, look) {
    if (LT.collect) { if (LT.rec) later(drawAttacker, [ctx, key, frame, x, y, look]); return true; }   // (gathering the lights: the character's own is the lane's)
    const sp = iasSprite(key);
    if (!sp || !sp.geo) return false;
    settle(ctx);
    // a loaded character's gear (gearOf): its helm, its armor's levels and its shield from the animation's look atlas,
    // each part in its item's colors (an ethereal hand or shield see-through); drawn bare while they load
    const G = gearOf(look), LS = G && G.worn ? lookSprite(key) : null, a0 = ctx.globalAlpha;
    const f = Math.max(0, Math.min(frame, sp.geo.f - 1)), L = lightAt(x, y);
    (sp.geo.o[f] || []).forEach(comp => {
      let img0 = sp.img, file = key, dir = null, fr = null, part = null;
      if (comp === "SH" && !look.shield) return;   // (a second weapon in that hand)
      const tok = G && comp !== "RH" && comp !== "LH" ? G.part[comp] : null;
      if (tok && tok !== "LIT" && LS) {
        const rows = LS.p[`${comp}:${tok}`];
        if (rows) { fr = rows[f]; img0 = LS.img; file = LS.file; dir = LS.dir; part = comp; }
        else if (comp === "HD" || comp === "SH") return;   // (no picture of that look: a Necromancer's head in hand)
      }
      if (!fr) { part = layerPart(comp, sp.geo, look); fr = part && sp.geo.p[part][f]; }
      if (!fr) return;
      // a weapon in a buff's color (look.tint: the main weapon's, tint2 the second's), unless dyed; else its own
      const hand = part !== comp && (comp === "RH" || comp === "LH"), own = G ? G.tint[comp] : null;
      const buff = hand ? (comp === "LH" && look.g2 ? look.tint2 : look.tint) : null;
      // (see-through: an ethereal shield's three quarters, an ethereal weapon's half by the build's own Ethereal)
      const eth = hand && (comp === "RH" ? look.eth : look.g2 && look.eth2) ? 0.5 : 0;
      const tn = own && own.dye ? own : buff || own || null, alpha = (G && G.alpha[comp]) || eth;
      const img = tn ? tinted(key, img0, tn, file, dir) : null;
      const put = () => {
        if (img) blit(ctx, img, fr[0], fr[1], fr[2], fr[3], x + fr[4], y + fr[5], fr[2], fr[3], L);
        else if (tn && TINT[file + "|" + tn.k] === "wash") washed(ctx, img0, fr, x, y, tn.wash, L);
        else blit(ctx, img0, fr[0], fr[1], fr[2], fr[3], x + fr[4], y + fr[5], fr[2], fr[3], L);
      };
      if (alpha) blend(ctx, null, a0 * alpha, put);
      else { settle(ctx); put(); }
    });
    settle(ctx);
    return true;
  }
  /* an attack's picture with an item color table on it (entry i of its palette becomes entry table[i], as the game
     draws an item's layer), made once from the picture's bytes; opened as a file the page can't read them ("wash").
     file: the picture beside the animation's (its gear looks, look-<key>), dir: that picture's folder (lookSprite's) */
  const TINT = {};
  function tinted(key, img, tn, file, dir) {
    file = file || key;
    const k = file + "|" + tn.k, v = TINT[k];
    if (v) return typeof v === "string" ? null : v;
    TINT[k] = "loading";
    fetch((dir || dirOf(key)) + file + ".png" + ver()).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("no picture")))).then(buf => {
      const b = new Uint8Array(buf), t = tn.tab || unb64(tn.t);
      for (let p = 8; p + 8 <= b.length;) {
        const len = ((b[p] << 24) | (b[p + 1] << 16) | (b[p + 2] << 8) | b[p + 3]) >>> 0;
        if (b[p + 4] === 0x50 && b[p + 5] === 0x4c && b[p + 6] === 0x54 && b[p + 7] === 0x45) {  // PLTE
          const pal = b.slice(p + 8, p + 8 + len);
          for (let i = 0; i * 3 < len; i++) { const j = t[i] * 3; if (j + 2 < len) b.set(pal.subarray(j, j + 3), p + 8 + i * 3); }
          const c = crc32(b, p + 4, p + 8 + len);
          b.set([c >>> 24, (c >>> 16) & 255, (c >>> 8) & 255, c & 255], p + 8 + len);
          break;
        }
        p += 12 + len;
      }
      loadMade(URL.createObjectURL(new Blob([b], { type: "image/png" })), im => { TINT[k] = im; ready(); }, () => { TINT[k] = "wash"; ready(); });
    }).catch(() => { TINT[k] = "wash"; ready(); });
    return null;
  }
  let washCv = null;
  function washed(ctx, img, fr, x, y, color, L) {
    if (ctx.gl) { ctx.lit(img, fr[0], fr[1], fr[2], fr[3], x + fr[4], y + fr[5], fr[2], fr[3], L && !(L[0] >= 255 && L[1] >= 255 && L[2] >= 255) ? L : null, color); return; }
    if (!washCv) washCv = document.createElement("canvas");
    const w = fr[2], h = fr[3];
    if (washCv.width < w) washCv.width = w;
    if (washCv.height < h) washCv.height = h;
    const g = washCv.getContext("2d");
    g.clearRect(0, 0, w, h);
    g.globalCompositeOperation = "source-over";
    g.drawImage(img, fr[0], fr[1], w, h, 0, 0, w, h);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = color;
    g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = "source-over";
    blit(ctx, washCv, 0, 0, w, h, x + fr[4], y + fr[5], w, h, L);
  }
  /* a monster in one of its modes (NU standing, GH hit, DT dying, DD dead), its layers in the game's order for the
     frame; a layer the game draws see-through (its COF's Trans) at half */
  /* a monster's COF layer drawn see-through by its draw effect (trace T10: the unit renderer takes it as the
     overlays' draw modes): 1 at 50%, 2 at 75% (Mephisto's death), 3 adding its light, 4 multiplying (Lucion's body),
     5 / 7 solid; 6 keeps the alpha the previous draw left (the scene's: 50% here, a stand-in: the Lernaean Hydra, the
     Void Watcher's limb). A transparent layer of effect 0 (25%) is read as solid: none of the fight's monsters has one */
  const LAYER_MODE = { 1: [null, 0.5], 2: [null, 0.75], 3: ["lighter", 1], 4: ["multiply", 1], 6: [null, 0.5] };
  // an overlay's lift on a unit: Overlay.txt's Height1-4 by the unit's row (a monster's OverlayHeight - 1, a player's 1),
  // a monster of OverlayHeight 0 (h -1) 75 pixels (trace T10)
  const liftOf = (o, h) => (h < 0 ? -75 : (o.h || [])[h] || 0);
  // (over: a draw mode for every layer, its own Trans or not: an ethereal Iron Golem's 1, half, 2026-11-29, trace T11)
  function drawMonster(ctx, set, table, act, mode, frame, x, y, color, over) {
    if (LT.collect) { if (LT.rec) later(drawMonster, [ctx, set, table, act, mode, frame, x, y, color, over]); return true; }   // (gathering the lights: the monster's own is the lane's)
    const L = lightAt(x, y);
    const M = monster(set);
    let img = M ? monsterPicture(set, table, act, color) || (color ? monsterPicture(set, table, act) : null) : null;
    if (!M || !img) return false;
    let m = M.modes[mode] || M.modes.NU;
    // (a big set's death: its own picture, asked for as soon as the set is drawn and made ready before the kill; a death
    // to be drawn before it has come shows the monster standing, the load then counted as under way: PE-05)
    if (M.split) {
      const dimg = death(set) ? monsterPicture(set, table, act, color, 1) || (color ? monsterPicture(set, table, act, null, 1) : null) : null;
      if (m.a) {
        if (dimg) img = dimg;
        else { deathWanted(set); m = M.modes.NU; frame = 0; }
      }
    }
    const f = Math.max(0, Math.min(frame, m.f - 1));
    (m.o[f] || []).forEach(comp => {
      const rows = m.p[comp], fr = rows && rows[f];
      if (!fr) return;
      const tr = over || (m.t && m.t[comp]), put = () => blit(ctx, img, fr[0], fr[1], fr[2], fr[3], x + fr[4], y + fr[5], fr[2], fr[3], L);
      const lm = tr ? LAYER_MODE[tr] : null;
      if (lm) blend(ctx, lm[0], lm[1], put);
      else { settle(ctx); put(); }
    });
    return true;
  }
  /* a missile's frame at (x, y), turned by ang (a fan's side arrow); one the game draws see-through (Trans 1) adds its
     light, as the IAS Calculator draws them. k: its row (its picture's key c and its light li) or the key. lit: false
     for one made without a light (a Fire Wall maker's flames but 1 in CltParam1), or the point on the ground its light
     and the light on it are at when it is drawn higher (a falling meteor, a trail's piece at its height) */
  const feet = (x, y, lit) => (Array.isArray(lit) ? lit : [x, y]);
  /* only the pictures whose feet are within [lo, hi) on the stage, while set: a spell's or a shot's looks drawn in two
     passes, those higher on the stage than the monster's feet before it, the lower ones after it (the units' order, as
     the game draws its missiles: the audit of 2026-11-27, GA-05; they had all been drawn behind the monster) */
  let FEET = null;
  function feetWithin(lo, hi) { FEET = lo === null ? null : [lo, hi]; }
  const skipFeet = y => FEET !== null && !(y >= FEET[0] && y < FEET[1]);
  function drawShot(ctx, k, frame, x, y, ang, trans, lit) {
    const at = feet(x, y, lit);
    if (skipFeet(at[1])) return;
    if (LT.collect) { if (lit !== false) light(at[0], at[1], rowLight(k)); if (LT.rec) later(drawShot, [ctx, k, frame, x, y, ang, trans, lit]); return; }
    const key = keyOf(k), sp = iasSprite(key), rows = sp && sp.geo ? sp.geo.p.M || sp.geo.p.d0 : null, fr = rows ? rows[frame % rows.length] : null;   // (a picture of every way: its first)
    if (!fr) return;
    const cx = Math.round(x + fr[4] + fr[2] / 2), cy = Math.round(y + fr[5] + fr[3] / 2), L = lightAt(at[0], at[1]);
    blend(ctx, trans === 1 ? "lighter" : null, null, () => {
      if (!ang) { blit(ctx, sp.img, fr[0], fr[1], fr[2], fr[3], cx - Math.round(fr[2] / 2), cy - Math.round(fr[3] / 2), fr[2], fr[3], L); return; }
      const m0 = ctx.getTransform();   // (a fan's side arrow, turned about its middle)
      ctx.translate(cx, cy); ctx.rotate(ang);
      blit(ctx, sp.img, fr[0], fr[1], fr[2], fr[3], -Math.round(fr[2] / 2), -Math.round(fr[3] / 2), fr[2], fr[3], L);
      ctx.setTransform(m0);
    });
  }
  /* an overlay (a cast's: Overlay.txt) or what a missile becomes (its explosion), frame n at (x, y): Trans 3 adds its
     light, another Trans blends at half (the IAS Calculator's overlays). k: its row (an overlay's key and light lo, a
     missile's c and li) or the key; lit as drawShot's */
  function drawFx(ctx, k, n, x, y, trans, lit) {
    const at = feet(x, y, lit);
    if (skipFeet(at[1])) return;
    if (LT.collect) { if (lit !== false) light(at[0], at[1], rowLight(k)); if (LT.rec) later(drawFx, [ctx, k, n, x, y, trans, lit]); return; }
    const key = keyOf(k), sp = iasSprite(key), fr = sp && sp.geo ? sp.geo.p.M[n] : null;
    if (!fr) return;
    blend(ctx, trans === 3 || trans === 1 ? "lighter" : null, trans === 3 || trans === 1 || !trans ? null : 0.5,
      () => blit(ctx, sp.img, fr[0], fr[1], fr[2], fr[3], Math.round(x + fr[4]), Math.round(y + fr[5]), fr[2], fr[3], lightAt(at[0], at[1])));
  }
  /* the overlays of a unit's states (States.txt's overlay1-4, Overlay.txt's frames at its AnimRate: 16ths of a frame a
     game frame, lifted by the unit's height of Height1-4), those drawn behind it (PreDraw) or in front; Trans 0 at half
     (traced 2026-11-16: draw modes 0, 1 and 2 blend at 25%, 50% and 75%), 3 adding its light. t: game frames since the
     fight began */
  function drawStates(ctx, states, t, x, y, h, behind) {
    const I = window.EZ_FIGHT;
    if (!I || !I.states) return;
    if (LT.collect && LT.rec) later(drawStates, [ctx, states, t, x, y, h, behind]);
    const done = new Set();
    states.forEach(st => (I.states[st] || []).forEach(name => {
      const o = I.ov[name];
      if (!o || done.has(name) || !!o.pre !== behind) return;
      done.add(name);
      if (LT.collect) { light(x, y, rowLight(o)); return; }
      const sp = iasSprite(o.key), n = Math.max(1, o.n || (sp && sp.geo ? sp.geo.f : 1));
      const fr = sp && sp.geo ? sp.geo.p.M[Math.floor(t * o.rate / 16) % Math.min(n, sp.geo.f)] : null;
      if (!fr || !fr[2]) return;
      // (the game's draw modes 0 / 1 / 2: 25%, 50%, 75%; until 2026-11-26 0 was 50%)
      blend(ctx, o.trans >= 3 ? "lighter" : null, o.trans >= 3 ? null : [0.25, 0.5, 0.75][o.trans] || 0.5,
        () => blit(ctx, sp.img, fr[0], fr[1], fr[2], fr[3], Math.round(x + o.dx + fr[4]), Math.round(y + o.dy + liftOf(o, h) + fr[5]), fr[2], fr[3], lightAt(x, y)));
    }));
  }
  /* a missile's direction in its picture for a direction in the world (subtiles): the game's file order of N
     directions, from the compass index c (clockwise from south on screen: S, SW, W, NW, N, NE, E, SE for 8): 8 ->
     [4, 0, 5, 1, 6, 2, 7, 3]; 2N -> an even c is N's of c / 2, an odd c N + (c - 1) / 2 (d2_sprites' 16-direction order
     follows it); 4 directions are the diagonals SW, NW, NE, SE. South on screen is the world's (1, 1) */
  function fileOf(c, n) {
    if (n === 8) return [4, 0, 5, 1, 6, 2, 7, 3][c];
    return c % 2 === 0 ? fileOf(c / 2, n / 2) : n / 2 + (c - 1) / 2;
  }
  function fileDir(wx, wy, n) {
    if (!n || n <= 1) return 0;
    const a = ((Math.atan2(wy, wx) * 180 / Math.PI - 45) % 360 + 360) % 360;
    if (n === 4) return Math.round((a - 45) / 90 + 4) % 4;
    return fileOf(Math.round(a / (360 / n)) % n, n);
  }
  // a frame of a missile drawn every way (its parts d0, d1, ...), in direction k, at (x, y)
  function drawDirShot(ctx, m, k, frame, x, y, trans, lit) {
    const at = feet(x, y, lit);
    if (skipFeet(at[1])) return;
    if (LT.collect) { if (lit !== false) light(at[0], at[1], rowLight(m)); if (LT.rec) later(drawDirShot, [ctx, m, k, frame, x, y, trans, lit]); return; }
    const key = keyOf(m), sp = iasSprite(key), rows = sp && sp.geo ? sp.geo.p["d" + k] : null, fr = rows ? rows[frame % rows.length] : null;
    if (!fr || !fr[2]) return;
    blend(ctx, trans === 1 || trans >= 3 ? "lighter" : null, null,
      () => blit(ctx, sp.img, fr[0], fr[1], fr[2], fr[3], Math.round(x + fr[4]), Math.round(y + fr[5]), fr[2], fr[3], lightAt(at[0], at[1])));
  }
  // the game's ring: the 64 points a nova's missiles fly towards (subtiles from the caster)
  const RING_X = [30, 29, 29, 28, 27, 26, 24, 23, 21, 19, 16, 14, 11, 8, 5, 2, 0, -2, -5, -8, -11, -14, -16, -19, -21, -23, -24, -26,
    -27, -28, -29, -29, -30, -29, -29, -28, -27, -26, -24, -23, -21, -19, -16, -14, -11, -8, -5, -2, 0, 2, 5, 8, 11, 14, 16, 19, 21, 23, 24, 26, 27, 28, 29, 29];
  const RING_Y = RING_X.map((_, i) => RING_X[(i + 48) % 64]);
  function shadow(ctx, x, y, rx) {
    if (LT.collect) { if (LT.rec) later(shadow, [ctx, x, y, rx]); return; }
    settle(ctx);
    ctx.fillStyle = "rgba(0, 0, 0, .38)";
    ctx.beginPath(); ctx.ellipse(x, y, rx, rx / 2.4, 0, 0, Math.PI * 2); ctx.fill();
  }
  // world subtiles <-> the stage's pixels (a subtile east-south-east is 16 x 8 pixels)
  const toWorld = (sx, sy) => [(sx / 16 + sy / 8) / 2, (sy / 8 - sx / 16) / 2];
  const toScreen = (wx, wy) => [(wx - wy) * 16, (wx + wy) * 8];
  const SUBTILE = Math.hypot(16, 8);
  // a missile moves Vel x 3 / 64 subtiles a frame (the client takes three quarters of Missiles.txt's Vel in sixteenths
  // of a subtile, traced 2026-11-20)
  const MIS_PACE = 3 / 64;
  function pickMissile(msl, kind) {  // as tools/ias_data.py's pick_missile
    const [own, a, b, c] = msl;
    if (own) return own;
    if (kind === "xbow" || kind === "tkni") return b || a;
    if (kind === "jave" || kind === "ajav") return c || a;
    return a;
  }

  window.ezStage = { timeline, shown, config, iasSprite, monster, monsterPicture, floor, drawAttacker, drawMonster, drawShot, drawFx, drawStates,
                     shadow, toWorld, toScreen, SUBTILE, MIS_PACE, pickMissile, fileDir, drawDirShot, RING_X, RING_Y,
                     monState, pending, failures, retry, keepPictures, feetWithin, liftOf,
                     light, misLight, lightsBegin, lightsEnd, lightFloor, lightsOff, lightAt, keyOf, NULL_CTX, REC_CTX, replay, laneContext, present, glInfo: () => { const R = GL.shared || [...GL.lanes][0]; return { on: !!R && !R.lost, units: R ? R.units : 0, max: R ? R.max : 0, lanes: GL.lanes.size }; },
                     gearOf, lookSprite };
})();
