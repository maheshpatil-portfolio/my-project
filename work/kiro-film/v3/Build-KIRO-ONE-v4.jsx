// KIRO ONE – our version (v4, 94.2 s). Builds an editable After Effects project.
// 1) Keep this file next to the folders "footage", "stills" and "audio".
// 2) After Effects: File > Scripts > Run Script File... > choose this file.
// 3) File > Save As > KIRO_ONE.aep   (then File > Dependencies > Collect Files to share it)
// Fonts: Poppins (ExtraBold, Medium, SemiBold) from fonts.google.com. Made for After Effects 2022 or newer.

(function () {
  app.beginUndoGroup("Build KIRO ONE v4");
  var root = File($.fileName).parent;
  var W = 1920, H = 1080, FPS = 30, DUR = 94.2, XF = 0.35;
  var proj = app.project || app.newProject();

  var FOLD = {};
  var names = ["01_MASTER_COMP", "02_SCENE_PRECOMPS", "03_FOOTAGE", "04_STILLS", "05_TYPOGRAPHY", "06_AUDIO"];
  for (var i = 0; i < names.length; i++) FOLD[names[i]] = proj.items.addFolder(names[i]);

  function imp(path, folder) {
    var f = new File(root.fsName + "/" + path);
    if (!f.exists) { alert("Missing file: " + f.fsName); return null; }
    var it = proj.importFile(new ImportOptions(f)); it.parentFolder = folder; return it;
  }
  function K(prop, t, v) { prop.setValueAtTime(t, v); }
  function ease(prop) {
    for (var i = 1; i <= prop.numKeys; i++) {
      var n = 1;
      if (prop.propertyValueType === PropertyValueType.TwoD || prop.propertyValueType === PropertyValueType.ThreeD) n = prop.value.length;
      var e = []; for (var d = 0; d < n; d++) e.push(new KeyframeEase(0, 80));
      try { prop.setTemporalEaseAtKey(i, e, e); } catch (err) {}
    }
  }

  // ---------- master comp + brand controller ----------
  var master = proj.items.addComp("KIRO_ONE_v4_MASTER", W, H, 1, DUR, FPS);
  master.parentFolder = FOLD["01_MASTER_COMP"]; master.bgColor = [0, 0, 0];
  var ctrl = master.layers.addNull(DUR); ctrl.name = "BRAND_CONTROLLER";
  var fx = ctrl.property("ADBE Effect Parade");
  function colorCtl(name, rgb) { var c = fx.addProperty("ADBE Color Control"); c.name = name; c.property(1).setValue(rgb); }
  colorCtl("Mango Orange", [1, 0.541, 0]); colorCtl("White", [1, 1, 1]); colorCtl("Grey", [0.83, 0.85, 0.87]);
  var CTL = 'comp("KIRO_ONE_v4_MASTER").layer("BRAND_CONTROLLER").effect';
  var ORANGE = CTL + '("Mango Orange")("Color")', WHITE = CTL + '("White")("Color")', GREY = CTL + '("Grey")("Color")';

  // ---------- helpers for text ----------
  function txt(comp, s, size, font, colorExpr, x, y, justify, tin, tout, tracking, name) {
    var t = comp.layers.addText(s); t.name = name || s.split("\r")[0];
    var p = t.property("ADBE Text Properties").property("ADBE Text Document");
    var d = p.value; d.resetCharStyle(); d.fontSize = size; d.font = font; d.fillColor = [1, 1, 1];
    d.justification = justify === "c" ? ParagraphJustification.CENTER_JUSTIFY : (justify === "r" ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY);
    if (tracking) d.tracking = tracking; p.setValue(d);
    var f = t.property("ADBE Effect Parade").addProperty("ADBE Fill"); f.property("ADBE Fill-0002").expression = colorExpr;
    var ds = t.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
    ds.property("ADBE Drop Shadow-0002").setValue(60); ds.property("ADBE Drop Shadow-0004").setValue(3); ds.property("ADBE Drop Shadow-0005").setValue(28);
    t.inPoint = tin; t.outPoint = tout;
    var tr = t.property("ADBE Transform Group");
    var pos = tr.property("ADBE Position"); K(pos, tin, [x, y + 40]); K(pos, tin + 0.6, [x, y]); ease(pos);
    var op = tr.property("ADBE Opacity"); K(op, tin, 0); K(op, tin + 0.4, 100); K(op, tout - 0.35, 100); K(op, tout, 0);
    t.moveToBeginning(); return t;
  }
  // kicker / 2-line headline / sub, like the film
  function caption(comp, len, x, y, kicker, head, sub, justify) {
    var a = 0.6, b = len - 0.05;
    if (kicker) txt(comp, kicker, 26, "Poppins-SemiBold", GREY, x, y, justify, a, b, 320, "TXT_Kicker");
    var h = txt(comp, head, 82, "Poppins-ExtraBold", WHITE, x, y + 100, justify, a + 0.15, b, 0, "TXT_Headline");
    if (sub) txt(comp, sub, 30, "Poppins-Medium", WHITE, x, y + 280, justify, a + 0.5, b, 0, "TXT_Sub");
    return h;
  }
  function shade(comp, len, cx, cy) {
    var s = comp.layers.addSolid([0, 0, 0], "SHADE (readability)", W, H, 1, len);
    var m = s.Masks.addProperty("Mask"); var sh = new Shape();
    sh.vertices = [[cx - 700, cy - 420], [cx + 700, cy - 420], [cx + 700, cy + 420], [cx - 700, cy + 420]]; sh.closed = true;
    m.property("ADBE Mask Shape").setValue(sh); m.property("ADBE Mask Feather").setValue([520, 520]);
    var op = s.property("ADBE Transform Group").property("ADBE Opacity"); K(op, 0, 0); K(op, 0.6, 65); K(op, len - 0.3, 65); K(op, len, 0);
    return s;
  }

  // ---------- scene list (start, length, file, source offset, scale from→to, anchor %) ----------
  var S = [
    ["01_Ring", "footage/s01.mp4", 0.0, 4.8, 0, 100, 104],
    ["02_Headlight", "footage/s02.mp4", 4.8, 6.0, 0, 140, 127],
    ["03_Reveal", "footage/s03.mp4", 10.8, 6.0, 0.05, 108, 100],
    ["04_Design", "footage/s04.mp4", 16.8, 5.4, 0, 100, 100],
    ["05_Headlight_Beam", "footage/s05.mp4", 22.2, 5.4, 0, 100, 100],
    ["06_Dashboard", "footage/s06.mp4", 27.6, 5.4, 0, 100, 104],
    ["07_Battery", "footage/s07.mp4", 33.0, 6.0, 0, 100, 100],
    ["08_Hub_Motor", "footage/s08.mp4", 39.0, 5.4, 0, 100, 100],
    ["09_Disc_Brake", "footage/s09.mp4", 44.4, 4.2, 0, 100, 100],
    ["09b_Regen", "footage/s09b.mp4", 48.6, 4.8, 0, 100, 100],
    ["10_Helmet", "footage/s10.mp4", 53.4, 5.4, 0, 100, 100],
    ["11_Acceleration", "footage/s11.mp4", 58.8, 5.4, 0, 102, 102],
    ["12_Charging", "footage/s12.mp4", 64.2, 6.0, 0, 100, 100],
    ["13_App", "footage/s13ui.mp4", 70.2, 6.0, 0, 112, 112],
    ["14_Emissions", "footage/s14.mp4", 76.2, 5.4, 0, 100, 100],
    ["15_Numbers", "stills/s15-cards.png", 81.6, 5.4, 0, 106, 100],
    ["16_End_Card", "footage/s16.mp4", 87.0, 7.2, 0, 100, 100]
  ];
  // captions: [kicker, headline, sub, x, y, justify, shade x, shade y]
  var C = {
    "03_Reveal": ["MEET THE", "KIRO ONE", "Electric. Effortless. Everyday.", 120, 400, "l", 400, 500],
    "04_Design": ["DESIGN", "Clean lines.\rZero fuss.", "Built for everyday city riding.", 120, 90, "l", 300, 220],
    "05_Headlight_Beam": ["LED RING HEADLIGHT", "COUNTER_200M", "Brighter nights, safer rides.", 120, 90, "l", 300, 220],
    "06_Dashboard": ["SMART DASHBOARD", "Speed. Range.\rNavigation.", "Everything at a glance.", 110, 560, "l", 300, 700],
    "07_Battery": ["BATTERY UNDER THE FLOOR", "120 km on\rone charge.", "Low and central, for a steady ride.", 120, 90, "l", 300, 220],
    "08_Hub_Motor": ["HUB MOTOR", "Silent.\rNo belts. No oil.", "Power without the noise.", 110, 90, "l", 300, 220],
    "09_Disc_Brake": ["BRAKING", "Strong\rfront disc.", "Confident stops, every time.", 1180, 80, "l", 1600, 220],
    "09b_Regen": ["ENERGY RECOVERY", "Regenerative\rbraking.", "Energy flows back through the rear hub motor.", 1060, 80, "l", 1600, 220],
    "10_Helmet": ["UNDER-SEAT STORAGE", "Room for a\rfull-face helmet.", "Seat stays shut. Space stays smart.", 110, 80, "l", 300, 220],
    "11_Acceleration": ["ACCELERATION", "COUNTER_32", "Quick off the line, smooth all the way.", 1060, 80, "l", 1600, 220],
    "12_Charging": ["HOME CHARGING", "Full charge\rin 4 hours.", "From a normal home socket.", 1130, 470, "l", 1500, 640],
    "13_App": ["THE KIRO APP", "Check. Lock.\rUnlock. Locate.", "Your scooter, in your pocket.", 110, 80, "l", 300, 220],
    "14_Emissions": ["CLEANER CITIES", "Zero tailpipe\remissions.", "Nothing out the back but quiet.", 110, 80, "l", 300, 220]
  };

  for (var k = 0; k < S.length; k++) {
    var s = S[k], name = s[0], len = s[3];
    var item = imp(s[1], s[1].indexOf("stills") === 0 ? FOLD["04_STILLS"] : FOLD["03_FOOTAGE"]); if (!item) continue;
    var pc = proj.items.addComp("SC_" + name, W, H, 1, len + XF, FPS); pc.parentFolder = FOLD["02_SCENE_PRECOMPS"];
    var L = pc.layers.add(item); L.name = "CLIP_" + name; L.startTime = -s[4];
    var sc = L.property("ADBE Transform Group").property("ADBE Scale");
    K(sc, 0, [s[5], s[5]]); K(sc, len, [s[6], s[6]]); ease(sc);

    var c = C[name];
    if (c) {
      shade(pc, len + XF, c[6], c[7]).moveBefore(L);
      var h = caption(pc, len + XF, c[3], c[4], c[0], c[1], c[2], c[5]);
      var src = h.property("ADBE Text Properties").property("ADBE Text Document");
      if (c[1] === "COUNTER_200M") src.expression = 'var p=Math.min(1,Math.max(0,(time-0.9)/1.5)); p=1-Math.pow(1-p,3); "Visible from\\r" + Math.round(200*p) + " m."';
      if (c[1] === "COUNTER_32") src.expression = 'var p=Math.min(1,Math.max(0,(time-0.9)/1.4)); p=1-Math.pow(1-p,3); "0–40 km/h\\rin " + (3.2*p).toFixed(1) + " seconds."';
    }
    if (name === "01_Ring") txt(pc, "Something quiet is coming.", 40, "Poppins-Medium", WHITE, 960, 880, "c", 2.0, 4.0, 0, "TXT_Intro");
    if (name === "12_Charging") {
      var bar = pc.layers.addShape(); bar.name = "SHP_Charge_Bar"; bar.inPoint = 1.0;
      var g = bar.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
      var r = g.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect"); r.property("ADBE Vector Rect Size").setValue([560, 10]);
      var fl = g.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill"); fl.property("ADBE Vector Fill Color").expression = ORANGE;
      bar.property("ADBE Transform Group").property("ADBE Anchor Point").setValue([-280, 0]);
      bar.property("ADBE Transform Group").property("ADBE Position").setValue([1130, 880]);
      var bs = bar.property("ADBE Transform Group").property("ADBE Scale"); K(bs, 1.2, [0, 100]); K(bs, 3.8, [100, 100]); ease(bs);
      var pct = txt(pc, "0%", 22, "Poppins-SemiBold", GREY, 1690, 850, "r", 1.0, len + XF - 0.05, 200, "TXT_Charge_%");
      pct.property("ADBE Text Properties").property("ADBE Text Document").expression = 'var p=Math.min(1,Math.max(0,(time-1.2)/2.6)); p=1-Math.pow(1-p,3); "CHARGING   " + Math.round(100*p) + "%"';
    }
    if (name === "15_Numbers") {
      txt(pc, "KIRO ONE IN NUMBERS", 26, "Poppins-SemiBold", GREY, 960, 120, "c", 0.2, len, 320, "TXT_Kicker");
      txt(pc, "Built for the city.", 70, "Poppins-ExtraBold", WHITE, 960, 210, "c", 0.3, len, 0, "TXT_Title");
      var cards = [[305, "120", " km", "RANGE"], [748, "3.2", " s", "0–40 KM/H"], [1187, "4", " hr", "FULL CHARGE"], [1630, "Zero", "", "TAILPIPE EMISSIONS"]];
      for (var q = 0; q < 4; q++) {
        var cc = cards[q], st = 0.5 + q * 0.3;
        var n = txt(pc, cc[1] + cc[2], 120, "Poppins-ExtraBold", WHITE, cc[0], 560, "c", st, len, 0, "TXT_Card_" + (q + 1));
        if (q < 3) n.property("ADBE Text Properties").property("ADBE Text Document").expression =
          'var p=Math.min(1,Math.max(0,(time-' + (st + 0.3) + ')/1.3)); p=1-Math.pow(1-p,3); var v=' + cc[1] + '*p; (' + (q === 1 ? 'v.toFixed(1)' : 'Math.round(v)') + ') + "' + cc[2] + '"';
        txt(pc, cc[3], 22, "Poppins-SemiBold", GREY, cc[0], 640, "c", st + 0.2, len, 200, "TXT_Card_Label_" + (q + 1));
      }
    }
    if (name === "16_End_Card") {
      txt(pc, "KIRO ONE", 120, "Poppins-ExtraBold", WHITE, 960, 220, "c", 1.2, len, 120, "TXT_Logo (make the first O of ONE orange)");
      var ln = pc.layers.addShape(); ln.name = "SHP_Logo_Line"; ln.inPoint = 2.0;
      var g2 = ln.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
      g2.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size").setValue([440, 6]);
      var f2 = g2.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill"); f2.property("ADBE Vector Fill Color").expression = ORANGE;
      ln.property("ADBE Transform Group").property("ADBE Position").setValue([960, 270]);
      var ls = ln.property("ADBE Transform Group").property("ADBE Scale"); K(ls, 2.0, [0, 100]); K(ls, 2.6, [100, 100]); ease(ls);
      txt(pc, "Ride electric. Ride quiet.", 42, "Poppins-Medium", WHITE, 960, 340, "c", 2.4, len, 0, "TXT_Tagline");
      txt(pc, "Book a test ride      LAUNCHING 2026", 28, "Poppins-SemiBold", WHITE, 960, 420, "c", 2.9, len, 60, "TXT_CTA");
      var fo = L.property("ADBE Transform Group").property("ADBE Opacity"); K(fo, len - 0.9, 100); K(fo, len, 0);
    }

    // place in master with a crossfade
    var lay = master.layers.add(pc); lay.name = "SC_" + name; lay.startTime = s[2];
    if (k > 0) { var op = lay.property("ADBE Transform Group").property("ADBE Opacity"); K(op, s[2], 0); K(op, s[2] + XF, 100); }
    lay.moveAfter(ctrl);
  }

  // ring → headlight white flash (adjustment-free: white solid in Screen mode)
  var fl2 = master.layers.addSolid([1, 1, 1], "FX_White_Flash", W, H, 1, DUR); fl2.blendingMode = BlendingMode.SCREEN;
  var fo2 = fl2.property("ADBE Transform Group").property("ADBE Opacity"); K(fo2, 4.65, 0); K(fo2, 4.8, 85); K(fo2, 4.95, 0);
  fl2.moveAfter(ctrl);
  // vignette
  var vig = master.layers.addSolid([0, 0, 0], "FX_Vignette", W, H, 1, DUR);
  var vm = vig.Masks.addProperty("Mask"); vm.maskMode = MaskMode.SUBTRACT; var vs = new Shape();
  vs.vertices = [[160, 90], [1760, 90], [1760, 990], [160, 990]]; vs.closed = true;
  vm.property("ADBE Mask Shape").setValue(vs); vm.property("ADBE Mask Feather").setValue([500, 500]);
  vig.property("ADBE Transform Group").property("ADBE Opacity").setValue(45); vig.moveAfter(ctrl);

  // audio
  var mu = imp("audio/music.wav", FOLD["06_AUDIO"]); if (mu) master.layers.add(mu).name = "AUD_Music";
  var sx = imp("audio/sfx.wav", FOLD["06_AUDIO"]); if (sx) master.layers.add(sx).name = "AUD_SFX";
  var mx = imp("audio/full-mix.wav", FOLD["06_AUDIO"]); if (mx) { var ml = master.layers.add(mx); ml.name = "AUD_Full_Mix (reference – muted)"; ml.audioEnabled = false; }

  master.openInViewer();
  app.endUndoGroup();
  alert("KIRO ONE v4 built.\nSave it now: File > Save As > KIRO_ONE.aep");
})();
