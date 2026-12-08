/* Analytical IK & Kinematic Pose Engine for 23 Small-Gym Female Exercises
 * Coordinate system: Right-handed Y-up (+Y up, +Z forward, +X mannequin's left)
 */
window.WORKOUT_POSES = (function () {
  "use strict";

  var SEG = {
    thigh: 0.41,
    shin: 0.40,
    ankleH: 0.06,
    footLen: 0.15,
    pelvisToWaist: 0.15,
    waistToChest: 0.24,
    chestToNeck: 0.10,
    neckToHead: 0.14,
    shoulderHalf: 0.165,
    hipHalf: 0.105,
    upperArm: 0.27,
    forearm: 0.24
  };

  function v3(x, y, z) { return [x, y, z]; }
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
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerp3(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function smooth(t) {
    t = clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Maps cycle t in [0, 1] -> 0..1..0 across 4 canonical phases:
  // 0.00-0.12: prep hold (0)
  // 0.12-0.46: primary excursion (0 -> 1)
  // 0.46-0.60: peak hold (1)
  // 0.60-0.94: return (1 -> 0)
  // 0.94-1.00: settle (0)
  function easeCycle(t) {
    t = clamp(t, 0, 1);
    if (t <= 0.12) return 0;
    if (t < 0.46) return smooth((t - 0.12) / 0.34);
    if (t <= 0.60) return 1;
    if (t < 0.94) return 1 - smooth((t - 0.60) / 0.34);
    return 0;
  }

  function rotAroundAxis(vec, axis, angle) {
    var u = unit(axis);
    var c = Math.cos(angle);
    var s = Math.sin(angle);
    var d = dot(u, vec);
    var cr = cross(u, vec);
    return [
      vec[0] * c + cr[0] * s + u[0] * d * (1 - c),
      vec[1] * c + cr[1] * s + u[1] * d * (1 - c),
      vec[2] * c + cr[2] * s + u[2] * d * (1 - c)
    ];
  }

  function rotateBasis(basis, axis, angle) {
    if (Math.abs(angle) < 1e-6) return basis;
    return {
      left: unit(rotAroundAxis(basis.left, axis, angle)),
      up: unit(rotAroundAxis(basis.up, axis, angle)),
      fwd: unit(rotAroundAxis(basis.fwd, axis, angle))
    };
  }

  // Safe analytical 2-bone IK solver
  function solveTwoBoneIK(root, target, len1, len2, poleDir) {
    var diff = sub(target, root);
    var d = vlen(diff);
    var minD = Math.abs(len1 - len2) + 0.015;
    var maxD = len1 + len2 - 0.004;
    var cd = clamp(d, minD, maxD);
    var dir = d > 1e-5 ? mul(diff, 1 / d) : [0, -1, 0];

    var proj = sub(poleDir, mul(dir, dot(poleDir, dir)));
    if (vlen(proj) < 1e-4) {
      var fb = Math.abs(dir[1]) < 0.85 ? [0, 1, 0] : [0, 0, 1];
      proj = sub(fb, mul(dir, dot(fb, dir)));
    }
    var perp = unit(proj);

    var cosA = clamp((len1 * len1 + cd * cd - len2 * len2) / (2 * len1 * cd), -0.999, 0.999);
    var sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    var mid = add(root, add(mul(dir, len1 * cosA), mul(perp, len1 * sinA)));
    var end = d > maxD ? add(root, mul(dir, cd)) : target;
    return { mid: mid, end: end };
  }

  // Construct anatomical torso frame + joints from pelvis pose
  function buildBodyFrame(opts) {
    var pelvis = opts.pelvis || [0, 0.87, 0];
    var pitch = opts.pitch || 0;      // + tilts forward (+Z), - leans back (-Z)
    var yaw = opts.yaw || 0;          // rotates around world Y
    var roll = opts.roll || 0;        // + leans toward left (+X)
    var spineFlex = opts.spineFlex || 0; // + rounds upper back forward, - arches back
    var twist = opts.twist || 0;      // + turns chest toward left
    var headPitch = opts.headPitch || 0;
    var shrugL = opts.shrugL || 0;
    var shrugR = opts.shrugR || 0;
    var protract = opts.protract || 0;

    var base = { left: [1, 0, 0], up: [0, 1, 0], fwd: [0, 0, 1] };
    base = rotateBasis(base, [0, 1, 0], yaw);
    base = rotateBasis(base, base.left, pitch);
    base = rotateBasis(base, base.fwd, -roll);

    var waist = add(pelvis, mul(base.up, SEG.pelvisToWaist));

    var upper = rotateBasis(base, base.left, spineFlex);
    upper = rotateBasis(upper, upper.up, twist);

    var chest = add(waist, mul(upper.up, SEG.waistToChest));
    var neckBase = add(chest, mul(upper.up, SEG.chestToNeck));

    var headB = rotateBasis(upper, upper.left, headPitch);
    var head = add(neckBase, mul(headB.up, SEG.neckToHead));
    var ponytail = add(head, add(mul(headB.fwd, -0.10), mul(headB.up, 0.02)));

    var lHip = add(pelvis, mul(base.left, SEG.hipHalf));
    var rHip = add(pelvis, mul(base.left, -SEG.hipHalf));

    var shOffsetFwd = mul(upper.fwd, protract);
    var lShoulder = add(
      add(chest, mul(upper.up, 0.05 + shrugL)),
      add(mul(upper.left, SEG.shoulderHalf), shOffsetFwd)
    );
    var rShoulder = add(
      add(chest, mul(upper.up, 0.05 + shrugR)),
      add(mul(upper.left, -SEG.shoulderHalf), shOffsetFwd)
    );

    return {
      base: base,
      upper: upper,
      headB: headB,
      joints: {
        pelvis: pelvis,
        waist: waist,
        chest: chest,
        neck: neckBase,
        head: head,
        ponytail: ponytail,
        lHip: lHip,
        rHip: rHip,
        lShoulder: lShoulder,
        rShoulder: rShoulder
      }
    };
  }

  function applyLegs(joints, lFootPos, rFootPos, lToeDir, rToeDir, lPole, rPole, lHeelLift, rHeelLift) {
    var lAnkle = [lFootPos[0], lFootPos[1] + SEG.ankleH + (lHeelLift || 0), lFootPos[2]];
    var rAnkle = [rFootPos[0], rFootPos[1] + SEG.ankleH + (rHeelLift || 0), rFootPos[2]];
    var lIK = solveTwoBoneIK(joints.lHip, lAnkle, SEG.thigh, SEG.shin, lPole);
    var rIK = solveTwoBoneIK(joints.rHip, rAnkle, SEG.thigh, SEG.shin, rPole);

    joints.lKnee = lIK.mid;
    joints.lAnkle = lIK.end;
    joints.rKnee = rIK.mid;
    joints.rAnkle = rIK.end;

    var lDir = unit([lToeDir[0], 0, lToeDir[2]]);
    var rDir = unit([rToeDir[0], 0, rToeDir[2]]);
    joints.lToe = add([lIK.end[0], Math.max(0.02, lFootPos[1] + 0.02), lIK.end[2]], mul(lDir, SEG.footLen));
    joints.rToe = add([rIK.end[0], Math.max(0.02, rFootPos[1] + 0.02), rIK.end[2]], mul(rDir, SEG.footLen));
    joints.lFoot = lerp3(joints.lAnkle, joints.lToe, 0.55);
    joints.rFoot = lerp3(joints.rAnkle, joints.rToe, 0.55);
  }

  function applyArms(joints, lTarget, rTarget, lPole, rPole) {
    var lIK = solveTwoBoneIK(joints.lShoulder, lTarget, SEG.upperArm, SEG.forearm, lPole);
    var rIK = solveTwoBoneIK(joints.rShoulder, rTarget, SEG.upperArm, SEG.forearm, rPole);
    joints.lElbow = lIK.mid;
    joints.lHand = lIK.end;
    joints.rElbow = rIK.mid;
    joints.rHand = rIK.end;
  }

  function makeDumbbellAt(handPos, axisVec, heavy) {
    return {
      pos: handPos,
      axis: unit(axisVec),
      radius: heavy ? 0.062 : 0.048,
      width: heavy ? 0.21 : 0.17,
      heavy: !!heavy
    };
  }

  // =========================================================================
  // 23 EXERCISE POSE GENERATORS
  // =========================================================================
  var GENERATORS = {
    // 1. 哑铃高脚杯深蹲
    "goblet-squat": function (t, variant, fault) {
      var p = easeCycle(t);
      var depth = p;
      var py = lerp(0.87, 0.49, depth);
      var pz = lerp(0, -0.14, depth);
      var pitch = lerp(0.06, fault === "rounded_back" ? 0.72 : 0.36, depth);
      var flex = fault === "rounded_back" ? lerp(0.04, 0.36, depth) : 0;

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        spineFlex: flex,
        headPitch: -pitch * 0.65
      });
      var j = f.joints;

      var valgus = fault === "knee_valgus" ? lerp(0, -0.22, depth) : 0;
      var lFoot = [0.19, 0, 0.02];
      var rFoot = [-0.19, 0, 0.02];
      applyLegs(
        j, lFoot, rFoot,
        [0.24, 0, 1], [-0.24, 0, 1],
        [0.32 + valgus, 0.25, 0.95], [-0.32 - valgus, 0.25, 0.95]
      );

      var bellOffset = fault === "rounded_back" ? 0.26 : 0.17;
      var bellPos = add(add(j.chest, mul(f.upper.fwd, bellOffset)), mul(f.upper.up, -0.04));
      var lHand = add(bellPos, [0.055, -0.02, 0]);
      var rHand = add(bellPos, [-0.055, -0.02, 0]);
      applyArms(j, lHand, rHand, [0.55, -0.45, 0.45], [-0.55, -0.45, 0.45]);

      return {
        joints: j,
        props: {
          dumbbells: [{ pos: bellPos, axis: f.upper.up, radius: 0.064, width: 0.22, heavy: true }]
        },
        cables: [],
        faultJoints: fault === "knee_valgus" ? ["lKnee", "rKnee"] : (fault === "rounded_back" ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.72, 0]
      };
    },

    // 2. 哑铃罗马尼亚硬拉
    "db-rdl": function (t, variant, fault) {
      var p = easeCycle(t);
      var tooKnee = fault === "too_much_knee";
      var round = fault === "rounded_back";
      var py = lerp(0.87, tooKnee ? 0.62 : 0.77, p);
      var pz = lerp(0, tooKnee ? -0.10 : -0.17, p);
      var pitch = lerp(0.05, round ? 1.32 : (tooKnee ? 0.78 : 1.15), p);
      var flex = round ? lerp(0.05, 0.42, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        spineFlex: flex,
        headPitch: round ? 0.15 : -pitch * 0.55
      });
      var j = f.joints;

      applyLegs(
        j, [0.12, 0, 0.02], [-0.12, 0, 0.02],
        [0.08, 0, 1], [-0.08, 0, 1],
        [0.08, 0.15, 0.98], [-0.08, 0.15, 0.98]
      );

      var shMidY = (j.lShoulder[1] + j.rShoulder[1]) * 0.5;
      var shMidZ = (j.lShoulder[2] + j.rShoulder[2]) * 0.5;
      var hangY = Math.max(0.24, shMidY - 0.47);
      var hangZ = lerp(0.11, round ? shMidZ + 0.12 : 0.12, p);
      var lHand = [0.15, hangY, hangZ];
      var rHand = [-0.15, hangY, hangZ];
      applyArms(j, lHand, rHand, [0.3, 0, -0.5], [-0.3, 0, -0.5]);

      return {
        joints: j,
        props: {
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, 0.12], true),
            makeDumbbellAt(j.rHand, [1, 0, -0.12], true)
          ]
        },
        cables: [],
        faultJoints: round ? ["waist", "chest", "head"] : (tooKnee ? ["lKnee", "rKnee"] : []),
        cameraTarget: [0, 0.72, 0]
      };
    },

    // 3. 轻哑铃登阶上凳
    "bench-step-up": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightLead = variant === "right";
      var sign = isRightLead ? -1 : 1; // +1 means left foot steps onto bench
      var valgus = fault === "knee_valgus";
      var backPush = fault === "back_push";

      var py = lerp(0.85, 1.25, p);
      var pz = lerp(0.08, 0.46, p);
      var pitch = backPush ? lerp(-0.06, -0.02, p) : lerp(0.22, 0.04, p);

      var f = buildBodyFrame({
        pelvis: [lerp(0, 0.03 * sign, p), py, pz],
        pitch: pitch,
        headPitch: -pitch * 0.65
      });
      var j = f.joints;

      var leadFoot = [0.13 * sign, 0.405, 0.46];
      var trailFoot = [
        -0.13 * sign,
        lerp(0, 0.42, p) + Math.sin(p * Math.PI) * 0.08,
        lerp(-0.02, 0.44, smooth(p))
      ];

      var poleValgus = valgus ? lerp(-0.12 * sign, -0.26 * sign, p) : 0;
      var trailHeel = backPush ? Math.sin(p * Math.PI) * 0.09 : 0;

      if (sign > 0) {
        applyLegs(
          j, leadFoot, trailFoot,
          [0.05, 0, 1], [-0.05, 0, 1],
          [0.14 + poleValgus, 0.25, 0.96], [-0.10, 0.2, 0.96],
          0, trailHeel
        );
      } else {
        applyLegs(
          j, trailFoot, leadFoot,
          [0.05, 0, 1], [-0.05, 0, 1],
          [0.10, 0.2, 0.96], [-0.14 + poleValgus, 0.25, 0.96],
          trailHeel, 0
        );
      }

      var lHand = [j.lShoulder[0] + 0.04, j.lShoulder[1] - 0.45, j.lShoulder[2] + 0.03];
      var rHand = [j.rShoulder[0] - 0.04, j.rShoulder[1] - 0.45, j.rShoulder[2] + 0.03];
      applyArms(j, lHand, rHand, [0.25, 0, -0.6], [-0.25, 0, -0.6]);

      return {
        joints: j,
        props: {
          bench: { type: "flat", pos: [0, 0, 0.48], yaw: Math.PI / 2 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [0, 0, 1], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: valgus
          ? [sign > 0 ? "lKnee" : "rKnee"]
          : (backPush ? [sign > 0 ? "rAnkle" : "lAnkle", "chest"] : []),
        cameraTarget: [0, 0.92, 0.24]
      };
    },

    // 4. 龙门架站姿绳索侧踢
    "cable-hip-abduction": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightKick = variant === "right";
      var sign = isRightKick ? -1 : 1; // +1 = left leg kicks to +X, tower on -X
      var torsoLean = fault === "torso_lean";
      var toeOut = fault === "toe_turn_out";

      var roll = torsoLean ? lerp(0, -0.28 * sign, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.03,
        roll: roll,
        headPitch: -0.02
      });
      var j = f.joints;

      var supFoot = [-0.12 * sign, 0, 0];
      var kickFootStart = [0.12 * sign, 0.04, 0.05];
      var kickFootEnd = [0.56 * sign, toeOut ? 0.42 : 0.30, 0.05];
      var kickFoot = lerp3(kickFootStart, kickFootEnd, p);

      var kickToeDir = toeOut
        ? lerp3([0.12 * sign, 0, 1], [0.85 * sign, 0.25, 0.4], p)
        : [0.10 * sign, 0, 1];

      if (sign > 0) {
        applyLegs(
          j, kickFoot, supFoot,
          kickToeDir, [0, 0, 1],
          [0.12, 0.15, 0.98], [-0.08, 0.15, 0.98]
        );
      } else {
        applyLegs(
          j, supFoot, kickFoot,
          [0, 0, 1], kickToeDir,
          [0.08, 0.15, 0.98], [-0.12, 0.15, 0.98]
        );
      }

      // Inner hand grasps cable tower upright; outer hand rests near hip
      var towerHand = [-0.48 * sign, 1.08, 0];
      var hipHand = [0.23 * sign, 0.90, 0.04];
      if (sign > 0) {
        applyArms(j, hipHand, towerHand, [0.55, -0.1, -0.4], [-0.35, -0.1, -0.4]);
      } else {
        applyArms(j, towerHand, hipHand, [0.35, -0.1, -0.4], [-0.55, -0.1, -0.4]);
      }

      var kickAnkle = sign > 0 ? j.lAnkle : j.rAnkle;
      var pulleyPos = [-0.46 * sign, 0.14, 0];
      return {
        joints: j,
        props: {
          cableTower: {
            type: "low",
            sideAxis: "x",
            pos: [-0.56 * sign, 0, 0],
            pulleyPos: pulleyPos
          }
        },
        cables: [
          { from: pulleyPos, to: kickAnkle, handle: "strap" }
        ],
        faultJoints: torsoLean
          ? ["waist", "lShoulder", "rShoulder"]
          : (toeOut ? [sign > 0 ? "lFoot" : "rFoot", sign > 0 ? "lAnkle" : "rAnkle"] : []),
        cameraTarget: [-0.08 * sign, 0.82, 0]
      };
    },

    // 5. 坐姿高位下拉
    "lat-pulldown": function (t, variant, fault) {
      var p = easeCycle(t);
      var shrug = fault === "shrug";
      var lean = fault === "lean_back";

      var pitch = lean ? lerp(-0.15, -0.62, p) : lerp(-0.14, -0.22, p);
      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.48, 0.05],
        pitch: pitch,
        headPitch: 0.08,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.15, 0, 0.36], [-0.15, 0, 0.36],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.15, 0.4, 0.9], [-0.15, 0.4, 0.9]
      );

      var barTop = add(j.chest, [0, 0.56, 0.06]);
      var barLow = add(j.chest, [0, shrug ? 0.25 : 0.14, 0.10]);
      var barMid = lerp3(barTop, barLow, p);
      var gripX = 0.33;
      var lHand = [gripX, barMid[1], barMid[2]];
      var rHand = [-gripX, barMid[1], barMid[2]];
      applyArms(j, lHand, rHand, [0.85, -0.15, -0.25], [-0.85, -0.15, -0.25]);

      var pulleyPos = [0, 1.92, 0.22];
      return {
        joints: j,
        props: {
          cableTower: { type: "lat", pos: [0, 0, 0.48], pulleyPos: pulleyPos, seatPos: [0, 0, 0.02] }
        },
        cables: [
          { from: pulleyPos, to: barMid, handle: "latbar", handleDir: [1, 0, 0], gripWidth: 0.72 }
        ],
        faultJoints: shrug ? ["lShoulder", "rShoulder", "neck"] : (lean ? ["waist", "chest"] : []),
        cameraTarget: [0, 1.0, 0.18]
      };
    },

    // 6. 坐姿绳索划船
    "seated-cable-row": function (t, variant, fault) {
      var p = easeCycle(t);
      var round = fault === "rounded_back";
      var swing = fault === "swing_back";

      var pitch = swing ? lerp(0.18, -0.45, p) : lerp(0.06, -0.05, p);
      var flex = round ? lerp(0.32, 0.14, p) : lerp(0.04, -0.04, p);

      var f = buildBodyFrame({
        pelvis: [0, 0.42, -0.10],
        pitch: pitch,
        spineFlex: flex,
        headPitch: round ? 0.22 : 0.04,
        protract: lerp(0.04, -0.02, p)
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0.16, 0.65], [-0.13, 0.16, 0.65],
        [0, 1, 0.4], [0, 1, 0.4],
        [0.12, 0.9, 0.25], [-0.12, 0.9, 0.25]
      );

      var handStart = add(j.chest, [0, -0.07, 0.46]);
      var handEnd = add(j.waist, [0, 0.05, 0.18]);
      var handMid = lerp3(handStart, handEnd, p);
      applyArms(j, [0.06, handMid[1], handMid[2]], [-0.06, handMid[1], handMid[2]], [0.55, -0.35, -0.55], [-0.55, -0.35, -0.55]);

      var pulleyPos = [0, 0.56, 0.92];
      return {
        joints: j,
        props: {
          cableTower: { type: "row", pos: [0, 0, 0.98], pulleyPos: pulleyPos, seatPos: [0, 0, -0.12] }
        },
        cables: [
          { from: pulleyPos, to: handMid, handle: "vbar", handleDir: [0, 1, 0], gripWidth: 0.14 }
        ],
        faultJoints: round ? ["waist", "chest"] : (swing ? ["waist", "pelvis"] : []),
        cameraTarget: [0, 0.72, 0.28]
      };
    },

    // 7. 单臂哑铃支撑划船
    "one-arm-db-row": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRight = variant === "right";
      var sign = isRight ? -1 : 1; // +1 = left hand rows, right hand supports
      var twistFault = fault === "torso_twist";
      var shrugFault = fault === "shrug";

      var twist = twistFault ? lerp(0, 0.46 * sign, p) : lerp(0, 0.08 * sign, p);
      var shrugVal = shrugFault ? lerp(0, 0.065, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.78, -0.20],
        pitch: 1.25,
        twist: twist,
        headPitch: -0.95,
        shrugL: sign > 0 ? shrugVal : 0,
        shrugR: sign < 0 ? shrugVal : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.18, 0, isRight ? -0.14 : -0.28], [-0.18, 0, isRight ? -0.28 : -0.14],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.18, 0.15, 0.95], [-0.18, 0.15, 0.95]
      );

      var supBenchY = 0.40;
      var supTarget = [isRight ? 0.14 : -0.14, supBenchY, 0.36];

      var rowStart = [0.20 * sign, 0.34, 0.18];
      var rowEnd = [0.21 * sign, shrugFault ? 0.76 : 0.70, shrugFault ? 0.20 : 0.04];
      var rowTarget = lerp3(rowStart, rowEnd, p);

      if (sign > 0) {
        applyArms(j, rowTarget, supTarget, [0.55, 0.35, -0.65], [-0.25, 0.2, -0.6]);
      } else {
        applyArms(j, supTarget, rowTarget, [0.25, 0.2, -0.6], [-0.55, 0.35, -0.65]);
      }

      var rowHand = sign > 0 ? j.lHand : j.rHand;
      return {
        joints: j,
        props: {
          bench: { type: "flat", pos: [0, 0, 0.52], yaw: Math.PI / 2 },
          dumbbells: [makeDumbbellAt(rowHand, [0, 0, 1], false)]
        },
        cables: [],
        faultJoints: twistFault ? ["chest", "waist"] : (shrugFault ? [sign > 0 ? "lShoulder" : "rShoulder"] : []),
        cameraTarget: [0, 0.65, 0.10]
      };
    },

    // 8. 绳索面拉
    "cable-face-pull": function (t, variant, fault) {
      var p = easeCycle(t);
      var shrug = fault === "shrug";
      var lean = fault === "lean_back";

      var pitch = lean ? lerp(-0.04, -0.38, p) : 0.03;
      var shRise = shrug ? lerp(0.01, 0.07, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, -0.20],
        pitch: pitch,
        headPitch: -pitch * 0.6,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, -0.06], [-0.14, 0, -0.34],
        [0, 0, 1], [0, 0, 1],
        [0.12, 0.15, 0.98], [-0.12, 0.15, 0.98]
      );

      var faceZ = j.head[2] + 0.06;
      var faceY = j.head[1] - 0.01;
      var ropeStart = [0, 1.38, 0.32];
      var ropeEnd = [0, shrug ? faceY - 0.10 : faceY, faceZ];
      var ropeMid = lerp3(ropeStart, ropeEnd, p);

      var spread = lerp(0.07, 0.24, p);
      var lHand = [spread, ropeMid[1], ropeMid[2]];
      var rHand = [-spread, ropeMid[1], ropeMid[2]];
      applyArms(j, lHand, rHand, [0.85, shrug ? -0.45 : -0.08, -0.2], [-0.85, shrug ? -0.45 : -0.08, -0.2]);

      var pulleyPos = [0, 1.40, 0.82];
      return {
        joints: j,
        props: {
          cableTower: { type: "mid", pos: [0, 0, 0.88], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: ropeMid, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (lean ? ["waist", "chest"] : []),
        cameraTarget: [0, 1.05, 0.15]
      };
    },

    // 9. 哑铃交替弯举
    "db-bicep-curl": function (t, variant, fault) {
      var p = easeCycle(t);
      var lean = fault === "lean_back";
      var fwdElbow = fault === "elbow_forward";

      var pitch = lean ? lerp(0, -0.24, p) : 0.02;
      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: pitch,
        headPitch: -pitch * 0.6
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var elFwd = fwdElbow ? lerp(0.03, 0.19, p) : 0.02;
      var lRest = [j.lShoulder[0] + 0.04, j.lShoulder[1] - 0.49, j.lShoulder[2] + 0.03];
      var lPeak = [j.lShoulder[0] + 0.02, j.lShoulder[1] - 0.02 + (fwdElbow ? 0.08 : 0), j.lShoulder[2] + 0.22 + elFwd];
      var rRest = [j.rShoulder[0] - 0.04, j.rShoulder[1] - 0.49, j.rShoulder[2] + 0.03];

      var lTarget = lerp3(lRest, lPeak, p);
      applyArms(j, lTarget, rRest, [0.22, -0.25, -0.75 + elFwd * 2], [-0.22, -0.2, -0.8]);

      return {
        joints: j,
        props: {
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, 0], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: lean ? ["waist", "chest"] : (fwdElbow ? ["lElbow"] : []),
        cameraTarget: [0, 0.95, 0]
      };
    },

    // 10. 死虫式核心控制
    "dead-bug": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightLeg = variant === "right";
      var arch = fault === "arch_back";
      var fastDrop = fault === "drop_fast";
      var ext = fastDrop ? Math.min(1, p * 1.25) : p;

      var pelvisY = arch ? lerp(0.11, 0.16, ext) : 0.10;
      var flex = arch ? lerp(0, -0.28, ext) : 0.05;

      // Supine: head toward -Z, feet toward +Z, chest facing +Y
      var f = buildBodyFrame({
        pelvis: [0, pelvisY, -0.10],
        pitch: -Math.PI / 2,
        spineFlex: flex,
        headPitch: 0.22
      });
      var j = f.joints;
      // Put shoulders cleanly near mat height
      j.chest[1] = 0.11;
      j.neck[1] = 0.10;
      j.head[1] = 0.12;
      j.lShoulder[1] = 0.11;
      j.rShoulder[1] = 0.11;

      var tableLAnkle = [0.12, 0.50, 0.34];
      var tableRAnkle = [-0.12, 0.50, 0.34];
      var extAnkleY = arch ? 0.10 : 0.17;
      var extAnkleZ = 0.72;

      var lAnklePos = !isRightLeg ? lerp3(tableLAnkle, [0.12, extAnkleY, extAnkleZ], ext) : tableLAnkle;
      var rAnklePos = isRightLeg ? lerp3(tableRAnkle, [-0.12, extAnkleY, extAnkleZ], ext) : tableRAnkle;

      var lIK = solveTwoBoneIK(j.lHip, lAnklePos, SEG.thigh, SEG.shin, [0.08, 0.98, 0.18]);
      var rIK = solveTwoBoneIK(j.rHip, rAnklePos, SEG.thigh, SEG.shin, [-0.08, 0.98, 0.18]);
      j.lKnee = lIK.mid; j.lAnkle = lIK.end;
      j.rKnee = rIK.mid; j.rAnkle = rIK.end;
      j.lToe = add(j.lAnkle, [0, 0.12, 0.05]);
      j.rToe = add(j.rAnkle, [0, 0.12, 0.05]);
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.5);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.5);

      // Opposite arm lowers overhead (-Z)
      var lUpHand = [j.lShoulder[0], 0.58, j.lShoulder[2] + 0.03];
      var rUpHand = [j.rShoulder[0], 0.58, j.rShoulder[2] + 0.03];
      var lBackHand = [j.lShoulder[0], 0.16, j.lShoulder[2] - 0.45];
      var rBackHand = [j.rShoulder[0], 0.16, j.rShoulder[2] - 0.45];

      var lHandT = isRightLeg ? lerp3(lUpHand, lBackHand, ext) : lUpHand;
      var rHandT = !isRightLeg ? lerp3(rUpHand, rBackHand, ext) : rUpHand;
      applyArms(j, lHandT, rHandT, [0.15, 0.2, 0.9], [-0.15, 0.2, 0.9]);

      return {
        joints: j,
        props: { mat: { pos: [0, 0, -0.05], yaw: 0, length: 1.75, width: 0.68 } },
        cables: [],
        faultJoints: arch || fastDrop ? ["waist", "pelvis"] : [],
        cameraTarget: [0, 0.26, -0.05]
      };
    },

    // 11. 瑜伽垫平板支撑
    "forearm-plank": function (t, variant, fault) {
      // Subtle isometric breathing pulse + clear fault posture
      var pulse = Math.sin(t * Math.PI * 2) * 0.008;
      var sag = fault === "hip_sag";
      var pike = fault === "hip_pike";

      var pelvisY = sag ? 0.22 : (pike ? 0.62 : 0.39 + pulse);
      var pitch = sag ? 1.76 : (pike ? 1.15 : 1.50);
      var flex = sag ? -0.28 : (pike ? 0.24 : 0.03);

      var f = buildBodyFrame({
        pelvis: [0, pelvisY, -0.18],
        pitch: pitch,
        spineFlex: flex,
        headPitch: sag ? -0.35 : -0.12
      });
      var j = f.joints;

      // Toes planted back at z = -0.96
      applyLegs(
        j, [0.11, 0, -0.95], [-0.11, 0, -0.95],
        [0, 0, 1], [0, 0, 1],
        [0.08, 0.95, 0.2], [-0.08, 0.95, 0.2]
      );

      // Elbows on mat under shoulders, forearms forward
      var lElbowPos = [0.16, 0.06, j.lShoulder[2] + 0.03];
      var rElbowPos = [-0.16, 0.06, j.rShoulder[2] + 0.03];
      j.lElbow = lElbowPos;
      j.rElbow = rElbowPos;
      j.lHand = [0.12, 0.05, lElbowPos[2] + 0.23];
      j.rHand = [-0.12, 0.05, rElbowPos[2] + 0.23];

      return {
        joints: j,
        props: { mat: { pos: [0, 0, -0.25], yaw: 0, length: 1.75, width: 0.68 } },
        cables: [],
        faultJoints: sag ? ["pelvis", "waist"] : (pike ? ["pelvis"] : []),
        cameraTarget: [0, 0.34, -0.22]
      };
    },

    // 12. 龙门架跪姿绳索卷腹
    "cable-crunch": function (t, variant, fault) {
      var p = easeCycle(t);
      var flat = fault === "flat_back_nod";
      var armPull = fault === "arm_pull";

      var pitch = flat ? lerp(0.12, 0.95, p) : lerp(0.06, 0.56, p);
      var flex = flat ? 0.02 : lerp(0.04, 0.68, p);

      var f = buildBodyFrame({
        pelvis: [0, 0.50, -0.16],
        pitch: pitch,
        spineFlex: flex,
        headPitch: flat ? 0.35 : 0.28
      });
      var j = f.joints;

      // Kneeling: knees on mat at z = -0.10, ankles behind at z = -0.50
      j.lKnee = [0.12, 0.07, -0.12];
      j.rKnee = [-0.12, 0.07, -0.12];
      j.lAnkle = [0.12, 0.06, -0.52];
      j.rAnkle = [-0.12, 0.06, -0.52];
      j.lToe = [0.12, 0.02, -0.62];
      j.rToe = [-0.12, 0.02, -0.62];
      j.lFoot = lerp3(j.lAnkle, j.lToe, 0.5);
      j.rFoot = lerp3(j.rAnkle, j.rToe, 0.5);

      var handDrop = armPull ? lerp(0, -0.26, p) : 0;
      var lHand = add(j.head, [0.11, -0.02 + handDrop, 0.08 + (armPull ? 0.10 * p : 0)]);
      var rHand = add(j.head, [-0.11, -0.02 + handDrop, 0.08 + (armPull ? 0.10 * p : 0)]);
      applyArms(j, lHand, rHand, [0.3, -0.3, 0.9], [-0.3, -0.3, 0.9]);

      var pulleyPos = [0, 1.92, -0.38];
      var ropeCenter = lerp3(j.lHand, j.rHand, 0.5);
      return {
        joints: j,
        props: {
          mat: { pos: [0, 0, -0.28], yaw: 0, length: 1.1, width: 0.65 },
          cableTower: { type: "high", pos: [0, 0, -0.45], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: ropeCenter, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: flat ? ["waist", "pelvis"] : (armPull ? ["lHand", "rHand", "lElbow"] : []),
        cameraTarget: [0, 0.72, -0.14]
      };
    },

    // 13. 慢控登山跑
    "mountain-climber": function (t, variant, fault) {
      var p = easeCycle(t);
      var bounce = fault === "hip_bounce";
      var sag = fault === "hip_sag";

      var pelvisY = sag ? 0.34 : (bounce ? lerp(0.55, 0.76, p) : 0.56);
      var pitch = sag ? 1.56 : (bounce ? lerp(1.26, 0.98, p) : 1.26);
      var flex = sag ? -0.22 : (bounce ? lerp(0.02, 0.22, p) : 0.04);

      var f = buildBodyFrame({
        pelvis: [0, pelvisY, -0.18],
        pitch: pitch,
        spineFlex: flex,
        headPitch: -0.22,
        shrugL: sag ? 0.05 : 0,
        shrugR: sag ? 0.05 : 0
      });
      var j = f.joints;

      // Hands planted under shoulders on mat
      var lHand = [0.18, 0.04, j.lShoulder[2] + 0.02];
      var rHand = [-0.18, 0.04, j.rShoulder[2] + 0.02];
      applyArms(j, lHand, rHand, [0.2, 0.1, -0.9], [-0.2, 0.1, -0.9]);

      var lFootStart = [0.13, 0, -0.94];
      var lFootEnd = [0.13, 0.26, -0.34];
      var lFoot = lerp3(lFootStart, lFootEnd, p);
      var rFoot = [-0.13, 0, -0.94];
      applyLegs(
        j, lFoot, rFoot,
        [0, 0, 1], [0, 0, 1],
        [0.10, 0.95, 0.25], [-0.10, 0.95, 0.25]
      );

      return {
        joints: j,
        props: { mat: { pos: [0, 0, -0.24], yaw: 0, length: 1.75, width: 0.68 } },
        cables: [],
        faultJoints: bounce ? ["pelvis"] : (sag ? ["waist", "lShoulder", "rShoulder"] : []),
        cameraTarget: [0, 0.45, -0.16]
      };
    },

    // 14. 上斜哑铃推举
    "incline-db-press": function (t, variant, fault) {
      var p = easeCycle(t); // 0 = top locked, 1 = lowered to upper chest
      var flare = fault === "elbow_flare";
      var arch = fault === "arch_back";

      // 30 deg incline bench -> torso pitch approx -0.98 rad
      var f = buildBodyFrame({
        pelvis: [0, 0.46, 0.06],
        pitch: -0.96,
        spineFlex: arch ? lerp(-0.08, -0.32, p) : 0.02,
        headPitch: 0.38
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0, 0.44], [-0.16, 0, 0.44],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.16, 0.35, 0.92], [-0.16, 0.35, 0.92]
      );

      var shMid = lerp3(j.lShoulder, j.rShoulder, 0.5);
      var topY = shMid[1] + 0.46;
      var botY = shMid[1] + 0.14;
      var hy = lerp(topY, botY, p);
      var hx = lerp(0.14, flare ? 0.33 : 0.25, p);
      var hz = lerp(shMid[2] + 0.14, shMid[2] + (flare ? 0.06 : 0.13), p);

      var lHand = [hx, hy, hz];
      var rHand = [-hx, hy, hz];
      var poleZ = flare ? 0.12 : -0.35;
      applyArms(j, lHand, rHand, [0.85, -0.35, poleZ], [-0.85, -0.35, poleZ]);

      return {
        joints: j,
        props: {
          bench: { type: "incline", pos: [0, 0, -0.18], yaw: 0, backrestAngle: 0.56 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, flare ? 0 : -0.25], false),
            makeDumbbellAt(j.rHand, [1, 0, flare ? 0 : 0.25], false)
          ]
        },
        cables: [],
        faultJoints: flare ? ["lElbow", "rElbow", "lShoulder"] : (arch ? ["waist"] : []),
        cameraTarget: [0, 0.68, 0.05]
      };
    },

    // 15. 坐姿哑铃肩推
    "seated-db-press": function (t, variant, fault) {
      var p = easeCycle(t); // 0 = ear-level ready, 1 = overhead press
      var arch = fault === "arch_back";
      var shrug = fault === "shrug";

      var f = buildBodyFrame({
        pelvis: [0, 0.46, 0.06],
        pitch: -0.16,
        spineFlex: arch ? lerp(-0.04, -0.32, p) : 0,
        headPitch: 0.08,
        shrugL: shrug ? lerp(0.01, 0.065, p) : 0,
        shrugR: shrug ? lerp(0.01, 0.065, p) : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.16, 0, 0.42], [-0.16, 0, 0.42],
        [0.06, 0, 1], [-0.06, 0, 1],
        [0.16, 0.35, 0.92], [-0.16, 0.35, 0.92]
      );

      var shMid = lerp3(j.lShoulder, j.rShoulder, 0.5);
      var hy = lerp(shMid[1] + 0.11, shMid[1] + 0.48, p);
      var hx = lerp(0.28, 0.14, p);
      var hz = shMid[2] + 0.08;
      applyArms(j, [hx, hy, hz], [-hx, hy, hz], [0.8, -0.35, 0.3], [-0.8, -0.35, 0.3]);

      return {
        joints: j,
        props: {
          bench: { type: "upright", pos: [0, 0, -0.12], yaw: 0, backrestAngle: 1.36 },
          dumbbells: [
            makeDumbbellAt(j.lHand, [1, 0, -0.15], false),
            makeDumbbellAt(j.rHand, [1, 0, 0.15], false)
          ]
        },
        cables: [],
        faultJoints: arch ? ["waist", "chest"] : (shrug ? ["lShoulder", "rShoulder"] : []),
        cameraTarget: [0, 0.86, 0.06]
      };
    },

    // 16. 站姿哑铃侧平举
    "db-lateral-raise": function (t, variant, fault) {
      var p = easeCycle(t);
      var shrug = fault === "shrug";
      var swing = fault === "body_swing";

      var pitch = swing ? lerp(0.22, -0.18, p) : 0.06;
      var shRise = shrug ? lerp(0.01, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: pitch,
        headPitch: -pitch * 0.5,
        shrugL: shRise,
        shrugR: shRise
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var targetY = lerp(j.lShoulder[1] - 0.48, j.lShoulder[1] + (shrug ? 0.09 : -0.03), p);
      var targetX = lerp(0.24, 0.62, p);
      var targetZ = lerp(0.08, 0.18, p);
      applyArms(j, [targetX, targetY, targetZ], [-targetX, targetY, targetZ], [0.2, -0.1, -0.9], [-0.2, -0.1, -0.9]);

      return {
        joints: j,
        props: {
          dumbbells: [
            makeDumbbellAt(j.lHand, [0, 0, 1], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: shrug ? ["lShoulder", "rShoulder"] : (swing ? ["waist", "pelvis"] : []),
        cameraTarget: [0, 0.95, 0]
      };
    },

    // 17. 龙门架绳索下压
    "cable-tricep-pushdown": function (t, variant, fault) {
      var p = easeCycle(t);
      var drift = fault === "elbow_drift";
      var hunch = fault === "hunch_chest";

      var f = buildBodyFrame({
        pelvis: [0, 0.87, -0.10],
        pitch: hunch ? lerp(0.14, 0.42, p) : 0.12,
        spineFlex: hunch ? lerp(0.08, 0.30, p) : 0,
        headPitch: -0.08
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, -0.02], [-0.13, 0, -0.18],
        [0, 0, 1], [0, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var lElb = add(j.lShoulder, [0.02, -0.26, drift ? lerp(0.16, -0.06, p) : 0.04]);
      var rElb = add(j.rShoulder, [-0.02, -0.26, drift ? lerp(0.16, -0.06, p) : 0.04]);
      var lStart = add(lElb, [-0.06, 0.07, 0.21]);
      var rStart = add(rElb, [0.06, 0.07, 0.21]);
      var lEnd = add(lElb, [0.04, -0.23, 0.05]);
      var rEnd = add(rElb, [-0.04, -0.23, 0.05]);

      applyArms(j, lerp3(lStart, lEnd, p), lerp3(rStart, rEnd, p), [0.15, -0.2, -0.95], [-0.15, -0.2, -0.95]);
      // Lock upper arm when not drifting
      if (!drift) {
        j.lElbow = lElb;
        j.rElbow = rElb;
      }

      var pulleyPos = [0, 1.92, 0.44];
      var ropeCenter = lerp3(j.lHand, j.rHand, 0.5);
      return {
        joints: j,
        props: {
          cableTower: { type: "high", pos: [0, 0, 0.52], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: ropeCenter, handle: "rope", lHand: j.lHand, rHand: j.rHand }
        ],
        faultJoints: drift ? ["lElbow", "rElbow"] : (hunch ? ["chest", "waist"] : []),
        cameraTarget: [0, 0.96, 0.08]
      };
    },

    // 18. 俯身哑铃后踢
    "db-kickback": function (t, variant, fault) {
      var p = easeCycle(t);
      var swing = fault === "arm_swing";
      var round = fault === "rounded_back";

      var f = buildBodyFrame({
        pelvis: [0, 0.80, -0.10],
        pitch: round ? 0.95 : 0.78,
        spineFlex: round ? 0.36 : 0,
        headPitch: round ? 0.18 : -0.45
      });
      var j = f.joints;

      applyLegs(
        j, [0.14, 0, 0.02], [-0.14, 0, 0.02],
        [0, 0, 1], [0, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var elbY = swing ? lerp(j.lShoulder[1] - 0.22, j.lShoulder[1] - 0.02, p) : j.lShoulder[1] - 0.06;
      var elbZ = swing ? lerp(j.lShoulder[2] - 0.04, j.lShoulder[2] - 0.24, p) : j.lShoulder[2] - 0.22;
      j.lElbow = [j.lShoulder[0] + 0.03, elbY, elbZ];
      j.rElbow = [j.rShoulder[0] - 0.03, elbY, elbZ];

      var lRest = add(j.lElbow, [0, -0.23, 0.02]);
      var lKick = add(j.lElbow, [0, -0.02, -0.23]);
      var rRest = add(j.rElbow, [0, -0.23, 0.02]);
      var rKick = add(j.rElbow, [0, -0.02, -0.23]);
      j.lHand = lerp3(lRest, lKick, p);
      j.rHand = lerp3(rRest, rKick, p);

      return {
        joints: j,
        props: {
          dumbbells: [
            makeDumbbellAt(j.lHand, [0, 0, 1], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: swing ? ["lElbow", "rElbow"] : (round ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.80, -0.04]
      };
    },

    // 19. 哑铃相扑深蹲
    "sumo-squat": function (t, variant, fault) {
      var p = easeCycle(t);
      var valgus = fault === "knee_valgus";
      var collapse = fault === "forward_collapse";

      var py = lerp(0.84, 0.50, p);
      var pitch = collapse ? lerp(0.06, 0.68, p) : lerp(0.04, 0.22, p);
      var f = buildBodyFrame({
        pelvis: [0, py, lerp(0, -0.10, p)],
        pitch: pitch,
        spineFlex: collapse ? lerp(0, 0.28, p) : 0,
        headPitch: -pitch * 0.6
      });
      var j = f.joints;

      applyLegs(
        j, [0.34, 0, 0.02], [-0.34, 0, 0.02],
        [0.72, 0, 0.72], [-0.72, 0, 0.72],
        [valgus ? 0.06 : 0.55, 0.22, 0.80], [valgus ? -0.06 : -0.55, 0.22, 0.80]
      );

      var bellPos = [0, Math.max(0.18, j.pelvis[1] - 0.34), j.chest[2] + 0.14];
      applyArms(j, [bellPos[0] + 0.04, bellPos[1], bellPos[2]], [bellPos[0] - 0.04, bellPos[1], bellPos[2]], [0.3, 0, -0.6], [-0.3, 0, -0.6]);

      return {
        joints: j,
        props: {
          dumbbells: [{ pos: [bellPos[0], bellPos[1] - 0.06, bellPos[2]], axis: [0, 1, 0], radius: 0.064, width: 0.23, heavy: true }]
        },
        cables: [],
        faultJoints: valgus ? ["lKnee", "rKnee"] : (collapse ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.70, 0.02]
      };
    },

    // 20. 轻哑铃反向箭步蹲
    "reverse-lunge": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightBack = variant === "right";
      var sign = isRightBack ? 1 : -1; // +1 = left leg stays front, right steps back
      var valgus = fault === "knee_valgus";
      var collapse = fault === "forward_collapse";

      var py = lerp(0.87, 0.53, p);
      var pz = lerp(0, -0.06, p);
      var pitch = collapse ? lerp(0.04, 0.54, p) : lerp(0.04, 0.16, p);

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        headPitch: -pitch * 0.6
      });
      var j = f.joints;

      var frontFoot = [0.13 * sign, 0, 0.12];
      var backFootStart = [-0.13 * sign, 0, 0.12];
      var backFootEnd = [-0.13 * sign, 0, -0.62];
      var backFoot = lerp3(backFootStart, backFootEnd, p);

      var vOffset = valgus ? lerp(0, -0.22 * sign, p) : 0;
      if (sign > 0) {
        applyLegs(j, frontFoot, backFoot, [0, 0, 1], [0, 0, 1],
          [0.12 + vOffset, 0.25, 0.96], [-0.10, -0.2, 0.96], 0, lerp(0, 0.06, p));
      } else {
        applyLegs(j, backFoot, frontFoot, [0, 0, 1], [0, 0, 1],
          [0.10, -0.2, 0.96], [-0.12 + vOffset, 0.25, 0.96], lerp(0, 0.06, p), 0);
      }

      var lHand = [j.lShoulder[0] + 0.03, j.lShoulder[1] - 0.47, j.lShoulder[2] + 0.04];
      var rHand = [j.rShoulder[0] - 0.03, j.rShoulder[1] - 0.47, j.rShoulder[2] + 0.04];
      applyArms(j, lHand, rHand, [0.2, 0, -0.7], [-0.2, 0, -0.7]);

      return {
        joints: j,
        props: {
          dumbbells: [
            makeDumbbellAt(j.lHand, [0, 0, 1], false),
            makeDumbbellAt(j.rHand, [0, 0, 1], false)
          ]
        },
        cables: [],
        faultJoints: valgus ? [sign > 0 ? "lKnee" : "rKnee"] : (collapse ? ["chest", "waist"] : []),
        cameraTarget: [0, 0.72, -0.10]
      };
    },

    // 21. 龙门架站姿绳索后踢
    "cable-kickback": function (t, variant, fault) {
      var p = easeCycle(t);
      var isRightKick = variant === "right";
      var sign = isRightKick ? -1 : 1; // +1 = left leg kicks back (-Z)
      var arch = fault === "arch_back";
      var twistFault = fault === "pelvis_twist";

      var f = buildBodyFrame({
        pelvis: [0, 0.85, -0.12],
        pitch: 0.42,
        spineFlex: arch ? lerp(0, -0.35, p) : 0,
        yaw: twistFault ? lerp(0, 0.34 * sign, p) : 0,
        headPitch: -0.25
      });
      var j = f.joints;

      // Hands hold cable tower upright at z = +0.36
      applyArms(j, [0.16, 1.12, 0.34], [-0.16, 1.12, 0.34], [0.35, -0.25, -0.5], [-0.35, -0.25, -0.5]);

      var standFoot = [-0.13 * sign, 0, -0.08];
      var kickStart = [0.13 * sign, 0.03, -0.02];
      var kickEnd = [0.22 * sign, arch ? 0.56 : 0.40, arch ? -0.82 : -0.74];
      var kickFoot = lerp3(kickStart, kickEnd, p);

      if (sign > 0) {
        applyLegs(j, kickFoot, standFoot, [0.1, 0, 1], [0, 0, 1], [0.15, 0.1, 0.98], [-0.10, 0.15, 0.98]);
      } else {
        applyLegs(j, standFoot, kickFoot, [0, 0, 1], [-0.1, 0, 1], [0.10, 0.15, 0.98], [-0.15, 0.1, 0.98]);
      }

      var kickAnkle = sign > 0 ? j.lAnkle : j.rAnkle;
      var pulleyPos = [0, 0.14, 0.42];
      return {
        joints: j,
        props: {
          cableTower: { type: "low", pos: [0, 0, 0.44], pulleyPos: pulleyPos }
        },
        cables: [
          { from: pulleyPos, to: kickAnkle, handle: "strap" }
        ],
        faultJoints: arch ? ["waist", "pelvis"] : (twistFault ? ["pelvis"] : []),
        cameraTarget: [0, 0.72, 0]
      };
    },

    // 22. 单哑铃髋铰链摆荡
    "db-swing": function (t, variant, fault) {
      var p = easeCycle(t); // 0 = back hinge bottom, 1 = crisp standing chest-high swing
      var armLift = fault === "arm_lift";
      var round = fault === "rounded_back";

      var py = lerp(0.75, 0.87, p);
      var pz = lerp(-0.18, 0.02, p);
      var pitch = lerp(round ? 1.15 : 0.98, armLift ? 0.34 : 0.04, p);
      var flex = round ? lerp(0.38, 0.08, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, py, pz],
        pitch: pitch,
        spineFlex: flex,
        headPitch: -pitch * 0.55
      });
      var j = f.joints;

      applyLegs(
        j, [0.18, 0, 0.02], [-0.18, 0, 0.02],
        [0.18, 0, 1], [-0.18, 0, 1],
        [0.18, 0.2, 0.95], [-0.18, 0.2, 0.95]
      );

      var shMid = lerp3(j.lShoulder, j.rShoulder, 0.5);
      var bellBack = [0, 0.45, -0.22];
      var bellFront = armLift
        ? [0, shMid[1] + 0.16, shMid[2] + 0.35]
        : [0, shMid[1] - 0.04, shMid[2] + 0.49];
      var bellPos = lerp3(bellBack, bellFront, p);
      applyArms(j, [bellPos[0] + 0.05, bellPos[1], bellPos[2]], [bellPos[0] - 0.05, bellPos[1], bellPos[2]], [0.25, -0.35, -0.5], [-0.25, -0.35, -0.5]);

      return {
        joints: j,
        props: {
          dumbbells: [{ pos: [bellPos[0], bellPos[1] - 0.06, bellPos[2]], axis: f.upper.up, radius: 0.062, width: 0.22, heavy: true }]
        },
        cables: [],
        faultJoints: armLift ? ["lShoulder", "rShoulder", "lElbow"] : (round ? ["waist", "chest"] : []),
        cameraTarget: [0, 0.78, 0.04]
      };
    },

    // 23. 单侧哑铃负重保持
    "suitcase-hold": function (t, variant, fault) {
      var p = Math.sin(t * Math.PI * 2) * 0.5 + 0.5;
      var isRightHold = variant === "right";
      var sign = isRightHold ? -1 : 1; // +1 = left hand holds heavy dumbbell
      var sideLean = fault === "side_lean";
      var shrugFault = fault === "shrug";

      var roll = sideLean ? lerp(0.14, 0.24, p) * sign : 0;
      var shrugVal = shrugFault ? lerp(0.03, 0.075, p) : 0;

      var f = buildBodyFrame({
        pelvis: [0, 0.87, 0],
        pitch: 0.02,
        roll: roll,
        shrugL: sign > 0 ? shrugVal : 0,
        shrugR: sign < 0 ? shrugVal : 0
      });
      var j = f.joints;

      applyLegs(
        j, [0.13, 0, 0.02], [-0.13, 0, 0.02],
        [0.05, 0, 1], [-0.05, 0, 1],
        [0.10, 0.15, 0.98], [-0.10, 0.15, 0.98]
      );

      var lFree = [j.lShoulder[0] + 0.05, j.lShoulder[1] - 0.48, j.lShoulder[2] + 0.02];
      var rFree = [j.rShoulder[0] - 0.05, j.rShoulder[1] - 0.48, j.rShoulder[2] + 0.02];
      var holdOffset = shrugFault ? 0.09 : 0;

      var lHand = sign > 0 ? [j.lShoulder[0] + 0.08, j.lShoulder[1] - 0.49 + holdOffset, j.lShoulder[2] + 0.02] : lFree;
      var rHand = sign < 0 ? [j.rShoulder[0] - 0.08, j.rShoulder[1] - 0.49 + holdOffset, j.rShoulder[2] + 0.02] : rFree;
      applyArms(j, lHand, rHand, [0.25, 0, -0.7], [-0.25, 0, -0.7]);

      var bellHand = sign > 0 ? j.lHand : j.rHand;
      return {
        joints: j,
        props: {
          dumbbells: [makeDumbbellAt(bellHand, [0, 0, 1], true)]
        },
        cables: [],
        faultJoints: sideLean ? ["waist", "lShoulder", "rShoulder"] : (shrugFault ? [sign > 0 ? "lShoulder" : "rShoulder"] : []),
        cameraTarget: [0, 0.88, 0]
      };
    }
  };

  function getPose(exerciseId, t, variant, fault) {
    var gen = GENERATORS[exerciseId] || GENERATORS["goblet-squat"];
    return gen(clamp(t || 0, 0, 1), variant || "left", fault || "standard");
  }

  return {
    SEG: SEG,
    getPose: getPose,
    easeCycle: easeCycle
  };
})();
