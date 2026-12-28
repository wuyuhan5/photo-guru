// =========================================================================
// 数据配置区：以后想增改配方、槽位或清单，只需修改 APP_DATA 即可
// =========================================================================
const APP_DATA = {
  recipes: [
    {
      id: 'jdrama-cool-chrome',
      name: '清冷都市日剧',
      slot: 'C1',
      slotScene: '清透日常 · 都市日剧',
      toneLabel: '🔵 清透冷调',
      toneType: 'cool',
      desc: '《Silent》《First Love》式干净清冷质感，自动白优先去黄提青蓝，清晰度为 0 抓拍零延迟。',
      tags: ['清透不发黄', '日剧/日系', '全天候', '扫街', '人像'],
      swatches: ['#dce8f2', '#9fb8cc', '#6d8ca3', '#c8d4d8', '#3c4d5c'],
      sim: 'Classic Chrome',
      dr: 'DR200 (强光 DR400)',
      grain: '关 (或 弱 · 小)',
      cce: '弱',
      ccfxb: '弱 (天空更蓝可开强)',
      wb: '自动 (白色优先)',
      wbShift: 'R:-2, B:+2',
      highlight: '-1',
      shadow: '-1.5',
      color: '0 (更冷 -1)',
      sharpness: '0',
      nr: '-4',
      clarity: '0',
      iso: 'Auto (上限 6400)',
      ev: '+1/3 ~ +2/3',
      tip: '清晰度为 0 零延迟！把画幅切到 16:9，阴天、咖啡馆窗边和城市街景随手就是日剧截图。'
    },
    {
      id: 'jdrama-airy-astia',
      name: '日系空气感 (ASTIA)',
      slot: 'C2',
      slotScene: '晴天人像 · 治愈空气',
      toneLabel: '🩵 清透空气',
      toneType: 'cool',
      desc: '《海街日记》/滨田英明风明亮治愈感，高光与暗部极柔和、人物肤色白净通透不发黄。',
      tags: ['清透不发黄', '日剧/日系', '人像', '晴天'],
      swatches: ['#eef6f9', '#b9dce6', '#a8d5ba', '#f2d9d0', '#5a7380'],
      sim: 'ASTIA / 柔和',
      dr: 'DR400',
      grain: '关',
      cce: '关',
      ccfxb: '弱',
      wb: '自动 (白色优先)',
      wbShift: 'R:-1, B:+2',
      highlight: '-2',
      shadow: '-2',
      color: '0',
      sharpness: '0',
      nr: '-4',
      clarity: '0',
      iso: 'Auto (上限 6400)',
      ev: '+2/3 ~ +1',
      tip: '微微过曝（+2/3 ~ +1 EV）是空气感的灵魂；想要更淡雅可以把模拟换成 PRO Neg. Std，同样零延迟。'
    },
    {
      id: 'kodak-gold-200',
      name: 'Kodak Gold 200',
      slot: 'C3',
      slotScene: '晴天日落 · 金黄怀旧',
      toneLabel: '🟡 暖黄怀旧',
      toneType: 'warm',
      desc: '温暖金黄的午后阳光与日落色调，刻意保留老式胶卷暖阳味，专攻大晴天与黄金时刻。',
      tags: ['暖黄怀旧', '晴天', '扫街'],
      swatches: ['#f7dea1', '#ebb564', '#d4874b', '#7b99a6', '#4a3d31'],
      sim: 'Classic Chrome',
      dr: 'DR400',
      grain: '强 · 小',
      cce: '弱',
      ccfxb: '关',
      wb: '日光 (Daylight)',
      wbShift: 'R:+4, B:-5',
      highlight: '-1.5',
      shadow: '+0.5',
      color: '+3',
      sharpness: '-2',
      nr: '-4',
      clarity: '-2',
      iso: 'Auto (上限 6400)',
      ev: '+2/3 ~ +1',
      tip: '大太阳和日落最出片，阴天或室内慎用（会发黄）；需要连拍时可把 Clarity 改 0 或切连拍模式。'
    },
    {
      id: 'cinestill-800t',
      name: 'Pushed CineStill 800T',
      slot: 'C4',
      slotScene: '夜景霓虹 · 电影冷蓝',
      toneLabel: '🔵 青蓝冷调',
      toneType: 'cool',
      desc: '模拟灯光卷电影胶片，青冷暗部压掉路灯黄光、凸显霓虹氛围，适合蓝调时刻与城市夜晚。',
      tags: ['清透不发黄', '夜景', '扫街'],
      swatches: ['#a7dcd0', '#48a9a6', '#2e7485', '#efa94a', '#263242'],
      sim: 'Eterna',
      dr: 'DR400',
      grain: '强 · 大',
      cce: '强',
      ccfxb: '强',
      wb: '7700K',
      wbShift: 'R:-9, B:+5',
      highlight: '-0.5',
      shadow: '-1.5',
      color: '+3',
      sharpness: '0',
      nr: '-4',
      clarity: '-3',
      iso: 'Auto (上限 6400)',
      ev: '-1/3 ~ +2/3',
      tip: '想要更强烈的赛博冷蓝色可以把 B 偏移推到 +7；暗光手持记得退回 15mm 端（f/3.5）并开 OIS。'
    },
    {
      id: 'reggies-portra',
      name: "Reggie's Portra",
      slot: '',
      slotScene: '备选 · 全天候微暖',
      toneLabel: '🟡 微暖奶油',
      toneType: 'warm',
      desc: '经典全天候微暖日常方，弱颗粒+清晰度为 0 不发脏，喜欢柔和奶油暖调时很耐看。',
      tags: ['暖黄怀旧', '全天候', '人像', '扫街'],
      swatches: ['#efe2cf', '#dfb589', '#c9936d', '#8da0ad', '#48505c'],
      sim: 'Classic Chrome',
      dr: 'DR-Auto',
      grain: '弱 · 小',
      cce: '强',
      ccfxb: '弱',
      wb: 'Auto',
      wbShift: 'R:+2, B:-4',
      highlight: '-1',
      shadow: '-1',
      color: '+2',
      sharpness: '-2',
      nr: '-4',
      clarity: '0',
      iso: 'Auto (上限 6400)',
      ev: '+1/3 ~ +1',
      tip: '清晰度为 0 抓拍零延迟；如果觉得拍人或室内略偏黄，把 B:-4 改成 B:-1 或 0 立刻变清爽。'
    },
    {
      id: 'provia-positive',
      name: 'Provia Positive',
      slot: '',
      slotScene: '备选 · 日系动漫通透',
      toneLabel: '🟢 清透鲜明',
      toneType: 'fresh',
      desc: '新海诚风通透高饱和反转片感，色彩干净鲜明、蓝色深邃，拍晴空、樱花、电车很有动画感。',
      tags: ['清透不发黄', '日剧/日系', '晴天', '扫街'],
      swatches: ['#7dd3fc', '#3898d4', '#f7df81', '#f39ebc', '#3c4c63'],
      sim: 'Provia',
      dr: 'DR400',
      grain: '强 · 小',
      cce: '强',
      ccfxb: '强',
      wb: '自动 (白色优先)',
      wbShift: 'R:+2, B:-3',
      highlight: '-1',
      shadow: '+1',
      color: '+4',
      sharpness: '-1',
      nr: '-4',
      clarity: '+2',
      iso: 'Auto (上限 6400)',
      ev: '+1/3 ~ +1',
      tip: '晴天拍蓝天白云和花朵极通透；想完全去掉微暖可把 B:-3 改 B:0；抓拍时切连拍自动跳过 Clarity 延迟。'
    },
    {
      id: 'kodak-trix-400',
      name: 'Kodak Tri-X 400',
      slot: '',
      slotScene: '备选 · 高反差黑白',
      toneLabel: '⚪ 纯黑白',
      toneType: 'mono',
      desc: '经典粗颗粒高反差黑白，阴雨天光线平淡或想专心拍建筑光影线条时的杀手锏。',
      tags: ['黑白', '扫街'],
      swatches: ['#f1f5f9', '#cbd5e1', '#8896a8', '#4d5b6e', '#242c38'],
      sim: 'Acros (+Ye/+R/+G)',
      dr: 'DR200',
      grain: '强 · 大',
      cce: '强',
      ccfxb: '关',
      wb: '日光 (Daylight)',
      wbShift: 'R:+9, B:-9',
      highlight: '0',
      shadow: '+3',
      color: 'N/A (黑白)',
      sharpness: '+1',
      nr: '-4',
      clarity: '+4',
      iso: '1600 – 12800',
      ev: '+1/3 ~ +1',
      tip: '这套配方 ISO 越高越有老胶片粗颗粒质感（建议 ISO 1600 起步）；无偏黄问题，强光下可拉高快门压暗。'
    }
  ],

  subjects: [
    { id: 'portrait_solo', label: '单人虚化人像' },
    { id: 'portrait_group', label: '环境人像 / 合影' },
    { id: 'food', label: '美食 / 咖啡探店' },
    { id: 'street', label: '扫街抓拍行人' },
    { id: 'action', label: '萌宠 / 跑动抓拍' },
    { id: 'landscape', label: '山海风景 / 建筑' },
    { id: 'snow_bright', label: '雪景 / 白墙日系' },
    { id: 'long_exp', label: '丝滑湖水 / 车轨' },
    { id: 'night', label: '夜景霓虹 / 便利店' }
  ],

  lights: [
    { id: 'sunny', label: '顺光大晴天' },
    { id: 'backlight', label: '逆光 / 大光比' },
    { id: 'golden', label: '日落黄金时刻' },
    { id: 'cloudy', label: '阴天 / 树荫' },
    { id: 'indoor', label: '室内暖光' },
    { id: 'dark', label: '蓝调 / 夜晚' }
  ],

  troubleshoots: [
    {
      id: 'motion-blur',
      title: '主体糊了 / 人物有拖影',
      fix: '优先提高快门速度（快门太慢定不住运动）',
      detail: '走路行人快门至少 1/250s，跑动或宠物至少 1/500s。A 档下直接把自动 ISO 切到 AUTO 2，或拧到 S 档手动把快门拨快。'
    },
    {
      id: 'camera-shake',
      title: '整个画面都发虚（手抖）',
      fix: '确认 OIS 防抖已开 + 退回广角端 + 提快门',
      detail: 'X-M5 没有机身防抖。15mm 广角端手持静态最低 1/15s–1/30s，45mm 长焦端别低于 1/60s。按快门前轻呼一口气、双肘夹紧身体。'
    },
    {
      id: 'exposure-off',
      title: '画面太暗或过曝死白',
      fix: '别急着动光圈快门，先拧曝光补偿（EV）',
      detail: '逆光人像脸黑：加 +2/3 ~ +1 EV；大晴天白色衣服/天空过曝：减 -1/3 ~ -2/3 EV。如果阳光太猛快门顶到 1/4000s 仍过曝，开启“机械+电子快门”。'
    },
    {
      id: 'noisy',
      title: '暗部噪点太多、画质发脏',
      fix: '开大光圈 + 放慢快门到安全底线，把 ISO 压下来',
      detail: '用 XC 15-45mm 时，暗光尽量退回 15mm 端拿到 f/3.5 最大光圈（比 45mm 端 f/5.6 多进一倍多光），静态画面快门降到 1/30s 即可显著降 ISO。'
    },
    {
      id: 'dof',
      title: '背景不够虚化 / 风景边缘不够清晰',
      fix: '虚化靠“大光圈+长焦+靠近”；清晰靠“缩到 f/8”',
      detail: '套头光圈偏小，想拍虚化可以拉到 35–45mm、光圈开最大、离主体近一点且让主体离背景远一点；拍风景或多人合影直接缩到 f/5.6–f/8。'
    }
  ],

  checklist: [
    { id: 'c1', label: '电池已充满（检查屏幕电量格）' },
    { id: 'c2', label: '备用电池 / Type-C 充电宝已装包' },
    { id: 'c3', label: 'SD 卡已插好且剩余空间充足' },
    { id: 'c4', label: 'XC 15-45mm 镜头干净（带镜头布）' },
    { id: 'c5', label: '手机打开富士 XApp 蓝牙同步时间与定位' },
    { id: 'c6', label: '确认 C1–C4 配方与 AUTO ISO 1/2/3 就位' },
    { id: 'c7', label: '确认画质格式（JPEG 直出 或 RAW+JPEG）' },
    { id: 'c8', label: '确认镜头 OIS 防抖与对焦模式（AF-S / AF-C）' }
  ],

  inspirations: [
    { tag: '焦段挑战', text: '接下来 30 分钟，只用等效 35mm（23mm 端）拍满 10 张', hint: '固定焦段能逼自己用脚步构图，画面更有统一的故事感。' },
    { tag: '构图练习', text: '寻找 3 个“框中框”构图（门框、车窗、树枝、走廊）', hint: '用前景天然画框把主体框在里面，层次感立刻出来。' },
    { tag: '色彩捕捉', text: '拍一组红蓝或冷暖撞色的街头画面', hint: '搭配 清冷都市日剧 (C1) 或 Kodak Gold 200 (C3)，撞色会非常出彩。' },
    { tag: '视角变化', text: '把 X-M5 翻转屏翻出来，低角度贴近地面仰拍', hint: '利用 15mm 广角端仰拍建筑、路人或宠物，视觉张力拉满。' },
    { tag: '光影游戏', text: '只拍“影子”或“穿过缝隙的一束光”', hint: '对着亮部测光并减 -2/3 EV，或者直接切 Kodak Tri-X 400 黑白拍！' },
    { tag: '极简留白', text: '找一面干净的墙或大片天空，让主体只占画面 1/9', hint: '善用留白，避免把杂乱背景塞进画面。' },
    { tag: '倒影世界', text: '找玻璃橱窗、水洼或汽车后视镜拍倒影', hint: '稍微贴近反射面，能拍出很有电影感的叠影层次。' },
    { tag: '色彩主题', text: '选定一个颜色（比如黄色），收集 5 张包含它的街头瞬间', hint: '出租车、路牌、便利店招牌、雨伞都是绝佳素材。' }
  ]
};

// =========================================================================
// 状态管理与安全本地存储（默认打开曝光页）
// =========================================================================
const state = {
  activeTab: 'exposure',
  recipeFilter: '全部',
  openRecipeIds: new Set(['reggies-portra']),
  subject: 'street',
  light: 'sunny',
  openTroubleshootId: 'motion-blur',
  checkedItems: {},
  inspireIndex: 0,
  nightMode: false
};

function safeGetStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('已复制配方参数');
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('已复制配方参数');
  } catch (e) {
    showToast('复制失败，请手动截屏保存');
  }
}

function applyTheme() {
  document.body.classList.toggle('theme-night', state.nightMode);
  document.getElementById('themeIcon').textContent = state.nightMode ? '🎨' : '🌙';
  document.getElementById('themeLabel').textContent = state.nightMode ? '水彩' : '夜间';
}

function renderSlots() {
  const grid = document.getElementById('slotGrid');
  const slotted = APP_DATA.recipes.filter(r => r.slot);
  grid.innerHTML = slotted.map(r => `
    <button type="button" class="slot-btn" data-slot="${r.slot}" data-jump-recipe="${r.id}">
      <div class="slot-top">
        <span class="slot-code">${r.slot}</span>
        <span class="slot-ev">EV ${r.ev}</span>
      </div>
      <div class="slot-name">${r.name}</div>
      <div class="slot-scene">${r.slotScene}</div>
    </button>
  `).join('');
}

function renderRecipeFilters() {
  const filters = ['全部', '清透不发黄', '暖黄怀旧', '日剧/日系', '人像', '扫街', '夜景', '黑白'];
  const row = document.getElementById('recipeFilters');
  row.innerHTML = filters.map(f => `
    <button type="button" class="chip ${state.recipeFilter === f ? 'active' : ''}" data-filter="${f}">${f}</button>
  `).join('');
}

function renderRecipes() {
  const list = document.getElementById('recipeList');
  const filtered = state.recipeFilter === '全部'
    ? APP_DATA.recipes
    : APP_DATA.recipes.filter(r => r.tags.includes(state.recipeFilter));

  document.getElementById('recipeCount').textContent = `显示 ${filtered.length} 套`;

  list.innerHTML = filtered.map(r => {
    const isOpen = state.openRecipeIds.has(r.id);
    const isFast = r.clarity === '0';
    return `
      <article class="recipe-card ${isOpen ? 'open' : ''}" id="recipe-${r.id}">
        <div class="swatch-bar">
          ${r.swatches.map(c => `<span class="swatch-dab" style="background:${c}"></span>`).join('')}
        </div>
        <button type="button" class="recipe-summary" data-toggle-recipe="${r.id}" aria-expanded="${isOpen}">
          <div class="recipe-head">
            <div class="recipe-title-wrap">
              <span class="recipe-name">${r.name}</span>
              ${r.slot ? `<span class="badge badge-slot">${r.slot}</span>` : ''}
              ${r.toneLabel ? `<span class="badge badge-tone-${r.toneType || 'cool'}">${r.toneLabel}</span>` : ''}
              ${isFast
                ? '<span class="badge badge-fast">⚡ 零延迟</span>'
                : `<span class="badge badge-warn">⏱ Clarity ${r.clarity}</span>`}
            </div>
            <span class="chevron">▼</span>
          </div>
          <p class="recipe-desc">${r.desc}</p>
          <div class="quick-metrics">
            <span class="metric-pill">${r.sim}</span>
            <span class="metric-pill">WB ${r.wb} (${r.wbShift})</span>
            <span class="metric-pill">EV ${r.ev}</span>
          </div>
        </button>
        <div class="recipe-details">
          <div class="param-grid">
            <div class="param-box"><div class="param-label">胶片模拟</div><div class="param-val">${r.sim}</div></div>
            <div class="param-box"><div class="param-label">动态范围</div><div class="param-val">${r.dr}</div></div>
            <div class="param-box"><div class="param-label">白平衡</div><div class="param-val">${r.wb}</div></div>
            <div class="param-box"><div class="param-label">白平衡偏移</div><div class="param-val">${r.wbShift}</div></div>
            <div class="param-box"><div class="param-label">高光 / 阴影</div><div class="param-val">H:${r.highlight} / S:${r.shadow}</div></div>
            <div class="param-box"><div class="param-label">色彩 / 锐度</div><div class="param-val">C:${r.color} / S:${r.sharpness}</div></div>
            <div class="param-box"><div class="param-label">颗粒效果</div><div class="param-val">${r.grain}</div></div>
            <div class="param-box"><div class="param-label">色彩效果 / 蓝效应</div><div class="param-val">${r.cce} / ${r.ccfxb}</div></div>
            <div class="param-box"><div class="param-label">降噪 / 清晰度</div><div class="param-val">NR:${r.nr} / CL:${r.clarity}</div></div>
            <div class="param-box"><div class="param-label">ISO / 曝光补偿</div><div class="param-val">${r.ev}</div></div>
          </div>
          <div class="recipe-tip">💡 ${r.tip}</div>
          <div class="recipe-actions">
            <button type="button" class="btn-small" data-copy-recipe="${r.id}">📋 复制完整参数</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function computeExposureAdvice(subject, light) {
  let mode = 'A 档（光圈优先）';
  let focal = '23mm (等效 35mm)';
  let aperture = '当前焦段最大';
  let shutter = '自动 ≥ 1/125s';
  let autoIso = 'AUTO 1 (上限3200)';
  let ev = '+1/3 EV';
  let focus = 'AF-S · 单点对焦';
  let recipe = '清冷都市日剧 (C1)';
  let reason = '';

  if (subject === 'portrait_solo') {
    focal = (light === 'indoor' || light === 'dark') ? '23–35mm (兼顾进光)' : '35–45mm (等效50–69mm)';
    aperture = '当前焦段最大 (f/4.2–5.6)';
    focus = 'AF-S · 人脸/眼部识别';
    if (light === 'sunny') {
      shutter = '自动 ≥ 1/125s'; autoIso = 'AUTO 1 (上限3200)'; ev = '+1/3 ~ +2/3 EV'; recipe = '日系空气感 (C2)';
      reason = '拉到 35–45mm 端全开光圈并离主体近一点，套头也能拍出自然虚化，人物脸部不变形。';
    } else if (light === 'backlight') {
      shutter = '自动 ≥ 1/125s'; autoIso = 'AUTO 1 (开 DR400)'; ev = '+2/3 ~ +1 1/3 EV'; recipe = '清冷都市日剧 (C1)';
      reason = '逆光人像最容易把脸拍黑！务必大胆加曝光补偿保住面部亮度，背景略过曝反而自带日系通透感。';
    } else if (light === 'golden') {
      shutter = '自动 ≥ 1/125s'; autoIso = 'AUTO 1 (上限3200)'; ev = '+1/3 ~ +2/3 EV'; recipe = 'Kodak Gold 200 (C3)';
      reason = '日落暖光配 Kodak Gold 200 发丝会自带金边，让人物侧对夕阳最出立体感。';
    } else if (light === 'cloudy') {
      shutter = '自动 ≥ 1/125s'; autoIso = 'AUTO 1 (上限3200)'; ev = '+1/3 ~ +2/3 EV'; recipe = '清冷都市日剧 (C1)';
      reason = '阴天是最柔和的天然柔光箱，全开光圈不用担心阴影生硬，肤色还原最稳。';
    } else if (light === 'indoor') {
      shutter = '自动 ≥ 1/60s–1/125s'; autoIso = 'AUTO 3 或 AUTO 1'; ev = '+1/3 EV'; recipe = '清冷都市日剧 (C1)';
      reason = '室内尽量用 23mm 端保住约 f/4.2 进光量，让人物靠近窗户或暖灯借光，ISO 会干净很多。';
    } else {
      focal = '15–23mm (拿最大光圈)'; shutter = '自动 ≥ 1/30s–1/60s'; autoIso = 'AUTO 3 (上限6400)'; ev = '0 ~ +1/3 EV'; recipe = 'Pushed CineStill 800T (C4)';
      reason = '夜晚人像借橱窗/路灯照亮脸部，广角端开 f/3.5 + OIS，提醒人物停顿 1 秒防糊。';
    }
  } else if (subject === 'portrait_group') {
    focal = '15–23mm (等效23–35mm)';
    focus = 'AF-S · 人脸识别 / 对焦前排';
    if (light === 'indoor' || light === 'dark') {
      aperture = 'f/4 – f/5.6 (全员同排站)'; shutter = '自动 ≥ 1/60s (开 OIS)'; autoIso = 'AUTO 3 (上限6400)'; ev = '+1/3 EV'; recipe = '清冷都市日剧 (C1)';
      reason = '暗光合影光圈不能缩太小否则太暗，尽量让大家站成同一排避免后排失焦，快门守住 1/60s。';
    } else {
      aperture = 'f/5.6 – f/8 (前后排都清)'; shutter = '自动 ≥ 1/125s'; autoIso = 'AUTO 1 (上限3200)';
      ev = light === 'backlight' ? '+2/3 ~ +1 EV' : '+1/3 EV';
      recipe = light === 'golden' ? 'Kodak Gold 200 (C3)' : '日系空气感 (C2)';
      reason = '环境人像和多人合影需要把背景地标和前后排人脸都拍清楚，缩到 f/5.6–f/8 最保险；广角端别把人放最边缘防拉伸。';
    }
  } else if (subject === 'food') {
    focal = '23–35mm (等效35–50mm)'; focus = 'AF-S · 单点对焦主菜';
    aperture = (light === 'sunny' || light === 'cloudy') ? 'f/4.5 – f/5.6' : '当前焦段最大';
    shutter = '自动 ≥ 1/60s (开 OIS)';
    autoIso = light === 'indoor' || light === 'dark' ? 'AUTO 3 (上限6400)' : 'AUTO 1 (上限3200)';
    ev = light === 'backlight' ? '+2/3 EV' : '+1/3 ~ +2/3 EV';
    recipe = light === 'indoor' ? '清冷都市日剧 (C1)' : '日系空气感 (C2)';
    reason = '拍美食别用 15mm 广角贴太近（盘子会变形），23–35mm 视角最自然；微加 +1/3 EV 会让食物更有食欲，想拍满桌菜清晰就缩到 f/5.6。';
  } else if (subject === 'street') {
    focal = (light === 'dark') ? '15–23mm (广角大进光)' : '23mm (等效35mm挂机)';
    focus = 'AF-C · 区域对焦';
    if (light === 'sunny' || light === 'golden') {
      aperture = 'f/5.6 – f/8 (防跑焦)'; shutter = '自动 ≥ 1/250s'; autoIso = 'AUTO 2 (上限6400)';
      ev = light === 'golden' ? '0 ~ +1/3 EV' : '0 EV';
      recipe = light === 'golden' ? 'Kodak Gold 200 (C3)' : '清冷都市日剧 (C1)';
      reason = '晴天扫街缩到 f/5.6–f/8 景深厚、抬手盲拍不易跑焦，AUTO 2 守住 1/250s 定格走动行人。';
    } else if (light === 'backlight') {
      aperture = 'f/5.6'; shutter = '自动 ≥ 1/250s'; autoIso = 'AUTO 2 (开 DR400)'; ev = '-1/3 EV (拍剪影) 或 +2/3 (要细节)'; recipe = 'Kodak Tri-X 400';
      reason = '逆光扫街光影反差极强，减 EV 可以直接拍出高级剪影，切黑白 Tri-X 400 质感拉满。';
    } else if (light === 'cloudy') {
      aperture = 'f/4.2 – f/5.6'; shutter = '自动 ≥ 1/250s'; autoIso = 'AUTO 2 (上限6400)'; ev = '+1/3 EV'; recipe = '清冷都市日剧 (C1)';
      reason = '阴天光量略降，光圈开大一点给快门留余地，AUTO 2 保住 1/250s 不拍糊。';
    } else {
      aperture = '当前焦段最大 (f/3.5–4.2)'; shutter = '自动 ≥ 1/125s–1/250s'; autoIso = 'AUTO 2 (上限6400–12800)';
      ev = light === 'dark' ? '-1/3 EV (保霓虹)' : '0 EV';
      recipe = light === 'dark' ? 'Pushed CineStill 800T (C4)' : '清冷都市日剧 (C1)';
      reason = '室内或夜晚扫街优先全开光圈换快门，宁可 ISO 高一点带颗粒也别让主体拖影。';
    }
  } else if (subject === 'action') {
    mode = 'S 档（快门优先）';
    focal = (light === 'indoor' || light === 'dark') ? '15–23mm (拿最大光圈)' : '23–45mm (视距离)';
    aperture = '机身自动全开'; focus = 'AF-C · 广域/动物识别 + CH 连拍'; recipe = '清冷都市日剧 (C1) ⚡零延迟';
    if (light === 'sunny' || light === 'golden' || light === 'backlight') {
      shutter = '1/500s – 1/1000s'; autoIso = 'AUTO 2 (上限6400)'; ev = light === 'backlight' ? '+2/3 EV' : '0 EV';
      reason = '拍宠物/跑动时快门是第一位！切 S 档锁死 1/500s 以上，开连拍会自动跳过清晰度延迟，抓拍最稳。';
    } else if (light === 'cloudy') {
      shutter = '1/500s'; autoIso = 'AUTO 2 (上限6400)'; ev = '+1/3 EV';
      reason = '阴天照样锁 1/500s 定格动作，把光圈和 ISO 交给机身自动平衡。';
    } else {
      shutter = '1/250s – 1/500s'; autoIso = '上限放开至 12800'; ev = '-1/3 EV';
      reason = '暗光拍动体尽量退回 15mm 端拿 f/3.5 最大进光量，或借路灯/窗边光线抓拍。';
    }
  } else if (subject === 'landscape') {
    focal = '15–23mm (等效23–35mm)'; focus = 'AF-S · 单点对焦中景主体';
    if (light === 'dark' || light === 'indoor') {
      aperture = '15mm 端 f/3.5 – f/4'; shutter = '自动 ≥ 1/30s (必开 OIS)'; autoIso = 'AUTO 3 (上限6400)'; ev = '-1/3 EV'; recipe = 'Pushed CineStill 800T (C4)';
      reason = '暗光大景优先退回 15mm 端开大光圈，配 OIS 端稳相机压低快门换更纯净的暗部。';
    } else {
      aperture = 'f/8（套头最锐甜点）'; shutter = '自动 ≥ 1/125s (阴天 ≥1/60s)'; autoIso = 'AUTO 1 (尽量保持低 ISO)';
      ev = light === 'sunny' ? '-1/3 ~ 0 EV' : (light === 'backlight' ? '-1/3 EV 保天空' : '+1/3 EV');
      recipe = light === 'golden' ? 'Kodak Gold 200 (C3)' : '日系空气感 (C2)';
      reason = '山海和建筑追求从近到远都锐利，f/8 是 XC 15-45mm 边缘画质最佳光圈；大光比宁可略欠曝保住云层高光。';
    }
  } else if (subject === 'snow_bright') {
    focal = '15–23mm (大景) / 35mm (小品)';
    aperture = (light === 'indoor' || light === 'dark') ? 'f/4 – f/5.6' : 'f/5.6 – f/8';
    shutter = '自动 ≥ 1/125s'; autoIso = 'AUTO 1 (开 DR400)'; ev = '+2/3 ~ +1 EV (白加黑减！)'; focus = 'AF-S · 单点对焦建筑/主体'; recipe = 'Provia Positive';
    reason = '大面积白雪、白墙或日系亮景会让相机测光误判变灰！务必按“白加黑减”加 +2/3~+1 EV，同时盯一眼直方图最右边别撞墙死白。';
  } else if (subject === 'long_exp') {
    mode = 'S 档或 M 档（必须架稳！）'; focal = '15–23mm (等效23–35mm)';
    aperture = (light === 'dark') ? 'f/8 – f/11 (可出星芒)' : 'f/11 (白天需配 ND 镜)';
    shutter = (light === 'dark' || light === 'golden') ? '1s – 4s (车轨/丝滑水面)' : '1s – 2s (太亮则降快门或加ND)';
    autoIso = '手动锁 ISO 160 (关 DR400)'; ev = light === 'dark' ? '-1/3 EV' : '0 EV'; focus = 'AF-S 对好焦后切 MF 锁定';
    recipe = light === 'dark' ? 'Pushed CineStill 800T (C4)' : 'Provia Positive';
    reason = '拍镜面湖水或车轨必须架三脚架或压在栏杆石墩上，且务必【关闭镜头 OIS】+ 开启【2 秒定时自拍】防止按快门震动！';
  } else {
    focal = '15mm 端 (等效23mm · 最大进光)'; aperture = 'f/3.5 全开'; shutter = '自动 ≥ 1/15s–1/30s (必开 OIS)';
    autoIso = 'AUTO 3 (上限6400–12800)'; ev = '-1/3 ~ -2/3 EV (压住霓虹高光)'; focus = 'AF-S · 单点对焦招牌亮处边缘'; recipe = 'Pushed CineStill 800T (C4)';
    reason = '夜景核心四步：退回 15mm 拿 f/3.5 最大光圈 + 开 OIS + 减 EV 还原夜色暗部防招牌过曝 + 找栏杆/墙面借力稳住机身。';
  }

  return { mode, focal, aperture, shutter, autoIso, ev, focus, recipe, reason };
}

function renderExposureDecision() {
  const subEl = document.getElementById('subjectOptions');
  const lightEl = document.getElementById('lightOptions');
  const resEl = document.getElementById('decisionResult');

  subEl.innerHTML = APP_DATA.subjects.map(s => `
    <button type="button" class="opt-btn ${state.subject === s.id ? 'selected' : ''}" data-subject="${s.id}">${s.label}</button>
  `).join('');

  lightEl.innerHTML = APP_DATA.lights.map(l => `
    <button type="button" class="opt-btn ${state.light === l.id ? 'selected' : ''}" data-light="${l.id}">${l.label}</button>
  `).join('');

  const advice = computeExposureAdvice(state.subject, state.light);
  resEl.innerHTML = `
    <div class="result-head">
      <span class="mode-badge">${advice.mode}</span>
      <span class="badge badge-info">${advice.autoIso}</span>
    </div>
    <div class="result-grid">
      <div class="param-box"><div class="param-label">推荐焦段 (15-45)</div><div class="param-val">${advice.focal}</div></div>
      <div class="param-box"><div class="param-label">光圈建议</div><div class="param-val">${advice.aperture}</div></div>
      <div class="param-box"><div class="param-label">快门控制</div><div class="param-val">${advice.shutter}</div></div>
      <div class="param-box"><div class="param-label">曝光补偿 (EV)</div><div class="param-val">${advice.ev}</div></div>
      <div class="param-box"><div class="param-label">对焦模式</div><div class="param-val">${advice.focus}</div></div>
      <div class="param-box"><div class="param-label">搭档胶片配方</div><div class="param-val">${advice.recipe}</div></div>
    </div>
    <div class="result-reason"><strong>为什么这样设：</strong>${advice.reason}</div>
  `;
}

function renderTroubleshoots() {
  const el = document.getElementById('troubleshootList');
  el.innerHTML = APP_DATA.troubleshoots.map(t => {
    const isOpen = state.openTroubleshootId === t.id;
    return `
      <div class="accordion-item ${isOpen ? 'open' : ''}">
        <button type="button" class="accordion-trigger" data-troubleshoot="${t.id}" aria-expanded="${isOpen}">
          <span>${t.title}</span>
          <span class="chevron">▼</span>
        </button>
        <div class="accordion-body">
          <div class="fix-step">👉 ${t.fix}</div>
          <div>${t.detail}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderChecklist() {
  const container = document.getElementById('checklistItems');
  const total = APP_DATA.checklist.length;
  const doneCount = APP_DATA.checklist.filter(item => state.checkedItems[item.id]).length;

  document.getElementById('checklistCount').textContent = `${doneCount} / ${total}`;
  document.getElementById('checklistStatus').textContent = doneCount === total ? '🎉 全部就绪，出发扫街！' : '出发前核对';
  document.getElementById('checklistBar').style.width = `${Math.round((doneCount / total) * 100)}%`;

  container.innerHTML = APP_DATA.checklist.map(item => {
    const done = !!state.checkedItems[item.id];
    return `
      <div class="check-item ${done ? 'done' : ''}" data-check-id="${item.id}" role="checkbox" aria-checked="${done}" tabindex="0">
        <span class="check-box">${done ? '✓' : ''}</span>
        <span class="check-label">${item.label}</span>
      </div>
    `;
  }).join('');
}

function renderInspiration() {
  const item = APP_DATA.inspirations[state.inspireIndex];
  document.getElementById('inspireTag').textContent = item.tag;
  document.getElementById('inspireText').textContent = item.text;
  document.getElementById('inspireHint').textContent = item.hint;
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.toggle('active', p.id === `panel-${tabName}`);
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.jumpToRecipe = function(id) {
  switchTab('recipes');
  state.recipeFilter = '全部';
  state.openRecipeIds.add(id);
  renderRecipeFilters();
  renderRecipes();
  setTimeout(() => {
    const card = document.getElementById(`recipe-${id}`);
    if (card) {
      card.classList.add('highlighted');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => card.classList.remove('highlighted'), 1400);
    }
  }, 60);
};

function initEvents() {
  document.getElementById('themeToggle').addEventListener('click', () => {
    state.nightMode = !state.nightMode;
    safeSetStorage('xm5_night_mode', state.nightMode);
    applyTheme();
    showToast(state.nightMode ? '已切至夜间护眼模式' : '已切回小清新水彩手账');
  });

  document.querySelector('.bottom-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-btn');
    if (!btn) return;
    switchTab(btn.dataset.tab);
  });

  document.getElementById('slotGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump-recipe]');
    if (!btn) return;
    const id = btn.dataset.jumpRecipe;
    state.recipeFilter = '全部';
    state.openRecipeIds.add(id);
    renderRecipeFilters();
    renderRecipes();
    const card = document.getElementById(`recipe-${id}`);
    if (card) {
      card.classList.add('highlighted');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => card.classList.remove('highlighted'), 1400);
    }
  });

  document.getElementById('recipeFilters').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    state.recipeFilter = chip.dataset.filter;
    renderRecipeFilters();
    renderRecipes();
  });

  document.getElementById('recipeList').addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy-recipe]');
    if (copyBtn) {
      const r = APP_DATA.recipes.find(item => item.id === copyBtn.dataset.copyRecipe);
      if (r) {
        const text = `${r.name} (X-M5)\n胶片模拟: ${r.sim} | DR: ${r.dr}\n白平衡: ${r.wb} (${r.wbShift})\n高光:${r.highlight} 阴影:${r.shadow} 色彩:${r.color} 锐度:${r.sharpness} 降噪:${r.nr} 清晰度:${r.clarity}\n颗粒: ${r.grain} | CCE: ${r.cce} | 蓝效应: ${r.ccfxb}\n曝光补偿: ${r.ev}`;
        copyText(text);
      }
      return;
    }
    const toggleBtn = e.target.closest('[data-toggle-recipe]');
    if (!toggleBtn) return;
    const id = toggleBtn.dataset.toggleRecipe;
    if (state.openRecipeIds.has(id)) {
      state.openRecipeIds.delete(id);
    } else {
      state.openRecipeIds.add(id);
    }
    renderRecipes();
  });

  document.getElementById('subjectOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-subject]');
    if (!btn) return;
    state.subject = btn.dataset.subject;
    renderExposureDecision();
  });

  document.getElementById('lightOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-light]');
    if (!btn) return;
    state.light = btn.dataset.light;
    renderExposureDecision();
  });

  document.getElementById('troubleshootList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-troubleshoot]');
    if (!btn) return;
    const id = btn.dataset.troubleshoot;
    state.openTroubleshootId = state.openTroubleshootId === id ? null : id;
    renderTroubleshoots();
  });

  const toggleCheck = (id) => {
    state.checkedItems[id] = !state.checkedItems[id];
    safeSetStorage('xm5_checklist', state.checkedItems);
    renderChecklist();
  };

  document.getElementById('checklistItems').addEventListener('click', (e) => {
    const item = e.target.closest('[data-check-id]');
    if (!item) return;
    toggleCheck(item.dataset.checkId);
  });

  document.getElementById('checklistItems').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const item = e.target.closest('[data-check-id]');
      if (!item) return;
      e.preventDefault();
      toggleCheck(item.dataset.checkId);
    }
  });

  document.getElementById('resetChecklistBtn').addEventListener('click', () => {
    state.checkedItems = {};
    safeSetStorage('xm5_checklist', state.checkedItems);
    renderChecklist();
    showToast('已重置出发清单');
  });

  document.getElementById('drawInspireBtn').addEventListener('click', () => {
    let next = state.inspireIndex;
    while (next === state.inspireIndex && APP_DATA.inspirations.length > 1) {
      next = Math.floor(Math.random() * APP_DATA.inspirations.length);
    }
    state.inspireIndex = next;
    renderInspiration();
  });
}

(function init() {
  state.nightMode = safeGetStorage('xm5_night_mode', false);
  state.checkedItems = safeGetStorage('xm5_checklist', {});
  applyTheme();
  renderSlots();
  renderRecipeFilters();
  renderRecipes();
  renderExposureDecision();
  renderTroubleshoots();
  renderChecklist();
  renderInspiration();
  if (typeof initGuideTab === 'function') initGuideTab();
  initEvents();
})();
