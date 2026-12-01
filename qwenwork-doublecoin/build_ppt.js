// ============================================================
// 千问办公走进双钱轮胎 · 功能介绍 PPTX 生成（V2 重点强化版）
// 重点：千问办公产品定位 + 六大核心能力详解
// 删去：双钱公司背景、问答预案页
// Slide: 16:9 宽屏 13.33 x 7.5 in
// ============================================================

const PptxGenJS = require('pptxgenjs');
const pres = new PptxGenJS();
pres.defineLayout({ name: 'CUSTOM', width: 13.33, height: 7.5 });
pres.layout = 'CUSTOM';

const SLIDE_W = 13.33;
const SLIDE_H = 7.5;
const M = 0.5;

const C = {
  BG:      'F7F3EC',
  WHITE:   'FFFFFF',
  INK:     '1C1B19',
  MUTED:   '6E6659',
  RULE:    'DED4C5',
  NAVY:    '1E3A5F',
  NAVY_SOFT:'E8EDF3',
  ORANGE:  'C8451A',
  ORANGE_SOFT:'F4E2D6',
  DARK:    '2B2F38',
  GRAY:    '9AA0A8',
};
const FONT = 'Microsoft YaHei';

// ============================================================
// Helpers
// ============================================================
function addBase(slide, opts={}) {
  const { noBrand=false, noTopTag=false, topTag='QWEN WORK · 千问办公走进双钱轮胎', num='00', showNum=false } = opts;
  slide.background = { color: C.BG };
  if (!noBrand) {
    slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: SLIDE_H-0.42, w: SLIDE_W, h: 0.42, fill: { color: C.NAVY }, line: { width: 0 } });
    slide.addText('千问办公', { x: 0.6, y: SLIDE_H-0.42, w: 2, h: 0.42, fontFace: FONT, fontSize: 10, bold: true, color: C.WHITE, valign: 'middle', margin: 0 });
    slide.addText('·  走进双钱轮胎 ·  功能介绍', { x: 2.5, y: SLIDE_H-0.42, w: 10, h: 0.42, fontFace: FONT, fontSize: 10, color: 'A9B4C1', valign: 'middle', margin: 0 });
  }
  if (!noTopTag) {
    slide.addText(topTag, { x: M, y: M, w: 12, h: 0.32, fontFace: FONT, fontSize: 9, color: C.GRAY, bold: true, charSpacing: 2 });
  }
  if (showNum) {
    slide.addText(num, { x: M, y: 1.0, w: 1.4, h: 1.2, fontFace: FONT, fontSize: 48, bold: true, color: C.ORANGE, valign: 'top', margin: 0 });
  }
}

function slideTitle(slide, main, sub='') {
  slide.addText(main, { x: M+1.5, y: 1.0, w: SLIDE_W-2*M-1.5, h: 0.9, fontFace: FONT, fontSize: 30, bold: true, color: C.NAVY, valign: 'top', margin: 0 });
  if (sub) slide.addText(sub, { x: M+1.5, y: 1.85, w: SLIDE_W-2*M-1.5, h: 0.4, fontFace: FONT, fontSize: 13, color: C.MUTED, valign: 'top', margin: 0 });
}

function bodyText(slide, txt, x, y, w, h, opts={}) {
  const { size=12.5, color=C.DARK, bold=false, italic=false, align='left' } = opts;
  slide.addText(txt, { x, y, w, h, fontFace: FONT, fontSize: size, color, bold, italic, align, margin: 0, breakLine: true, valign: 'top' });
}

function featureCard(slide, x, y, w, h, num, title, desc, tag) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addShape(pres.shapes.RECTANGLE, { x: x+0.18, y: y+0.18, w: 0.08, h: 0.4, fill: { color: C.ORANGE }, line: { width: 0 } });
  slide.addText(num, { x: x+0.32, y: y+0.15, w: 0.55, h: 0.35, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText(title, { x: x+0.32, y: y+0.48, w: w-0.5, h: 0.5, fontFace: FONT, fontSize: 18, bold: true, color: C.NAVY, margin: 0 });
  slide.addText(desc, { x: x+0.32, y: y+1.0, w: w-0.5, h: h-1.75, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0, breakLine: true });
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x+0.18, y: y+h-0.55, w: w-0.36, h: 0.38, radius: 0.04, fill: { color: C.ORANGE_SOFT }, line: { width: 0 } });
  slide.addText('双钱场景 ·  '+tag, { x: x+0.25, y: y+h-0.55, w: w-0.5, h: 0.38, fontFace: FONT, fontSize: 9, bold: true, color: C.ORANGE, valign: 'middle', margin: 0 });
}

// ============================================================
// SLIDE 1 · Cover
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: C.NAVY };
  slide.addImage({ path: 'assets/cover_2483x1375.jpg', x: 5.8, y: 0, w: 7.53, h: 7.5 });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 5.8, h: 7.5, fill: { color: C.NAVY }, line: { width: 0 } });
  slide.addText('QWEN WORK', { x: 0.7, y: 1.0, w: 4.5, h: 0.4, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 6, margin: 0 });
  slide.addText('千问办公走进双钱轮胎', { x: 0.7, y: 1.45, w: 5.2, h: 1.2, fontFace: FONT, fontSize: 32, bold: true, color: C.WHITE, charSpacing: 2, margin: 0 });
  slide.addText('核心功能介绍', { x: 0.7, y: 2.55, w: 5, h: 0.5, fontFace: FONT, fontSize: 16, color: 'A9B4C1', margin: 0 });
  // Three chips
  [['对象','管理层 / 业务部门'],['形式','宣讲 + 实机演示'],['时长','约 40 分钟']].forEach((c,i)=>{
    const cy = 4.0 + i*0.82;
    slide.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: cy, w: 4.2, h: 0.7, fill: { color: '244063' }, line: { width: 0 } });
    slide.addText(c[0], { x: 0.95, y: cy, w: 1, h: 0.7, fontFace: FONT, fontSize: 11, bold: true, color: C.WHITE, valign: 'middle', margin: 0, charSpacing: 1 });
    slide.addText(c[1], { x: 1.8, y: cy, w: 3, h: 0.7, fontFace: FONT, fontSize: 12, color: 'A9B4C1', valign: 'middle', margin: 0 });
  });
  slide.addText('不止于对话，更注重交付', { x: 0.7, y: 6.6, w: 4.5, h: 0.4, fontFace: FONT, fontSize: 12, bold: true, color: C.WHITE, margin: 0 });
  slide.addText('QwenWork · 2026', { x: 0.7, y: 7.0, w: 3, h: 0.3, fontFace: FONT, fontSize: 10, color: C.GRAY, margin: 0 });
}

// ============================================================
// SLIDE 2 · Agenda
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: 'AGENDA', subTag: '今天一起聊这几件事', showNum: true, num: '目' });
  const items = [
    ['01','对齐今天的目标','聊千问办公能帮大家把哪些活干完'],
    ['02','千问办公是什么','一个入口 · 一套能力 · 一个闭环'],
    ['03','和传统 AI 的区别','聊天 vs 干活 · 个人 vs 团队'],
    ['04','六大核心能力','每项能力都对应一份能直接用的成果'],
    ['05','能力详解 · 文档 & 表格','长文写作 · 数据清洗 · 自动出图表'],
    ['06','能力详解 · 演示 & 研究','从提纲生成 PPT · 联网研究报告'],
    ['07','能力详解 · 知识 & 自动化','会议纪要 · 企业知识库 · 定时任务'],
    ['08','三个现场场景','经营分析 · 海外投标 · 质量 8D'],
    ['09','企业级保障','安全 · 合规 · 权限 · 沉淀'],
    ['10','落地路径','不铺摊子 · 先跑三个场景'],
  ];
  items.forEach((it,i)=>{
    const col = i%2, row = Math.floor(i/2);
    const cx = M + col*6.3, cy = 1.8 + row*1.02;
    slide.addText(it[0], { x: cx, y: cy, w: 0.5, h: 0.7, fontFace: FONT, fontSize: 14, bold: true, color: C.ORANGE, margin: 0 });
    slide.addText(it[1], { x: cx+0.55, y: cy, w: 5.6, h: 0.4, fontFace: FONT, fontSize: 15, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(it[2], { x: cx+0.55, y: cy+0.4, w: 5.6, h: 0.4, fontFace: FONT, fontSize: 11, color: C.MUTED, margin: 0 });
  });
}

// ============================================================
// SLIDE 3 · 01 开场对齐
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '01 · OPENING', showNum: true, num: '01' });
  slideTitle(slide, '开场', '先对齐两件事 · 再看能力');
  // Left: two big points
  const px = M+1.5, py = 2.2;
  bodyText(slide, '我们今天来，不是来卖工具的。千问办公已经有很多行业客户在用——所以今天不做"能不能"的讨论，直接说"能在双钱做什么、怎么落地"。',
    px, py, SLIDE_W-2*M-1.5, 1.2, { size: 13 });
  bodyText(slide, '同时，AI 不是万能的。它接手的是"重复、整理、搬运"类工作，判断、签字、跟客户谈——最终还是人。千问办公交付的是"可以往下走的初稿"，不是替代方案。',
    px, py+1.4, SLIDE_W-2*M-1.5, 1.2, { size: 13 });

  // Three focus cards
  const cards = [
    { t:'看能力', d:'千问办公能替大家把哪些活干完', n:'01' },
    { t:'看场景', d:'哪些场景最先跑通、ROI 最高', n:'02' },
    { t:'看路径', d:'最小代价看到真实效果的方式', n:'03' },
  ];
  cards.forEach((c,i)=>{
    const x = M + i*4.2, y = 4.1;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.95, h: 2.2, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addShape(pres.shapes.RECTANGLE, { x: x+0.08, y: y+0.08, w: 0.08, h: 2.04, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(c.n, { x: x+0.35, y: y+0.25, w: 0.8, h: 0.5, fontFace: FONT, fontSize: 22, bold: true, color: C.ORANGE, margin: 0 });
    slide.addText(c.t, { x: x+0.35, y: y+0.85, w: 3.3, h: 0.5, fontFace: FONT, fontSize: 19, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(c.d, { x: x+0.35, y: y+1.4, w: 3.3, h: 0.7, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0, breakLine: true });
  });
}

// ============================================================
// SLIDE 4 · 02 千问办公是什么
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '02 · 产品定位', showNum: true, num: '02' });
  slideTitle(slide, '千问办公是什么', '一个入口 · 一套能力 · 一个闭环');

  // Three sentences
  [
    ['一个入口','钉钉工作台、桌面端、网页端，同一个账号、同一份上下文。在办公室、出差、还是手机里，随时唤起。'],
    ['一套能力','文档、表格、演示、研究、会议与知识、自动化，六件事在一张桌子上完成。'],
    ['一个闭环','从说目标，到拆任务、调工具、交成品，中间不需要复制粘贴，也不用五个软件来回切换。'],
  ].forEach((t,i)=>{
    const x = M + i*4.2, y = 2.0;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.95, h: 2.0, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText('0'+(i+1), { x: x+0.22, y: y+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
    slide.addText(t[0], { x: x+0.22, y: y+0.48, w: 3.5, h: 0.5, fontFace: FONT, fontSize: 17, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(t[1], { x: x+0.22, y: y+1.0, w: 3.5, h: 0.9, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0, breakLine: true });
  });

  // Architecture (left endpoints → center → right deliverables)
  const ex = M, ey = 4.1, ew = SLIDE_W-2*M;
  // Left 3 endpoints
  [['钉钉',0],['桌面端',0.65],['网页端',1.3]].forEach(([n,off])=>{
    slide.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey+off, w: 1.5, h: 0.55, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(n, { x: ex+0.05, y: ey+off, w: 1.4, h: 0.55, fontFace: FONT, fontSize: 11, bold: true, color: C.DARK, valign: 'middle', margin: 0 });
  });
  slide.addText('→', { x: ex+1.55, y: ey+1.15, w: 0.4, h: 0.3, fontFace: FONT, fontSize: 16, color: C.ORANGE, valign: 'middle', margin: 0 });
  // Center navy box
  const cx = ex+1.95, cw = 3.45, ch = 2.4;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: ey, w: cw, h: ch, radius: 0.08, fill: { color: C.NAVY }, line: { width: 0 } });
  slide.addText('QWENWORK\n千问办公', { x: cx+0.18, y: ey+0.2, w: cw-0.36, h: 0.9, fontFace: FONT, fontSize: 17, bold: true, color: C.WHITE, margin: 0 });
  slide.addText('一个 AI 入口', { x: cx+0.18, y: ey+1.0, w: cw-0.36, h: 0.3, fontFace: FONT, fontSize: 9, color: 'A9B4C1', charSpacing: 3, margin: 0 });
  slide.addText('云盘 · 连接器 · 技能套件\n定时任务 · 浏览器自动化\n百万级上下文 · 原生多模态', { x: cx+0.18, y: ey+1.35, w: cw-0.36, h: 0.95, fontFace: FONT, fontSize: 10.5, color: C.WHITE, margin: 0, breakLine: true });
  slide.addText('→', { x: cx+cw+0.05, y: ey+1.15, w: 0.4, h: 0.3, fontFace: FONT, fontSize: 16, color: C.ORANGE, valign: 'middle', margin: 0 });
  // Right deliverables rows
  const rx = cx+cw+0.5;
  [['文档', '报告 · 合同 · 标书 · 翻译'],
   ['表格与图表', '清洗 · 关联 · 透视 · 结论'],
   ['演示文稿', '汇报 · 培训 · 提案'],
   ['网页 · 视频 · 知识库', '轻应用 · 剪辑 · 沉淀']].forEach((o,i)=>{
    const yy = ey + i*0.58;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: yy, w: 7.3, h: 0.48, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(o[0], { x: rx+0.12, y: yy, w: 2.4, h: 0.48, fontFace: FONT, fontSize: 12, bold: true, color: C.ORANGE, valign: 'middle', margin: 0 });
    slide.addText(o[1], { x: rx+2.5, y: yy, w: 4.7, h: 0.48, fontFace: FONT, fontSize: 10.5, color: C.DARK, valign: 'middle', margin: 0 });
  });
  // Enterprise band
  slide.addShape(pres.shapes.RECTANGLE, { x: ex, y: ey+ch+0.12, w: ew, h: 0.38, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('企业级底座：钉钉生态 · 连接器 · 权限与用量管理 · 安全合规评估', { x: ex+0.2, y: ey+ch+0.14, w: ew-0.4, h: 0.34, fontFace: FONT, fontSize: 10.5, color: C.NAVY, bold: true, valign: 'middle', margin: 0, charSpacing: 1 });
}

// ============================================================
// SLIDE 5 · 03 和传统 AI 的区别
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '03 · 区别', showNum: true, num: '03' });
  slideTitle(slide, '和传统 AI 的区别', '聊天 vs 干活 · 个人 vs 团队');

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

  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 6.55, w: SLIDE_W-2*M, h: 0.55, radius: 0.06, fill: { color: C.ORANGE_SOFT }, line: { width: 0 } });
  slide.addText('关键提醒：千问办公交付的是"可以往下走的初稿"，不是最终签字稿。最终判断和签字仍然由人来做。', { x: M+0.22, y: 6.55, w: SLIDE_W-2*M-0.44, h: 0.55, fontFace: FONT, fontSize: 11.5, italic: true, color: C.NAVY, valign: 'middle', margin: 0 });
}

// ============================================================
// SLIDE 6 · 04 六大核心能力（重点！整页能力总览）
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '04 · 核心能力', showNum: true, num: '04' });
  slideTitle(slide, '六大核心能力', '每项能力都对应一份能直接用的成果');

  const caps = [
    { n:'01', t:'智能文档', d:'长文写作 · 改写 · 摘要 · 翻译\n百万级上下文，一次读完一整本标书', tag:'体系文件 / 8D / 海外认证' },
    { n:'02', t:'表格与数据分析', d:'读 Excel · CSV，自动清洗 · 合并 · 透视\n你说诉求，它自己设计计算逻辑', tag:'区域销售复盘 · 产销存 · 质量数据' },
    { n:'03', t:'智能演示', d:'从提纲 · 文档或数据一键生成 PPT\n可套企业模板，可逐页改，可生成演讲备注', tag:'经营分析会 · 经销商大会 · 培训课件' },
    { n:'04', t:'深度研究', d:'联网检索，多源交叉验证\n输出带来源的研究报告', tag:'竞品 · 原材料行情 · 海外法规' },
    { n:'05', t:'会议与知识', d:'录音转纪要，提取待办，按角色分派\n把制度、手册、复盘沉成企业知识库', tag:'周会 · 客诉复盘 · 老师傅经验' },
    { n:'06', t:'智能体与自动化', d:'技能套件 · 云端定时任务 · 浏览器自动化\n把重复动作变成稳定流水线', tag:'竞品监控 · 周报汇总 · 经销商查询' },
  ];
  caps.forEach((c,i)=>{
    const col = i%3, row = Math.floor(i/3);
    featureCard(slide, M+col*4.2, 2.0+row*2.45, 3.95, 2.25, c.n, c.t, c.d, c.tag);
  });
}

// ============================================================
// SLIDE 7 · 05 智能文档 + 表格数据分析
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '05 · 能力详解', showNum: true, num: '05' });
  slideTitle(slide, '能力详解 · 智能文档 & 表格数据分析', '两种高频场景 · 两种不同用法');

  // LEFT: 智能文档
  const lx = M, ly = 2.1, lw = (SLIDE_W-2*M-0.4)/2, lh = 4.5;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: ly, w: lw, h: lh, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('01', { x: lx+0.22, y: ly+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText('智能文档', { x: lx+0.22, y: ly+0.48, w: lw-0.4, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });
  slide.addText('能做什么', { x: lx+0.22, y: ly+1.1, w: lw-0.4, h: 0.32, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });
  [
    '百万级上下文 · 一次读完一整本标书',
    '多语言翻译 · 专业术语保留 · 格式不乱',
    '长文摘要 · 提取要点 · 生成执行清单',
    '改写 · 扩写 · 润色 · 风格统一',
  ].forEach((t,i)=>{
    const yy = ly+1.5+i*0.5;
    slide.addShape(pres.shapes.OVAL, { x: lx+0.32, y: yy+0.11, w: 0.15, h: 0.15, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(t, { x: lx+0.58, y: yy, w: lw-0.8, h: 0.38, fontFace: FONT, fontSize: 11.5, color: C.DARK, margin: 0 });
  });
  // Prompt example
  const py = ly+3.7, ph = 0.7;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx+0.22, y: py, w: lw-0.44, h: ph, radius: 0.06, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('"把这份英文 OEM 认证标准翻译成中文，保留所有条款编号和技术术语。"', { x: lx+0.32, y: py+0.05, w: lw-0.64, h: ph-0.1, fontFace: FONT, fontSize: 10.5, color: C.NAVY, italic: true, margin: 0, breakLine: true });

  // RIGHT: 表格数据分析
  const rx = lx+lw+0.4, rw = lw;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: ly, w: rw, h: lh, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('02', { x: rx+0.22, y: ly+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText('表格与数据分析', { x: rx+0.22, y: ly+0.48, w: rw-0.4, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });
  slide.addText('能做什么', { x: rx+0.22, y: ly+1.1, w: rw-0.4, h: 0.32, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });
  [
    '读 Excel / CSV · 自动清洗缺失值和格式',
    '多表关联 · 按口径合并 · 生成透视逻辑',
    '自动出图表 · 柱状 · 折线 · 散点 · 热力',
    '输出结论 · 不只是图 · 告诉你意味着什么',
  ].forEach((t,i)=>{
    const yy = ly+1.5+i*0.5;
    slide.addShape(pres.shapes.OVAL, { x: rx+0.32, y: yy+0.11, w: 0.15, h: 0.15, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(t, { x: rx+0.58, y: yy, w: rw-0.8, h: 0.38, fontFace: FONT, fontSize: 11.5, color: C.DARK, margin: 0 });
  });
  const py2 = ly+3.7;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx+0.22, y: py2, w: rw-0.44, h: ph, radius: 0.06, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
  slide.addText('"按区域和产品线合并这三张表，找出同比下滑超过 10% 的组合，做四张图并给结论。"', { x: rx+0.32, y: py2+0.05, w: rw-0.64, h: ph-0.1, fontFace: FONT, fontSize: 10.5, color: C.NAVY, italic: true, margin: 0, breakLine: true });

  // Bottom: 对比
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: ly+lh+0.15, w: SLIDE_W-2*M, h: 0.7, radius: 0.06, fill: { color: C.NAVY }, line: { width: 0 } });
  const btns = [['现在','3 人 · 2 天'],['千问办公','几分钟']];
  btns.forEach((b,i)=>{
    const bx = M+0.3+i*((SLIDE_W-2*M-0.6)/2);
    slide.addText(b[0], { x: bx, y: ly+lh+0.18, w: 2, h: 0.3, fontFace: FONT, fontSize: 10, bold: true, color: 'A9B4C1', charSpacing: 2, margin: 0 });
    slide.addText(b[1], { x: bx, y: ly+lh+0.45, w: 6, h: 0.35, fontFace: FONT, fontSize: 17, bold: true, color: b[1]==='几分钟' ? C.ORANGE : C.WHITE, margin: 0 });
  });
  slide.addText('示意数据 · 以贵司真实数据试点实测为准', { x: SLIDE_W-4.5, y: ly+lh+0.4, w: 4, h: 0.25, fontFace: FONT, fontSize: 9, color: 'A9B4C1', align: 'right', margin: 0 });
}

// ============================================================
// SLIDE 8 · 06 智能演示 + 深度研究
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '06 · 能力详解', showNum: true, num: '06' });
  slideTitle(slide, '能力详解 · 智能演示 & 深度研究', '从"凑 PPT"到"自动生成 PPT"');

  const lx = M, ly = 2.1, lw = (SLIDE_W-2*M-0.4)/2, lh = 4.5;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: ly, w: lw, h: lh, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('03', { x: lx+0.22, y: ly+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText('智能演示', { x: lx+0.22, y: ly+0.48, w: lw-0.4, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });
  slide.addText('三种入口', { x: lx+0.22, y: ly+1.1, w: lw-0.4, h: 0.32, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });
  [
    '一句话提纲 → 直接生成整套 PPT',
    '上传 Word / PDF → 自动提炼要点做 PPT',
    '上传数据文件 → 自动出图表 + 结论',
  ].forEach((t,i)=>{
    const yy = ly+1.5+i*0.7;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx+0.22, y: yy, w: lw-0.44, h: 0.6, radius: 0.04, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
    slide.addText(t, { x: lx+0.32, y: yy+0.08, w: lw-0.64, h: 0.45, fontFace: FONT, fontSize: 11, color: C.NAVY, margin: 0, breakLine: true });
  });
  slide.addText('成品可编辑 · 可套企业模板 · 可生成演讲备注', { x: lx+0.22, y: ly+4.05, w: lw-0.44, h: 0.38, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, margin: 0, breakLine: true });

  // RIGHT
  const rx = lx+lw+0.4, rw = lw;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: ly, w: rw, h: lh, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('04', { x: rx+0.22, y: ly+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText('深度研究', { x: rx+0.22, y: ly+0.48, w: rw-0.4, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });
  slide.addText('能做什么', { x: rx+0.22, y: ly+1.1, w: rw-0.4, h: 0.32, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });
  [
    '联网检索 + 多源交叉验证',
    '竞品动态 · 价格 · 新品监测',
    '原材料行情汇总 · 趋势分析',
    '海外法规与认证资料汇总',
    '输出报告带来源链接，便于追溯',
  ].forEach((t,i)=>{
    const yy = ly+1.5+i*0.55;
    slide.addShape(pres.shapes.OVAL, { x: rx+0.32, y: yy+0.13, w: 0.15, h: 0.15, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(t, { x: rx+0.58, y: yy, w: rw-0.8, h: 0.42, fontFace: FONT, fontSize: 11.5, color: C.DARK, margin: 0 });
  });
}

// ============================================================
// SLIDE 9 · 07 会议与知识 + 智能体与自动化
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '07 · 能力详解', showNum: true, num: '07' });
  slideTitle(slide, '能力详解 · 会议与知识 & 智能体与自动化', '让老师傅的经验不流失');

  const lx = M, ly = 2.1, lw = (SLIDE_W-2*M-0.4)/2, lh = 4.5;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: lx, y: ly, w: lw, h: lh, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('05', { x: lx+0.22, y: ly+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText('会议与知识', { x: lx+0.22, y: ly+0.48, w: lw-0.4, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });

  // Two sub-sections
  const sub1 = ly+1.2, sub2 = ly+3.0;
  slide.addText('会议', { x: lx+0.22, y: sub1, w: 2, h: 0.35, fontFace: FONT, fontSize: 14, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  [
    '录音自动转文字 + 结构化纪要',
    '自动提取待办 · 按角色分派 · 钉钉提醒',
    '重点问题自动高亮 · 结论先行',
  ].forEach((t,i)=>{
    slide.addShape(pres.shapes.OVAL, { x: lx+0.32, y: sub1+0.48+i*0.38+0.11, w: 0.12, h: 0.12, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(t, { x: lx+0.55, y: sub1+0.48+i*0.38, w: lw-0.74, h: 0.34, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0 });
  });
  slide.addText('知识沉淀', { x: lx+0.22, y: sub2, w: 2, h: 0.35, fontFace: FONT, fontSize: 14, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  [
    '把制度、手册、复盘沉成企业知识库',
    '老师傅的经验 → 新人随时能问',
    '权限分角色 · 谁能看谁能管得住',
  ].forEach((t,i)=>{
    slide.addShape(pres.shapes.OVAL, { x: lx+0.32, y: sub2+0.48+i*0.38+0.11, w: 0.12, h: 0.12, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(t, { x: lx+0.55, y: sub2+0.48+i*0.38, w: lw-0.74, h: 0.34, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0 });
  });

  // RIGHT
  const rx = lx+lw+0.4, rw = lw;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx, y: ly, w: rw, h: lh, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
  slide.addText('06', { x: rx+0.22, y: ly+0.18, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, margin: 0, charSpacing: 2 });
  slide.addText('智能体与自动化', { x: rx+0.22, y: ly+0.48, w: rw-0.4, h: 0.55, fontFace: FONT, fontSize: 20, bold: true, color: C.NAVY, margin: 0 });
  slide.addText('四种自动化方式', { x: rx+0.22, y: ly+1.1, w: rw-0.4, h: 0.32, fontFace: FONT, fontSize: 10, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });

  const steps = [
    { n:'1', t:'技能套件', d:'常用模板沉淀 · 一键复用' },
    { n:'2', t:'云端定时任务', d:'每日竞品监测 · 每周周报汇总' },
    { n:'3', t:'浏览器自动化', d:'自动登录 · 采集信息 · 数据整理' },
    { n:'4', t:'连接器', d:'对接 OA / ERP / MES · 读系统数据' },
  ];
  steps.forEach((st,i)=>{
    const yy = ly+1.5+i*0.72;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx+0.22, y: yy, w: rw-0.44, h: 0.62, radius: 0.05, fill: { color: C.NAVY_SOFT }, line: { width: 0 } });
    slide.addShape(pres.shapes.OVAL, { x: rx+0.32, y: yy+0.15, w: 0.32, h: 0.32, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(st.n, { x: rx+0.32, y: yy+0.15, w: 0.32, h: 0.32, fontFace: FONT, fontSize: 12, bold: true, color: C.WHITE, align: 'center', valign: 'middle', margin: 0 });
    slide.addText(st.t, { x: rx+0.75, y: yy+0.02, w: rw-1.0, h: 0.28, fontFace: FONT, fontSize: 13, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(st.d, { x: rx+0.75, y: yy+0.32, w: rw-1.0, h: 0.28, fontFace: FONT, fontSize: 10.5, color: C.MUTED, margin: 0 });
  });
}

// ============================================================
// SLIDE 10 · 08 三个现场场景（合并一页）
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '08 · 现场场景', showNum: true, num: '08' });
  slideTitle(slide, '三个双钱场景', '把能力落到具体岗位和流程上');

  const scenes = [
    { t:'月度经营分析', d:'按区域和产品线合并三张表，自动找下滑组合，出四张图 + 12 页 PPT。', tag:'销售 / 财务', img:'assets/scene-analysis_2172x1604.jpg', n:'01' },
    { t:'海外投标响应', d:'提取所有强制条款，用产品参数逐条响应，先输出需求对照表和三页风险清单。', tag:'国际 / 技术', img:'assets/scene-tender_2172x1604.jpg', n:'02' },
    { t:'质量 8D 报告', d:'按 8D 格式整理客诉材料，鱼骨图原因假设 + 依据 + 待补信息清单。', tag:'质量 / 研发', img:'assets/scene-quality_2172x1604.jpg', n:'03' },
  ];
  scenes.forEach((s,i)=>{
    const x = M + i*((SLIDE_W-2*M)/3), y = 2.0;
    const w = (SLIDE_W-2*M)/3 - 0.2;
    // Card
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 5.1, radius: 0.08, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    // Number badge
    slide.addShape(pres.shapes.OVAL, { x: x+w-0.55, y: y+0.2, w: 0.45, h: 0.45, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(s.n, { x: x+w-0.55, y: y+0.2, w: 0.45, h: 0.45, fontFace: FONT, fontSize: 14, bold: true, color: C.WHITE, align: 'center', valign: 'middle', margin: 0 });
    // Image
    slide.addImage({ path: s.img, x: x+0.18, y: y+0.18, w: w-0.36, h: 1.7 });
    // Title
    slide.addText(s.t, { x: x+0.18, y: y+2.0, w: w-0.36, h: 0.5, fontFace: FONT, fontSize: 16, bold: true, color: C.NAVY, margin: 0 });
    // Desc
    slide.addText(s.d, { x: x+0.18, y: y+2.55, w: w-0.36, h: 2.0, fontFace: FONT, fontSize: 11.5, color: C.DARK, margin: 0, breakLine: true });
    // Tag
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x+0.18, y: y+4.75, w: w-0.36, h: 0.3, radius: 0.04, fill: { color: C.ORANGE_SOFT }, line: { width: 0 } });
    slide.addText('适用部门 ·  '+s.tag, { x: x+0.25, y: y+4.75, w: w-0.5, h: 0.3, fontFace: FONT, fontSize: 9, bold: true, color: C.ORANGE, valign: 'middle', margin: 0 });
  });
}

// ============================================================
// SLIDE 11 · 09 企业级保障
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '09 · 企业级', showNum: true, num: '09' });
  slideTitle(slide, '企业级保障', '能管得住 · 安全合规 · 接得上 · 有人管');

  const items = [
    { k:'能管得住', t:'企业后台', d:'成员和权限可以分层，用量可以按部门、按项目查看和管控。' },
    { k:'安全合规', t:'数据不滥用', d:'数据存储、训练使用、日志留痕、离职回收权限——正式的安全评估和合同条款。' },
    { k:'接得上', t:'深度接入钉钉', d:'深度接入钉钉生态，也有连接器对接 OA 和业务系统。不替代，而是做"入口"和"翻译层"。' },
    { k:'有人管', t:'交付不是卖账号', d:'场景共创、模板建设、培训和运营复盘。工具买回去只是开始，用出效果才是交付。' },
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
// SLIDE 12 · 10 全链路
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '10 · 全链路', showNum: true, num: '10' });
  slideTitle(slide, '轮胎企业全链路', '同一套能力，覆盖从研发到售后的每一环');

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
// SLIDE 13 · 11 落地路径
// ============================================================
{
  const slide = pres.addSlide();
  addBase(slide, { topTag: '11 · 落地路径', showNum: true, num: '11' });
  slideTitle(slide, '90 天落地路径', '不铺摊子 · 先跑三个场景');

  const barY = 2.5;
  slide.addShape(pres.shapes.RECTANGLE, { x: M, y: barY, w: SLIDE_W-2*M, h: 0.06, fill: { color: C.RULE }, line: { width: 0 } });

  const steps = [
    { k:'W1–W2', t:'选场景 · 建基线', d:'挑三个高频、可量化、低风险的场景；记录现在一份材料要多久、几个人、返工几次。' },
    { k:'W3–W4', t:'搭环境 · 备模板', d:'开通账号与权限，准备企业模板、知识库和脱敏演示数据，确认成功标准。' },
    { k:'W5–W8', t:'小范围试点', d:'2–3 个部门、20–50 人；每周复盘一次；沉淀场景卡片和 SOP。' },
    { k:'W9–W12', t:'评估与推广', d:'用同一组指标前后对比；培养内训师；建立用量和最佳实践的运营机制。' },
  ];
  steps.forEach((s,i)=>{
    const cx = M + (i+0.5)*(SLIDE_W-2*M)/4;
    slide.addShape(pres.shapes.OVAL, { x: cx-0.14, y: barY-0.14, w: 0.28, h: 0.28, fill: { color: C.ORANGE }, line: { width: 0 } });
    slide.addText(s.k, { x: cx-0.7, y: barY+0.28, w: 1.4, h: 0.32, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, align: 'center', valign: 'top', margin: 0 });
    const bx = M + i*(SLIDE_W-2*M)/4 + 0.15;
    const bw = (SLIDE_W-2*M)/4 - 0.3;
    const by = barY+0.72;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: by, w: bw, h: 2.6, radius: 0.08, fill: { color: i%2===0 ? C.WHITE : C.NAVY_SOFT }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(s.t, { x: bx+0.18, y: by+0.18, w: bw-0.36, h: 0.5, fontFace: FONT, fontSize: 14, bold: true, color: C.NAVY, margin: 0 });
    slide.addText(s.d, { x: bx+0.18, y: by+0.72, w: bw-0.36, h: 1.7, fontFace: FONT, fontSize: 11, color: C.DARK, margin: 0, breakLine: true });
  });

  // 6 metrics
  slide.addText('衡量效果的六把尺子（试点前后用同一组指标对比）', { x: M, y: 6.0, w: 9, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 2, margin: 0 });
  ['单份材料时长','纪要交付时延','报表周期','周活跃使用率','返工与纠错','模板复用次数'].forEach((m,i)=>{
    const x = M + i*2.12;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 6.35, w: 2.0, h: 0.48, radius: 0.04, fill: { color: C.WHITE }, line: { color: C.RULE, width: 0.75 } });
    slide.addText(m, { x, y: 6.35, w: 2.0, h: 0.48, fontFace: FONT, fontSize: 10, color: C.DARK, align: 'center', valign: 'middle', margin: 0 });
  });
}

// ============================================================
// SLIDE 14 · Closing（无问答预案）
// ============================================================
{
  const slide = pres.addSlide();
  slide.background = { color: C.NAVY };
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: SLIDE_W, h: SLIDE_H, fill: { color: C.NAVY }, line: { width: 0 } });
  slide.addShape(pres.shapes.RECTANGLE, { x: SLIDE_W*0.68, y: 0, w: SLIDE_W*0.32, h: SLIDE_H, fill: { color: C.ORANGE }, line: { width: 0 } });

  slide.addText('QWEN WORK · 千问办公走进双钱轮胎', { x: 1.0, y: 1.2, w: 8, h: 0.4, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 6, margin: 0 });
  slide.addText('把时间还给判断', { x: 1.0, y: 1.85, w: 8, h: 1.4, fontFace: FONT, fontSize: 42, bold: true, color: C.WHITE, margin: 0 });

  [
    '千问办公不是来替代各位的专业判断的。',
    '它是来把各位从重复劳动里解放出来——',
    '把时间还给判断，还给客户，还给现场。',
  ].forEach((q,i)=>{
    slide.addText(q, { x: 1.0, y: 3.4+i*0.5, w: 8.5, h: 0.42, fontFace: FONT, fontSize: 15, color: C.WHITE, margin: 0 });
  });

  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 1.0, y: 5.35, w: 10.6, h: 1.45, radius: 0.1, fill: { color: '244063' }, line: { width: 0 } });
  slide.addText('下一步', { x: 1.25, y: 5.5, w: 10, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.ORANGE, charSpacing: 3, margin: 0 });
  slide.addText('给我们三个场景、两周时间，做一次小范围 POC。我们出人、出方法、出模板；双钱出场景、出数据。两周后用同一组指标做一次前后对比。', { x: 1.25, y: 5.82, w: 10.1, h: 0.85, fontFace: FONT, fontSize: 13, color: C.WHITE, margin: 0, breakLine: true });

  slide.addText('谢谢大家。', { x: 1.0, y: 7.05, w: 8, h: 0.3, fontFace: FONT, fontSize: 14, bold: true, color: 'A9B4C1', margin: 0 });
}

// ============================================================
// Write output
// ============================================================
pres.writeFile({ fileName: '/workspace/qwenwork-doublecoin/千问办公-走进双钱轮胎.pptx' })
  .then(fn => console.log('✓ 生成成功：', fn))
  .catch(e => { console.error('✗ 失败：', e); process.exit(1); });
