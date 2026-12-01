// ============================================================
// 千问办公走进双钱轮胎 · 交付 PPTX 生成
// Slide: 16:10 (13.33 x 7.5 in)
// ============================================================

const PptxGenJS = require('pptxgenjs');
const pres = new PptxGenJS();
// Force exact slide size — standard 16:9 widescreen (13.33 x 7.5 in)
pres.defineLayout({ name: 'CUSTOM', width: 13.33, height: 7.5 });
pres.layout = 'CUSTOM';

// --- Dimensions ---
const SLIDE_W = 13.33;
const SLIDE_H = 7.5;
const M = 0.5; // margin
const CW = SLIDE_W - 2*M;

// --- Palette (matches HTML) ---
const C = {
  BG:      'F7F3EC',  // 米白
  WHITE:   'FFFFFF',
  INK:     '1C1B19',  // 深墨
  MUTED:   '6E6659',
  RULE:    'DED4C5',
  NAVY:    '1E3A5F',  // 深蓝主色
  NAVY_B:  '142B4A',
  NAVY_SOFT:'E8EDF3',
  ORANGE:  'C8451A',  // 橙色强调
  ORANGE_SOFT:'F4E2D6',
  GRAY:    '9AA0A8',
  DARK:    '2B2F38',
};

// --- Font ---
const FONT = 'Microsoft YaHei';

// ============================================================
// Helpers
// ============================================================
function addBase(slide, { noBrand=false, noTopTag=false, topTag='QWEN WORK · 千问办公走进双钱轮胎', num='00', showNum=false, subTag='' } = {}) {
  // Background
  slide.background = { color: C.BG };
  // Bottom brand bar
  if (!noBrand) {
    slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: SLIDE_H-0.42, w: SLIDE_W, h: 0.42, fill: { color: C.NAVY }, line: { width: 0 } });
    slide.addText('千问办公', { x: 0.6, y: SLIDE_H-0.42, w: 2, h: 0.42, fontFace: FONT, fontSize: 10, bold: true, color: C.WHITE, valign: 'middle', margin: 0 });
    slide.addText('·  走进双钱轮胎 ·  功能介绍', { x: 2.5, y: SLIDE_H-0.42, w: 10, h: 0.42, fontFace: FONT, fontSize: 10, color: 'A9B4C1', valign: 'middle', margin: 0 });
  }
  // Top section tag
  if (!noTopTag) {
    slide.addText(topTag + (subTag ? '  ·  '+subTag : ''), { x: M, y: M, w: 12, h: 0.32, fontFace: FONT, fontSize: 9, color: C.GRAY, bold: true, charSpacing: 2 });
  }
  // Big number on left
  if (showNum) {
    slide.addText(num, { x: M, y: 1.0, w: 1.4, h: 1.2, fontFace: FONT, fontSize: 48, bold: true, color: C.ORANGE, valign: 'top', margin: 0 });
  }
}

function slideTitle(slide, main, sub='', opts={}) {
  const { big=false } = opts;
  const y = 1.0;
  slide.addText(main, { x: M+1.5, y, w: 11.0, h: 0.9, fontFace: FONT, fontSize: big?34:30, bold: true, color: C.NAVY, valign: 'top', margin: 0 });
  if (sub) {
    slide.addText(sub, { x: M+1.5, y: y+0.9, w: 11.0, h: 0.4, fontFace: FONT, fontSize: 13, color: C.MUTED, valign: 'top', margin: 0 });
  }
}

function card(slide, x, y, w, h, opts={}) {
  const { bg=C.WHITE, border=true, borderColor=C.RULE, radius=0.06, shadow=false } = opts;
  const shape = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, radius,
    fill: { color: bg },
    line: border ? { color: borderColor, width: 0.75 } : { width: 0 },
  });
  shape.addText = function(text, o={}) {
    return slide.addText(text, { x: this.x+this.padding, y: this.y+this.padding, w: this.w-2*this.padding, h: this.h-2*this.padding, fontFace: FONT, ...o });
  };
  return shape;
}

function capTitle(slide, x, y, w, num, title, opts={}) {
  const { size=18 } = opts;
  // left dot
  slide.addShape(pres.shapes.OVAL, { x, y: y+size/2-0.08, w: 0.16, h: 0.16, fill: { color: C.ORANGE }, line: { width: 0 } });
  slide.addText(num, { x: x+0.3, y: y, w: 0.6, h: size*0.6, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, valign: 'middle', margin: 0, charSpacing: 2 });
  slide.addText(title, { x: x+0.9, y: y, w: w-0.9, h: size*0.6, fontFace: FONT, fontSize: size, bold: true, color: C.NAVY, valign: 'middle', margin: 0 });
}

// ============================================================
// SLIDE 1 · Cover
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: C.NAVY };
  // Large cover image, fill right 55%
  slide.addImage({ path: 'assets/cover_2483x1375.jpg', x: 5.8, y: 0, w: 7.53, h: 7.5 });
  // Left dark band
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 5.8, h: 7.5, fill: { color: C.NAVY }, line: { width: 0 } });
  // Left bottom overlay to blend
  slide.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 0, w: 1.3, h: 7.5, fill: { color: C.NAVY }, line: { width: 0 }, transparency: 5 });

  // Label
  slide.addText('QWEN WORK', { x: 0.7, y: 1.0, w: 4.5, h: 0.4, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 6, margin: 0 });
  slide.addText('千问办公走进双钱轮胎', { x: 0.7, y: 1.45, w: 5.2, h: 1.2, fontFace: FONT, fontSize: 32, bold: true, color: C.WHITE, charSpacing: 2, margin: 0 });
  slide.addText('功能介绍 · 现场交付', { x: 0.7, y: 2.55, w: 5, h: 0.5, fontFace: FONT, fontSize: 16, color: 'A9B4C1', margin: 0 });

  // Three chips
  const chips = [
    { t: '对象', v: '管理层 / 业务部门' },
    { t: '时长', v: '约 55 分钟' },
    { t: '形式', v: '宣讲 + 实机演示' },
  ];
  let cy = 4.0;
  chips.forEach(c => {
    slide.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: cy, w: 4.2, h: 0.7, fill: { color: '244063' }, line: { width: 0 }, radius: 0 });
    slide.addText(c.t, { x: 0.95, y: cy, w: 1, h: 0.7, fontFace: FONT, fontSize: 11, bold: true, color: C.WHITE, valign: 'middle', margin: 0, charSpacing: 1 });
    slide.addText(c.v, { x: 1.8, y: cy, w: 3, h: 0.7, fontFace: FONT, fontSize: 12, color: 'A9B4C1', valign: 'middle', margin: 0 });
    cy += 0.82;
  });

  // Bottom tag
  slide.addText('不止于对话，更注重交付', { x: 0.7, y: 6.6, w: 4.5, h: 0.4, fontFace: FONT, fontSize: 12, bold: true, color: C.WHITE, margin: 0 });
  slide.addText('QwenWork · 2026', { x: 0.7, y: 7.0, w: 3, h: 0.3, fontFace: FONT, fontSize: 10, color: C.GRAY, margin: 0 });
}

// ============================================================
// SLIDE 2 · Agenda
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: 'AGENDA', subTag: '今天一起聊这十件事', showNum: true, num: '目' });
  const items = [
    ['01','开场','对齐今天的目标，把听介绍变成聊场景'],
    ['02','我们理解的双钱','百年企业的复杂度，和 AI 办公最能帮上忙的地方'],
    ['03','一个判断','AI 办公的分水岭：对话 → 交付'],
    ['04','千问办公是什么','一个入口 · 一套能力 · 一个闭环'],
    ['05','三个双钱场景','经营分析 · 海外投标 · 质量 8D'],
    ['06','六大核心能力','每项能力对应一份能直接用的成果'],
    ['07','和传统 AI 的区别','聊天 vs 干活 · 个人 vs 团队'],
    ['08','企业级保障','安全 · 合规 · 权限 · 沉淀'],
    ['09','全链路可落地场景','一张图看清千问在各岗位怎么接活'],
    ['10','90 天落地','不铺摊子 · 先跑三个场景'],
    ['11','常见问答预案','AI 会不会胡说 / 数据安全 / 和现有系统的关系'],
    ['12','收尾','把时间还给判断'],
  ];
  items.forEach((it, i) => {
    const col = i % 2; const row = Math.floor(i / 2);
    const cx = M + col * 6.3;
    const cy = 1.8 + row * 1.02;
    // num
    slide.addText(it[0], { x: cx, y: cy, w: 0.5, h: 0.7, fontFace: FONT, fontSize: 14, bold: true, color: C.ORANGE, margin: 0 });
    // title
    slide.addText(it[1], { x: cx+0.55, y: cy, w: 5.6, h: 0.4, fontFace: FONT, fontSize: 16, bold: true, color: C.NAVY, margin: 0 });
    // desc
    slide.addText(it[2], { x: cx+0.55, y: cy+0.4, w: 5.6, h: 0.4, fontFace: FONT, fontSize: 11, color: C.MUTED, margin: 0 });
  });
}

// ============================================================
// SLIDE 3 · 01 开场
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '01 · OPENING', showNum: true, num: '01' });
  slideTitle(slide, '开场', '先不说产品，先对齐三件事');

  // Agenda cards
  const cards = [
    { t: '聊能力', d: '千问办公能替大家把哪些活干完', n: '01' },
    { t: '聊场景', d: '在双钱的具体岗位和流程上怎么落地', n: '02' },
    { t: '聊路径', d: '如果要试，怎么用最小代价看到真实效果', n: '03' },
  ];
  cards.forEach((c, i) => {
    const x = M + i * 4.2;
    const y = 2.4;
    const box = slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.95, h: 3.4, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    // top orange bar
    slide.addShape(pres.shapes.RECTANGLE, { x: x+0.08, y: y+0.08, w: 0.08, h: 3.24, fill: { color: C.ORANGE }, line: { width: 0 } });
    // big num
    slide.addText(c.n, { x: x+0.35, y: y+0.25, w: 0.8, h: 1.0, fontFace: FONT, fontSize: 34, bold: true, color: C.ORANGE, margin: 0 });
    slide.addText(c.t, { x: x+0.35, y: y+1.35, w: 3.3, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(c.d, { x: x+0.35, y: y+1.95, w: 3.3, h: 1.2, fontFace: FONT, fontSize: 12.5, color: C.MUTED, margin: 0, breakLine: true });
  });

  // Quote
  slide.addShape(pres.shapes.RECTANGLE, { x: M, y: 6.0, w: SLIDE_W-2*M, h: 0.7, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('过程中大家随时可以打断，特别是当我说到的场景和您的实际工作对不上时——请一定告诉我。', { x: M+0.3, y: 6.05, w: SLIDE_W-2*M-0.6, h: 0.6, fontFace: FONT, fontSize: 13, italic: true, color: C.NAVY, margin: 0 });
}

// ============================================================
// SLIDE 4 · 02 我们理解的双钱
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '02 · 双钱素描', showNum: true, num: '02' });
  slideTitle(slide, '我们理解的双钱', '百年轮胎企业的四个现实痛点');

  // Intro paragraph
  slide.addText(
    '1929 年的"双钱"、1935 年的"回力"，隶属上海华谊集团，国内轮胎行业首家上市公司。产品线覆盖全钢载重、轻卡、工程、工业、农业子午线、半钢乘用和斜交系列，产品出口一百多个国家和地区。\n这样一家多基地、多品牌、多语言的企业，办公的复杂度是天然存在的——而这恰恰是 AI 办公最能帮上忙的地方。',
    { x: M+1.5, y: 2.1, w: SLIDE_W-2*M-1.5, h: 1.8, fontFace: FONT, fontSize: 12.5, color: C.DARK, margin: 0, valign: 'top', breakLine: true }
  );

  // 4 pain point cards
  const pain = [
    { t: '材料多、要求高', d: '经营分析、质量月报、投标文件、经销商大会……格式要求高，重复劳动多，且往往压在少数"会写材料"的人身上。', tag: '生产 / 质量 / 市场' },
    { t: '数据散、口径乱', d: '销量在销售的表里，库存在系统里，费用在财务的表里。想做一次跨区域、跨产品线的对比，先要花两天对数、合并、改格式。', tag: '经营 / 财务' },
    { t: '经验沉不下去', d: '老师傅的判断、项目复盘、客诉处理过程，散在文档和聊天记录里。人一调岗、一退休，知识就断层，新人只能重新踩坑。', tag: '质量 / 研发' },
    { t: '海外响应要快', d: '一百多个国家和地区，时差、语言、标书、认证、法规。客户一封邮件过来，响应速度本身就是竞争力。', tag: '出口 / 国际' },
  ];
  pain.forEach((p, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * 6.3, y = 4.15 + row * 1.45;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 6.05, h: 1.3, radius: 0.06, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    // tag
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x+0.18, y: y+0.22, w: 0.9, h: 0.34, radius: 0.08, fill: { color: C.ORANGE_SOFT }, line: { width: 0 } });
    slide.addText(p.tag, { x: x+0.25, y: y+0.22, w: 0.76, h: 0.34, fontFace: FONT, fontSize: 9.5, bold: true, color: C.ORANGE, valign: 'middle', margin: 0 });
    // title
    slide.addText(p.t, { x: x+1.18, y: y+0.18, w: 4.7, h: 0.4, fontFace: FONT, fontSize: 15, bold: true, color: C.NAVY, margin: 0 });
    // desc
    slide.addText(p.d, { x: x+0.18, y: y+0.58, w: 5.7, h: 0.68, fontFace: FONT, fontSize: 10.8, color: C.DARK, margin: 0, breakLine: true });
  });
}

// ============================================================
// SLIDE 5 · 03 一个判断
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '03 · 分水岭', showNum: true, num: '03' });
  slideTitle(slide, '一个判断', 'AI 办公的分水岭：对话 → 交付');

  slide.addText('过去两年大家都接触过 AI。大多数是"问答式"的：你问它答，它给你一段文字，然后你自己复制、排版、找数据、做 PPT。', { x: M+1.5, y: 2.1, w: SLIDE_W-2*M-1.5, h: 0.6, fontFace: FONT, fontSize: 13, color: C.DARK, margin: 0 });

  // Two big cards
  // Left: OLD
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M+1.5, y: 2.9, w: 5.1, h: 3.9, radius: 0.1, fill: { color: C.WHITE }, line: { color: C.RULE, width: 1 } });
  slide.addText('传统 AI 对话', { x: M+1.75, y: 3.05, w: 4.6, h: 0.45, fontFace: FONT, fontSize: 17, bold: true, color: C.MUTED, margin: 0 });
  const oldList = [
    '主要回答问题，一次一件事',
    '输出文字为主，需要人工排版',
    '不知道你的表、库存、合同',
    '说完就忘，下次还得重讲',
    '帮的是"一个人"',
  ];
  oldList.forEach((t,i)=>{
    const yy = 3.65 + i*0.48;
    slide.addShape(pres.shapes.OVAL, { x: M+1.85, y: yy+0.11, w: 0.15, h: 0.15, fill: { color: C.RULE }, line: { width: 0 } });
    slide.addText(t, { x: M+2.15, y: yy, w: 4.3, h: 0.38, fontFace: FONT, fontSize: 12, color: C.DARK, margin: 0 });
  });

  // Right: NEW
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M+6.8, y: 2.9, w: 6.03, h: 3.9, radius: 0.1, fill: { color: C.NAVY }, line: { width: 0 } });
  slide.addText('千问办公（企业 AI 助手）', { x: M+7.05, y: 3.05, w: 5.6, h: 0.45, fontFace: FONT, fontSize: 17, bold: true, color: C.WHITE, margin: 0 });
  const newList = [
    '拆解任务并执行，多步骤复杂任务',
    '直接交付 PPT · Word · Excel · 网页',
    '读你本地文件 · 联网 · 调连接器',
    '技能 · 模板 · 定时任务可沉淀',
    '全厂一起用 · 口径统一 · 管得住',
  ];
  newList.forEach((t,i)=>{
    const yy = 3.65 + i*0.48;
    slide.addShape(pres.shapes.OVAL, { x: M+7.1, y: yy+0.11, w: 0.15, h: 0.15, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(t, { x: M+7.38, y: yy, w: 5.4, h: 0.38, fontFace: FONT, fontSize: 12, color: C.WHITE, margin: 0 });
  });

  // Bottom quote
  slide.addText('分水岭就两个字：交付', { x: M+1.5, y: 7.0, w: SLIDE_W-2*M-1.5, h: 0.38, fontFace: FONT, fontSize: 15, bold: true, color: C.ORANGE, margin: 0 });
}

// ============================================================
// SLIDE 6 · 04 千问办公是什么
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '04 · 产品定位', showNum: true, num: '04' });
  slideTitle(slide, '千问办公是什么', '一个入口 · 一套能力 · 一个闭环');

  // Three sentence cards
  const threes = [
    { k: '一个入口', t: '钉钉工作台、桌面端、网页端，同一个账号、同一份上下文。在办公室、出差、还是手机里，随时唤起。' },
    { k: '一套能力', t: '文档、表格、演示、研究、会议与知识、自动化，六件事在一张桌子上完成。' },
    { k: '一个闭环', t: '从说目标，到拆任务、调工具、交成品，中间不需要复制粘贴，也不用五个软件来回切换。' },
  ];
  threes.forEach((t,i)=>{
    const x = M + i*4.2, y = 1.9
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.95, h: 2.0, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText('0'+(i+1), { x: x+0.22, y: y+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
    slide.addText(t.k, { x: x+0.22, y: y+0.48, w: 3.5, h: 0.5, fontFace: FONT, fontSize: 18, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(t.t, { x: x+0.22, y: y+1.0, w: 3.5, h: 0.9, fontFace: FONT, fontSize: 11.5, color: C.DARK, margin: 0, breakLine: true });
  });

  // Big one-entry diagram
  // Left: 3 endpoints
  const ex = M, ey = 4.1, ew = SLIDE_W-2*M;
  slide.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey, w: 1.5, h: 0.55, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('钉钉', { x: ex+0.05, y: ey, w: 1.4, h: 0.55, fontFace: FONT, fontSize: 11, bold: true, color: C.DARK, valign: 'middle', margin: 0 });

  slide.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey+0.65, w: 1.5, h: 0.55, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('桌面端', { x: ex+0.05, y: ey+0.65, w: 1.4, h: 0.55, fontFace: FONT, fontSize: 11, bold: true, color: C.DARK, valign: 'middle', margin: 0 });

  slide.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey+1.3, w: 1.5, h: 0.55, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('网页端', { x: ex+0.05, y: ey+1.3, w: 1.4, h: 0.55, fontFace: FONT, fontSize: 11, bold: true, color: C.DARK, valign: 'middle', margin: 0 });

  // Arrows
  slide.addText('→', { x: ex+1.55, y: ey+1.15, w: 0.4, h: 0.3, fontFace: FONT, fontSize: 16, color: C.ORANGE, valign: 'middle', margin: 0 });

  // Center navy box
  const cx = ex+1.95, cy = ey, cw = 3.45, ch = 2.4;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, radius: 0.08, fill: { color: C.NAVY }, line: { width: 0 } });
  slide.addText('QWENWORK\n千问办公', { x: cx+0.18, y: cy+0.2, w: cw-0.36, h: 0.9, fontFace: FONT, fontSize: 17, bold: true, color: C.WHITE, valign: 'top', margin: 0 });
  slide.addText('一个 AI 入口', { x: cx+0.18, y: cy+1.0, w: cw-0.36, h: 0.3, fontFace: FONT, fontSize: 9, color: 'A9B4C1', charSpacing: 3, margin: 0 });
  slide.addText('云盘 · 连接器 · 技能套件\n定时任务 · 浏览器自动化\n百万级上下文 · 原生多模态', { x: cx+0.18, y: cy+1.35, w: cw-0.36, h: 0.95, fontFace: FONT, fontSize: 10.5, color: C.WHITE, margin: 0, breakLine: true });

  // Arrow
  slide.addText('→', { x: cx+cw+0.05, y: ey+1.15, w: 0.4, h: 0.3, fontFace: FONT, fontSize: 16, color: C.ORANGE, valign: 'middle', margin: 0 });

  // Right deliverables
  const rx = cx+cw+0.5;
  const outs = [
    { t: '文档', d: '报告 · 合同 · 标书 · 翻译' },
    { t: '表格与图表', d: '清洗 · 关联 · 透视 · 结论' },
    { t: '演示文稿', d: '汇报 · 培训 · 提案' },
    { t: '网页 · 视频 · 知识库', d: '轻应用 · 剪辑 · 沉淀' },
  ];
  outs.forEach((o,i)=>{
    const yy = ey + i*0.58;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: yy, w: 7.3, h: 0.48, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(o.t, { x: rx+0.12, y: yy, w: 2.4, h: 0.48, fontFace: FONT, fontSize: 12, bold: true, color: C.ORANGE, valign: 'middle', margin: 0 });
    slide.addText(o.d, { x: rx+2.5, y: yy, w: 4.7, h: 0.48, fontFace: FONT, fontSize: 10.5, color: C.DARK, valign: 'middle', margin: 0 });
  });

  // Bottom band
  slide.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey+ch+0.12, w: ew, h: 0.38, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('企业级底座：钉钉生态 · 连接器 · 权限与用量管理 · 安全合规评估', { x: ex+0.2, y: ey+ch+0.14, w: ew-0.4, h: 0.34, fontFace: FONT, fontSize: 10.5, color: C.NAVY, bold: true, valign: 'middle', margin: 0, charSpacing: 1 });
}

// ============================================================
// SLIDE 7 · 05a 场景一 经营分析会
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '05 · 三个双钱场景', showNum: true, num: '05' });
  slideTitle(slide, '场景一 · 月度经营分析', '从三张 Excel，到一个下午开完的分析会');

  // Left: image
  slide.addImage({ path: 'assets/scene-analysis_2172x1604.jpg', x: M, y: 1.9, w: 6.0, h: 4.2 });
  slide.addText('管理层在会议室看数据大屏', { x: M, y: 6.15, w: 6.0, h: 0.3, fontFace: FONT, fontSize: 10, italic: true, color: C.MUTED, margin: 0 });

  // Right: text card
  const rx = M+6.3;
  slide.addText('为什么烦', { x: rx, y: 1.95, w: 6.5, h: 0.35, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 3 });
  slide.addText('每个月开经营分析会，市场、销售、财务要把各区域、各产品线的数据收上来。口径不一、格式不一，合并、对数、做图、写结论、排 PPT——一套下来三四天，真正用来讨论的时间反而最少。', { x: rx, y: 2.35, w: 6.5, h: 1.05, fontFace: FONT, fontSize: 12, color: C.DARK, margin: 0, breakLine: true });

  // Prompt block
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: 3.5, w: 6.5, h: 1.45, radius: 0.06, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('可以这样说', { x: rx+0.2, y: 3.58, w: 2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.NAVY, charSpacing: 2, margin: 0 });
  slide.addText('"按区域和产品线合并这三张表，找出同比下滑超过 10% 的组合，做四张图，生成一份 12 页的经营分析 PPT。结论先行，每页只讲一件事。"', { x: rx+0.2, y: 3.9, w: 6.1, h: 0.95, fontFace: FONT, fontSize: 12, color: C.NAVY, margin: 0, italic: true, breakLine: true });

  // Deliverables
  slide.addText('最终交付', { x: rx, y: 5.1, w: 2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  const files = ['PPT · 可编辑', '一页纸 · 结论', '模板 · 复用'];
  files.forEach((f,i)=>{
    const fx = rx + i*2.15;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: fx, y: 5.42, w: 2.0, h: 0.44, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(f, { x: fx, y: 5.42, w: 2.0, h: 0.44, fontFace: FONT, fontSize: 11, bold: true, color: C.NAVY, valign: 'middle', margin: 0 });
  });

  // Gains
  slide.addText('口径统一 · 初稿从"几天"到"一个下午" · 每月复用（示意，以试点实测为准）', { x: rx, y: 6.1, w: 6.5, h: 0.3, fontFace: FONT, fontSize: 10, color: C.MUTED, margin: 0 });
}

// ============================================================
// SLIDE 8 · 05b 场景二 海外投标
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '05 · 三个双钱场景', showNum: true, num: '05' });
  slideTitle(slide, '场景二 · 海外投标', '先扫出废标项，再谈方案');

  slide.addImage({ path: 'assets/scene-tender_2172x1604.jpg', x: M, y: 1.9, w: 6.0, h: 4.2 });
  slide.addText('销售与技术工程师核对双语标书', { x: M, y: 6.15, w: 6.0, h: 0.3, fontFace: FONT, fontSize: 10, italic: true, color: C.MUTED, margin: 0 });

  const rx = M+6.3;
  slide.addText('为什么烦', { x: rx, y: 1.95, w: 6.5, h: 0.35, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 3 });
  slide.addText('双钱的产品卖到一百多个国家。一份招标文件动辄上百页，技术、商务、交付条款混在一起，还可能是英文或当地语言。最怕的是：漏读一条废标条款。', { x: rx, y: 2.35, w: 6.5, h: 1.05, fontFace: FONT, fontSize: 12, color: C.DARK, margin: 0, breakLine: true });

  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: 3.5, w: 6.5, h: 1.45, radius: 0.06, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('可以这样说', { x: rx+0.2, y: 3.58, w: 2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.NAVY, charSpacing: 2, margin: 0 });
  slide.addText('"提取所有强制性技术要求和交付要求，做成对照表；用我上传的产品参数逐条响应，标出无法满足的项和高风险条款；先输出需求对照表和三页风险清单。"', { x: rx+0.2, y: 3.9, w: 6.1, h: 0.95, fontFace: FONT, fontSize: 12, color: C.NAVY, margin: 0, italic: true, breakLine: true });

  slide.addText('最终交付', { x: rx, y: 5.1, w: 2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  const files = ['需求对照表', '偏离 / 风险清单', '响应文件初稿'];
  files.forEach((f,i)=>{
    const fx = rx + i*2.15;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: fx, y: 5.42, w: 2.0, h: 0.44, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(f, { x: fx, y: 5.42, w: 2.0, h: 0.44, fontFace: FONT, fontSize: 10.5, bold: true, color: C.NAVY, valign: 'middle', margin: 0 });
  });
  slide.addText('先扫废标项 · 多语言标书当天出初稿 · 历史标书沉淀为素材库', { x: rx, y: 6.1, w: 6.5, h: 0.3, fontFace: FONT, fontSize: 10, color: C.MUTED, margin: 0 });
}

// ============================================================
// SLIDE 9 · 05c 场景三 质量 8D
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '05 · 三个双钱场景', showNum: true, num: '05' });
  slideTitle(slide, '场景三 · 质量 8D 与客诉', '让工程师把时间花在判断上，而不是整理上');

  slide.addImage({ path: 'assets/scene-quality_2172x1604.jpg', x: M, y: 1.9, w: 6.0, h: 4.2 });
  slide.addText('工程师用平板核对 8D 清单', { x: M, y: 6.15, w: 6.0, h: 0.3, fontFace: FONT, fontSize: 10, italic: true, color: C.MUTED, margin: 0 });

  const rx = M+6.3;
  slide.addText('为什么烦', { x: rx, y: 1.95, w: 6.5, h: 0.35, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 3 });
  slide.addText('质量客诉的 8D 报告，时效和严谨性都要求很高。难的不是写，是信息太散：客诉邮件、批次记录、检测数据、现场照片、历史类似问题——往往在四五个地方。', { x: rx, y: 2.35, w: 6.5, h: 1.05, fontFace: FONT, fontSize: 12, color: C.DARK, margin: 0, breakLine: true });

  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: 3.5, w: 6.5, h: 1.45, radius: 0.06, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('可以这样说', { x: rx+0.2, y: 3.58, w: 2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.NAVY, charSpacing: 2, margin: 0 });
  slide.addText('"按 8D 格式整理这份客诉材料：D1 到 D8 逐项成文；D4 给出鱼骨图的可能原因假设并标注依据；所有引用的数据标出来源；最后列出还需要工程师补充的信息清单。"', { x: rx+0.2, y: 3.9, w: 6.1, h: 0.95, fontFace: FONT, fontSize: 11.5, color: C.NAVY, margin: 0, italic: true, breakLine: true });

  slide.addText('最终交付', { x: rx, y: 5.1, w: 2, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  const files = ['8D 报告初稿', '鱼骨图 + 依据', '待补信息清单'];
  files.forEach((f,i)=>{
    const fx = rx + i*2.15;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: fx, y: 5.42, w: 2.0, h: 0.44, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(f, { x: fx, y: 5.42, w: 2.0, h: 0.44, fontFace: FONT, fontSize: 10.5, bold: true, color: C.NAVY, valign: 'middle', margin: 0 });
  });
  slide.addText('AI 不替工程师下结论，只把 80% 的整理工作做完', { x: rx, y: 6.1, w: 6.5, h: 0.3, fontFace: FONT, fontSize: 10, color: C.MUTED, margin: 0 });
}

// ============================================================
// SLIDE 10 · 06 六大核心能力
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '06 · 核心能力', showNum: true, num: '06' });
  slideTitle(slide, '六大核心能力', '每项能力都对应一份能直接用的成果');

  const caps = [
    { n:'01', t:'智能文档', d:'长文写作 · 改写 · 摘要 · 翻译\n百万级上下文，一次读完一整本标书', tag:'体系文件 / 8D / 海外认证' },
    { n:'02', t:'表格与数据分析', d:'读 Excel · CSV，自动清洗 · 合并 · 透视 · 出图表\n你说诉求，它自己设计计算逻辑', tag:'区域销售复盘 · 产销存 · 质量数据' },
    { n:'03', t:'智能演示', d:'从提纲 · 文档或数据一键生成 PPT\n可套企业模板，可逐页改，可生成演讲备注', tag:'经营分析会 · 经销商大会 · 培训课件' },
    { n:'04', t:'深度研究', d:'联网检索，多源交叉验证\n输出带来源的研究报告', tag:'竞品 · 原材料行情 · 海外法规' },
    { n:'05', t:'会议与知识', d:'录音转纪要，提取待办，按角色分派\n把制度、手册、复盘沉成企业知识库', tag:'周会 · 客诉复盘 · 老师傅经验' },
    { n:'06', t:'智能体与自动化', d:'技能套件 · 云端定时任务 · 浏览器自动化 · 连接器\n把重复动作变成稳定流水线', tag:'竞品监控 · 周报汇总 · 经销商查询' },
  ];
  caps.forEach((c,i)=>{
    const col = i%3, row = Math.floor(i/3);
    const x = M + col*4.2, y = 2.0 + row*2.45;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.95, h: 2.25, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    // num
    slide.addText(c.n, { x: x+0.18, y: y+0.15, w: 0.5, h: 0.35, fontFace: FONT, fontSize: 13, bold: true, color: C.ORANGE, margin: 0, charSpacing: 3 });
    // title
    slide.addText(c.t, { x: x+0.18, y: y+0.48, w: 3.6, h: 0.48, fontFace: FONT, fontSize: 17, bold: true, color: C.NAVY, margin: 0 });
    // desc
    slide.addText(c.d, { x: x+0.18, y: y+0.98, w: 3.6, h: 0.7, fontFace: FONT, fontSize: 10.5, color: C.DARK, margin: 0, breakLine: true });
    // tag
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x+0.18, y: y+1.75, w: 3.6, h: 0.35, radius: 0.04, fill: { color: C.ORANGE_SOFT }, line: { width: 0 } });
    slide.addText('双钱场景 ·  '+c.tag, { x: x+0.25, y: y+1.75, w: 3.46, h: 0.35, fontFace: FONT, fontSize: 9, bold: true, color: C.ORANGE, valign: 'middle', margin: 0 });
  });
}

// ============================================================
// SLIDE 11 · 07 对比表
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '07 · 区别', showNum: true, num: '07' });
  slideTitle(slide, '和传统 AI 的区别', '聊天 vs 干活 · 个人 vs 团队');

  // 表格数据见下方构造

  const headerRow = [
    { text:'对比维度', options:{ bold:true, color:'FFFFFF', fill:'1E3A5F', align:'left', valign:'middle', margin:1.3, breakLine:true, fontFace:FONT, fontSize:11 } },
    { text:'传统 AI 对话', options:{ bold:true, color:'FFFFFF', fill:'1E3A5F', align:'left', valign:'middle', margin:1.3, breakLine:true, fontFace:FONT, fontSize:11 } },
    { text:'千问办公', options:{ bold:true, color:'FFFFFF', fill:'1E3A5F', align:'left', valign:'middle', margin:1.3, breakLine:true, fontFace:FONT, fontSize:11 } },
  ];
  const bodyData = [
    ['任务方式','主要回答问题，一次一件事','拆解任务并执行，支持多步骤复杂任务'],
    ['输出结果','以文字为主，需要人工排版','直接交付 PPT · Word · Excel · 网页 · 报告 · 视频'],
    ['数据来源','需要手动复制粘贴','读本地文件 · 联网检索 · 连接器访问业务系统'],
    ['执行能力','只能"说"','可运行代码 · 浏览器自动化 · 定时执行'],
    ['复用沉淀','每次重新提问','技能 · 记忆 · 定时任务 · 企业知识库'],
    ['企业使用','个人工具，难以管理','企业后台 · 权限分层 · 用量可控 · 安全合规'],
  ];
  const tblRows = [headerRow];
  bodyData.forEach((row,i)=>{
    const fill = i%2===0 ? 'FFFFFF' : 'E8EDF3';
    tblRows.push([
      { text: row[0], options:{ bold:true, color:'1C1B19', fill, align:'left', valign:'middle', margin:1.2, breakLine:true, fontFace:FONT, fontSize:11 } },
      { text: row[1], options:{ color:'1C1B19', fill, align:'left', valign:'middle', margin:1.2, breakLine:true, fontFace:FONT, fontSize:11 } },
      { text: row[2], options:{ bold:true, color:'C8451A', fill, align:'left', valign:'middle', margin:1.2, breakLine:true, fontFace:FONT, fontSize:11 } },
    ]);
  });
  slide.addTable(tblRows, { x: M, y: 2.1, w: SLIDE_W-2*M, colW: [2.2, 5.05, 5.05], rowH: 0.65, fontFace: FONT, border: { color: 'DED4C5', width: 0.5 } });

  // Bottom note
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 6.55, w: SLIDE_W-2*M, h: 0.55, radius: 0.06, fill: { color: C.ORANGE_SOFT }, line: { width: 0 } });
  slide.addText('关键提醒：千问办公交付的是"可以往下走的初稿"，不是最终签字稿。最终判断和签字仍然由人来做。', { x: M+0.22, y: 6.55, w: SLIDE_W-2*M-0.44, h: 0.55, fontFace: FONT, fontSize: 11.5, italic: true, color: C.NAVY, valign: 'middle', margin: 0 });
}

// ============================================================
// SLIDE 12 · 08 企业级保障
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '08 · 企业级', showNum: true, num: '08' });
  slideTitle(slide, '企业级保障', '能管得住 · 安全合规 · 接得上 · 有人管');

  const items = [
    { k:'能管得住', t:'企业后台', d:'成员和权限可以分层，用量可以按部门、按项目查看和管控。不是发账号就放任不管，而是像管系统一样管起来。' },
    { k:'安全合规', t:'数据不滥用', d:'数据怎么存、是否用于模型训练、日志怎么留、离职人员怎么回收权限——这些问题，由正式的安全评估和合同条款来回答，不用口头承诺。' },
    { k:'接得上', t:'深度接入钉钉', d:'深度接入钉钉生态，也有连接器对接 OA 和业务系统。不替代 PLM · ERP · MES，而是做前面的"入口"和"翻译层"。' },
    { k:'有人管', t:'交付不是卖账号', d:'提供的不是一串账号，而是场景共创、模板建设、培训和运营复盘。工具买回去只是开始，用起来、用出效果才是交付。' },
  ];
  items.forEach((it,i)=>{
    const col = i%2, row = Math.floor(i/2);
    const x = M + col*6.3, y = 2.1 + row*2.3;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 6.05, h: 2.05, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 1.15, h: 2.05, radius: 0.08, fill: { color: C.NAVY }, line: { width: 0 } });
    slide.addText('0'+(i+1), { x, y: y+0.25, w: 1.15, h: 0.5, fontFace: FONT, fontSize: 22, bold: true, color: C.ORANGE, align: 'center', valign: 'middle', margin: 0 });
    slide.addText(it.k, { x, y: y+0.85, w: 1.15, h: 0.4, fontFace: FONT, fontSize: 11, color: 'A9B4C1', align: 'center', valign: 'top', margin: 0, charSpacing: 1 });
    slide.addText(it.t, { x: x+1.35, y: y+0.18, w: 4.5, h: 0.45, fontFace: FONT, fontSize: 17, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(it.d, { x: x+1.35, y: y+0.7, w: 4.5, h: 1.25, fontFace: FONT, fontSize: 11.5, color: C.DARK, margin: 0, breakLine: true });
  });
}

// ============================================================
// SLIDE 13 · 09 全链路
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '09 · 全链路', showNum: true, num: '09' });
  slideTitle(slide, '一张图 · 轮胎企业全链路', '同一套能力，覆盖从研发到售后的每一环');

  const zones = [
    { t:'研发 / 技术', items:['3D 设计说明书 · 技术协议','仿真结论整理 · DHF 文档','专利 / 论文初稿'] },
    { t:'生产 / 质量', items:['8D 报告整理 · 鱼骨图','检测数据清洗与图表','SOP / 培训课件'] },
    { t:'采购 / 供应链', items:['原材料行情监测','合同入台账 · 比价','交期到期提醒'] },
    { t:'销售 / 市场', items:['月报 / 经销商大会 PPT','竞品新品与价格','海外标书解析'] },
    { t:'仓储 / 物流', items:['库存台账 · 呆滞预警','配货单 · 出货台账','盘点差异汇总'] },
    { t:'财务 / 行政', items:['费用核对 · 应收提醒','合同要点提取','制度问答'] },
  ];
  zones.forEach((z,i)=>{
    const col = i%3, row = Math.floor(i/3);
    const x = M + col*4.2, y = 2.0 + row*2.55;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.95, h: 2.35, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addShape(pres.shapes.RECTANGLE, { x: x+0.18, y: y+0.18, w: 0.08, h: 0.4, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(z.t, { x: x+0.35, y: y+0.15, w: 3.4, h: 0.45, fontFace: FONT, fontSize: 15, bold: true, color: C.NAVY, margin: 0 });
    z.items.forEach((it,j)=>{
      slide.addText('·  '+it, { x: x+0.2, y: y+0.68+j*0.42, w: 3.55, h: 0.38, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0 });
    });
  });
}

// ============================================================
// SLIDE 14 · 10 90天落地
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '10 · 落地路径', showNum: true, num: '10' });
  slideTitle(slide, '90 天落地路径', '不铺摊子 · 先跑三个场景');

  // 4 timeline boxes
  const steps = [
    { k:'W1–W2', t:'选场景 · 建基线', d:'挑三个高频、可量化、低风险的场景；记录现在一份材料要多久、几个人、返工几次。' },
    { k:'W3–W4', t:'搭环境 · 备模板', d:'开通账号与权限，准备企业模板、知识库和脱敏演示数据，确认成功标准。' },
    { k:'W5–W8', t:'小范围试点', d:'2–3 个部门、20–50 人；每周复盘一次；沉淀场景卡片和 SOP。' },
    { k:'W9–W12', t:'评估与推广', d:'用同一组指标前后对比；培养内训师；建立用量和最佳实践的运营机制。' },
  ];
  // horizontal bar
  const barY = 2.5;
  slide.addShape(pres.shapes.RECTANGLE, { x: M, y: barY, w: SLIDE_W-2*M, h: 0.06, fill: { color: C.RULE }, line: { width: 0 } });

  steps.forEach((s,i)=>{
    const cx = M + (i+0.5)*(SLIDE_W-2*M)/4;
    // dot
    slide.addShape(pres.shapes.OVAL, { x: cx-0.14, y: barY-0.14, w: 0.28, h: 0.28, fill: { color: C.ORANGE }, line: { width: 0 } });
    // week label
    slide.addText(s.k, { x: cx-0.7, y: barY+0.28, w: 1.4, h: 0.32, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, align: 'center', valign: 'top', margin: 0 });
    // box
    const bx = M + i*(SLIDE_W-2*M)/4 + 0.15;
    const bw = (SLIDE_W-2*M)/4 - 0.3;
    const by = barY+0.72;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: by, w: bw, h: 3.0, radius: 0.08, fill: { color: i%2===0 ? C.WHITE : C.NAVY_SOFT }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(s.t, { x: bx+0.18, y: by+0.18, w: bw-0.36, h: 0.55, fontFace: FONT, fontSize: 15, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(s.d, { x: bx+0.18, y: by+0.78, w: bw-0.36, h: 2.0, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0, breakLine: true });
  });

  // 6 metrics
  slide.addText('衡量效果的六把尺子（试点前后用同一组指标对比）', { x: M, y: 6.25, w: 9, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  const metrics = ['单份材料时长','纪要交付时延','报表周期','周活跃使用率','返工与纠错','模板复用次数'];
  metrics.forEach((m,i)=>{
    const x = M + i*2.12;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 6.6, w: 2.0, h: 0.48, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(m, { x, y: 6.6, w: 2.0, h: 0.48, fontFace: FONT, fontSize: 10, color: C.DARK, align: 'center', valign: 'middle', margin: 0 });
  });
}

// ============================================================
// SLIDE 15 · 11 常见问答
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '11 · 问答预案', showNum: true, num: '11' });
  slideTitle(slide, '常见问答', '七个高频问题 · 现场可直接照读');

  const qa = [
    ['AI 会不会替代员工？','不会。替代的是任务，不是岗位。它接手"重复、整理、搬运"，把"判断、沟通、拍板"留给人。'],
    ['数据安全怎么保证？','数据存储、训练使用、权限回收等问题，以正式安全评估和合同条款为准。我今天不口头承诺，会后 48 小时内书面回复。'],
    ['和钉钉内置 AI、豆包有啥区别？','三个差别：直接交付 PPT/Word/Excel/网页；能读本地文件、跑代码、做浏览器自动化；能沉淀技能和模板。'],
    ['AI 会不会胡说？','会，所以要"防错"：要求标注来源、步骤先给你确认、关键输出必须人工复核。'],
    ['老员工不会用怎么办？','交互就是说话，不用学新软件。我们给十个常用场景卡片，再培养两三个种子用户，比集中上课有效。'],
    ['怎么收费？','与版本、账号规模和用量有关。建议先做三场景试点，用试点数据算清楚"省的时间"和"新增产出"再决定规模。'],
    ['和现有 PLM/ERP/MES 是什么关系？','不是替代，是"工作台 / 翻译层"。系统还是那套系统，人不用再手工搬数据。'],
  ];

  qa.forEach((it,i)=>{
    const col = i<4 ? 0 : 1; const row = i<4 ? i : i-4;
    const x = M + col*6.45, y = 2.05 + row*1.28;
    const hh = 1.15;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 6.15, h: hh, radius: 0.06, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    // Q badge
    slide.addShape(pres.shapes.OVAL, { x: x+0.16, y: y+0.28, w: 0.42, h: 0.42, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText('Q', { x: x+0.16, y: y+0.28, w: 0.42, h: 0.42, fontFace: FONT, fontSize: 13, bold: true, color: C.WHITE, align: 'center', valign: 'middle', margin: 0 });
    slide.addText(it[0], { x: x+0.7, y: y+0.25, w: 5.25, h: 0.45, fontFace: FONT, fontSize: 13, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(it[1], { x: x+0.2, y: y+0.68, w: 5.75, h: 0.42, fontFace: FONT, fontSize: 10.5, color: C.DARK, margin: 0, breakLine: true });
  });
}

// ============================================================
// SLIDE 16 · Closing
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: C.NAVY };
  // Big accent shape
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: SLIDE_W, h: SLIDE_H, fill: { color: C.NAVY }, line: { width: 0 } });
  // Big orange band top-right diagonal
  slide.addShape(pres.shapes.RECTANGLE, { x: SLIDE_W*0.68, y: 0, w: SLIDE_W*0.32, h: SLIDE_H, fill: { color: C.ORANGE }, line: { width: 0 }, transparency: 0 });

  // Content
  slide.addText('QWEN WORK · 千问办公走进双钱轮胎', { x: 1.0, y: 1.2, w: 8, h: 0.4, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 6, margin: 0 });
  slide.addText('把时间还给判断', { x: 1.0, y: 1.85, w: 8, h: 1.4, fontFace: FONT, fontSize: 42, bold: true, color: C.WHITE, margin: 0 });

  const quote = [
    '千问办公不是来替代各位的专业判断的。',
    '它是来把各位从重复劳动里解放出来——',
    '把时间还给判断，还给客户，还给现场。',
  ];
  quote.forEach((q,i)=>{
    slide.addText(q, { x: 1.0, y: 3.4+i*0.5, w: 8.5, h: 0.42, fontFace: FONT, fontSize: 15, color: C.WHITE, margin: 0 });
  });

  // Request block
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 1.0, y: 5.35, w: 10.6, h: 1.45, radius: 0.1, fill: { color: '244063' }, line: { width: 0 } });
  slide.addText('今天只提一个请求', { x: 1.25, y: 5.5, w: 10, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });
  slide.addText('给我们三个场景、两周时间，做一次小范围 POC。我们出人、出方法、出模板；双钱出场景、出数据。两周后用同一组指标做一次前后对比。', { x: 1.25, y: 5.82, w: 10.1, h: 0.85, fontFace: FONT, fontSize: 13, color: C.WHITE, margin: 0, breakLine: true });

  slide.addText('谢谢大家。接下来的时间，交给各位的问题。', { x: 1.0, y: 7.05, w: 8, h: 0.3, fontFace: FONT, fontSize: 12, color: 'A9B4C1', margin: 0 });
}

// ============================================================
// Write output
// ============================================================
pres.writeFile({ fileName: '/workspace/qwenwork-doublecoin/千问办公-走进双钱轮胎.pptx' })
  .then(fn => console.log('✓ 生成成功：', fn))
  .catch(e => { console.error('✗ 失败：', e); process.exit(1); });
