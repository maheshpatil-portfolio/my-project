// KIRO ONE – 60 s product film: builds an organised, editable After Effects project.
// Keep this file next to the "frames" and "audio" folders.
// After Effects: File > Scripts > Run Script File... > choose this file. Then File > Save As (.aep).
// Untested here (no After Effects in the build environment): please report any error message.

(function () {
  app.beginUndoGroup("Build KIRO ONE");
  var root = File($.fileName).parent;
  var W = 1920, H = 1080, FPS = 30, DUR = 60;
  var FONT_BOLD = "Poppins-ExtraBold", FONT_REG = "Poppins-Regular";
  var proj = app.project || app.newProject();

  // ---------- Folder structure ----------
  var names = ["01_MASTER_COMP", "02_SCENE_PRECOMPS", "03_PRODUCT_RENDERS", "04_PRODUCT_COMPONENTS", "05_BACKGROUNDS",
    "06_LOGOS_AND_BRANDING", "07_TYPOGRAPHY", "08_UI_AND_INFOGRAPHICS", "09_LIGHTING_AND_EFFECTS", "10_MUSIC", "11_SOUND_EFFECTS", "12_EXPORTS"];
  var F = {};
  for (var n = 0; n < names.length; n++) F[names[n]] = proj.items.addFolder(names[n]);

  function imp(path, folder) {
    var f = new File(root.fsName + "/" + path);
    if (!f.exists) { alert("Missing file: " + f.fsName); return null; }
    var it = proj.importFile(new ImportOptions(f)); it.parentFolder = folder; return it;
  }
  function k(prop, t, v) { prop.setValueAtTime(t, v); }
  function smooth(prop) {
    for (var i = 1; i <= prop.numKeys; i++) {
      var dims = (prop.propertyValueType === PropertyValueType.TwoD || prop.propertyValueType === PropertyValueType.ThreeD) ? prop.value.length : 1;
      var e = []; for (var d = 0; d < dims; d++) e.push(new KeyframeEase(0, 80));
      try { prop.setTemporalEaseAtKey(i, e, e); } catch (err) {}
    }
  }

  // ---------- Master comp + brand controller ----------
  var master = proj.items.addComp("KIRO_ONE_MASTER_60s", W, H, 1, DUR, FPS);
  master.parentFolder = F["01_MASTER_COMP"]; master.bgColor = [0.043, 0.059, 0.078];
  var ctrl = master.layers.addNull(DUR); ctrl.name = "BRAND_CONTROLLER";
  var fx = ctrl.property("ADBE Effect Parade");
  function colorCtl(name, rgb) { var c = fx.addProperty("ADBE Color Control"); c.name = name; c.property(1).setValue(rgb); }
  colorCtl("Near Black", [0.043, 0.059, 0.078]);
  colorCtl("Mango Orange", [1, 0.541, 0]);
  colorCtl("White", [1, 1, 1]);
  colorCtl("Grey", [0.604, 0.643, 0.686]);
  var sl = fx.addProperty("ADBE Slider Control"); sl.name = "Text Slide Distance"; sl.property(1).setValue(40);
  var EXPR_ORANGE = 'comp("KIRO_ONE_MASTER_60s").layer("BRAND_CONTROLLER").effect("Mango Orange")("Color")';
  var EXPR_WHITE = 'comp("KIRO_ONE_MASTER_60s").layer("BRAND_CONTROLLER").effect("White")("Color")';
  var EXPR_GREY = 'comp("KIRO_ONE_MASTER_60s").layer("BRAND_CONTROLLER").effect("Grey")("Color")';

  // ---------- Scenes: [id, file, start, end, scaleFrom, scaleTo, anchorX%, anchorY%, panX, folder]
  var S = [
    ["01_Orange_Ring", "frame-01.jpg", 0.0, 3.15, 100, 105, 50, 41, 0, "05_BACKGROUNDS"],
    ["02_Headlight", "frame-02.jpg", 3.1, 6.25, 112, 102, 50, 54, 0, "03_PRODUCT_RENDERS"],
    ["03_Product_Reveal", "frame-03.jpg", 6.0, 10.3, 175, 100, 58, 39, 0, "03_PRODUCT_RENDERS"],
    ["04_Side_Profile", "frame-04.jpg", 10.2, 13.3, 155, 155, 64, 52, -420, "03_PRODUCT_RENDERS"],
    ["05_Headlight_Beam", "frame-05.jpg", 13.2, 16.3, 100, 110, 70, 45, 0, "03_PRODUCT_RENDERS"],
    ["06_Dashboard", "frame-06.jpg", 16.2, 19.3, 100, 112, 50, 45, 0, "04_PRODUCT_COMPONENTS"],
    ["07_Battery_Cutaway", "frame-07.jpg", 19.2, 23.2, 100, 106, 50, 75, 0, "04_PRODUCT_COMPONENTS"],
    ["08_Hub_Motor", "frame-08.jpg", 23.1, 26.2, 112, 102, 62, 58, 0, "04_PRODUCT_COMPONENTS"],
    ["09a_Disc_Brake", "frame-09.jpg", 26.1, 27.6, 100, 108, 38, 55, 0, "04_PRODUCT_COMPONENTS"],
    ["09b_Regen_Flow", "frame-09b.jpg", 27.5, 29.2, 100, 105, 60, 70, 0, "04_PRODUCT_COMPONENTS"],
    ["10_Helmet_Storage", "frame-10.jpg", 29.1, 33.1, 100, 112, 66, 60, 0, "04_PRODUCT_COMPONENTS"],
    ["11_Acceleration", "frame-11.jpg", 33.0, 37.1, 103, 108, 40, 60, 0, "03_PRODUCT_RENDERS"],
    ["12_Home_Charging", "frame-12.jpg", 37.0, 41.1, 100, 105, 70, 30, 0, "03_PRODUCT_RENDERS"],
    ["13_Kiro_App", "frame-13.jpg", 41.0, 45.1, 100, 105, 70, 40, 0, "08_UI_AND_INFOGRAPHICS"],
    ["14_Zero_Emissions", "frame-14.jpg", 45.0, 49.1, 100, 106, 40, 60, 0, "05_BACKGROUNDS"],
    ["15_Performance_Cards", "frame-15.jpg", 49.0, 54.1, 104, 100, 50, 50, 0, "08_UI_AND_INFOGRAPHICS"],
    ["16_Brand_End_Card", "frame-16.jpg", 54.0, 60.0, 106, 100, 50, 80, 0, "06_LOGOS_AND_BRANDING"]
  ];
  // Captions per scene: [kicker, headline, sub, x, y, centred]
  var T = [
    ["", "Something quiet is coming.", "", 960, 860, 1],
    ["", "", "", 0, 0, 0],
    ["MEET THE", "KIRO ONE", "Electric. Effortless. Everyday.", 150, 420, 0],
    ["DESIGN", "Clean lines.\rZero fuss.", "Built for everyday city riding.", 120, 150, 0],
    ["LED RING HEADLIGHT", "Visible\rfrom 200 m.", "Brighter nights, safer rides.", 150, 200, 0],
    ["SMART DASHBOARD", "Speed. Range.\rNavigation.", "Everything at a glance.", 120, 160, 0],
    ["BATTERY UNDER THE FLOOR", "120 km on\rone charge.", "Low and central, for a steady ride.", 1010, 150, 0],
    ["HUB MOTOR", "Silent.\rNo belts. No oil.", "Power without the noise.", 120, 170, 0],
    ["FRONT DISC + ENERGY RECOVERY", "Regenerative\rbraking.", "A strong disc brake up front.", 1180, 230, 0],
    ["ENERGY RECOVERY", "Back to\rthe battery.", "Recovered through the rear hub motor.", 1010, 150, 0],
    ["UNDER-SEAT STORAGE", "Room for a\rfull-face helmet.", "Seat stays shut. Space stays smart.", 1010, 150, 0],
    ["ACCELERATION", "0–40 km/h\rin 3.2 seconds.", "Quick off the line, smooth all the way.", 1010, 150, 0],
    ["HOME CHARGING", "Full charge\rin 4 hours.", "From a normal home socket.", 1330, 470, 0],
    ["THE KIRO APP", "Check. Lock.\rUnlock. Locate.", "Your scooter, in your pocket.", 120, 150, 0],
    ["CLEANER CITIES", "Zero tailpipe\remissions.", "Nothing out the back but quiet.", 120, 150, 0],
    ["KIRO ONE IN NUMBERS", "Built for the city.", "", 960, 170, 1],
    ["", "KIRO ONE", "Ride electric. Ride quiet.", 960, 260, 1]
  ];

  function addText(comp, txt, size, font, colorExpr, x, y, centred, tin, tout, tracking) {
    var t = comp.layers.addText(txt);
    var p = t.property("ADBE Text Properties").property("ADBE Text Document");
    var d = p.value; d.resetCharStyle(); d.fontSize = size; d.font = font; d.fillColor = [1, 1, 1];
    d.justification = centred ? ParagraphJustification.CENTER_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY;
    if (tracking) d.tracking = tracking; p.setValue(d);
    var fill = t.property("ADBE Effect Parade").addProperty("ADBE Fill"); fill.property("ADBE Fill-0002").expression = colorExpr;
    t.inPoint = tin; t.outPoint = tout;
    var tr = t.property("ADBE Transform Group");
    var pos = tr.property("ADBE Position");
    k(pos, tin, [x, y + 40]); k(pos, tin + 0.6, [x, y]); smooth(pos);
    var op = tr.property("ADBE Opacity");
    k(op, tin, 0); k(op, tin + 0.45, 100); k(op, tout - 0.35, 100); k(op, tout, 0);
    var ds = t.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
    ds.property("ADBE Drop Shadow-0002").setValue(55); ds.property("ADBE Drop Shadow-0004").setValue(4); ds.property("ADBE Drop Shadow-0005").setValue(26);
    return t;
  }

  for (var i = 0; i < S.length; i++) {
    var s = S[i], len = s[3] - s[2];
    var it = imp("frames/" + s[1], F[s[9]]); if (!it) continue;
    var pc = proj.items.addComp("SC_" + s[0], W, H, 1, len, FPS); pc.parentFolder = F["02_SCENE_PRECOMPS"];
    var cam = pc.layers.addNull(len); cam.name = "CAMERA_NULL";
    var ctr = cam.property("ADBE Transform Group");
    var ap = [W * s[6] / 100, H * s[7] / 100];
    // identity first (anchor = position, scale 100) so parenting adds no offset
    ctr.property("ADBE Anchor Point").setValue(ap); ctr.property("ADBE Position").setValue(ap);
    var L = pc.layers.add(it); L.name = "PLATE_" + s[0]; L.moveAfter(cam); L.parent = cam;
    var pos = ctr.property("ADBE Position");
    k(pos, 0, [ap[0] - s[8] / 2, ap[1]]); k(pos, len, [ap[0] + s[8] / 2, ap[1]]);
    var sc = ctr.property("ADBE Scale"); k(sc, 0, [s[4], s[4], 100]); k(sc, len, [s[5], s[5], 100]);
    smooth(pos); smooth(sc);

    var c = T[i], tin = Math.min(0.5, len * 0.15), tout = len - 0.05;
    if (c[0]) addText(pc, c[0], 28, FONT_REG, EXPR_GREY, c[3], c[4] - 60, c[5], tin, tout, 320).name = "TXT_Kicker";
    if (c[1]) addText(pc, c[1], i === 16 ? 132 : 84, FONT_BOLD, EXPR_WHITE, c[3], c[4] + 30, c[5], tin + 0.15, tout, i === 16 ? 120 : 0).name = "TXT_Headline";
    if (c[2]) addText(pc, c[2], 32, FONT_REG, EXPR_WHITE, c[3], c[4] + (c[1].indexOf("\r") > -1 ? 230 : 140), c[5], tin + 0.5, tout, 0).name = "TXT_Sub";

    var lay = master.layers.add(pc); lay.name = "SC_" + s[0]; lay.startTime = s[2];
    if (i > 0) { var op = lay.property("ADBE Transform Group").property("ADBE Opacity"); k(op, s[2], 0); k(op, s[2] + 0.25, 100); }
    lay.moveAfter(ctrl);
  }

  // Orange accent line on the end card (shape layer, scale reveal)
  var line = master.layers.addShape(); line.name = "SHP_Logo_Line"; line.inPoint = 56.0; line.outPoint = 60;
  var g = line.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
  g.property("ADBE Vectors Group").addProperty("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size").setValue([440, 6]);
  var fl = g.property("ADBE Vectors Group").addProperty("ADBE Vector Graphic - Fill"); fl.property("ADBE Vector Fill Color").expression = EXPR_ORANGE;
  line.property("ADBE Transform Group").property("ADBE Position").setValue([960, 330]);
  var ls = line.property("ADBE Transform Group").property("ADBE Scale"); k(ls, 56.0, [0, 100]); k(ls, 56.6, [100, 100]); smooth(ls);
  var cta = addText(master, "Book a test ride      LAUNCHING 2026", 30, FONT_REG, EXPR_WHITE, 960, 470, 1, 56.9, 60, 60); cta.name = "TXT_CTA";

  // Vignette (lighting & effects)
  var vig = master.layers.addSolid([0, 0, 0], "FX_Vignette", W, H, 1, DUR);
  var m = vig.Masks.addProperty("Mask"); m.maskMode = MaskMode.SUBTRACT;
  var shp = new Shape(); shp.vertices = [[160, 90], [1760, 90], [1760, 990], [160, 990]]; shp.closed = true;
  m.property("ADBE Mask Shape").setValue(shp); m.property("ADBE Mask Feather").setValue([500, 500]);
  vig.property("ADBE Transform Group").property("ADBE Opacity").setValue(50);
  vig.moveAfter(ctrl);

  // Audio
  var mu = imp("audio/kiro-music.wav", F["10_MUSIC"]); if (mu) { var al = master.layers.add(mu); al.name = "AUD_Music"; }
  var sx = imp("audio/kiro-sfx.wav", F["11_SOUND_EFFECTS"]); if (sx) { var bl = master.layers.add(sx); bl.name = "AUD_SFX"; }
  var mx = imp("audio/kiro-mix.wav", F["10_MUSIC"]); if (mx) { var ml = master.layers.add(mx); ml.name = "AUD_Full_Mix (reference, muted)"; ml.audioEnabled = false; }

  master.openInViewer();
  app.endUndoGroup();
  alert("KIRO ONE project built.\nSave it with File > Save As.\nIf text looks wrong, install Poppins (Google Fonts).");
})();
