/* Five-Day Small-Gym Female Fat-Loss & Sculpting Plan Data
 * Target profile: Female, 158 cm, 105 斤 (52.5 kg) -> 90 斤 (45 kg)
 */
window.WORKOUT_DATA = (function () {
  "use strict";

  var DAYS = [
    {
      id: "mon",
      label: "周一",
      shortFocus: "臀腿塑形 A",
      warmup: "5 分钟髋关节绕环 + 踝背屈激活 + 10 个徒手半蹲",
      cardio: "力量后跑步机爬坡快走 20 分钟（坡度 8–10%，速度 4.5–5.0 km/h，心率约 130–145 bpm）",
      exercises: [
        {
          id: "goblet-squat",
          num: "01",
          name: "哑铃高脚杯深蹲",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "单只 6–8 kg",
          equipment: "单只哑铃 · 臀大肌与股四头肌",
          apparatus: "db_single",
          defaultView: { yaw: 0.65, pitch: 0.28, zoom: 1.05 },
          muscles: ["glutes", "quads"],
          muscleNote: "珊瑚色高亮大腿前侧股四头肌与臀大肌，蹲至大腿接近平行地面时发力最集中。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "胸前抱铃站稳",
              desc: "双手托住一只哑铃的一端竖贴上胸前，双脚比肩略宽、脚尖微外展约 15°。",
              breath: "自然吸气收紧核心",
              bullets: [
                "哑铃贴近锁骨下方，双肘自然朝下，不要外架耸肩。",
                "重心均匀踩在全脚掌，脚趾轻抓地面。"
              ],
              callouts: [
                { joint: "lHand", text: "双手托铃贴胸", dx: 92, dy: -36 },
                { joint: "lKnee", text: "脚尖微外展 15°", dx: 84, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "屈髋屈膝下蹲",
              desc: "臀部像坐向后方矮凳一样先向后移动，随后同步弯曲双膝有控制地下降。",
              breath: "下蹲过程缓慢吸气",
              bullets: [
                "膝盖始终顺着第二、三脚趾方向走，保持与脚尖对齐。",
                "胸部保持抬起，脊椎保持中立一条斜线。"
              ],
              callouts: [
                { joint: "pelvis", text: "臀部向后下方坐", dx: -110, dy: -28 },
                { joint: "rKnee", text: "膝盖对准脚尖", dx: 96, dy: 12 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "底部稳控 1 秒",
              desc: "蹲至大腿接近水平或上身能保持挺直的最深位置，短暂停住避免底部弹震。",
              breath: "底部屏住半秒稳定",
              bullets: [
                "肘尖落在双膝内侧附近但不要顶在膝盖上借力。",
                "若感觉脚跟抬起或腰部下弯，可垫薄杠铃片在脚跟下。"
              ],
              callouts: [
                { joint: "chest", text: "挺胸勿向前塌", dx: 100, dy: -42 },
                { joint: "lAnkle", text: "脚跟压实地面", dx: -96, dy: 20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "踩地蹬伸起身",
              desc: "全脚掌发力推开地面，肩部与臀部同步上升，站直时轻夹臀部但不过度顶髋。",
              breath: "起身过半后呼气",
              bullets: [
                "避免先抬屁股再用腰硬拽起来。",
                "顶端保持膝盖微屈锁稳，立刻衔接下一次控制下放。"
              ],
              callouts: [
                { joint: "pelvis", text: "臀腿协同发力起身", dx: -115, dy: -16 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_valgus",
              label: "膝盖内扣",
              desc: "下蹲或起身瞬间双膝向内夹拢，易导致膝关节内侧压力过大。",
              fix: "主动把膝盖向外轻推对齐脚尖，必要时减轻到 4–6 kg 并放慢下蹲速度。"
            },
            {
              id: "rounded_back",
              label: "弓背前倒",
              desc: "重心过度前倾、胸椎塌陷，哑铃离胸口越来越远。",
              fix: "先收紧腹部再下蹲，视线看向前下方 2 米处，蹲到自身柔韧允许的深度即可。"
            }
          ],
          gymTip: "小型健身房选 6–8 kg 六角哑铃最顺手；若 4 组 12 次都能轻松完成且底部稳如磐石，下次可升至 8–10 kg。",
          safetyNote: "下蹲过程中如脚踝偏紧、脚跟离地，可在脚跟垫 1.25 kg 小杠铃片或瑜伽垫卷边；膝盖有刺痛即刻停止。"
        },
        {
          id: "db-rdl",
          num: "02",
          name: "哑铃罗马尼亚硬拉",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "每手 4–6 kg",
          equipment: "双只哑铃 · 臀大肌与腘绳肌",
          apparatus: "db_pair",
          defaultView: { yaw: 1.32, pitch: 0.24, zoom: 1.05 },
          muscles: ["glutes", "hamstrings"],
          muscleNote: "珊瑚色高亮臀部与大腿后侧腘绳肌，是塑造臀腿交界线、消除大腿前侧代偿的核心动作。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "贴腿持铃直立",
              desc: "双脚与髋同宽站立，双手正握哑铃轻贴大腿前侧，肩胛轻向后下收稳。",
              breath: "自然吸气稳定躯干",
              bullets: [
                "膝盖保持微屈约 15°，整组动作膝关节角度几乎不再增大。",
                "哑铃贴近裤缝前侧，不要往前甩。"
              ],
              callouts: [
                { joint: "chest", text: "沉肩挺胸收核心", dx: 95, dy: -36 },
                { joint: "lHand", text: "哑铃紧贴大腿前侧", dx: 92, dy: 16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "推臀向后折叠",
              desc: "想象身后有一扇半开的门，用臀部缓慢向后顶开，哑铃顺着小腿前侧滑下。",
              breath: "下放全程均匀吸气",
              bullets: [
                "小腿几乎保持垂直地面，动作核心来自髋部向后折叠。",
                "哑铃下放至膝盖下方约半掌位置即可，无需强行触地。"
              ],
              callouts: [
                { joint: "pelvis", text: "臀部持续向后平移", dx: -115, dy: -26 },
                { joint: "lAnkle", text: "小腿尽量保持垂直", dx: -95, dy: 22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "后侧拉伸停稳",
              desc: "感到大腿后侧与臀下沿有明显拉伸感时停住 1 秒，保持背部平直不拱腰。",
              breath: "拉伸底端保持半秒",
              bullets: [
                "下巴微收，视线随上身俯倾看斜下方地板，颈椎与胸椎成直线。",
                "背部一旦开始微弯，立刻停止继续下放。"
              ],
              callouts: [
                { joint: "waist", text: "腰背始终保持平直", dx: -102, dy: -38 },
                { joint: "rKnee", text: "微屈膝感受后链拉伸", dx: 94, dy: 24 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "臀部向前推回",
              desc: "注意力放在把臀部向前推回站立位，而不是用上背硬抬，站直时夹紧臀部。",
              breath: "推回起身时呼气",
              bullets: [
                "哑铃依然贴着双腿上移，仿佛在刮腿毛。",
                "站直后肋骨收回骨盆上方，切勿向后顶腰。"
              ],
              callouts: [
                { joint: "pelvis", text: "髋部前推夹臀还原", dx: -110, dy: -18 }
              ]
            }
          ],
          faults: [
            {
              id: "rounded_back",
              label: "低头弓背",
              desc: "为追求哑铃摸到脚面而弯曲腰椎、含胸低头，压力全转移到下腰。",
              fix: "在腰背还绝对平直的深度（通常过膝盖 5–10 cm）就停住，感受大腿后侧拉紧即到位。"
            },
            {
              id: "too_much_knee",
              label: "屈膝过多",
              desc: "下放时膝盖大幅前顶变成深蹲，大腿前侧抢走了臀后侧的刺激。",
              fix: "先轻练靠墙顶臀：脚跟离墙半脚掌，俯身时用臀部轻轻碰墙再起身。"
            }
          ],
          gymTip: "女生初期用一对 4–6 kg 哑铃找准后链拉伸感即可；熟练后这一项很适合逐步加重到每手 8–10 kg。",
          safetyNote: "如果下背出现酸胀甚至刺痛，说明核心漏气或哑铃离腿太远；立刻减重并照镜子看侧面脊柱是否平直。"
        },
        {
          id: "bulgarian-split-squat",
          num: "03",
          name: "训练凳保加利亚分腿蹲",
          setsReps: "3 × 10/侧",
          restSec: 60,
          weight: "自重或每手 2–4 kg",
          equipment: "平凳 + 轻哑铃 · 臀肌与股四头肌",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.92, pitch: 0.25, zoom: 1.04 },
          muscles: ["glutes", "quads"],
          muscleNote: "珊瑚色高亮前支撑腿臀部与大腿前侧，轻微前倾躯干能更集中雕塑蜜桃臀线条。",
          variants: [
            { id: "left", label: "左腿在前" },
            { id: "right", label: "右腿在前" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "后脚背搭稳平凳",
              desc: "背对平凳站立，前脚向前迈约一大步，后脚脚背轻搭在训练凳边缘，双手垂握轻哑铃。",
              breath: "自然吸气找准平衡",
              bullets: [
                "左右脚保持各自一条轨道（与髋同宽），不要踩在一条直线上以免左右晃。",
                "重心 80% 留在前脚全脚掌，后脚只做平衡辅助。"
              ],
              callouts: [
                { joint: "lFoot", text: "两脚保持髋宽间距", dx: 96, dy: 24 },
                { joint: "rFoot", text: "后脚背轻搭凳面", dx: -102, dy: 14 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "重心下沉兼微前倾",
              desc: "躯干保持约 15° 微前倾，缓慢屈曲前膝与髋部，让后侧膝盖朝向地面直直落下。",
              breath: "下蹲过程吸气",
              bullets: [
                "想象臀部顺着斜后方坐下，而不是直直往前顶前膝。",
                "保持骨盆水平，不要向悬空一侧歪斜。"
              ],
              callouts: [
                { joint: "chest", text: "微前倾约 15° 更练臀", dx: 100, dy: -36 },
                { joint: "rKnee", text: "后膝垂直向下靠近地面", dx: -105, dy: 22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "前大腿接近水平",
              desc: "下蹲至前大腿接近平行地面、后膝离地约一拳处停稳，感受前侧臀大肌深度拉长。",
              breath: "底端短暂停顿",
              bullets: [
                "前膝指向第二、三脚趾方向，切勿向内撇。",
                "前脚跟紧压地面，不要踮脚尖。"
              ],
              callouts: [
                { joint: "lKnee", text: "前膝稳对脚尖方向", dx: 95, dy: 12 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "前脚跟推地站起",
              desc: "用前侧臀腿发力踩实地面推起身体，回到高位后前膝保持微屈不完全锁死，换侧前做完同侧。",
              breath: "蹬起时呼气",
              bullets: [
                "后脚不要主动往下蹬凳面借力。",
                "做完一侧 10 次休息 20 秒再做另一侧。"
              ],
              callouts: [
                { joint: "pelvis", text: "前脚臀腿主导蹬伸", dx: -108, dy: -20 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_valgus",
              label: "前膝内扣",
              desc: "下蹲与推起时前腿膝盖向内倒，外侧臀中肌没有撑住骨盆稳定。",
              fix: "先用自重扶墙练 2 组，把注意力放在前脚外侧踩稳、前膝对齐脚尖。"
            },
            {
              id: "lean_back",
              label: "过度后仰",
              desc: "上身直立甚至后仰，后侧大腿前侧被拉扯极紧，且前腿大腿前侧酸痛过重。",
              fix: "把上身整体略微前倾，让躯干与前小腿大致平行，压力就会立刻回到臀部。"
            }
          ],
          gymTip: "如果小型健身房的平凳偏高（超过膝盖），可在前脚下垫一块厚踏板或先练徒手动作把步距调准。",
          safetyNote: "单腿动作对平衡要求高，新手前两周可不拿哑铃，一手轻扶深蹲架柱子找发力感，再过渡到双哑铃。"
        },
        {
          id: "bench-hip-thrust",
          num: "04",
          name: "凳上负重臀桥",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "髋放 6–10 kg 哑铃",
          equipment: "平凳 + 单只哑铃 · 臀大肌",
          apparatus: "bench_flat",
          defaultView: { yaw: 1.38, pitch: 0.22, zoom: 1.02 },
          muscles: ["glutes"],
          muscleNote: "珊瑚色高亮臀大肌区域，顶部停顿 1 秒能最大化激活臀峰而不粗腿。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "肩胛下沿靠稳平凳",
              desc: "背靠平凳坐地，将肩胛骨下沿（内衣扣位置）卡在凳边，双脚踩地与髋同宽，哑铃横放髋折痕处。",
              breath: "吸气收肋骨准备",
              bullets: [
                "双手扶稳哑铃两端，可用小毛巾垫在髋骨上缓冲。",
                "调整双脚前后距离，确保臀部顶起时小腿恰好垂直地面。"
              ],
              callouts: [
                { joint: "chest", text: "肩胛下沿卡稳凳沿", dx: -102, dy: -38 },
                { joint: "pelvis", text: "哑铃横放在髋部折痕", dx: 98, dy: -22 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "脚跟推地夹臀上顶",
              desc: "下巴微收看向正前方，双脚踩稳发力，以肩胛为支点把髋部垂直向上推起。",
              breath: "上顶发力时呼气",
              bullets: [
                "核心绷紧保持骨盆轻微后倾，让肋骨和骨盆像一整块平板抬起。",
                "双膝方向朝前，勿内扣也勿过度外翻。"
              ],
              callouts: [
                { joint: "head", text: "收下巴看前方不仰头", dx: -95, dy: -36 },
                { joint: "pelvis", text: "脚跟发力垂直上顶", dx: 96, dy: -16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "水平线顶峰夹紧",
              desc: "当肩膀、髋部和膝盖连成一条水平直线时，全力夹紧臀部停顿 1–2 秒。",
              breath: "顶峰短促呼气收紧",
              bullets: [
                "小腿此时应与地面接近 90° 垂直。",
                "感觉酸胀集中在臀部中上部，而不是腰窝或大腿前侧。"
              ],
              callouts: [
                { joint: "pelvis", text: "肩髋膝呈水平直线", dx: 100, dy: -26 },
                { joint: "lAnkle", text: "小腿垂直地面 90°", dx: 96, dy: 24 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "躯干整块铰链下放",
              desc: "保持收下巴与微收肋骨，上背与髋部作为一个整体缓慢放低到离地约一拳再起。",
              breath: "下放过程吸气控制",
              bullets: [
                "底部不要完全松懈坐死在地面，保持臀肌持续张力。",
                "全过程不要用仰头来带动腰部拱起。"
              ],
              callouts: [
                { joint: "waist", text: "肋骨下压勿顶腰", dx: -102, dy: -18 }
              ]
            }
          ],
          faults: [
            {
              id: "lumbar_hyper",
              label: "顶腰代偿",
              desc: "为了追求顶得更高而拼命挺起下腰，结果练完臀不酸反而腰疼。",
              fix: "只推到躯干与大腿呈水平直线即止，全程盯住前方保持骨盆微后倾。"
            },
            {
              id: "chin_up",
              label: "下巴扬起",
              desc: "顶起时顺势把头往后仰看天花板，容易引发肋骨外翻和腰部过伸。",
              fix: "想象下巴夹着一只小橘子，眼睛平视前方镜面或墙壁。"
            }
          ],
          gymTip: "确认健身房的平凳在推起时不会向后滑动，最好把凳背抵在墙边或史密斯架底座前再做。",
          safetyNote: "如果放 10 kg 哑铃觉得硌骨盆，务必垫一张折起来的瑜伽垫或护垫；感到腰椎刺痛立刻降低顶起高度。"
        }
      ]
    },
    {
      id: "tue",
      label: "周二",
      shortFocus: "美背细臂 · 改善圆肩",
      warmup: "5 分钟肩袖内外旋 + 弹力带过顶绕肩 + 胸小肌拉伸",
      cardio: "力量后椭圆机中等阻力稳态 20 分钟（保持微喘可对话节奏，注意不耸肩扶把）",
      exercises: [
        {
          id: "lat-pulldown",
          num: "01",
          name: "坐姿高位下拉",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "15–20 kg 插片",
          equipment: "高位下拉架 · 背阔肌",
          apparatus: "cable_lat",
          defaultView: { yaw: 0.68, pitch: 0.24, zoom: 0.96 },
          muscles: ["back"],
          muscleNote: "珊瑚色高亮背部外侧背阔肌，打造干净显腰细的倒三角背部与紧致内衣线。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "膝垫卡稳宽握横杆",
              desc: "调低腿部海绵压垫紧贴大腿上方，双手比肩略宽正握横杆坐稳，躯干微后倾约 10°。",
              breath: "吸气微沉肩胛骨",
              bullets: [
                "先将双肩轻轻向下沉离开耳朵，不要挂着耸肩开始。",
                "双手握杆对称，拇指可随四指环握或半握减轻前臂代偿。"
              ],
              callouts: [
                { joint: "lShoulder", text: "先沉肩再准备拉杆", dx: 102, dy: -36 },
                { joint: "lKnee", text: "海绵压垫卡稳大腿", dx: 92, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "手肘垂直向下带动",
              desc: "把注意力放在双肘同时朝腰侧向下压，带出横杆流畅拉向锁骨上方。",
              breath: "下拉发力时呼气",
              bullets: [
                "手掌只当挂钩，想象用腋下后侧和两侧背部发力压肘。",
                "横杆路径几乎垂直下落，不要猛地往后仰身靠体重拉。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘部朝两侧垂直下压", dx: 106, dy: -12 },
                { joint: "chest", text: "横杆拉向上胸锁骨处", dx: -102, dy: -26 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "锁骨上方挤压停顿",
              desc: "横杆停在锁骨上方约一指处，感受背部外侧与中下斜方肌收紧，停留半秒。",
              breath: "底端短暂呼气夹背",
              bullets: [
                "下拉到下巴至锁骨之间即可，拉到肚子只会让手腕内扣代偿。",
                "胸口保持微挺，肩头不要向前扣。"
              ],
              callouts: [
                { joint: "chest", text: "背阔肌收紧停留半秒", dx: 96, dy: -18 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制回放充分伸展",
              desc: "用背部顶住重量缓慢放回横杆，直到双臂在头顶自然伸直并感到腋下背部微微拉开。",
              breath: "放回横杆时吸气",
              bullets: [
                "回放速度保持 2 秒左右，不要被插片直接拽回去。",
                "全程耳朵与肩膀保持明显距离。"
              ],
              callouts: [
                { joint: "rShoulder", text: "全程远离耳朵不耸肩", dx: -112, dy: -32 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩代偿",
              desc: "下拉时斜方肌上束紧绷抬起、脖子变短，练完脖子比背还酸。",
              fix: "减一格插片到 15 kg，每次拉之前默念「沉肩、肘找肋骨」，拉到锁骨即停。"
            },
            {
              id: "lean_back",
              label: "过度后仰",
              desc: "身体大幅向后躺成 45° 像划船一样借惯性拉下横杆。",
              fix: "大腿被压垫卡稳后，保持上身只微后倾 10–15° 不再继续摆动。"
            }
          ],
          gymTip: "小型健身房龙门架配有长下拉杆与 D 型手柄；如果小臂容易先酸，可以换成略窄的对握把先找背阔肌感觉。",
          safetyNote: "只做颈前下拉至锁骨处，切勿做颈后下拉以免挤压肩关节前囊与颈椎。"
        },
        {
          id: "seated-cable-row",
          num: "02",
          name: "坐姿绳索划船",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "15–20 kg 插片",
          equipment: "低位绳索划船 · 中背菱形肌",
          apparatus: "cable_row",
          defaultView: { yaw: 1.05, pitch: 0.24, zoom: 0.96 },
          muscles: ["back"],
          muscleNote: "珊瑚色高亮肩胛间中背部，有效拉回圆肩驼背，让体态更挺拔。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "蹬稳踏板立直腰背",
              desc: "双脚稳踩踏板、膝盖保留微屈，双手握紧 V 型把或双 D 把，坐骨坐正使躯干竖直。",
              breath: "自然吸气立直脊柱",
              bullets: [
                "肩膀自然向前伸展一点点，让中背先打开但腰部不能弓。",
                "保持腹部轻收，不要塌腰也不要驼背。"
              ],
              callouts: [
                { joint: "waist", text: "坐直脊柱收紧核心", dx: -102, dy: -32 },
                { joint: "lHand", text: "微屈膝掌心相对握把", dx: 98, dy: -10 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "先夹肩胛再拉向肚脐",
              desc: "先将两侧肩胛骨往后靠拢并下沉，同时顺势把双肘沿腰侧向后拉，把手拉向腹部脐上。",
              breath: "后拉时呼气",
              bullets: [
                "肘部紧贴身体两侧往后走，不要向外高高架起。",
                "把手拉向肚脐附近而非胸口上方，才能减少耸肩。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘贴身侧拉向腰后", dx: -106, dy: -20 },
                { joint: "chest", text: "肩胛向中间夹紧", dx: 96, dy: -36 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "挺胸夹背定格 1 秒",
              desc: "把手接近腹部时停住 1 秒，想象背部正中夹着一支笔，胸口自然展开。",
              breath: "峰值短暂呼气定格",
              bullets: [
                "肩膀继续下压，不要随手腕回勾而前耸。",
                "下巴保持中立不前伸。"
              ],
              callouts: [
                { joint: "chest", text: "背部夹紧停留 1 秒", dx: 98, dy: -22 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制前送打开肩胛",
              desc: "保持躯干竖直不前扑，缓慢伸肘并让肩胛骨自然向前打开还原，准备下一次拉动。",
              breath: "向前还原时吸气",
              bullets: [
                "手臂伸直但保持骨盆垂直，不要为把插片放到底而弯腰。",
                "如果插片敲到底了，稍微把脚或坐姿往后调一点。"
              ],
              callouts: [
                { joint: "waist", text: "还原时保持躯干直立", dx: -102, dy: -16 }
              ]
            }
          ],
          faults: [
            {
              id: "rounded_back",
              label: "圆背含胸",
              desc: "往前送回把手时整个后背弯成弓形，拉起时又耸肩，刺激不到中背。",
              fix: "每次前送只让肩胛往前滑，腰椎始终立得像一根笔直的筷子。"
            },
            {
              id: "swing_back",
              label: "后仰晃动",
              desc: "靠上半身大幅度前后摇摆甩动重量，下背比中背先累。",
              fix: "调轻插片到 12.5–15 kg，假装背后贴着一堵墙只能微幅挺胸。"
            }
          ],
          gymTip: "如果小型健身房没有独立划船机，把龙门架滑轮调到胸腹齐高，坐在地板或平凳上踩住架子底座一样能完美替代。",
          safetyNote: "启动时膝盖切勿完全锁直，保留约 15° 微屈能分担下背与腘绳肌的拉扯感。"
        },
        {
          id: "one-arm-db-row",
          num: "03",
          name: "单臂哑铃支撑划船",
          setsReps: "3 × 12/侧",
          restSec: 45,
          weight: "单只 4–6 kg",
          equipment: "平凳 + 单只哑铃 · 背部外侧",
          apparatus: "bench_flat",
          defaultView: { yaw: 0.92, pitch: 0.3, zoom: 1.04 },
          muscles: ["back"],
          muscleNote: "珊瑚色高亮单侧背阔肌与大圆肌，单侧轮流练能快速纠正左右背部不对称。",
          variants: [
            { id: "left", label: "左手划" },
            { id: "right", label: "右手划" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "稳扶凳面平直躯干",
              desc: "一手扶稳平凳前缘，另一手垂直握哑铃自然下垂；双脚踩地稳住髋部，背部与地面接近平行。",
              breath: "自然吸气稳住双肩",
              bullets: [
                "支撑手手肘微屈不要锁死，双肩与骨盆都保持正对地面。",
                "开始前检查平凳四脚平稳不打滑。"
              ],
              callouts: [
                { joint: "rHand", text: "支撑手垂直推稳凳面", dx: -102, dy: 12 },
                { joint: "chest", text: "双肩保持同一水平面", dx: 96, dy: -34 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "沿弧线拉向腰胯旁",
              desc: "保持手腕中立，以肘部向斜后上方拉起哑铃，就像把哑铃放进口袋旁边，而不是直直拔向胸口。",
              breath: "拉起哑铃时呼气",
              bullets: [
                "想象用手肘去顶天花板偏后的方向，上臂紧贴体侧走。",
                "避免为了拉得更高而翻开这一侧的肩膀。"
              ],
              callouts: [
                { joint: "lElbow", text: "手肘贴体侧向腰后拉", dx: 100, dy: -26 },
                { joint: "lHand", text: "哑铃拉向腰胯侧边", dx: 92, dy: 16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "肘过背线短暂定格",
              desc: "当肘尖略高于背部平面、哑铃靠近腰侧时停顿 1 秒，感受单侧腋下后侧发紧。",
              breath: "顶点短促停顿",
              bullets: [
                "视线看向凳面前方地板，后颈与脊椎顺直。",
                "支撑侧腹部保持微收，阻止身体顺势扭动。"
              ],
              callouts: [
                { joint: "lShoulder", text: "勿借转体往上硬扛", dx: 98, dy: -38 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "有控制放回伸展位",
              desc: "沿原斜线慢慢放低哑铃至手臂自然垂直，允许肩胛在最低点轻微前移拉伸背阔肌。",
              breath: "缓慢下放时吸气",
              bullets: [
                "最低点不要塌陷整个肩膀掉下去，仍保持躯干水平张力。",
                "完成一侧 12 次后再换手，组间不拖延。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆始终朝向地面", dx: -108, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "torso_twist",
              label: "躯干旋转",
              desc: "拉起哑铃时整侧肩膀和胸口跟着朝天花板掀开，用扭腰代偿背部力量。",
              fix: "假设背上端着一杯水不能洒，把支撑脚往外踩稳一点，拉到腰侧就停。"
            },
            {
              id: "shrug",
              label: "耸肩提拉",
              desc: "只把哑铃直直往胸口上提，结果肘部外翻、斜方肌上束高度紧张。",
              fix: "改变拉动轨迹，让哑铃沿着斜线划向「裤兜」而不是「腋窝」。"
            }
          ],
          gymTip: "如果健身房的哑铃架正好在平凳旁，也可站在哑铃架前、一手扶架上缘做站姿支撑划船，稳定度同样很好。",
          safetyNote: "支撑手腕如有不适，可把手指握成拳抵住凳面，或改用可调平凳调高一格做成上斜支撑，减轻下背压力。"
        },
        {
          id: "cable-face-pull",
          num: "04",
          name: "绳索面拉",
          setsReps: "3 × 15",
          restSec: 45,
          weight: "7.5–12.5 kg",
          equipment: "高位/眉齐绳索 + 双头绳 · 三角肌后束",
          apparatus: "cable_mid",
          defaultView: { yaw: 0.72, pitch: 0.2, zoom: 0.98 },
          muscles: ["rear_delts", "back"],
          muscleNote: "珊瑚色高亮肩部后侧三角肌后束与上背，改善圆肩驼背与肩颈僵硬的王牌动作。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "正握双头绳拉直绳索",
              desc: "将龙门架滑轮调至眉眼高度，拇指朝向自己、掌心相对握住绳索两端，后退两步微前后弓步站稳。",
              breath: "自然吸气沉肩",
              bullets: [
                "前后脚错开站立更稳定，避免被绳索往前拉晃。",
                "双臂向前伸直时插片已悬空，保持起始张力。"
              ],
              callouts: [
                { joint: "lHand", text: "拇指朝后握稳双头绳", dx: 96, dy: -22 },
                { joint: "lFoot", text: "前后微弓步站稳", dx: 92, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "向额头两侧拉并外旋",
              desc: "将绳索朝眉心与额头方向平拉过来，同时把绳尾向两侧分开、手背顺势向后微旋。",
              breath: "向后拉动时呼气",
              bullets: [
                "想象拉到顶点时在耳朵旁比出一个「双手展示二头肌」的姿势。",
                "手肘保持与肩齐高或略低于肩，不要高过耳朵。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂抬平与肩齐高", dx: 102, dy: -16 },
                { joint: "head", text: "绳结拉向额头眉心前", dx: -102, dy: -36 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "耳侧外旋夹紧 1 秒",
              desc: "双手位于耳朵两侧、大臂外旋到最舒适处停顿 1 秒，感受肩后侧与肩胛骨中间酸紧。",
              breath: "顶峰呼气收紧肩后束",
              bullets: [
                "头保持在原地不动，不要伸脖子去迎绳索。",
                "肋骨保持下压，不要通过挺肚子完成动作。"
              ],
              callouts: [
                { joint: "rShoulder", text: "肩胛后缩不耸肩", dx: -106, dy: -18 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "缓慢送回保持恒定张力",
              desc: "沿水平轨迹缓慢伸直双臂还原，确保插片不撞底，感受肩后侧缓慢拉长。",
              breath: "前送还原时吸气",
              bullets: [
                "这个动作重在控制与精准激活，不需要拼大重量。",
                "全程保持肩膀离开耳朵。"
              ],
              callouts: [
                { joint: "waist", text: "躯干竖直不前后摆", dx: -102, dy: 12 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩含胸",
              desc: "拉的时候手肘掉得太低或太高，双肩顺势抬起靠近耳朵，上斜方肌发酸。",
              fix: "把重量调轻一档，先将胸口微微挺开再平拉向眉心，保持手臂和地面平行。"
            },
            {
              id: "lean_back",
              label: "后仰借力",
              desc: "因为插片选太重，每次都要靠整个上身往后倒才能把绳索拽过来。",
              fix: "减轻 2.5–5 kg，前脚踩实、核心收紧，让上半身在整组里纹丝不动。"
            }
          ],
          gymTip: "女生在龙门架上常用 7.5–12.5 kg（很多双滑轮龙门架实际阻力是标重的一半），选能标准做满 15 次的重量效果最好。",
          safetyNote: "如果有弹响肩或肩峰撞击史，可把滑轮稍微降到锁骨高度，拉向外旋位更柔和安全。"
        },
        {
          id: "db-bicep-curl",
          num: "05",
          name: "哑铃交替弯举",
          setsReps: "3 × 12/侧",
          restSec: 45,
          weight: "每手 2–4 kg",
          equipment: "双只轻哑铃 · 肱二头肌",
          apparatus: "db_pair",
          defaultView: { yaw: 0.65, pitch: 0.22, zoom: 1.04 },
          muscles: ["biceps"],
          muscleNote: "珊瑚色高亮上臂前侧肱二头肌，配合周四肱三头肌训练让整条手臂紧致不显粗。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "自然垂臂大臂贴侧",
              desc: "双脚与髋同宽站直，双手各握轻哑铃自然垂于体侧，肘部轻贴身体两侧。",
              breath: "自然吸气站稳",
              bullets: [
                "掌心可先相对或略朝前，手腕保持平直不要向内折腕。",
                "收紧臀部与核心，稳住骨盆不晃动。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂固定在身体两侧", dx: 100, dy: -16 },
                { joint: "rHand", text: "手腕保持中立不折腕", dx: -98, dy: 14 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "小臂向上弯举旋腕",
              desc: "保持上臂位置不动，以肘为轴将前臂向上举起，在上升过程中顺势把掌心旋向肩前。",
              breath: "弯举上抬时呼气",
              bullets: [
                "左右手协调交替或同步缓慢弯举，切忌甩动。",
                "手肘只留在身体侧面微前一点点，不要大幅往前滑。"
              ],
              callouts: [
                { joint: "lHand", text: "小臂上举掌心旋朝肩", dx: 96, dy: -32 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "肩前下方收紧 1 秒",
              desc: "弯举至前臂与上臂夹紧但仍能明显感到二头肌发力的位置，停顿挤压 1 秒。",
              breath: "顶点短暂呼气收紧",
              bullets: [
                "不必把哑铃砸到肩膀上，否则顶端张力会卸掉。",
                "双肩保持下沉水平。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩膀不前扣不耸起", dx: 102, dy: -28 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢放 2 秒充分下放",
              desc: "沿着原路有控制地把哑铃慢慢放回大腿旁，直到手臂几乎伸直但保持微屈张力。",
              breath: "控制下放时吸气",
              bullets: [
                "不要让哑铃靠重力直接甩下来。",
                "下放时手腕依然保持平直顺着前臂。"
              ],
              callouts: [
                { joint: "waist", text: "核心收紧躯干零后仰", dx: -106, dy: 10 }
              ]
            }
          ],
          faults: [
            {
              id: "lean_back",
              label: "后仰甩铃",
              desc: "举起瞬间上身猛地往后仰并用腰部甩动哑铃，下背吃力而手臂没刺激。",
              fix: "后背靠墙站立做弯举测试，强制让肩胛贴墙、腰不离墙，把重量换到 2–3 kg。"
            },
            {
              id: "elbow_forward",
              label: "手肘前移",
              desc: "弯举过程中两个手肘大幅向前方抬起，把动作做成了三角肌前束代偿。",
              fix: "想象手肘内侧夹着两张纸片，举起时尽量不让肘部离开裤缝中线。"
            }
          ],
          gymTip: "女生不用担心练成粗手臂：减脂期配合 2–4 kg 轻重量多次数，只会让上臂前侧更紧实有线条。",
          safetyNote: "腕关节若在正握旋腕时容易酸痛，可把其中 1–2 组改为掌心全程相对的「锤式弯举」，手腕压力更小。"
        }
      ]
    },
    {
      id: "wed",
      label: "周三",
      shortFocus: "核心收紧 · 低冲击燃脂",
      warmup: "5 分钟猫牛式呼吸 + 仰卧胸椎旋转 + 腹式呼吸激活",
      cardio: "力量后 30–35 分钟爬坡快走或动感单车稳态有氧（周三主打腰腹核心收紧与全身燃脂）",
      exercises: [
        {
          id: "dead-bug",
          num: "01",
          name: "死虫式核心控制",
          setsReps: "4 × 12/侧",
          restSec: 45,
          weight: "自重 · 瑜伽垫",
          equipment: "瑜伽垫 · 深层核心与腹横肌",
          apparatus: "mat",
          defaultView: { yaw: 1.15, pitch: 0.38, zoom: 1.06 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮腹部深层核心，比仰卧起坐更保护腰椎、最有效收紧小肚子与改善骨盆前倾。",
          variants: [
            { id: "left", label: "左腿后伸" },
            { id: "right", label: "右腿后伸" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "仰卧压实下腰地面",
              desc: "仰卧在瑜伽垫上，双腿屈髋屈膝呈 90° 桌式抬起，双臂垂直举向天花板，把腰窝轻轻贴紧垫子。",
              breath: "先深呼气收肋骨贴腰",
              bullets: [
                "用手试一下腰后不应留出能钻过手掌的空隙。",
                "颈部放松贴垫，下巴微收。"
              ],
              callouts: [
                { joint: "waist", text: "下腰全程紧贴瑜伽垫", dx: -95, dy: 28 },
                { joint: "lKnee", text: "大小腿呈 90° 桌式", dx: 96, dy: -26 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "对侧手脚同步慢伸",
              desc: "一侧腿缓慢向前下方伸展（脚跟离地约 10–15 cm），同时对侧手臂缓慢向头顶后方延伸。",
              breath: "伸展手脚时慢吐气",
              bullets: [
                "动作越慢越有效，用核心紧紧拽住腰背不让它拱起来。",
                "另一侧不动的腿和手保持原位纹丝不动。"
              ],
              callouts: [
                { joint: "lFoot", text: "伸腿离地约一拳不触垫", dx: 98, dy: 14 },
                { joint: "rHand", text: "对侧臂慢落向耳旁", dx: -102, dy: -24 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "最远端稳控半秒",
              desc: "在手脚伸到最远、且腰背仍牢牢贴紧垫面的位置定格半秒，感受下腹深处绷紧发酸。",
              breath: "吐尽尾气锁住核心",
              bullets: [
                "一旦感到腰部要离垫拱起，说明伸得太低，稍微抬高脚的高度即可。",
                "肋骨不要随手臂后伸而向上顶起。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆稳住不随之晃动", dx: 94, dy: -26 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "吸气平稳收回 90°",
              desc: "保持控制将伸出的对侧手脚同时收回初始 90° 桌式，接着切换对侧或继续同侧训练。",
              breath: "收回还原时平稳吸气",
              bullets: [
                "膝盖收回停在大腿垂直地面的位置，不要抱进胸口借机偷懒。",
                "每边慢做 12 次即很有感觉。"
              ],
              callouts: [
                { joint: "chest", text: "胸肋下沉贴住垫面", dx: -100, dy: -28 }
              ]
            }
          ],
          faults: [
            {
              id: "arch_back",
              label: "下腰拱起",
              desc: "脚往下放一点点，腰部立刻向上拱出一道大缝，练完腰酸肚子没感觉。",
              fix: "把腿往斜上方 45° 伸而不是贴近地面伸，或者垫一块折起的小毛巾在尾椎下。"
            },
            {
              id: "drop_fast",
              label: "伸腿过快塌腰",
              desc: "像蹬自行车一样快速甩腿甩手，核心根本来不及参与稳定。",
              fix: "心里默数「3-2-1 伸出，1 停，3-2-1 收回」，慢下来立刻见效。"
            }
          ],
          gymTip: "在小型健身房铺一张瑜伽垫靠角落就能练；它是热身激活核心或减脂腰腹的黄金动作。",
          safetyNote: "如果颈部容易酸，可在头下垫薄毛巾，全过程双肩放松沉向垫子，不要抬起头来看脚。"
        },
        {
          id: "forearm-plank",
          num: "02",
          name: "瑜伽垫平板支撑",
          setsReps: "3 × 40秒",
          restSec: 45,
          weight: "自重 · 瑜伽垫",
          equipment: "瑜伽垫 · 核心整体稳定",
          apparatus: "mat",
          defaultView: { yaw: 1.25, pitch: 0.22, zoom: 1.06 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮深层核心、前侧腹肌与骨盆稳定肌群，提升全天体态收紧度。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "肘在肩下对齐撑地",
              desc: "前臂平行压在瑜伽垫上，手肘正位于肩膀正下方；双脚与髋同宽脚尖蹬地。",
              breath: "平稳呼吸不憋气",
              bullets: [
                "双手可轻握拳或十指交扣，小臂用力向下推垫子让肩胛稳定。",
                "视线落在两手之间的垫面上，保持后颈与脊柱成直线。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘关节对齐肩膀正下方", dx: -96, dy: 24 },
                { joint: "head", text: "视线看手前保持颈平直", dx: -95, dy: -34 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "收腹夹臀建立直线",
              desc: "抬起膝盖离地，主动轻夹臀部并微收尾骨（骨盆微后倾），让头、肩、髋、脚跟形成稳定直线。",
              breath: "均匀浅呼吸维持张力",
              bullets: [
                "主动把肚脐往脊柱方向吸进去，前臂往脚尖方向微拉、脚尖微往前蹬形成张力。",
                "保持双肩远离耳朵。"
              ],
              callouts: [
                { joint: "pelvis", text: "轻夹臀骨盆微后倾", dx: 96, dy: -28 },
                { joint: "waist", text: "腹壁向内收紧不坠腰", dx: 98, dy: 14 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "高质量保持 40 秒",
              desc: "保持肩胛饱满不塌陷、呼吸不停顿，持续维持高张力直到计时结束或姿势即将变形前 2 秒。",
              breath: "节奏呼吸每口 2–3 秒",
              bullets: [
                "一旦开始剧烈颤抖并出现塌腰，果断落膝休息，宁可做 25 秒标准版。",
                "不要把全身体重挂在肩膀关节上。"
              ],
              callouts: [
                { joint: "chest", text: "前臂推垫让上背饱满", dx: -102, dy: -28 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "双膝轻落回垫休息",
              desc: "先有控制地把双膝轻放回垫面再放松臀腰，避免猛然砸地，休息 45 秒继续下一组。",
              breath: "落地后深吸一口气放松",
              bullets: [
                "组间可坐回脚跟做 10 秒婴儿式拉伸腰背。",
                "每两周可尝试延长 5 秒或加做轻微前移。"
              ],
              callouts: [
                { joint: "lKnee", text: "结束时先落膝回垫", dx: 95, dy: 24 }
              ]
            }
          ],
          faults: [
            {
              id: "hip_sag",
              label: "塌腰下坠",
              desc: "腹部没力气后，髋部和肚子直直往地面掉下去，下腰弯成月牙，腰椎压力陡增。",
              fix: "时刻轻夹臀部并想着把尾骨藏起来，实在撑不住时先双膝落地改成跪姿平板。"
            },
            {
              id: "hip_pike",
              label: "撅臀过高",
              desc: "把屁股高高翘起成倒 V 形，虽然撑得久但核心张力完全丢了。",
              fix: "拍一张侧面图检查头、肩、髋、踝是否成一根直斜线，把屁股降回到视线直线上。"
            }
          ],
          gymTip: "如果 40 秒觉得吃力，拆成「做 25 秒、休息 15 秒、再做 15 秒」同样高效，比硬撑塌腰安全得多。",
          safetyNote: "手肘下垫一块双折瑜伽垫避免磕痛尺骨；经期腹痛不适或感到下腰酸痛时暂停这一组。"
        },
        {
          id: "cable-crunch",
          num: "03",
          name: "龙门架跪姿绳索卷腹",
          setsReps: "3 × 15",
          restSec: 45,
          weight: "10–15 kg",
          equipment: "高位绳索 + 瑜伽垫 · 腹直肌",
          apparatus: "cable_high",
          defaultView: { yaw: 1.05, pitch: 0.24, zoom: 0.96 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮腹部前侧腹直肌，通过屈曲胸椎精准雕出马甲线凹槽。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "跪垫握绳贴住太阳穴",
              desc: "在龙门架前铺折垫跪稳，滑轮升至最高，双手抓稳双头绳两端靠在太阳穴或耳旁两侧固定。",
              breath: "吸气微挺胸拉直绳索",
              bullets: [
                "臀部留在膝盖正上方，整组动作髋关节保持固定不后坐。",
                "双手臂锁住角度贴紧头部两侧，手臂不再单独拉扯。"
              ],
              callouts: [
                { joint: "lHand", text: "双手固定在太阳穴旁", dx: 98, dy: -32 },
                { joint: "pelvis", text: "臀部锁在膝盖正上方", dx: -105, dy: 12 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "含胸弯腰卷向肚脐",
              desc: "固定下肢和髋部，想像把肋骨下方一节节卷向耻骨和肚脐，带动胸口向下弯成 C 字形。",
              breath: "向下卷曲时大口呼气",
              bullets: [
                "重点是脊柱「卷曲（屈曲）」，而不是直背往前鞠躬。",
                "呼尽肺里空气会让腹肌收得更深。"
              ],
              callouts: [
                { joint: "chest", text: "肋骨向肚脐方向卷屈", dx: 102, dy: -16 },
                { joint: "waist", text: "脊柱卷成 C 字形发力", dx: -100, dy: -22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "底端挤压停留 1 秒",
              desc: "手肘靠近大腿前侧上方但无需硬碰，腹部卷到最紧处用力挤压停留 1 秒。",
              breath: "底端吐净气息夹紧",
              bullets: [
                "眼睛看向下腹部或膝盖中间，不要抬头。",
                "屁股依然直立在膝盖上方，没有往后坐在脚跟上。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘向大腿前侧靠拢", dx: 96, dy: 20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "逐节控制回直",
              desc: "腹肌顶住绳索拉力缓慢展开胸椎回到微直位，插片不落底继续下一次卷曲。",
              breath: "回直展开时吸气",
              bullets: [
                "回放时不要突然松掉腹压使腰往后反弓。",
                "保持手臂与头部的相对位置从始至终一致。"
              ],
              callouts: [
                { joint: "pelvis", text: "还原时髋角保持不变", dx: -106, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "flat_back_nod",
              label: "直背磕头",
              desc: "后背始终笔直像磕头一样靠髋部前后折动，练完髂腰肌和大腿根酸而腹部没反应。",
              fix: "先练着对着镜子把屁股夹紧固定住，只让胸口向肚脐靠近 20–30 cm 即可。"
            },
            {
              id: "arm_pull",
              label: "手臂硬拽",
              desc: "重量选太重，双手离开头部往下拼命拽绳索，变成手和肱三头肌在做功。",
              fix: "把绳结压在额角上方锁死双手，调轻重量至 10 kg 左右，做到腹直肌发烫。"
            }
          ],
          gymTip: "跪在普通硬地板上膝盖会疼，把健身房的瑜伽垫折成双层或三层垫在膝下非常舒适。",
          safetyNote: "做卷腹时若感到颈椎前侧发紧，检查是否一直在主动低头压下巴；让头部跟随胸椎自然一起卷下即可。"
        },
        {
          id: "mountain-climber",
          num: "04",
          name: "慢控登山跑",
          setsReps: "4 × 30秒",
          restSec: 40,
          weight: "自重 · 瑜伽垫",
          equipment: "瑜伽垫 · 核心与低冲击燃脂",
          apparatus: "mat",
          defaultView: { yaw: 1.15, pitch: 0.25, zoom: 1.04 },
          muscles: ["core", "quads"],
          muscleNote: "珊瑚色高亮腹部核心与髋屈肌，慢控交替提膝兼顾提升心率与下腹控制力。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "直臂高平板撑稳",
              desc: "双手略宽于肩压实垫面，手指张开抓地，手肘保持微柔不锁死，头肩髋脚跟成斜直线。",
              breath: "吸气撑稳上背",
              bullets: [
                "推离地面让肩胛贴稳肋骨，不要耸肩缩脖子。",
                "下腹收紧稳定好骨盆。"
              ],
              callouts: [
                { joint: "lHand", text: "手掌压在肩膀正下方", dx: -95, dy: 24 },
                { joint: "pelvis", text: "骨盆中立不塌不撅", dx: 96, dy: -28 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "有控制向前提膝",
              desc: "保持肩与骨盆稳固如桌面，一侧脚轻轻离地，用下腹发力将膝盖慢速提向同侧胸口下方。",
              breath: "提膝收腹时呼气",
              bullets: [
                "重点是「慢控」，不要像百米冲刺一样乱蹬乱跳。",
                "支撑脚脚尖牢牢踩稳地面。"
              ],
              callouts: [
                { joint: "lKnee", text: "下腹发力慢提膝向胸前", dx: 96, dy: 14 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "高点停半秒不弹跳",
              desc: "膝盖提至最前位时短暂停顿半秒，检查下腰和屁股有没有上下弹跳或左右晃。",
              breath: "顶点短促收腹呼气",
              bullets: [
                "想象头顶到尾椎横着一根不会掉的木棍。",
                "抬起的脚保持悬空不蹭垫。"
              ],
              callouts: [
                { joint: "waist", text: "躯干保持稳固不弹跳", dx: -100, dy: -28 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "轻放脚尖平滑换边",
              desc: "将提起的脚有控制地放回后方起始脚位，脚尖轻点地后立刻流畅交替另一侧提膝。",
              breath: "退脚换边时顺畅吸气",
              bullets: [
                "连续保持稳定节拍约每 1.5 秒一次交替，持续 30 秒。",
                "如手腕酸可改扶在平凳边缘做上斜登山跑。"
              ],
              callouts: [
                { joint: "lAnkle", text: "脚尖轻落回位不砸地", dx: 96, dy: 22 }
              ]
            }
          ],
          faults: [
            {
              id: "hip_bounce",
              label: "臀部弹跳过高",
              desc: "为了加快速度而把屁股一拱一拱上下猛跳，既吵闹又让核心控制掉线。",
              fix: "放慢 50% 节奏，先确保屁股高度全程不变，再慢慢加快交替频率。"
            },
            {
              id: "hip_sag",
              label: "塌腰耸肩",
              desc: "后半程体力下降时腰部下坠、肩膀耸到耳朵边，手腕和下腰同时酸。",
              fix: "手扶平凳做高架版登山跑，难度降 30% 但动作会立刻标准很多。"
            }
          ],
          gymTip: "如果手腕撑平地容易酸胀，小型健身房完全可以把双手撑在稳固平凳两侧来做，既保护手腕又方便保持核心。",
          safetyNote: "手掌压垫时重心尽量往指根和大鱼际分散，若腕关节有旧伤优先采用双手撑哑铃或上斜凳版本。"
        }
      ]
    },
    {
      id: "thu",
      label: "周四",
      shortFocus: "上肢线条 · 直角肩与拜拜肉",
      warmup: "5 分钟空手侧平举预热 + 肩外旋 + 胸肩动态拉伸",
      cardio: "力量后跑步机爬坡快走或划船机 15–20 分钟（注意划船时保持沉肩用背拉）",
      exercises: [
        {
          id: "incline-db-press",
          num: "01",
          name: "上斜哑铃推举",
          setsReps: "4 × 12",
          restSec: 60,
          weight: "每手 3–5 kg",
          equipment: "30° 上斜凳 + 双哑铃 · 上胸与肩前束",
          apparatus: "bench_incline",
          defaultView: { yaw: 0.85, pitch: 0.28, zoom: 1.02 },
          muscles: ["chest", "shoulders", "triceps"],
          muscleNote: "珊瑚色高亮锁骨下方上胸、肩前束与上臂后侧，帮助托起胸型轮廓、修饰肩颈前侧。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "30° 凳面沉肩踩稳",
              desc: "把可调训练凳靠背调到约 30°（第一或第二格斜角），双脚平踩地面，仰靠凳面双手持哑铃推至锁骨正上方。",
              breath: "吸气沉肩锁紧肩胛",
              bullets: [
                "不要把凳背调得太陡（比如 60°），否则几乎全变成练肩。",
                "上背与臀部紧贴凳垫，双脚踩稳不垫脚。"
              ],
              callouts: [
                { joint: "chest", text: "肩胛骨轻收贴稳靠背", dx: -100, dy: -30 },
                { joint: "lHand", text: "哑铃位于上胸锁骨正上方", dx: 98, dy: -36 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "肘内收 45° 缓慢下放",
              desc: "双肘略微向体侧斜下收拢约 45°，有控制地将哑铃放向锁骨与上胸两侧外缘。",
              breath: "下放哑铃时均匀吸气",
              bullets: [
                "前臂始终保持与地面大致垂直，从侧面看腕在肘正上方。",
                "手肘不要水平张开成 T 字，以保护肩关节。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂与躯干呈约 45°", dx: 102, dy: 12 },
                { joint: "rHand", text: "前臂垂直地面不斜撇", dx: -98, dy: -20 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "上胸外侧停顿半秒",
              desc: "下放到哑铃靠近上胸两侧、腋下前侧有舒服拉伸感时停住半秒。",
              breath: "底端短暂停顿控制",
              bullets: [
                "如果肩膀前侧被拉得不舒服，就少降一点深度。",
                "手腕保持中立立直，不要被哑铃压弯向后倒。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩头下沉远离耳朵", dx: 104, dy: -26 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "向内微弧推回顶峰",
              desc: "用上胸和手臂协同将哑铃沿轻微内聚弧线推回锁骨正上方，顶端留一点点微屈不猛撞。",
              breath: "向上推起时呼气",
              bullets: [
                "顶端两只哑铃留一拳间距即可，不要相互碰撞。",
                "保持腹部收住，下腰维持自然小弧度不夸张拱起。"
              ],
              callouts: [
                { joint: "waist", text: "肋骨下压勿过度挺腰", dx: -102, dy: 18 }
              ]
            }
          ],
          faults: [
            {
              id: "elbow_flare",
              label: "肘部外展过多",
              desc: "大臂向两侧平平拉开成 90° T 字形，极易让肩峰受到挤压弹响。",
              fix: "把哑铃斜摆成轻微「八」字形握持，下放时肘尖自然朝斜下方而不是正侧面。"
            },
            {
              id: "arch_back",
              label: "过度顶腰",
              desc: "推起时腰椎使劲向上弓离凳面，胸肌借不上力还让腰悬空。",
              fix: "双脚踩稳地面并收紧核心，想象把肚脐轻压向凳面靠背。"
            }
          ],
          gymTip: "小型健身房的可调凳卡销在坐上去之前一定要伸手拍一下确认完全卡进槽位。",
          safetyNote: "上斜动作女生用 3–5 kg 非常合适，做完放回地面时先收哑铃贴胸、双腿助起坐直，不要躺着直接侧扔伤肩。"
        },
        {
          id: "seated-db-press",
          num: "02",
          name: "坐姿哑铃肩推",
          setsReps: "4 × 10",
          restSec: 60,
          weight: "每手 3–4 kg",
          equipment: "高靠背训练凳 + 双哑铃 · 三角肌",
          apparatus: "bench_upright",
          defaultView: { yaw: 0.65, pitch: 0.24, zoom: 1.0 },
          muscles: ["shoulders", "triceps"],
          muscleNote: "珊瑚色高亮肩部三角肌与上臂后侧，塑造清爽利落的直角肩视觉比例。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "靠稳直背托铃于耳侧",
              desc: "将凳背立至 75–85°（接近直角略微后仰一格），双脚踩实，双手持哑铃停在双肩外侧略靠前。",
              breath: "吸气收住肋骨",
              bullets: [
                "大臂稍微向前收约 20–30°（肩胛平面），比完全平贴墙面更舒服。",
                "手腕叠在肘正上方。"
              ],
              callouts: [
                { joint: "lElbow", text: "肘部略向前收约 20°", dx: 102, dy: 8 },
                { joint: "lHand", text: "手腕叠在肘正上方", dx: 96, dy: -30 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "沿额前上方平稳推起",
              desc: "收紧腹部稳住腰背贴靠背，顺着肩关节轨道将哑铃向上推向头顶正上方偏前一点。",
              breath: "向上推举时呼气",
              bullets: [
                "推举过程中下巴保持微收，头部不要左右乱晃。",
                "感觉三角肌前中束发力撑起哑铃。"
              ],
              callouts: [
                { joint: "lShoulder", text: "沉肩发力不向上耸", dx: 104, dy: -20 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "头顶微屈停顿控制",
              desc: "哑铃推至头顶上方两侧、距离大约一拳半时短暂停稳，手肘留一丝微屈不要彻底锁死。",
              breath: "顶端停顿半秒",
              bullets: [
                "从侧面看哑铃应大致在耳朵延长线正上方，不跑去脑后。",
                "如果推起时明显看到斜方肌顶起，就调低终点高度 3 cm。"
              ],
              callouts: [
                { joint: "rHand", text: "双铃在头顶上方保持距离", dx: -102, dy: -34 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制落回耳下肩侧",
              desc: "有控制地将哑铃落回双耳与肩膀之间的水平线附近，前臂依然保持垂直向下。",
              breath: "缓慢下放时吸气",
              bullets: [
                "不用降得太低以致肘尖甩向身体后方。",
                "下放全程保持肋骨贴在骨盆上方。"
              ],
              callouts: [
                { joint: "waist", text: "腰背贴靠背勿前顶", dx: -102, dy: 16 }
              ]
            }
          ],
          faults: [
            {
              id: "arch_back",
              label: "腰椎前挺",
              desc: "推到后几组没力时，整个下腰离开靠背向前挺起借上胸力量。",
              fix: "双脚再往内踩稳一点并把肚脐贴回靠背，哪怕减轻到每手 2 kg 也要直背推起。"
            },
            {
              id: "shrug",
              label: "耸肩缩颈",
              desc: "哑铃刚离肩头，两侧斜方肌立刻抬高包住脖子。",
              fix: "在起推前先刻意沉肩 1 秒，如果推不上去说明重量偏重。"
            }
          ],
          gymTip: "如果 3 kg 太轻而 4 kg 只能推 6 次，可以先用 4 kg 做前 2 组、换 3 kg 做后 2 组，这是小型健身房跨越重量级差的实用办法。",
          safetyNote: "高靠背凳调成 80° 左右往往比 90° 完全垂直更友好，能给颈肩留下充足的推举空间。"
        },
        {
          id: "db-lateral-raise",
          num: "03",
          name: "站姿哑铃侧平举",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "每手 1.5–3 kg",
          equipment: "双只小哑铃 · 三角肌中束",
          apparatus: "db_pair",
          defaultView: { yaw: 0.48, pitch: 0.22, zoom: 1.04 },
          muscles: ["shoulders"],
          muscleNote: "珊瑚色高亮肩部外侧三角肌中束，视觉上撑起精致直角肩、同时显脸小腰细。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "微前倾持轻铃立稳",
              desc: "双脚与髋同宽站直，上身可极轻微前倾约 5°，手握轻哑铃置于大腿外侧前方，手肘微屈固定。",
              breath: "吸气沉肩收住核心",
              bullets: [
                "这个动作极其吃孤立控制，女生从 1.5 kg 或 2 kg 起步完全够用。",
                "手肘保持约 15–20° 自然微弯并锁定该角度。"
              ],
              callouts: [
                { joint: "lElbow", text: "手肘微屈约 15° 锁定", dx: 100, dy: 12 },
                { joint: "lShoulder", text: "肩头先往下沉远离耳朵", dx: 98, dy: -36 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "朝斜前方 30° 平展",
              desc: "想象用双手把墙壁往两侧斜前方推开，让大臂沿身体两侧偏前约 30° 平举至略低于肩高。",
              breath: "向两侧平举时呼气",
              bullets: [
                "手腕顺着前臂放平即可，不需要刻意翘起小拇指像倒水。",
                "是手臂向外「伸远」，不是往上「耸起」。"
              ],
              callouts: [
                { joint: "lHand", text: "向斜前方 30° 延展抬起", dx: 96, dy: -22 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "齐肩略低处停顿控制",
              desc: "抬至手肘大致与肩同高或略低 2–3 cm 处停顿 1 秒，感受肩头外侧饱满微酸。",
              breath: "顶点短促停顿不耸肩",
              bullets: [
                "手肘高度应与手腕大致齐平或微高于手腕。",
                "一旦超过肩膀高度，斜方肌上束就会立刻接管。"
              ],
              callouts: [
                { joint: "rShoulder", text: "保持颈肩线条修长", dx: -102, dy: -32 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢放 2 秒保留微张力",
              desc: "用肩外侧控制着缓慢把哑铃放回大腿外侧前缘，留约一指距离不完全甩回腿上借力。",
              breath: "缓慢下放时吸气",
              bullets: [
                "很多女生都是「举上去很好，放下来太快」，慢放 2 秒塑形效果翻倍。",
                "整组躯干保持如木桩般安静。"
              ],
              callouts: [
                { joint: "waist", text: "全程躯干稳固不借力", dx: -102, dy: 18 }
              ]
            }
          ],
          faults: [
            {
              id: "shrug",
              label: "耸肩代偿",
              desc: "抬手时脖子两侧明显鼓起，练完直角肩没出来斜方肌先变厚。",
              fix: "把 3 kg 换回 1.5–2 kg！每次抬起都想着「把哑铃往房间两侧最远处递出去」。"
            },
            {
              id: "body_swing",
              label: "借力甩臂",
              desc: "屈髋弯膝再猛站起来把哑铃甩上去，完全靠惯性完成动作。",
              fix: "可尝试单侧扶架子或坐在训练凳边完成，强制锁死下半身零晃动。"
            }
          ],
          gymTip: "部分小型健身房最轻哑铃只有 2 kg 或 2.5 kg，如果觉得 15 次吃力，可以先做 10–12 次高标准动作再逐周加次数。",
          safetyNote: "切勿为了「倒水感」而剧烈内旋小拇指向上翻，自然平举略朝斜前方 30° 才最安全不磨损肩袖。"
        },
        {
          id: "cable-tricep-pushdown",
          num: "04",
          name: "龙门架绳索下压",
          setsReps: "4 × 15",
          restSec: 45,
          weight: "7.5–12.5 kg",
          equipment: "高位绳索 + 双头绳 · 肱三头肌",
          apparatus: "cable_high",
          defaultView: { yaw: 1.05, pitch: 0.24, zoom: 0.96 },
          muscles: ["triceps"],
          muscleNote: "珊瑚色高亮上臂后侧肱三头肌，专项扫除手臂抬起时松弛的「拜拜肉」。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "夹肘贴肋握双头绳",
              desc: "面向高位龙门架站稳，微屈髋前倾约 10°，双手掌心相对握住双头绳尾端，大臂紧贴身体两侧。",
              breath: "吸气沉肩锁紧大臂",
              bullets: [
                "大臂夹紧躯干两侧后，整个过程就像被胶水粘住一样不再移动。",
                "开始时前臂略高于水平位，插片已经悬空。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂全程夹紧躯干不晃", dx: 100, dy: -22 },
                { joint: "lHand", text: "掌心相对自然握稳绳头", dx: 96, dy: 16 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "单纯伸肘向下压直",
              desc: "固定肘部位置不动，单靠前臂向下发力伸直，接近最低点时顺势把绳尾微微往两侧掰开。",
              breath: "向下压直时呼气",
              bullets: [
                "只动肘关节以下的小臂，肩膀不往前压。",
                "手腕保持中立顺直，不要用掰手腕去压到底。"
              ],
              callouts: [
                { joint: "lHand", text: "底部微向两侧分绳夹紧", dx: 98, dy: 24 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "完全伸直定格 1 秒",
              desc: "手臂向两侧下方充分伸直后停顿 1 秒，能清楚感受到大臂后侧紧绷发酸。",
              breath: "底端挤压停留 1 秒",
              bullets: [
                "依然保持挺胸微沉肩，不要含胸驼背压上去。",
                "视线看向前方或绳索下方。"
              ],
              callouts: [
                { joint: "lShoulder", text: "肩头稳定不前扣代偿", dx: -104, dy: -28 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "控制屈肘回到 90°+",
              desc: "让绳索带着前臂缓慢弯肘上升至胸前高度（略高于 90°），大臂仍留在原位不抬起。",
              breath: "回升还原时吸气",
              bullets: [
                "插片不要回撞到底座，保持后臂张力不中断。",
                "回升太高时手肘不要顺势飞到前面去。"
              ],
              callouts: [
                { joint: "waist", text: "身体微前倾保持不动", dx: -102, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "elbow_drift",
              label: "大臂前晃",
              desc: "还原时手肘大幅向前抬，下压时又猛向后甩大臂，动作掺杂了背阔肌借力。",
              fix: "幻想腋窝底下夹着两条毛巾，整组做完毛巾都不能掉下来。"
            },
            {
              id: "hunch_chest",
              label: "含胸下压",
              desc: "选重了以后靠整个人往前含胸弯腰用体重压下去，三头肌刺激大减。",
              fix: "调轻 2.5 kg，先立直胸口再贴肘，用纯粹伸肘的感觉下压。"
            }
          ],
          gymTip: "如果龙门架双头绳被占用，换用短直杆或 V 型把也能完成，只是换成掌心朝下压到底，肘部锁定原则完全一样。",
          safetyNote: "手肘有不适或弹响时，可尝试把下压末端微向外分绳幅度减小，或稍微降低重量改用慢节奏。"
        },
        {
          id: "db-kickback",
          num: "05",
          name: "俯身哑铃后踢",
          setsReps: "3 × 12",
          restSec: 45,
          weight: "每手 2–3 kg",
          equipment: "双只轻哑铃 · 肱三头肌",
          apparatus: "db_pair",
          defaultView: { yaw: 1.25, pitch: 0.25, zoom: 1.04 },
          muscles: ["triceps"],
          muscleNote: "珊瑚色高亮上臂后侧肱三头肌外侧头，与绳索下压形成高位+伸展双维度紧致雕刻。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "屈髋俯身抬肘贴侧",
              desc: "双脚与髋同宽微屈膝，臀部后推使上身前倾约 45°；弯肘将上臂贴紧体侧抬到与躯干平齐。",
              breath: "自然吸气稳住腰背",
              bullets: [
                "起始时先定住大臂位置（肘尖朝后上方），前臂自然垂下。",
                "保持腰背平直，视线落在前下方。"
              ],
              callouts: [
                { joint: "lElbow", text: "大臂抬平躯干并锁住", dx: 96, dy: -32 },
                { joint: "pelvis", text: "屈髋俯身保持背部平直", dx: -102, dy: -20 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "向后伸直小臂后踢",
              desc: "保持上臂和手肘位置绝对固定，单纯用力伸直肘关节，把哑铃沿弧线向后上方踢直。",
              breath: "向后踢直时呼气",
              bullets: [
                "使用 2–3 kg 极轻哑铃才能做到上臂纹丝不动。",
                "手腕顺着前臂放平，不要往上勾。"
              ],
              callouts: [
                { joint: "lHand", text: "小臂向后上方踢直", dx: 98, dy: -16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "后方完全伸直定格",
              desc: "当手臂在体侧后方完全拉成一条直线时停顿 1 秒，感受上臂后上方强烈酸紧。",
              breath: "顶端停顿挤压 1 秒",
              bullets: [
                "这一秒停顿是让「拜拜肉」紧致的关键，千万不要一踢即收。",
                "保持双肩远离耳朵。"
              ],
              callouts: [
                { joint: "rShoulder", text: "沉肩稳定不耸脖", dx: -100, dy: -30 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "缓慢弯肘落回 90°",
              desc: "有控制地弯肘让前臂落回垂直地面约 90° 的起始位，手肘不要跟着哑铃一起掉下去。",
              breath: "收回前臂时吸气",
              bullets: [
                "收回时刚好停在垂直线附近，避免再往前摆产生惯性。",
                "做完 12 次如感到下腰累，站直抖松再下一组。"
              ],
              callouts: [
                { joint: "lElbow", text: "手肘不随哑铃往下掉", dx: 98, dy: 18 }
              ]
            }
          ],
          faults: [
            {
              id: "arm_swing",
              label: "上臂摆动",
              desc: "像划船一样带着整个大臂前后大幅甩动，三头肌只在水平面划了水。",
              fix: "把重量调到 1.5–2 kg，照侧面镜子盯住肘尖——整组动作里肘尖在空间中不能上下掉。"
            },
            {
              id: "rounded_back",
              label: "弓背低头",
              desc: "俯身角度不对或核心松懈，弯腰塌背抬不起手肘高度。",
              fix: "可改成一手扶平凳做单臂俯身哑铃后踢，腰背瞬间轻松且发力更集中。"
            }
          ],
          gymTip: "周末或健身房人多时，在哑铃区找一块小空地，拿 2 kg 哑铃花 3 分钟就能高质量收尾上肢日。",
          safetyNote: "若双臂同时俯身觉得下腰疲劳，可随时改用一手撑平凳、单侧轮流做 12 次的方式。"
        }
      ]
    },
    {
      id: "fri",
      label: "周五",
      shortFocus: "全身代谢燃脂 · 臀腿巩固 B",
      warmup: "5 分钟髋部动态拉伸 + 15 个徒手开合蹲 + 高抬腿激活",
      cardio: "力量后 20 分钟间歇快走/慢跑或椭圆机（1 分钟快/高阻 + 2 分钟慢走恢复，提升全天燃脂后燃）",
      exercises: [
        {
          id: "sumo-squat",
          num: "01",
          name: "哑铃相扑深蹲",
          setsReps: "4 × 15",
          restSec: 50,
          weight: "单只 8–10 kg",
          equipment: "单只较重哑铃 · 大腿内侧与臀肌",
          apparatus: "db_single",
          defaultView: { yaw: 0.45, pitch: 0.26, zoom: 1.04 },
          muscles: ["inner_thigh", "glutes"],
          muscleNote: "珊瑚色高亮大腿内侧内收肌群与臀大肌，能直接收紧许多女生在意的大腿内侧松弛感。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "宽距外八双手提铃",
              desc: "双脚比肩宽约 1.5 倍站开，脚尖向外旋转约 35–45°，双手在体前垂直抓稳同一只哑铃上端。",
              breath: "自然吸气挺直躯干",
              bullets: [
                "哑铃自然垂在胯前正中，双肩沉稳下垂。",
                "膝盖预先顺着外展的脚尖打开。"
              ],
              callouts: [
                { joint: "lHand", text: "双手体前垂直抓稳哑铃", dx: 98, dy: -20 },
                { joint: "lFoot", text: "宽站距脚尖外展 35–45°", dx: 96, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "垂直向下坐向正中",
              desc: "保持上身比常规深蹲更直立，臀部微微后收同时向正下方下蹲，将膝盖有力地推向脚尖两侧。",
              breath: "下蹲全程均匀吸气",
              bullets: [
                "想象后背贴着一堵无形的墙顺滑往下坐。",
                "哑铃在两腿正中央垂直降落。"
              ],
              callouts: [
                { joint: "lKnee", text: "双膝随脚尖向两侧打开", dx: 102, dy: 10 },
                { joint: "chest", text: "上身保持较直立姿势", dx: -102, dy: -34 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "内侧拉伸稳停 1 秒",
              desc: "蹲至大腿接近平行地面（哑铃不撞地）停住 1 秒，感受大腿内侧充分拉长且臀部绷紧。",
              breath: "底端短暂停稳",
              bullets: [
                "足弓不要塌陷，大脚趾和外侧脚缘稳压地面。",
                "下巴保持水平。"
              ],
              callouts: [
                { joint: "pelvis", text: "蹲至大腿接近水平", dx: -108, dy: -16 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "脚掌蹬地内侧收紧起",
              desc: "全脚掌推地站直，想象用大腿内侧与臀部共同把地面往中间夹紧站起。",
              breath: "蹬起站直时呼气",
              bullets: [
                "站直时膝盖顺滑回正不猛顶，臀部适度夹紧。",
                "连续 15 次很快就能感到心率上升与腿内侧充血。"
              ],
              callouts: [
                { joint: "rKnee", text: "起身时膝盖勿向内晃", dx: -100, dy: 14 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_valgus",
              label: "膝盖内扣",
              desc: "脚尖虽然外八字摆好了，但膝盖却朝正前方甚至内侧歪进来。",
              fix: "把脚尖外展角度稍微收窄到 30°，下蹲时主动向外拧开膝盖直到正对脚趾。"
            },
            {
              id: "forward_collapse",
              label: "上身前扑",
              desc: "上身趴得太低，手里的哑铃提前撞到地上，腰背酸疼。",
              fix: "若站距够宽、灵活度够，重心在两腿正中直上直下；如果哑铃会碰地，改抱在胸前高脚杯位即可。"
            }
          ],
          gymTip: "如果拿 10 kg 大哑铃垂直提握时距离地面太近会磕到地板，可以直接踩两块踏板站高，或者改用高脚杯抱法做相扑深蹲。",
          safetyNote: "大腿内侧肌肉较紧的女生第一次不必蹲得过深，先把膝盖朝向对齐做好，两周内柔韧度就会打开。"
        },
        {
          id: "reverse-lunge",
          num: "02",
          name: "轻哑铃反向箭步蹲",
          setsReps: "3 × 12/侧",
          restSec: 50,
          weight: "每手 2–4 kg",
          equipment: "双只轻哑铃 · 臀肌与股四头肌",
          apparatus: "db_pair",
          defaultView: { yaw: 1.02, pitch: 0.24, zoom: 1.04 },
          muscles: ["glutes", "quads"],
          muscleNote: "珊瑚色高亮前脚臀部与股四头肌，相比往前跨步更能减少对前膝盖的冲击。",
          variants: [
            { id: "left", label: "左腿后撤" },
            { id: "right", label: "右腿后撤" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双铃垂侧直立蓄势",
              desc: "双脚与髋同宽站直，双手各提轻哑铃垂于身体两侧，视线看前方。",
              breath: "自然吸气收紧核心",
              bullets: [
                "左右脚保持各自两条轨道（与髋同宽），不要走钢丝。",
                "重心略微偏向支撑前脚。"
              ],
              callouts: [
                { joint: "lHand", text: "双铃自然垂于体侧", dx: 96, dy: 14 },
                { joint: "chest", text: "挺胸收肋骨不摇晃", dx: -102, dy: -32 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "单腿后撤垂直下蹲",
              desc: "一侧腿向后迈一大步并用前脚掌踩地，随即屈曲双膝垂直下蹲，前脚掌全程稳踩地面。",
              breath: "后撤下蹲时吸气",
              bullets: [
                "躯干可以保持微前倾约 10° 以强化臀肌。",
                "控制节奏不要让后膝猛砸地面。"
              ],
              callouts: [
                { joint: "lFoot", text: "后脚前脚掌稳踩地面", dx: -100, dy: 24 },
                { joint: "rKnee", text: "前膝稳对前方脚尖", dx: 96, dy: 12 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "双膝约 90° 底端稳控",
              desc: "蹲至前大腿接近水平、后膝悬停在离地约 3–5 cm 处停顿半秒。",
              breath: "底端短暂停稳",
              bullets: [
                "前小腿大致垂直或微向前，前脚跟紧压地板。",
                "双哑铃垂直落在前脚外侧旁。"
              ],
              callouts: [
                { joint: "lKnee", text: "后膝悬空离地约一指", dx: -102, dy: 18 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "前腿蹬直收回站立",
              desc: "前脚全脚掌用力推开地面起身，同时把后脚平顺收回并齐回到起始站姿。",
              breath: "前脚蹬起时呼气",
              bullets: [
                "尽量少用后脚使劲往前蹬，把 80% 工作留给前脚臀腿。",
                "先做完一侧 12 次或左右交替各 12 次皆可。"
              ],
              callouts: [
                { joint: "pelvis", text: "前脚臀腿主导出发", dx: 98, dy: -22 }
              ]
            }
          ],
          faults: [
            {
              id: "knee_valgus",
              label: "前膝内扣",
              desc: "下蹲或起身那一下前侧膝盖往内扭动，容易引起髌骨周围不适。",
              fix: "迈步时特意保持两脚之间有一拳半横向距离，盯紧前膝始终指向脚尖。"
            },
            {
              id: "forward_collapse",
              label: "重心前扑",
              desc: "后撤步子太小加上身体往前垮，导致前脚脚跟翘起、膝盖大步超出脚尖。",
              fix: "后撤步子稍放大半脚掌，让身体垂直「坐」下去而不是往前冲。"
            }
          ],
          gymTip: "小型健身房过道有限，反向箭步蹲只需要原地往后迈一步的空间，非常适合代替占地方的行进箭步蹲。",
          safetyNote: "有轻微膝伤的女生首选「反向箭步蹲」而不是向前跨步蹲，前膝剪切力显著更小。"
        },
        {
          id: "cable-kickback",
          num: "03",
          name: "龙门架站姿绳索后踢",
          setsReps: "3 × 15/侧",
          restSec: 45,
          weight: "5–10 kg + 踝带",
          equipment: "低位绳索 + 脚踝绑带 · 臀大肌上部",
          apparatus: "cable_low",
          defaultView: { yaw: 1.12, pitch: 0.22, zoom: 1.0 },
          muscles: ["glutes"],
          muscleNote: "珊瑚色高亮臀大肌中上部，孤立雕塑翘臀弧度而不粗壮大腿前侧。",
          variants: [
            { id: "left", label: "左腿后踢" },
            { id: "right", label: "右腿后踢" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "扣稳踝带微俯身扶架",
              desc: "将龙门架滑轮降到最低，给工作脚系好脚踝绑带；面向龙门架退一步，双手扶稳立柱，上身微前倾约 25–30°。",
              breath: "吸气收腹锁稳骨盆",
              bullets: [
                "支撑腿膝盖微屈站稳，核心绷紧固定下腰。",
                "开始时工作脚脚尖悬空微靠前，插片已离开底座。"
              ],
              callouts: [
                { joint: "lHand", text: "双手扶稳架柱不晃动", dx: -98, dy: -28 },
                { joint: "lAnkle", text: "踝带扣在脚踝贴近地面", dx: 96, dy: 24 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "直腿斜后方 15° 踢出",
              desc: "保持脊柱中立不塌腰，以臀部发力把工作腿向正后方偏外约 15° 弧线抬起，膝盖自然伸直或微屈固定。",
              breath: "向后踢出时呼气",
              bullets: [
                "只需踢起约 35–45°（到臀部绷紧最大处），不必硬往高踢。",
                "感觉是用脚后跟往斜后上方去推。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆正对前方勿翻髋", dx: -102, dy: -16 },
                { joint: "lFoot", text: "略偏外 15° 脚跟向后推", dx: 100, dy: 14 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "顶峰夹臀停顿 1 秒",
              desc: "在臀大肌最紧绷的高点停顿 1 秒，能明显感受到单侧上臀强烈收缩。",
              breath: "顶峰短暂呼气夹臀",
              bullets: [
                "腰部应该没有任何挤压或折曲的感觉。",
                "若感觉支撑腿屁股也酸是正常的，说明它在帮忙稳住骨盆。"
              ],
              callouts: [
                { joint: "waist", text: "下腰锁定勿跟着塌陷", dx: -100, dy: -32 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "慢控回放保持持续张力",
              desc: "用臀部控制着慢慢把脚落回支撑脚旁（但不撞回插片），流畅开始下一次后踢。",
              breath: "慢速收回时吸气",
              bullets: [
                "回放时脚不用向前荡过支撑腿太多，留一点点张力最有效。",
                "一侧做满 15 次再快速切换脚踝绑带。"
              ],
              callouts: [
                { joint: "rKnee", text: "支撑腿微屈保持稳定", dx: 96, dy: 22 }
              ]
            }
          ],
          faults: [
            {
              id: "arch_back",
              label: "塌腰甩腿",
              desc: "想把腿踢得跟芭蕾一样高，结果腰窝深陷、整个人靠腰椎甩动腿部。",
              fix: "把踢腿高度降一半，踢到后脚离地约 40–50 cm 感受到臀峰夹紧就完全够了！"
            },
            {
              id: "pelvis_twist",
              label: "骨盆翻转",
              desc: "后踢时把那一侧的髋骨顺势往上掀开转向侧面，失去了对臀大肌的精准挤压。",
              fix: "想象腰前两颗髋骨像汽车前照灯，整组动作一直正对着龙门架不动。"
            }
          ],
          gymTip: "如果健身房公用脚踝带有些磨损或不好穿，自备一副二十多块钱的魔术贴踝带放包里会干净舒适很多。",
          safetyNote: "选 5–10 kg 即可；重量的增加绝不能以塌腰或借力甩动为代价。"
        },
        {
          id: "db-swing",
          num: "04",
          name: "单哑铃髋铰链摆荡",
          setsReps: "4 × 15",
          restSec: 50,
          weight: "单只 6–8 kg",
          equipment: "单只哑铃 · 臀腿后链与燃脂",
          apparatus: "db_single",
          defaultView: { yaw: 1.25, pitch: 0.24, zoom: 1.04 },
          muscles: ["glutes", "hamstrings", "core"],
          muscleNote: "珊瑚色高亮臀肌、腘绳肌与核心，通过爆发伸髋快速拉高燃脂心率，堪称有氧+力量结合动作。",
          variants: null,
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "双脚略宽抱稳哑铃上端",
              desc: "双脚略宽于肩站立，双手紧握单只哑铃上侧铃头，双手臂像绳索一样自然垂下，微屈髋预备。",
              breath: "自然吸气绷紧腋下",
              bullets: [
                "双手务必握牢哑铃头下沿或使用壶铃代替，避免出汗打滑。",
                "沉肩把腋下夹紧。"
              ],
              callouts: [
                { joint: "lHand", text: "双手牢握哑铃头下沿", dx: 96, dy: 12 },
                { joint: "chest", text: "沉肩收腹平直背部", dx: -100, dy: -32 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "快伸髋向前摆出哑铃",
              desc: "先屈髋将哑铃往两腿之间向后摆蓄力，随即踩实地面、臀部猛然发力向前夹紧伸髋，把哑铃荡向胸前。",
              breath: "发力伸髋甩起时短促呼气",
              bullets: [
                "手臂只是连接哑铃的「绳子」，不要用肩膀硬往高拎。",
                "站直那一瞬臀部与腹部像铁板一样同时绷紧。"
              ],
              callouts: [
                { joint: "pelvis", text: "爆发夹臀伸髋推送哑铃", dx: -108, dy: -20 },
                { joint: "lHand", text: "手臂放松随惯性摆至胸前", dx: 98, dy: -26 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "齐胸高度瞬间失重",
              desc: "哑铃顺着髋部力量自然荡至胸口齐高时略微失重漂浮，此时全身站直呈高平板姿态。",
              breath: "顶端短暂呼气稳控",
              bullets: [
                "不要荡过头顶，齐胸或齐肩略低即到达顶点。",
                "站直时肋骨下压，不能向后挺腰。"
              ],
              callouts: [
                { joint: "waist", text: "顶端收紧核心勿仰腰", dx: -102, dy: 12 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "等铃近胯再折髋后送",
              desc: "让哑铃顺势落下，等双手上臂快碰到小腹和胯前最后一瞬间，再快速推臀向后折叠衔接下一次。",
              breath: "折髋后摆时快速吸气",
              bullets: [
                "千万不要在哑铃还在半空时就提前弯腰蹲下去。",
                "整个动作依靠清晰的「啪」一声伸髋节奏驱动。"
              ],
              callouts: [
                { joint: "pelvis", text: "铃近胯再顺势向后送臀", dx: 98, dy: 20 }
              ]
            }
          ],
          faults: [
            {
              id: "arm_lift",
              label: "手臂硬举",
              desc: "髋部没发多少力，主要靠弯着胳膊或用肩膀把哑铃往前上方抬起来。",
              fix: "试着用轻 2 kg 的铃，把注意力全放在臀部向前「推手腕」那一瞬间。"
            },
            {
              id: "rounded_back",
              label: "圆背下放",
              desc: "哑铃往下掉时腰背顺势弓起来，变成深度弯腰拾物。",
              fix: "每次后摆时保持膝盖微屈、臀部尽量往后顶，背部平直且视线看向斜前方 3 米处。"
            }
          ],
          gymTip: "如果小型健身房配有一排彩色壶铃，直接拿 8 kg 壶铃来做这个动作，握感比哑铃更稳、更安全。",
          safetyNote: "做单哑铃摆荡前务必擦干手汗、检查可调哑铃卡扣紧固，确保前方 2 米内没人经过。"
        },
        {
          id: "suitcase-hold",
          num: "05",
          name: "单侧哑铃负重保持",
          setsReps: "3 × 30秒/侧",
          restSec: 40,
          weight: "单只 6–8 kg",
          equipment: "单只较重哑铃 · 侧腹核心",
          apparatus: "db_single",
          defaultView: { yaw: 0.35, pitch: 0.22, zoom: 1.04 },
          muscles: ["core"],
          muscleNote: "珊瑚色高亮躯干两侧腹斜肌与深层核心，收紧侧腰线条与骨盆稳定，而不把腰练粗。",
          variants: [
            { id: "left", label: "左手持铃" },
            { id: "right", label: "右手持铃" }
          ],
          phases: [
            {
              code: "01",
              tag: "01 / 准备",
              title: "单手提铃留出腿侧空隙",
              desc: "单手握住一只略重的哑铃垂在体侧，让哑铃离大腿留出两指空隙不靠腿借力，双脚与髋同宽站直。",
              breath: "自然吸气站稳双脚",
              bullets: [
                "哑铃就像一只偏沉的行李箱，不要贴在大腿外侧蹭着。",
                "另一只空闲的手自然垂侧或轻放肋旁感知腹部收紧。"
              ],
              callouts: [
                { joint: "lHand", text: "哑铃离腿留两指空隙", dx: 98, dy: 16 },
                { joint: "lShoulder", text: "双肩始终保持等高", dx: 96, dy: -36 }
              ]
            },
            {
              code: "02",
              tag: "02 / 过程",
              title: "对侧侧腹发力抗歪斜",
              desc: "哑铃会把身体往一侧拉斜，主动激活另一侧的腹斜肌和核心，让双肩、双髋如天平般保持绝对水平。",
              breath: "顺畅深呼吸维持张力",
              bullets: [
                "头顶向上延展，想象自己正走在 T 台上头顶着一本书。",
                "持铃一侧不要耸肩往上拎，也不要塌腰掉下去。"
              ],
              callouts: [
                { joint: "waist", text: "对侧腰腹绷紧对抗拉偏", dx: -106, dy: -16 }
              ]
            },
            {
              code: "03",
              tag: "03 / 停顿",
              title: "平稳对抗保持 30 秒",
              desc: "保持左右体重均匀踩在两脚掌上、躯干直立如标枪，匀速呼吸保持 30 秒（也可原地慢走 20 步）。",
              breath: "平稳节奏呼吸 30 秒",
              bullets: [
                "如果握力实在撑不住或身体明显晃偏，就提前放下休息。",
                "这动作训练「抗侧屈」，恰恰能紧致侧腰而非练厚。"
              ],
              callouts: [
                { joint: "pelvis", text: "骨盆左右水平重心居中", dx: -102, dy: 20 }
              ]
            },
            {
              code: "04",
              tag: "04 / 还原",
              title: "屈膝下放平稳换手",
              desc: "完成一侧 30 秒后，屈膝保持直背将哑铃安全放回地面或交换另一只手，平衡练完两侧。",
              breath: "放稳后长呼气放松",
              bullets: [
                "不要弯着腰直接顺手把哑铃往地上扔。",
                "两侧总计 30 秒 × 2 即为一整组。"
              ],
              callouts: [
                { joint: "rShoulder", text: "换手保持同一标准对线", dx: -104, dy: -32 }
              ]
            }
          ],
          faults: [
            {
              id: "side_lean",
              label: "向负重侧歪斜",
              desc: "提着哑铃的一边肩膀越垂越低，或者反过来为了平衡把身体夸张歪向空手那一侧。",
              fix: "站在镜子正前方做，盯住锁骨连线和裤腰连线必须与镜子底边完全平行。"
            },
            {
              id: "shrug",
              label: "耸肩提腕",
              desc: "手臂紧张得把持铃侧肩膀往耳朵上提，甚至微屈手肘拿着哑铃。",
              fix: "持铃手完全伸直沉肩，像提着一袋沉水自然往下垂，把功课交给肚子两侧。"
            }
          ],
          gymTip: "如果健身房有 10 米小跑道，也可以把「站姿保持 30 秒」升级为「手持单哑铃保持水平慢走 15 米」的农夫行走变式，燃脂感更强。",
          safetyNote: "拿放较重哑铃离地或落地时，养成「像深蹲一样屈膝拾起」的习惯，避免单手弯腰扭伤腰肌。"
        }
      ]
    }
  ];

  function getTotalCount() {
    var total = 0;
    for (var i = 0; i < DAYS.length; i++) {
      total += DAYS[i].exercises.length;
    }
    return total;
  }

  return {
    profile: {
      gender: "女生",
      heightCm: 158,
      startJin: 105,
      targetJin: 90,
      bmiHealthyFloorJin: 92.4,
      bmrKcal: 1230,
      tdeeRange: "1700–1780 kcal",
      intakeRange: "1350–1480 kcal"
    },
    days: DAYS,
    totalCount: getTotalCount()
  };
})();
