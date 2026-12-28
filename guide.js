// =========================================================================
// 实拍技巧模块（7 大主体 + 日系手绘线稿构图 SVG + 一键联动配方库）
// =========================================================================
const SHOOTING_GUIDES = [
  {
    id: 'portrait',
    icon: '🧑',
    shortName: '人像',
    title: '人像 / 旅拍人物',
    subtitle: '套头也能拍出自然虚化与显白通透肤色',
    setup: {
      focal: '35–45mm (虚化) / 23mm (环境)',
      aperture: '当前焦段最大 (f/4.2–5.6)',
      shutter: '≥ 1/125s (AUTO 1)',
      focus: 'AF-S · 人脸/人眼识别'
    },
    compositions: [
      {
        title: '三分线留白 + 视线空间',
        desc: '人站左/右三分线，面朝空白一侧，头顶留约 1/5 呼吸感。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <line class="svg-grid" x1="53" y1="6" x2="53" y2="114"/>
          <line class="svg-grid" x1="107" y1="6" x2="107" y2="114"/>
          <line class="svg-grid" x1="6" y1="40" x2="154" y2="40"/>
          <line class="svg-grid" x1="6" y1="80" x2="154" y2="80"/>
          <circle class="svg-peach" cx="53" cy="44" r="13"/>
          <path class="svg-peach" d="M34 114 C34 80, 42 64, 53 64 C64 64, 72 80, 72 114"/>
          <path class="svg-sky" d="M72 44 L126 44 M120 39 L127 44 L120 49" fill="none"/>
          <circle class="svg-dot" cx="53" cy="40" r="2.8"/>
          <text class="svg-label" x="82" y="37">视线留白区</text>
        </svg>`
      },
      {
        title: '前景虚化框架',
        desc: '镜头贴近树叶、门框或栏杆当柔焦前景，人站远处立刻有层次。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <path class="svg-accent" d="M6 6 L48 6 C36 28, 22 44, 6 52 Z"/>
          <path class="svg-accent" d="M154 6 L116 6 C128 24, 140 36, 154 42 Z"/>
          <path class="svg-accent" d="M6 114 L42 114 C32 96, 20 88, 6 82 Z"/>
          <circle class="svg-peach" cx="82" cy="48" r="12"/>
          <path class="svg-peach" d="M65 112 C65 82, 72 68, 82 68 C92 68, 99 82, 99 112"/>
          <text class="svg-label" x="14" y="23">虚化前景</text>
          <text class="svg-label" x="98" y="98">主体清晰</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>套头虚化公式</strong>：拉到 35–45mm 端，让人物离背景墙/树林至少 3 米以上，自己走近拍半身，自然出光学柔化。',
      '<strong>找散射光与侧逆光</strong>：避开正午顶光（眼窝发黑）；站进树荫、骑楼或面向大玻璃窗，皮肤最均匀显白。',
      '<strong>避开切关节</strong>：构图裁剪别刚好卡在手腕、膝盖或脚踝；拍全身时镜头略低至腰腹高度，比例更修长。'
    ],
    xm5Tip: '打开 X-M5 <strong>人脸/人眼识别</strong>，半按快门看到绿框锁住眼睛再拍；想拍出清透显白肤色，曝光补偿大胆加 <strong>+1/3 ~ +2/3 EV</strong>。',
    pitfalls: [
      { bad: '逆光拍人脸黑成剪影', good: '拧曝光补偿 <strong>+2/3 ~ +1 EV</strong> 并开 <strong>DR400</strong>，脸亮了天空也不会死白。' },
      { bad: '路人或杂乱背景抢镜', good: '退两步拉到 <strong>45mm</strong> 压缩背景，或稍微转角度借纯色墙面/绿树做底。' }
    ],
    recipes: [
      { id: 'jdrama-airy-astia', label: 'C2 日系空气感 (显白首选)' },
      { id: 'jdrama-cool-chrome', label: 'C1 清冷都市日剧' }
    ]
  },
  {
    id: 'street',
    icon: '🚶',
    shortName: '扫街',
    title: '街头扫街 / 城市切片',
    subtitle: '23mm 黄金人文视角，随手拍出日剧截图感',
    setup: {
      focal: '23mm (等效 35mm 挂机)',
      aperture: 'f/5.6 (晴天) / 最大 (阴天)',
      shutter: '≥ 1/250s (AUTO 2)',
      focus: 'AF-C · 区域对焦'
    },
    compositions: [
      {
        title: '16:9 日剧留白',
        desc: '人物放画面下 1/3 角落，大片空间留给电线、街道与晴空。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <rect class="svg-sky" x="8" y="20" width="144" height="80" rx="4"/>
          <line class="svg-ink-soft" x1="8" y1="78" x2="152" y2="78"/>
          <path class="svg-ink-soft" d="M8 38 Q80 48 152 34"/>
          <path class="svg-ink-soft" d="M8 46 Q80 56 152 44"/>
          <circle class="svg-peach" cx="42" cy="70" r="5"/>
          <path class="svg-peach" d="M36 96 L42 76 L48 96"/>
          <text class="svg-label" x="96" y="64">16:9 故事留白</text>
        </svg>`
      },
      {
        title: '守株待兔光影框',
        desc: '先构好建筑阴影与亮区的切割线，等路人走进亮处瞬间按快门。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <polygon points="8,8 86,8 56,112 8,112" fill="var(--border)" opacity="0.55"/>
          <polygon points="124,8 152,8 152,112 104,112" fill="var(--border)" opacity="0.55"/>
          <line class="svg-amber" x1="86" y1="8" x2="56" y2="112"/>
          <line class="svg-amber" x1="124" y1="8" x2="104" y2="112"/>
          <circle class="svg-peach" cx="88" cy="64" r="6"/>
          <path class="svg-peach" d="M82 95 L88 71 L94 95"/>
          <text class="svg-label" x="68" y="30">等人物入光区</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>先找光，再等人</strong>：看到斜射阳光、斑马线或好看的店招先站定构图，等行人、单车走入画面再按快门。',
      '<strong>切 16:9 比例更有电影感</strong>：在 X-M5 菜单把画幅切成 16:9，普通街道瞬间自带日剧剧照氛围。',
      '<strong>固定 23mm 用脚构图</strong>：别频繁推拉变焦，固定等效 35mm 走半小时，靠脚步前后移动控制环境占比。'
    ],
    xm5Tip: '晴天扫街把 23mm 缩到 <strong>f/5.6</strong>，景深厚几乎不跑焦；用了负清晰度配方怕缓冲卡顿，直接切 <strong>CL 连拍档</strong>自动跳过延迟。',
    pitfalls: [
      { bad: '走动的路人拖影发虚', good: '确认切到 <strong>AUTO 2</strong>（最低快门 1/250s），ISO 到 1600–3200 画质依然很稳。' },
      { bad: '街道太杂乱没有重点', good: '找一个亮色招牌/路人做唯一锚点，或直接切 <strong>Kodak Tri-X 400 黑白</strong>做减法。' }
    ],
    recipes: [
      { id: 'jdrama-cool-chrome', label: 'C1 清冷都市日剧' },
      { id: 'kodak-trix-400', label: 'Kodak Tri-X 400 黑白' }
    ]
  },
  {
    id: 'landscape',
    icon: '⛰️',
    shortName: '风光建筑',
    title: '风光 / 山海与建筑',
    subtitle: '把 15mm 广角端最锐光学素质发挥到极致',
    setup: {
      focal: '15mm (最锐广角) / 45mm (远景压缩)',
      aperture: 'f/8 (前后通透最锐)',
      shutter: '≥ 1/125s (AUTO 1)',
      focus: 'AF-S · 单点对前景 1/3'
    },
    compositions: [
      {
        title: '前景 + 引导线纵深',
        desc: '低机位带入栏杆、步道或海岸线，把视线从近处引向远山建筑。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <path class="svg-sky" d="M8 58 L48 28 L82 50 L118 24 L152 58 L152 58 L8 58 Z"/>
          <path class="svg-accent" d="M8 112 L72 60 L92 60 L152 112 Z"/>
          <line class="svg-ink" x1="8" y1="112" x2="72" y2="60"/>
          <line class="svg-ink" x1="152" y1="112" x2="92" y2="60"/>
          <line class="svg-grid" x1="8" y1="58" x2="152" y2="58"/>
          <text class="svg-label" x="14" y="103">前景引导线</text>
        </svg>`
      },
      {
        title: '15mm 低机位建筑仰拍',
        desc: '蹲低用广角端仰拍，让建筑线条向上汇聚，顺手避开地面杂乱人流。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <polygon class="svg-sky" points="8,112 52,18 66,18 46,112"/>
          <polygon class="svg-sky" points="152,112 108,18 94,18 114,112"/>
          <polygon class="svg-peach" points="64,112 74,28 86,28 96,112"/>
          <circle class="svg-amber" cx="80" cy="14" r="7"/>
          <text class="svg-label" x="56" y="106">线条汇聚张力</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>广角一定要找前景</strong>：15mm 容易把远山拍得很小，蹲下来把草丛、礁石、栏杆收进底角，画面立刻有纵深。',
      '<strong>地平线放 1/3 处</strong>：云彩漂亮就留 2/3 给天空，倒影好看就留 2/3 给水面，别把地平线死卡正中。',
      '<strong>打开 X-M5 电子水平仪</strong>：拍建筑和海平面时对齐绿线，横平竖直观感立刻高级一个档次。'
    ],
    xm5Tip: 'XC 15-45mm 在 <strong>15mm 端 + f/5.6–f/8</strong> 边缘画质最扎实！晴天大光比务必开 <strong>DR400</strong>，并看一眼直方图最右边别撞墙过曝。',
    pitfalls: [
      { bad: '天空云层白成一片死白', good: '切 <strong>DR400</strong> + 曝光补偿 <strong>-1/3 ~ -2/3 EV</strong>，先保住天空高光细节。' },
      { bad: '拍楼房歪斜显难看', good: '退远改用 <strong>23mm</strong> 端端平拍，或干脆大胆蹲低用 15mm 仰拍出几何张力。' }
    ],
    recipes: [
      { id: 'provia-positive', label: 'Provia Positive (晴空通透)' },
      { id: 'kodak-gold-200', label: 'C3 Kodak Gold 200 (日落)' }
    ]
  },
  {
    id: 'food',
    icon: '☕',
    shortName: '美食探店',
    title: '美食 / 咖啡探店',
    subtitle: '巧用 15mm 13cm 超近对焦与窗边侧逆光',
    setup: {
      focal: '23–35mm (自然) / 15mm (贴近特写)',
      aperture: '当前焦段最大 (f/3.5–5.0)',
      shutter: '≥ 1/60s (开 OIS)',
      focus: '触摸屏点选主菜/拉花'
    },
    compositions: [
      {
        title: '45° 黄金人眼视角',
        desc: '还原落座看到的立体层次，最适合拉花咖啡、蛋糕、汉堡和带高度的餐盘。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <ellipse class="svg-peach" cx="80" cy="80" rx="44" ry="18"/>
          <path class="svg-amber" d="M56 76 C56 54, 104 54, 104 76 Z"/>
          <circle class="svg-rose" cx="80" cy="54" r="6"/>
          <path class="svg-sky" d="M126 32 L106 50 M106 43 L105 51 L113 50" fill="none"/>
          <text class="svg-label" x="108" y="27">45° 俯角</text>
          <text class="svg-label" x="16" y="34">窗边侧逆光 →</text>
        </svg>`
      },
      {
        title: '90° 垂直俯拍对角线',
        desc: '餐具精致、菜品多时站起垂直俯拍，把主菜和咖啡排在对角线上。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <line class="svg-grid" x1="16" y1="106" x2="144" y2="14"/>
          <circle class="svg-peach" cx="56" cy="76" r="24"/>
          <circle class="svg-amber" cx="56" cy="76" r="14"/>
          <circle class="svg-sky" cx="114" cy="36" r="14"/>
          <line class="svg-ink-soft" x1="114" y1="74" x2="114" y2="104"/>
          <line class="svg-ink-soft" x1="122" y1="74" x2="122" y2="104"/>
          <text class="svg-label" x="16" y="24">90° 纯俯拍</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>抢窗边位用侧逆光</strong>：让窗户光从食物的<strong>侧后方</strong>照过来，汤汁、奶泡和果酱表面立刻泛出诱人光泽。',
      '<strong>开拍前清桌面做减法</strong>：把纸巾、手机和杂乱水杯移出画外，只留 1 个主角 + 1–2 个刀叉/饮品配角。',
      '<strong>加一点前景虚化</strong>：把另一杯咖啡或小花瓶放在镜头前边缘，对焦后面的主菜，瞬间有探店杂志感。'
    ],
    xm5Tip: 'XC 15-45mm 在 <strong>15mm 端最近能贴到 13cm 对焦</strong>！拍甜品切面或咖啡拉花超锐利；餐厅顶灯偏黄时优先选 <strong>C2 日系空气感</strong>去黄提亮。',
    pitfalls: [
      { bad: '食物发灰发暗没食欲', good: '曝光补偿加 <strong>+1/3 ~ +2/3 EV</strong>，美食宁可微亮通透也不要欠曝发闷。' },
      { bad: '顶灯在盘子上投下自己头影', good: '侧身退半步改用 <strong>35mm</strong> 端拉近拍，彻底躲开自身阴影。' }
    ],
    recipes: [
      { id: 'jdrama-airy-astia', label: 'C2 日系空气感 (去黄通透)' },
      { id: 'reggies-portra', label: "Reggie's Portra (暖调咖啡)" }
    ]
  },
  {
    id: 'flora',
    icon: '🌿',
    shortName: '花草静物',
    title: '花草 / 植物静物',
    subtitle: '逆光透亮花瓣、低角度蓝天留白与干净背景',
    setup: {
      focal: '15mm (13cm 近摄) / 45mm (虚化)',
      aperture: '当前焦段最大 (f/3.5–5.6)',
      shutter: '≥ 1/125s (有风 ≥ 1/250s)',
      focus: 'AF-S · 触屏单点锁花蕊'
    },
    compositions: [
      {
        title: '低机位仰拍配蓝天',
        desc: '用 15mm 贴近花朵从下往上拍，借纯净蓝天白云做背景，彻底避开杂乱泥土。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <rect class="svg-sky" x="8" y="8" width="144" height="104" rx="6"/>
          <path class="svg-ink" d="M52 112 Q64 78 82 54"/>
          <circle class="svg-rose" cx="82" cy="46" r="10"/>
          <circle class="svg-rose" cx="72" cy="54" r="8"/>
          <circle class="svg-rose" cx="92" cy="54" r="8"/>
          <circle class="svg-amber" cx="82" cy="52" r="5"/>
          <path class="svg-accent" d="M62 84 Q44 76 46 66 Q60 68 62 84 Z"/>
          <text class="svg-label" x="16" y="24">纯蓝天做减法</text>
        </svg>`
      },
      {
        title: '对角线花枝 + 柔和留白',
        desc: '拉到 45mm 端只挑一枝舒展的花沿对角线伸入，把远处绿叶虚成色块。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <circle class="svg-accent" cx="38" cy="36" r="18" opacity="0.45"/>
          <circle class="svg-amber" cx="122" cy="86" r="16" opacity="0.45"/>
          <line class="svg-grid" x1="12" y1="108" x2="148" y2="12"/>
          <path class="svg-ink" d="M18 106 Q68 78 112 42"/>
          <circle class="svg-rose" cx="112" cy="42" r="12"/>
          <circle class="svg-amber" cx="112" cy="42" r="4.5"/>
          <circle class="svg-rose" cx="76" cy="68" r="8"/>
          <text class="svg-label" x="18" y="24">远处虚化色块</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>逆光拍出“发光花瓣”</strong>：让太阳落在花朵和嫩叶的后方，光线穿透花瓣的半透明脉络感比顺光拍高级十倍。',
      '<strong>花海里只选 1 朵当主角</strong>：一大片花一起拍很容易变杂乱，挑出形态最舒展、位置最突出的一朵或一枝对焦。',
      '<strong>换 30° 角度找纯色背景</strong>：稍微挪两步，让花朵背后刚好对着暗处树荫、白墙或蓝天，主体立刻跳出来。'
    ],
    xm5Tip: '拍花最容易对焦跑到后面叶子上，直接<strong>点 X-M5 触摸屏精准锁死花蕊</strong>；遇微风花枝晃动时，快门提到 <strong>1/250s</strong> 以上防糊。',
    pitfalls: [
      { bad: '拍出一片杂乱的“草丛照”', good: '拉到 <strong>45mm</strong> 端走近做减法，或者蹲低用 <strong>15mm</strong> 仰拍借蓝天做干净背景。' },
      { bad: '大红/亮黄花瓣色块溢出发死', good: '曝光补偿微减 <strong>-1/3 EV</strong> 并开 <strong>DR400</strong>，保住花瓣娇嫩纹理。' }
    ],
    recipes: [
      { id: 'jdrama-airy-astia', label: 'C2 日系空气感 (柔和嫩叶)' },
      { id: 'provia-positive', label: 'Provia Positive (樱花晴空)' }
    ]
  },
  {
    id: 'pet',
    icon: '🐱',
    shortName: '宠物猫咪',
    title: '宠物 / 猫咪抓拍',
    subtitle: '趴低平视 + 动物眼部追焦，定格灵动眼神光',
    setup: {
      focal: '23–35mm (日常) / 15mm (贴脸萌照)',
      aperture: '当前焦段最大 (f/3.5–5.0)',
      shutter: '≥ 1/250s (静态) / 1/500s (玩耍)',
      focus: 'AF-C · 动物识别 + CL 连拍'
    },
    compositions: [
      {
        title: '翻转屏趴低平视',
        desc: '把相机降到和猫咪眼睛同一水平高度，避免俯拍压成一团毛球。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <line class="svg-grid" x1="8" y1="62" x2="152" y2="62"/>
          <path class="svg-peach" d="M62 56 L66 36 L78 48 L92 48 L104 36 L108 56 C112 72, 102 86, 85 86 C68 86, 58 72, 62 56 Z"/>
          <circle class="svg-ink" cx="76" cy="62" r="3.5"/>
          <circle class="svg-ink" cx="94" cy="62" r="3.5"/>
          <path class="svg-ink-soft" d="M82 70 L85 73 L88 70"/>
          <rect class="svg-sky" x="14" y="54" width="22" height="16" rx="3"/>
          <line class="svg-sky" x1="38" y1="62" x2="56" y2="62"/>
          <text class="svg-label" x="12" y="47">镜头平视眼高</text>
        </svg>`
      },
      {
        title: '窗边侧脸 + 眼神光',
        desc: '等猫咪趴在窗台看外面时侧面抓拍，自然捕捉瞳孔里的明亮反光点。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <rect class="svg-sky" x="114" y="12" width="36" height="96" rx="4"/>
          <line class="svg-ink-soft" x1="132" y1="12" x2="132" y2="108"/>
          <line class="svg-ink-soft" x1="114" y1="60" x2="150" y2="60"/>
          <path class="svg-peach" d="M40 104 C40 76, 52 60, 70 58 L76 40 L84 54 C96 58, 98 74, 88 86 L92 104 Z"/>
          <circle class="svg-amber" cx="84" cy="64" r="3"/>
          <path class="svg-amber" d="M110 46 L94 58" fill="none"/>
          <text class="svg-label" x="16" y="28">窗光点亮眼神光</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>永远先降机位</strong>：打开 X-M5 侧翻屏，把相机贴地或贴桌面平视拍，瞬间进入猫咪的小世界。',
      '<strong>抓“眼神光”和毛发逆光</strong>：让猫咪面向窗户或暖灯，眼睛里出现亮晶晶的白点，毛发边缘也会发光。',
      '<strong>逗猫棒引视线 + 连拍</strong>：一只手在镜头正上方轻晃逗猫棒吸引看镜头，另一只手按住 CL 连拍挑最佳表情。'
    ],
    xm5Tip: 'X-M5 自带五代<strong>动物眼部识别</strong>（菜单 → 对焦 → 对象检测 → 动物）；室内暗光宁可 ISO 上到 <strong>3200–6400</strong>，也要守住 1/250s 不拍糊！也可以用 15mm 端凑近拍搞笑大头照。',
    pitfalls: [
      { bad: '猫胡须清楚但眼睛糊了', good: '开启<strong>动物眼部识别</strong>并切 <strong>AF-C</strong> 连续追焦，别用单次对焦。' },
      { bad: '室内拍猫发灰、噪点多', good: '尽量引到<strong>窗边自然光</strong>下拍，或退回 15mm 端用 f/3.5 最大进光量。' }
    ],
    recipes: [
      { id: 'reggies-portra', label: "Reggie's Portra (温柔毛色)" },
      { id: 'jdrama-airy-astia', label: 'C2 日系空气感 (浅色猫显白)' }
    ]
  },
  {
    id: 'night',
    icon: '🌃',
    shortName: '夜景蓝调',
    title: '夜景 / 蓝调时刻',
    subtitle: '守住 15mm f/3.5 进光量，用冷暖光拍电影感',
    setup: {
      focal: '15mm 端 (必守 f/3.5！)',
      aperture: 'f/3.5 全开',
      shutter: '1/15–1/30s (AUTO 3 + OIS)',
      focus: 'AF-S · 单点对招牌亮边'
    },
    compositions: [
      {
        title: '雨后/橱窗倒影对称',
        desc: '贴近路面积水或玻璃橱窗低角度拍，把霓虹灯光收进前景倒影。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <rect class="svg-sky" x="18" y="14" width="34" height="42" rx="3"/>
          <rect class="svg-peach" x="62" y="20" width="44" height="36" rx="3"/>
          <rect class="svg-amber" x="114" y="26" width="28" height="30" rx="3"/>
          <line class="svg-ink" x1="8" y1="60" x2="152" y2="60"/>
          <rect class="svg-sky" x="18" y="64" width="34" height="38" rx="3" opacity="0.45"/>
          <rect class="svg-peach" x="62" y="64" width="44" height="32" rx="3" opacity="0.45"/>
          <rect class="svg-amber" x="114" y="64" width="28" height="26" rx="3" opacity="0.45"/>
          <text class="svg-label" x="16" y="112">倒影让暗部变丰满</text>
        </svg>`
      },
      {
        title: '冷蓝夜色 + 暖光橱窗',
        desc: '蓝调天空/暗巷冷蓝做底，把暖黄便利店或路灯放在三分点形成冷暖撞色。',
        svg: `<svg viewBox="0 0 160 120" aria-hidden="true">
          <rect class="svg-sky" x="8" y="8" width="144" height="104" rx="6" opacity="0.55"/>
          <rect class="svg-amber" x="92" y="48" width="48" height="54" rx="4"/>
          <circle class="svg-peach" cx="44" cy="36" r="10"/>
          <line class="svg-ink-soft" x1="44" y1="46" x2="44" y2="108"/>
          <text class="svg-label" x="98" y="78">暖光锚点</text>
          <text class="svg-label" x="16" y="24">蓝调冷色底</text>
        </svg>`
      }
    ],
    steps: [
      '<strong>抓住“蓝调时刻”20 分钟</strong>：日落后 15–30 分钟天空是深邃宝蓝色且路灯刚亮，比漆黑深夜好拍十倍。',
      '<strong>专找“发光体”和反光面</strong>：避开漆黑无灯的小巷，去拍便利店门口、霓虹招牌、暖光咖啡馆和湿路面。',
      '<strong>人体三脚架稳拍法</strong>：双肘夹紧肋骨、身体轻靠墙面或栏杆、呼气屏息轻按快门，15mm 开 OIS 稳出 1/15s。'
    ],
    xm5Tip: '套头拍夜景<strong>务必退回 15mm 端</strong>拿 f/3.5（拧到 45mm 端 f/5.6 进光直接砍半）；曝光补偿主动减 <strong>-1/3 ~ -1 EV</strong>，暗部干净、招牌不死白。',
    pitfalls: [
      { bad: '夜景发灰、暗部噪点炸裂', good: '曝光补偿减 <strong>-2/3 EV</strong>（别让相机硬把黑夜拉成白天），并退回 15mm 端。' },
      { bad: '霓虹灯牌过曝成一片白块', good: '开 <strong>DR400</strong> + 减 EV，配 <strong>C4 CineStill 800T</strong> 压黄提青蓝。' }
    ],
    recipes: [
      { id: 'cinestill-800t', label: 'C4 CineStill 800T (夜景王牌)' },
      { id: 'jdrama-cool-chrome', label: 'C1 清冷都市日剧' }
    ]
  }
];

let activeGuideId = 'portrait';

function renderGuidePills() {
  const row = document.getElementById('guidePills');
  if (!row) return;
  row.innerHTML = SHOOTING_GUIDES.map(g => `
    <button type="button" class="guide-pill ${activeGuideId === g.id ? 'active' : ''}" data-guide-id="${g.id}">
      <span>${g.icon}</span>
      <span>${g.shortName}</span>
    </button>
  `).join('');
}

function renderGuideDetail() {
  const container = document.getElementById('guideContent');
  if (!container) return;
  const g = SHOOTING_GUIDES.find(item => item.id === activeGuideId) || SHOOTING_GUIDES[0];

  container.innerHTML = `
    <div class="card guide-hero-card">
      <div class="guide-hero-head">
        <div>
          <h3 class="guide-hero-title"><span>${g.icon}</span><span>${g.title}</span></h3>
          <p class="guide-hero-sub">${g.subtitle}</p>
        </div>
      </div>
      <div class="guide-setup-grid">
        <div class="guide-setup-box">
          <div class="guide-setup-label">推荐焦段 (15-45)</div>
          <div class="guide-setup-val">${g.setup.focal}</div>
        </div>
        <div class="guide-setup-box">
          <div class="guide-setup-label">光圈建议</div>
          <div class="guide-setup-val">${g.setup.aperture}</div>
        </div>
        <div class="guide-setup-box">
          <div class="guide-setup-label">快门底线</div>
          <div class="guide-setup-val">${g.setup.shutter}</div>
        </div>
        <div class="guide-setup-box">
          <div class="guide-setup-label">对焦与模式</div>
          <div class="guide-setup-val">${g.setup.focus}</div>
        </div>
      </div>
    </div>

    <div class="section-header">
      <h2 class="section-title"><span class="section-dot" style="background:var(--sky)"></span>经典构图示意</h2>
      <span class="section-sub">照着摆机位</span>
    </div>
    <div class="comp-grid">
      ${g.compositions.map(c => `
        <div class="comp-card">
          <div class="comp-svg-frame">${c.svg}</div>
          <div class="comp-title">${c.title}</div>
          <div class="comp-desc">${c.desc}</div>
        </div>
      `).join('')}
    </div>

    <div class="section-header">
      <h2 class="section-title"><span class="section-dot"></span>3 条现场实战动作</h2>
      <span class="section-sub">拿起来就能用</span>
    </div>
    <div class="card">
      <div class="guide-step-list">
        ${g.steps.map((s, idx) => `
          <div class="guide-step">
            <span class="guide-step-num">${idx + 1}</span>
            <div class="guide-step-body">${s}</div>
          </div>
        `).join('')}
      </div>
      <div class="guide-xm5-box">
        <strong>📷 X-M5 + 15-45mm 专属贴士：</strong>${g.xm5Tip}
      </div>
    </div>

    <div class="section-header">
      <h2 class="section-title"><span class="section-dot" style="background:var(--rose)"></span>常见翻车 → 立刻改法</h2>
    </div>
    <div class="card">
      <div class="pitfall-list">
        ${g.pitfalls.map(p => `
          <div class="pitfall-item">
            <div class="pitfall-bad">❌ ${p.bad}</div>
            <div class="pitfall-good">✅ <strong>改法：</strong>${p.good}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="section-header">
      <h2 class="section-title"><span class="section-dot" style="background:var(--peach)"></span>推荐搭档配方</h2>
      <span class="section-sub">点一下直达参数</span>
    </div>
    <div class="card">
      <div class="guide-recipe-row">
        ${g.recipes.map(r => `
          <button type="button" class="guide-recipe-btn" data-guide-recipe="${r.id}">
            <span>🎞️ ${r.label}</span>
            <span class="guide-recipe-arrow">→</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function initGuideTab() {
  renderGuidePills();
  renderGuideDetail();

  const pills = document.getElementById('guidePills');
  if (pills) {
    pills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-guide-id]');
      if (!btn) return;
      activeGuideId = btn.dataset.guideId;
      renderGuidePills();
      renderGuideDetail();
    });
  }

  const content = document.getElementById('guideContent');
  if (content) {
    content.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-guide-recipe]');
      if (!btn) return;
      if (typeof window.jumpToRecipe === 'function') {
        window.jumpToRecipe(btn.dataset.guideRecipe);
      }
    });
  }
}
