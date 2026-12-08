/* Pure-JS Canvas 2D Software 3D Renderer for Small-Gym Form Lab */
window.WorkoutScene = (function () {
  "use strict";

  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }
  function vlen(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) {
    var l = vlen(a);
    return l > 1e-6 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 1, 0];
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function mixRgb(c1, c2, t) {
    return [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
  }

  function shadeRgb(rgb, n, lightKey, lightFill) {
    var key = Math.max(0, dot(n, lightKey));
    var fill = Math.max(0, dot(n, lightFill));
    var amb = 0.42;
    var k = clamp(amb + key * 0.56 + fill * 0.16, 0.28, 1.18);
    return "rgb(" +
      clamp(Math.round(rgb[0] * k), 0, 255) + "," +
      clamp(Math.round(rgb[1] * k), 0, 255) + "," +
      clamp(Math.round(rgb[2] * k), 0, 255) + ")";
  }

  var PAL = {
    skin: [224, 180, 154],
    hair: [34, 38, 46],
    top: [88, 72, 92],
    leggings: [62, 58, 76],
    shoes: [40, 46, 54],
    shoeSole: [204, 198, 190],
    coral: [255, 138, 117],
    fault: [255, 98, 98],
    steel: [64, 76, 88],
    steelDark: [44, 52, 60],
    cushion: [48, 56, 66],
    mat: [44, 72, 82],
    rubber: [38, 43, 49],
    chrome: [168, 178, 188],
    stack: [52, 62, 72]
  };

  var KEY_LIGHT = unit([0.55, 0.82, 0.48]);
  var FILL_LIGHT = unit([-0.65, 0.35, -0.45]);

  function create(canvas) {
    var ctx = canvas.getContext("2d");
    var width = 640;
    var height = 400;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    var cam = {
      yaw: 0.65,
      pitch: 0.25,
      zoom: 1.04,
      target: [0, 0.72, 0],
      goalYaw: 0.65,
      goalPitch: 0.25,
      goalZoom: 1.04,
      goalTarget: [0, 0.72, 0],
      defaultView: { yaw: 0.65, pitch: 0.25, zoom: 1.04 }
    };

    var dragging = false;
    var lastPtr = { x: 0, y: 0 };

    function resize() {
      var rect = canvas.getBoundingClientRect();
      width = Math.max(200, Math.round(rect.width));
      height = Math.max(160, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    window.addEventListener("resize", resize);
    resize();

    canvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      lastPtr.x = e.clientX;
      lastPtr.y = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastPtr.x;
      var dy = e.clientY - lastPtr.y;
      lastPtr.x = e.clientX;
      lastPtr.y = e.clientY;
      cam.goalYaw -= dx * 0.008;
      cam.goalPitch = clamp(cam.goalPitch + dy * 0.006, -0.05, 1.25);
      cam.yaw = cam.goalYaw;
      cam.pitch = cam.goalPitch;
    });

    canvas.addEventListener("pointerup", function (e) {
      dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    });

    canvas.addEventListener("pointercancel", function () { dragging = false; });

    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      var delta = e.deltaY > 0 ? -0.08 : 0.08;
      cam.goalZoom = clamp(cam.goalZoom + delta, 0.68, 1.85);
    }, { passive: false });

    function setDefaultView(v) {
      cam.defaultView = {
        yaw: v && v.yaw !== undefined ? v.yaw : 0.65,
        pitch: v && v.pitch !== undefined ? v.pitch : 0.25,
        zoom: v && v.zoom !== undefined ? v.zoom : 1.04
      };
      cam.goalYaw = cam.defaultView.yaw;
      cam.goalPitch = cam.defaultView.pitch;
      cam.goalZoom = cam.defaultView.zoom;
    }

    function setPreset(mode) {
      if (mode === "oblique") {
        cam.goalYaw = cam.defaultView.yaw;
        cam.goalPitch = cam.defaultView.pitch;
      } else if (mode === "side") {
        cam.goalYaw = Math.PI / 2;
        cam.goalPitch = 0.20;
      } else if (mode === "front") {
        cam.goalYaw = 0.06;
        cam.goalPitch = 0.22;
      }
    }

    function zoomBy(delta) {
      cam.goalZoom = clamp(cam.goalZoom + delta, 0.68, 1.85);
    }

    function resetView() {
      cam.goalYaw = cam.defaultView.yaw;
      cam.goalPitch = cam.defaultView.pitch;
      cam.goalZoom = cam.defaultView.zoom;
    }

    function render(state) {
      var pose = state.pose;
      if (!pose || !pose.joints) return;

      // Smooth camera interpolation
      var target = pose.cameraTarget || [0, 0.72, 0];
      cam.goalTarget = target;
      cam.yaw = lerp(cam.yaw, cam.goalYaw, 0.16);
      cam.pitch = lerp(cam.pitch, cam.goalPitch, 0.16);
      cam.zoom = lerp(cam.zoom, cam.goalZoom, 0.16);
      cam.target = [
        lerp(cam.target[0], cam.goalTarget[0], 0.16),
        lerp(cam.target[1], cam.goalTarget[1], 0.16),
        lerp(cam.target[2], cam.goalTarget[2], 0.16)
      ];

      var dist = 3.45 / cam.zoom;
      var cp = Math.cos(cam.pitch);
      var sp = Math.sin(cam.pitch);
      var cy = Math.cos(cam.yaw);
      var sy = Math.sin(cam.yaw);
      var camPos = [
        cam.target[0] + dist * cp * sy,
        cam.target[1] + dist * sp,
        cam.target[2] + dist * cp * cy
      ];
      var fwd = unit(sub(cam.target, camPos));
      var right = unit(cross(fwd, [0, 1, 0]));
      var up = cross(right, fwd);
      var fovScale = Math.min(width, height) * 1.18;

      function project(p) {
        var rel = sub(p, camPos);
        var vz = dot(rel, fwd);
        if (vz < 0.22) return null;
        var k = fovScale / vz;
        return {
          x: width * 0.5 + dot(rel, right) * k,
          y: height * 0.5 - dot(rel, up) * k,
          z: vz,
          k: k
        };
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Floor grid
      drawFloorGrid(ctx, project, pose.joints.pelvis);

      // 2. Collect 3D polygons & lines
      var polys = [];
      var lines = [];

      function pushPoly(pts3, rgb, strokeCol, zBias, forceDoubleSided) {
        if (pts3.length < 3) return;
        var a = pts3[0], b = pts3[1], c = pts3[2];
        var n = unit(cross(sub(b, a), sub(c, a)));
        var center = [0, 0, 0];
        for (var i = 0; i < pts3.length; i++) {
          center[0] += pts3[i][0];
          center[1] += pts3[i][1];
          center[2] += pts3[i][2];
        }
        center = mul(center, 1 / pts3.length);
        var toCam = sub(camPos, center);
        if (!forceDoubleSided && dot(n, toCam) <= 0) return;
        if (forceDoubleSided && dot(n, toCam) < 0) n = mul(n, -1);

        var pts2 = [];
        var zSum = 0;
        for (var j = 0; j < pts3.length; j++) {
          var pr = project(pts3[j]);
          if (!pr) return;
          pts2.push(pr);
          zSum += pr.z;
        }
        polys.push({
          pts: pts2,
          z: zSum / pts2.length + (zBias || 0),
          fill: shadeRgb(rgb, n, KEY_LIGHT, FILL_LIGHT),
          stroke: strokeCol || null
        });
      }

      function pushBox(center, axX, axY, axZ, hx, hy, hz, rgbFn, zBias) {
        var cx = center[0], cy0 = center[1], cz = center[2];
        function corner(sx, sy0, sz) {
          return [
            cx + axX[0] * hx * sx + axY[0] * hy * sy0 + axZ[0] * hz * sz,
            cy0 + axX[1] * hx * sx + axY[1] * hy * sy0 + axZ[1] * hz * sz,
            cz + axX[2] * hx * sx + axY[2] * hy * sy0 + axZ[2] * hz * sz
          ];
        }
        var v = [
          corner(-1, -1, 1), corner(1, -1, 1), corner(1, 1, 1), corner(-1, 1, 1),
          corner(-1, -1, -1), corner(1, -1, -1), corner(1, 1, -1), corner(-1, 1, -1)
        ];
        var faces = [
          { idx: [0, 1, 2, 3], tag: "front" },
          { idx: [5, 4, 7, 6], tag: "back" },
          { idx: [4, 0, 3, 7], tag: "left" },
          { idx: [1, 5, 6, 2], tag: "right" },
          { idx: [3, 2, 6, 7], tag: "top" },
          { idx: [4, 5, 1, 0], tag: "bottom" }
        ];
        for (var f = 0; f < faces.length; f++) {
          var fc = faces[f];
          var c = typeof rgbFn === "function" ? rgbFn(fc.tag) : rgbFn;
          pushPoly([v[fc.idx[0]], v[fc.idx[1]], v[fc.idx[2]], v[fc.idx[3]]], c, null, zBias);
        }
      }

      function pushCylinder(p0, p1, r0, r1, sides, colorFn, zBias) {
        var axis = sub(p1, p0);
        var l = vlen(axis);
        if (l < 1e-4) return;
        var dir = mul(axis, 1 / l);
        var ref = Math.abs(dir[1]) < 0.85 ? [0, 1, 0] : [0, 0, 1];
        var u = unit(cross(ref, dir));
        var w = unit(cross(dir, u));

        var ring0 = [], ring1 = [];
        for (var i = 0; i < sides; i++) {
          var ang = (i / sides) * Math.PI * 2;
          var ca = Math.cos(ang), sa = Math.sin(ang);
          var radial = add(mul(u, ca), mul(w, sa));
          ring0.push(add(p0, mul(radial, r0)));
          ring1.push(add(p1, mul(radial, r1)));
        }
        for (var s = 0; s < sides; s++) {
          var ns = (s + 1) % sides;
          var quad = [ring0[s], ring0[ns], ring1[ns], ring1[s]];
          var n = unit(cross(sub(quad[1], quad[0]), sub(quad[2], quad[0])));
          var col = typeof colorFn === "function" ? colorFn(n, s) : colorFn;
          pushPoly(quad, col, null, zBias);
        }
        // Caps
        var c0 = typeof colorFn === "function" ? colorFn(mul(dir, -1), 0) : colorFn;
        var c1 = typeof colorFn === "function" ? colorFn(dir, 0) : colorFn;
        pushPoly(ring0.slice().reverse(), c0, null, zBias);
        pushPoly(ring1, c1, null, zBias);
      }

      function pushSphere(center, r, rgb, zBias) {
        var lat = 5, lon = 8;
        for (var i = 0; i < lat; i++) {
          var th0 = (i / lat) * Math.PI;
          var th1 = ((i + 1) / lat) * Math.PI;
          for (var j = 0; j < lon; j++) {
            var ph0 = (j / lon) * Math.PI * 2;
            var ph1 = ((j + 1) / lon) * Math.PI * 2;
            function pt(th, ph) {
              return [
                center[0] + r * Math.sin(th) * Math.cos(ph),
                center[1] + r * Math.cos(th),
                center[2] + r * Math.sin(th) * Math.sin(ph)
              ];
            }
            var a = pt(th0, ph0), b = pt(th1, ph0), c = pt(th1, ph1), d = pt(th0, ph1);
            if (i === 0) pushPoly([a, b, c], rgb, null, zBias);
            else if (i === lat - 1) pushPoly([a, b, d], rgb, null, zBias);
            else pushPoly([a, b, c, d], rgb, null, zBias);
          }
        }
      }

      // --- Gym Apparatus ---
      var props = pose.props || {};

      if (props.mat) {
        var m = props.mat;
        pushBox(
          [m.pos[0], 0.01, m.pos[2]],
          [1, 0, 0], [0, 1, 0], [0, 0, 1],
          m.width * 0.5, 0.01, m.length * 0.5,
          PAL.mat, 0.02
        );
      }

      if (props.bench) {
        drawBench(props.bench, pushBox);
      }

      if (props.cableTower) {
        drawCableTower(props.cableTower, pushBox, pushCylinder);
      }

      if (props.hipMachine) {
        drawHipMachine(props.hipMachine, pushBox, pushCylinder);
      }

      if (props.dumbbells) {
        for (var d = 0; d < props.dumbbells.length; d++) {
          drawDumbbell(props.dumbbells[d], pushCylinder);
        }
      }

      if (pose.cables) {
        for (var cIdx = 0; cIdx < pose.cables.length; cIdx++) {
          var cb = pose.cables[cIdx];
          if (cb.handle === "rope" && cb.lHand && cb.rHand) {
            var mid = mul(add(cb.lHand, cb.rHand), 0.5);
            lines.push({ a: cb.from, b: mid, color: "#9ba7b2", width: 2.2 });
            lines.push({ a: mid, b: cb.lHand, color: "#2d353d", width: 5.5 });
            lines.push({ a: mid, b: cb.rHand, color: "#2d353d", width: 5.5 });
          } else if (cb.handle === "latbar") {
            lines.push({ a: cb.from, b: cb.to, color: "#9ba7b2", width: 2.2 });
            var hw = (cb.gripWidth || 0.7) * 0.5;
            var pL = add(cb.to, mul(cb.handleDir || [1, 0, 0], hw));
            var pR = add(cb.to, mul(cb.handleDir || [1, 0, 0], -hw));
            pushCylinder(pL, pR, 0.016, 0.016, 6, PAL.chrome, -0.02);
          } else if (cb.handle === "vbar") {
            lines.push({ a: cb.from, b: cb.to, color: "#9ba7b2", width: 2.2 });
            var vTop = add(cb.to, [0, 0.06, 0]);
            var vBot = add(cb.to, [0, -0.06, 0]);
            pushCylinder(vTop, vBot, 0.015, 0.015, 6, PAL.chrome, -0.02);
          } else {
            lines.push({ a: cb.from, b: cb.to, color: "#9ba7b2", width: 2.2 });
            pushSphere(cb.to, 0.036, PAL.steel, -0.02);
          }
        }
      }

      // --- Mannequin & Muscle Highlighting ---
      var muscles = state.showMuscles ? (state.muscles || []) : [];
      var faultJoints = state.isFault ? (pose.faultJoints || []) : [];
      function hasM(name) { return muscles.indexOf(name) >= 0; }
      function isFaultJ(name) { return faultJoints.indexOf(name) >= 0; }

      var J = pose.joints;
      var torsoUp = unit(sub(J.chest, J.pelvis));
      var torsoLeft = unit(sub(J.lShoulder, J.rShoulder));
      var torsoFwd = unit(cross(torsoLeft, torsoUp));

      function muscleMix(base, active, strength) {
        return active ? mixRgb(base, PAL.coral, strength) : base;
      }

      // Torso: pelvis block + waist + chest
      var pelvisDir = unit(sub(J.waist, J.pelvis));
      var pelvisMid = mul(add(J.pelvis, J.waist), 0.5);
      pushBox(
        pelvisMid, torsoLeft, pelvisDir, torsoFwd,
        0.135, 0.085, 0.092,
        function (tag) {
          var g = hasM("glutes") && (tag === "back" || tag === "left" || tag === "right");
          var co = hasM("core") && tag === "front";
          return muscleMix(PAL.leggings, g || co, (tag === "back" && hasM("glutes")) ? 0.92 : 0.72);
        }
      );

      var waistMid = mul(add(J.waist, J.chest), 0.5);
      var waistLen = vlen(sub(J.chest, J.waist));
      pushBox(
        waistMid, torsoLeft, torsoUp, torsoFwd,
        0.125, waistLen * 0.52, 0.084,
        function (tag) {
          if (hasM("core") && (tag === "front" || tag === "left" || tag === "right")) {
            return mixRgb(PAL.top, PAL.coral, tag === "front" ? 0.92 : 0.72);
          }
          if (hasM("back") && tag === "back") {
            return mixRgb(PAL.top, PAL.coral, 0.85);
          }
          return PAL.top;
        }
      );

      // Upper chest/shoulders block
      var chestTop = add(J.chest, mul(torsoUp, 0.055));
      var chestMid = mul(add(J.chest, chestTop), 0.5);
      pushBox(
        chestMid, torsoLeft, torsoUp, torsoFwd,
        0.165, 0.075, 0.090,
        function (tag) {
          if (hasM("chest") && tag === "front") return mixRgb(PAL.top, PAL.coral, 0.92);
          if (hasM("back") && tag === "back") return mixRgb(PAL.top, PAL.coral, 0.92);
          if (hasM("rear_delts") && tag === "back") return mixRgb(PAL.top, PAL.coral, 0.75);
          if (hasM("shoulders") && (tag === "left" || tag === "right" || tag === "top")) return mixRgb(PAL.top, PAL.coral, 0.78);
          return PAL.top;
        }
      );

      // Neck & Head & Ponytail
      pushCylinder(J.neck, add(J.head, [0, -0.04, 0]), 0.042, 0.038, 6, PAL.skin);
      pushSphere(J.head, 0.095, PAL.skin);
      var hairCap = add(J.head, mul(torsoUp, 0.03));
      pushSphere(add(hairCap, mul(torsoFwd, -0.025)), 0.092, PAL.hair, 0.002);
      if (J.ponytail) {
        pushSphere(J.ponytail, 0.048, PAL.hair);
      }

      // Shoulders & Arms
      var shColL = isFaultJ("lShoulder") ? PAL.fault : muscleMix(PAL.skin, hasM("shoulders") || hasM("rear_delts"), 0.9);
      var shColR = isFaultJ("rShoulder") ? PAL.fault : muscleMix(PAL.skin, hasM("shoulders") || hasM("rear_delts"), 0.9);
      pushSphere(J.lShoulder, 0.052, shColL);
      pushSphere(J.rShoulder, 0.052, shColR);

      function upperArmColor(n) {
        if (hasM("biceps") && dot(n, torsoFwd) > 0.1) return mixRgb(PAL.skin, PAL.coral, 0.92);
        if (hasM("triceps") && dot(n, torsoFwd) < -0.1) return mixRgb(PAL.skin, PAL.coral, 0.92);
        if (hasM("biceps") || hasM("triceps")) return mixRgb(PAL.skin, PAL.coral, 0.52);
        return PAL.skin;
      }

      pushCylinder(J.lShoulder, J.lElbow, 0.045, 0.036, 8, upperArmColor);
      pushCylinder(J.rShoulder, J.rElbow, 0.045, 0.036, 8, upperArmColor);
      pushSphere(J.lElbow, 0.035, isFaultJ("lElbow") ? PAL.fault : PAL.skin);
      pushSphere(J.rElbow, 0.035, isFaultJ("rElbow") ? PAL.fault : PAL.skin);
      pushCylinder(J.lElbow, J.lHand, 0.034, 0.026, 8, PAL.skin);
      pushCylinder(J.rElbow, J.rHand, 0.034, 0.026, 8, PAL.skin);
      pushSphere(J.lHand, 0.032, isFaultJ("lHand") ? PAL.fault : PAL.skin);
      pushSphere(J.rHand, 0.032, isFaultJ("rHand") ? PAL.fault : PAL.skin);

      // Hips & Legs
      pushSphere(J.lHip, 0.068, muscleMix(PAL.leggings, hasM("glutes"), 0.85));
      pushSphere(J.rHip, 0.068, muscleMix(PAL.leggings, hasM("glutes"), 0.85));

      function thighColor(isLeft) {
        return function (n) {
          if (hasM("quads") && dot(n, torsoFwd) > 0.1) return mixRgb(PAL.leggings, PAL.coral, 0.90);
          if (hasM("hamstrings") && dot(n, torsoFwd) < -0.1) return mixRgb(PAL.leggings, PAL.coral, 0.90);
          if (hasM("inner_thigh")) {
            var inward = isLeft ? -1 : 1;
            if (dot(n, mul(torsoLeft, inward)) > 0.15) return mixRgb(PAL.leggings, PAL.coral, 0.92);
          }
          if (hasM("quads") || hasM("hamstrings") || hasM("inner_thigh")) {
            return mixRgb(PAL.leggings, PAL.coral, 0.48);
          }
          return PAL.leggings;
        };
      }

      pushCylinder(J.lHip, J.lKnee, 0.072, 0.050, 8, thighColor(true));
      pushCylinder(J.rHip, J.rKnee, 0.072, 0.050, 8, thighColor(false));
      pushSphere(J.lKnee, 0.048, isFaultJ("lKnee") ? PAL.fault : PAL.leggings);
      pushSphere(J.rKnee, 0.048, isFaultJ("rKnee") ? PAL.fault : PAL.leggings);
      pushCylinder(J.lKnee, J.lAnkle, 0.048, 0.032, 8, PAL.leggings);
      pushCylinder(J.rKnee, J.rAnkle, 0.048, 0.032, 8, PAL.leggings);
      pushSphere(J.lAnkle, 0.032, PAL.shoes);
      pushSphere(J.rAnkle, 0.032, PAL.shoes);

      // Feet / Shoes
      function drawShoe(ankle, toe) {
        var dir = unit(sub(toe, ankle));
        var side = unit(cross([0, 1, 0], dir));
        var mid = mul(add(ankle, toe), 0.5);
        pushBox(mid, side, [0, 1, 0], dir, 0.042, 0.024, 0.092, PAL.shoes);
        pushBox(add(mid, [0, -0.022, 0]), side, [0, 1, 0], dir, 0.044, 0.008, 0.094, PAL.shoeSole);
      }
      drawShoe(J.lAnkle, J.lToe);
      drawShoe(J.rAnkle, J.rToe);

      // 3. Sort polygons back-to-front & render
      polys.sort(function (a, b) { return b.z - a.z; });

      for (var i = 0; i < polys.length; i++) {
        var pl = polys[i];
        ctx.beginPath();
        ctx.moveTo(pl.pts[0].x, pl.pts[0].y);
        for (var k = 1; k < pl.pts.length; k++) {
          ctx.lineTo(pl.pts[k].x, pl.pts[k].y);
        }
        ctx.closePath();
        ctx.fillStyle = pl.fill;
        ctx.fill();
        ctx.strokeStyle = pl.stroke || pl.fill;
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }

      // Render 3D cables on top where appropriate
      for (var l = 0; l < lines.length; l++) {
        var ln = lines[l];
        var pa = project(ln.a);
        var pb = project(ln.b);
        if (pa && pb) {
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.strokeStyle = ln.color;
          ctx.lineWidth = ln.width;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      // 4. Fault joint glowing rings
      if (state.isFault && faultJoints.length) {
        for (var f = 0; f < faultJoints.length; f++) {
          var fjPos = J[faultJoints[f]];
          if (!fjPos) continue;
          var fp = project(fjPos);
          if (!fp) continue;
          ctx.beginPath();
          ctx.arc(fp.x, fp.y, 12, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255, 107, 107, 0.85)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // 5. 3D Leader-Line Callouts
      if (state.showCallouts && state.callouts && state.callouts.length) {
        drawCallouts(ctx, width, height, project, J, state.callouts, state.isFault);
      }

      ctx.restore();
    }

    return {
      render: render,
      setDefaultView: setDefaultView,
      setPreset: setPreset,
      zoomBy: zoomBy,
      resetView: resetView
    };
  }

  function drawFloorGrid(ctx, project, pelvis) {
    var half = 1.6;
    var step = 0.4;
    ctx.lineWidth = 1;
    for (var x = -half; x <= half + 0.001; x += step) {
      var p1 = project([x, 0, -half]);
      var p2 = project([x, 0, half]);
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = Math.abs(x) < 0.01 ? "rgba(255, 138, 117, 0.14)" : "rgba(166, 176, 183, 0.10)";
        ctx.stroke();
      }
    }
    for (var z = -half; z <= half + 0.001; z += step) {
      var q1 = project([-half, 0, z]);
      var q2 = project([half, 0, z]);
      if (q1 && q2) {
        ctx.beginPath();
        ctx.moveTo(q1.x, q1.y);
        ctx.lineTo(q2.x, q2.y);
        ctx.strokeStyle = Math.abs(z) < 0.01 ? "rgba(255, 138, 117, 0.14)" : "rgba(166, 176, 183, 0.10)";
        ctx.stroke();
      }
    }

    if (pelvis) {
      var sc = project([pelvis[0], 0.004, pelvis[2]]);
      if (sc) {
        var rx = clamp(0.28 * sc.k, 16, 86);
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(sc.x, sc.y, rx, rx * 0.42, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawBench(bench, pushBox) {
    var cy = Math.cos(bench.yaw || 0);
    var sy = Math.sin(bench.yaw || 0);
    var axX = [cy, 0, -sy];
    var axY = [0, 1, 0];
    var axZ = [sy, 0, cy];
    var p = bench.pos;

    if (bench.type === "flat") {
      pushBox([p[0], 0.375, p[2]], axX, axY, axZ, 0.16, 0.032, 0.56, PAL.cushion, 0.01);
      pushBox([p[0], 0.18, p[2]], axX, axY, axZ, 0.04, 0.17, 0.44, PAL.steelDark, 0.02);
      pushBox(add(p, mul(axZ, 0.42)), axX, axY, axZ, 0.21, 0.022, 0.035, PAL.steel, 0.02);
      pushBox(add(p, mul(axZ, -0.42)), axX, axY, axZ, 0.21, 0.022, 0.035, PAL.steel, 0.02);
    } else {
      // Incline / upright adjustable bench
      var seatCenter = add(p, mul(axZ, 0.22));
      pushBox([seatCenter[0], 0.39, seatCenter[2]], axX, axY, axZ, 0.15, 0.03, 0.16, PAL.cushion, 0.01);
      pushBox([seatCenter[0], 0.19, seatCenter[2]], axX, axY, axZ, 0.04, 0.18, 0.04, PAL.steelDark, 0.02);
      pushBox([seatCenter[0], 0.02, seatCenter[2]], axX, axY, axZ, 0.22, 0.02, 0.42, PAL.steel, 0.03);

      var ang = bench.backrestAngle || 0.56;
      var backDir = add(mul(axY, Math.sin(ang)), mul(axZ, -Math.cos(ang)));
      var backNormal = add(mul(axY, Math.cos(ang)), mul(axZ, Math.sin(ang)));
      var pivot = add(p, [0, 0.40, 0.04]);
      var backCenter = add(pivot, mul(backDir, 0.34));
      pushBox(backCenter, axX, backNormal, backDir, 0.15, 0.03, 0.34, PAL.cushion, 0.02);
      var postBase = add(p, [0, 0.04, -0.25]);
      var postTop = add(pivot, mul(backDir, 0.30));
      var postMid = mul(add(postBase, postTop), 0.5);
      var postAxis = unit(sub(postTop, postBase));
      var postNorm = unit(cross(axX, postAxis));
      pushBox(postMid, axX, postNorm, postAxis, 0.025, 0.025, vlen(sub(postTop, postBase)) * 0.5, PAL.steelDark, 0.03);
    }
  }

  function drawCableTower(tower, pushBox, pushCylinder) {
    var p = tower.pos;
    var pull = tower.pulleyPos;

    if (tower.sideAxis === "x") {
      var uprightX = p[0] >= 0 ? p[0] + 0.08 : p[0] - 0.08;
      var stackOffsetX = p[0] >= 0 ? 0.11 : -0.11;

      pushBox([uprightX, 1.04, p[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.055, 1.02, 0.055, PAL.steelDark, 0.04);
      pushBox([p[0], 0.03, p[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.28, 0.025, 0.28, PAL.steel, 0.05);
      pushBox([uprightX + stackOffsetX, 0.65, p[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.075, 0.42, 0.11, PAL.stack, 0.05);

      var sideArmBase = [uprightX, pull[1], p[2]];
      pushCylinder(sideArmBase, pull, 0.026, 0.026, 6, PAL.steel, 0.03);
      pushCylinder(add(pull, [0, 0, -0.02]), add(pull, [0, 0, 0.02]), 0.042, 0.042, 8, PAL.coral, 0.02);
      return;
    }

    var uprightZ = p[2] >= 0 ? p[2] + 0.14 : p[2] - 0.14;

    // Main vertical frame + weight stack
    pushBox([p[0], 1.04, uprightZ], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.055, 1.02, 0.055, PAL.steelDark, 0.04);
    pushBox([p[0], 0.03, p[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.28, 0.025, 0.28, PAL.steel, 0.05);
    pushBox([p[0], 0.65, uprightZ + (p[2] >= 0 ? 0.11 : -0.11)], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.11, 0.42, 0.075, PAL.stack, 0.05);

    // Pulley bracket extending to pulleyPos
    var armBase = [p[0], pull[1], uprightZ];
    pushCylinder(armBase, pull, 0.026, 0.026, 6, PAL.steel, 0.03);
    pushCylinder(add(pull, [-0.02, 0, 0]), add(pull, [0.02, 0, 0]), 0.042, 0.042, 8, PAL.coral, 0.02);

    if (tower.type === "lat" && tower.seatPos) {
      var sp = tower.seatPos;
      pushBox([sp[0], 0.43, sp[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.14, 0.028, 0.18, PAL.cushion, 0.02);
      pushBox([sp[0], 0.21, sp[2]], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.04, 0.20, 0.04, PAL.steelDark, 0.03);
      // Thigh pad
      pushCylinder([-0.19, 0.60, sp[2] + 0.22], [0.19, 0.60, sp[2] + 0.22], 0.045, 0.045, 8, PAL.cushion, 0.01);
    }

    if (tower.type === "row" && tower.seatPos) {
      var rsp = tower.seatPos;
      pushBox([rsp[0], 0.36, rsp[2] + 0.02], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.15, 0.028, 0.24, PAL.cushion, 0.02);
      pushBox([rsp[0], 0.18, rsp[2] + 0.02], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.04, 0.16, 0.04, PAL.steelDark, 0.03);
      // Footplate
      pushBox([0, 0.20, p[2] - 0.26], [1, 0, 0], [0, 0.9, -0.4], [0, 0.4, 0.9], 0.20, 0.12, 0.02, PAL.steel, 0.02);
    }
  }

  function drawHipMachine(hm, pushBox, pushCylinder) {
    // Front weight-stack tower + pin (placed cleanly forward so legs stay visible)
    pushBox([0, 0.59, 0.90], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.17, 0.57, 0.12, PAL.steelDark, 0.05);
    pushBox([0, 0.57, 0.79], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.13, 0.48, 0.03, PAL.stack, 0.04);
    pushCylinder([0.15, 0.57, 0.86], [0.20, 0.57, 0.86], 0.014, 0.014, 6, PAL.coral, 0.03);

    // Lower connecting frame + under-seat cam drum
    pushBox([0, 0.04, 0.33], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.055, 0.035, 0.59, PAL.steel, 0.05);
    pushBox([0, 0.04, -0.26], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.23, 0.03, 0.04, PAL.steel, 0.05);
    pushCylinder([0, 0.12, -0.02], [0, 0.22, -0.02], 0.11, 0.11, 10, PAL.steelDark, 0.04);

    // Seat, angled backrest, side handles & front lean support bar
    pushBox([0, 0.22, -0.14], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.045, 0.19, 0.045, PAL.steel, 0.04);
    pushBox([0, 0.43, -0.04], [1, 0, 0], [0, 1, 0], [0, 0, 1], 0.17, 0.035, 0.19, PAL.cushion, 0.02);

    var backAng = 0.24;
    var bUp = [0, Math.cos(backAng), -Math.sin(backAng)];
    var bNorm = [0, Math.sin(backAng), Math.cos(backAng)];
    pushBox([0, 0.69, -0.27], [1, 0, 0], bUp, bNorm, 0.15, 0.23, 0.035, PAL.cushion, 0.03);
    pushCylinder([0, 0.41, -0.22], [0, 0.78, -0.32], 0.028, 0.028, 6, PAL.steelDark, 0.04);

    // Side seat handles
    pushCylinder([0.27, 0.44, -0.03], [0.27, 0.49, 0.10], 0.016, 0.016, 6, PAL.rubber, 0.02);
    pushCylinder([-0.27, 0.44, -0.03], [-0.27, 0.49, 0.10], 0.016, 0.016, 6, PAL.rubber, 0.02);

    // Front cantilevered support bar for lean-forward variation
    pushCylinder([0, 0.72, 0.80], [0, 0.72, 0.44], 0.022, 0.022, 6, PAL.steelDark, 0.04);
    pushCylinder([-0.20, 0.72, 0.44], [0.20, 0.72, 0.44], 0.018, 0.018, 6, PAL.rubber, 0.02);

    // Pivoting leg swing arms, footrest pegs & reversible thigh pads
    var sides = [
      { sign: 1, knee: hm.lKnee, foot: hm.lFoot },
      { sign: -1, knee: hm.rKnee, foot: hm.rFoot }
    ];
    for (var s = 0; s < sides.length; s++) {
      var sd = sides[s];
      var sgn = sd.sign;
      var pivotPt = [0.09 * sgn, 0.19, -0.02];
      var footBase = [sd.foot[0], 0.09, sd.foot[2]];
      var kneeBase = [sd.knee[0], 0.19, sd.knee[2]];

      pushCylinder(pivotPt, kneeBase, 0.024, 0.024, 6, PAL.steel, 0.03);
      pushCylinder(kneeBase, footBase, 0.022, 0.022, 6, PAL.steel, 0.03);

      // Footrest peg
      var pegIn = add(footBase, [-0.06 * sgn, 0, 0]);
      var pegOut = add(footBase, [0.06 * sgn, 0, 0]);
      pushCylinder(pegIn, pegOut, 0.018, 0.018, 6, PAL.rubber, 0.02);

      // Thigh pad placed outside knee for abduction or inside knee for adduction
      var thighDir = unit([sgn * Math.sin(hm.ang), 0, Math.cos(hm.ang)]);
      var outNormal = [sgn * Math.cos(hm.ang), 0, -Math.sin(hm.ang)];
      var padSide = hm.mode === "adduction" ? -1 : 1;
      var padCenter = add(add(sd.knee, mul(thighDir, -0.07)), mul(outNormal, 0.078 * padSide));
      pushCylinder([padCenter[0], 0.19, padCenter[2]], [padCenter[0], padCenter[1] - 0.03, padCenter[2]], 0.02, 0.02, 6, PAL.steelDark, 0.03);
      pushBox(padCenter, outNormal, [0, 1, 0], thighDir, 0.026, 0.078, 0.095, PAL.cushion, 0.01);
    }
  }

  function drawDumbbell(db, pushCylinder) {
    var ax = unit(db.axis || [0, 0, 1]);
    var hw = (db.width || 0.18) * 0.5;
    var r = db.radius || 0.05;
    var p0 = add(db.pos, mul(ax, -hw));
    var p1 = add(db.pos, mul(ax, -hw + 0.048));
    var p2 = add(db.pos, mul(ax, hw - 0.048));
    var p3 = add(db.pos, mul(ax, hw));
    pushCylinder(p1, p2, 0.015, 0.015, 6, PAL.chrome);
    pushCylinder(p0, p1, r, r, 6, PAL.rubber);
    pushCylinder(p2, p3, r, r, 6, PAL.rubber);
  }

  function drawCallouts(ctx, width, height, project, joints, callouts, isFault) {
    var accent = isFault ? "#ff6b6b" : "#ff8a75";
    var placed = [];

    ctx.font = '600 12px "Microsoft YaHei UI", "PingFang SC", sans-serif';

    for (var i = 0; i < callouts.length; i++) {
      var c = callouts[i];
      var jPos = joints[c.joint];
      if (!jPos) continue;
      var pt = project(jPos);
      if (!pt) continue;

      var textW = ctx.measureText(c.text).width;
      var boxW = Math.ceil(textW + 20);
      var boxH = 26;

      var bx = clamp(pt.x + c.dx - boxW * 0.5, 14, width - boxW - 14);
      var by = clamp(pt.y + c.dy - boxH * 0.5, 50, height - boxH - 46);

      // Avoid vertical overlap between two callouts
      for (var p = 0; p < placed.length; p++) {
        var prev = placed[p];
        if (Math.abs(bx - prev.x) < (boxW + prev.w) * 0.45 && Math.abs(by - prev.y) < 32) {
          by = clamp(prev.y + (by >= prev.y ? 34 : -34), 50, height - boxH - 46);
        }
      }
      placed.push({ x: bx, y: by, w: boxW, h: boxH });

      var anchorX = bx + (pt.x < bx ? 0 : (pt.x > bx + boxW ? boxW : boxW * 0.5));
      var anchorY = by + boxH * 0.5;
      var elbowX = (pt.x + anchorX) * 0.5;

      // Leader line
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(elbowX, anchorY);
      ctx.lineTo(anchorX, anchorY);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Target joint dot
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.strokeStyle = "#101418";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Label pill
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(bx, by, boxW, boxH, 7);
      } else {
        ctx.rect(bx, by, boxW, boxH);
      }
      ctx.fillStyle = "rgba(16, 20, 24, 0.90)";
      ctx.fill();
      ctx.strokeStyle = isFault ? "rgba(255, 107, 107, 0.65)" : "rgba(255, 138, 117, 0.55)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#f3f0e9";
      ctx.textBaseline = "middle";
      ctx.fillText(c.text, bx + 10, by + boxH * 0.5 + 0.5);
    }
  }

  return {
    create: create
  };
})();
