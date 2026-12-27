/* =====================================================================
   核心页面渲染器（v5.0：营销知识库总览 + 三大深度专题 + 八大诊断体系）
   ===================================================================== */
(function () {
    'use strict';

    var OS = window.CourseOS;
    var esc = OS.utils.escapeHtml;

    function renderKbOverview(el) {
        var meta = OS.meta;
        var st = OS.metricsKB ? OS.metricsKB.getStats() : { total: 0, screenshot: 0, extended: 0, byCls: { A:0,B:0,C:0,D:0,E:0 } };
        var toolCount = OS.toolsCatalog ? OS.toolsCatalog.tools.length : 0;

        var qCards = meta.threeCoreQuestions.map(function (q) {
            return '<div class="p-4 rounded-xl bg-white/10 border border-white/15 space-y-1"><div class="text-[11px] font-bold text-amber-300">' + esc(q.code) + '</div><div class="text-base font-extrabold text-white">' + esc(q.title) + '</div><p class="text-xs text-slate-300 leading-relaxed">' + esc(q.desc) + '</p></div>';
        }).join('');

        var chainHtml = meta.fullChain.map(function (s, i) {
            return '<span class="px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-xs font-semibold text-slate-800">' + esc(s) + '</span>' + (i < meta.fullChain.length - 1 ? '<span class="text-stone-400 text-xs font-bold">→</span>' : '');
        }).join('');

        var stageCards = meta.sixStages.map(function (s) {
            return '<a href="' + esc(s.link) + '" class="course-card p-4 space-y-1 hover:border-slate-400 transition block"><span class="stage-label">阶段 ' + esc(s.step) + '</span><div class="text-sm font-extrabold text-slate-900">' + esc(s.name) + '</div><p class="text-xs text-slate-600 leading-relaxed">' + esc(s.desc) + '</p></a>';
        }).join('');

        var modCards = meta.eightAnalysisModules.map(function (m) {
            return '<a href="#/kb/analysis-modules?mod=' + esc(m.id) + '" class="course-card p-4 space-y-1 hover:border-indigo-400 transition block"><div class="text-[11px] font-bold text-indigo-700">模块 ' + esc(m.code) + '</div><div class="text-sm font-extrabold text-slate-900">' + esc(m.name) + '</div><p class="text-xs text-slate-600">' + esc(m.core) + '</p></a>';
        }).join('');

        var goalCards = meta.foundations.goalSystem.map(function (g) {
            return '<div class="p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200 space-y-1"><div class="text-xs font-extrabold text-slate-900">' + esc(g.name) + '</div><p class="text-xs text-slate-600 leading-relaxed">' + esc(g.desc) + '</p></div>';
        }).join('');

        var dimCards = meta.foundations.marketingEightDims.map(function (d, i) {
            return '<div class="p-3 rounded-xl bg-white border border-stone-200 space-y-0.5"><div class="text-xs font-extrabold text-slate-900"><span class="text-indigo-700 font-mono mr-1">0' + (i + 1) + '</span>' + esc(d.dim) + '</div><div class="text-[11px] text-slate-600 leading-relaxed">' + esc(d.key) + '</div></div>';
        }).join('');

        var modeRows = meta.businessModes.map(function (b) {
            return '<tr><td class="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">' + esc(b.name) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(b.buyCycle) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(b.repCycle) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(b.coreValue) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(b.userValue) + '</td><td class="py-2.5 px-3 text-xs text-stone-600">' + esc(b.focus) + '</td></tr>';
        }).join('');

        el.innerHTML =
            '<div class="space-y-8">' +
                '<section class="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 space-y-5 print-dark-reset">' +
                    '<div class="flex flex-wrap items-center gap-2">' +
                        '<span class="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold">' + esc(meta.systemTag) + ' · v5.0</span>' +
                        '<span class="text-[11px] text-slate-400">2 大独立板块 · 指标 ' + st.total + ' 项（原图 ' + st.screenshot + ' + 扩展 ' + st.extended + '） · 独立工具 ' + toolCount + ' 个</span>' +
                    '</div>' +
                    '<div class="space-y-2">' +
                        '<h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">' + esc(meta.courseTitle) + '</h1>' +
                        '<p class="text-xs sm:text-sm font-semibold text-amber-300">' + esc(meta.courseSubtitle) + '</p>' +
                        '<p class="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">' + esc(meta.coreMission) + '</p>' +
                    '</div>' +
                    '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' + qCards + '</div>' +
                    '<div class="flex flex-wrap gap-2 pt-1 no-print">' +
                        '<a href="#/kb/raw-catalog" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold">平台原始数据目录 (76项) →</a>' +
                        '<a href="#/kb/topic-ltv30" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">新客30日价值专题</a>' +
                        '<a href="#/kb/diagnostics" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold">八大问题诊断体系</a>' +
                        '<a href="#/tools" class="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold">进入营销工具库 (13个) →</a>' +
                    '</div>' +
                '</section>' +

                '<section class="course-card p-5 sm:p-6 space-y-3">' +
                    '<span class="stage-label">全链路经营闭环</span>' +
                    '<h2 class="text-lg font-extrabold text-slate-900">六阶段营销操盘流程（先后顺序）</h2>' +
                    '<div class="flex flex-wrap items-center gap-1.5 pb-1">' + chainHtml + '</div>' +
                    '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' + stageCards + '</div>' +
                '</section>' +

                '<section class="space-y-3">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2"><h2 class="text-lg font-extrabold text-slate-900">八大经营分析模块（观察维度，非先后阶段）</h2><a href="#/kb/network" class="text-xs font-bold text-indigo-700 hover:underline">查看三维指标关系网络 →</a></div>' +
                    '<div class="grid grid-cols-2 md:grid-cols-4 gap-3">' + modCards + '</div>' +
                '</section>' +

                '<section class="course-card p-5 sm:p-6 space-y-4">' +
                    '<h2 class="text-lg font-extrabold text-slate-900">经营目标体系与营销基础认知（八维分析视角）</h2>' +
                    '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + goalCards + '</div>' +
                    '<div class="grid grid-cols-2 md:grid-cols-4 gap-2.5">' + dimCards + '</div>' +
                '</section>' +

                '<section class="course-card overflow-hidden">' +
                    '<div class="px-5 py-3.5 border-b border-stone-100 bg-stone-50/70"><h2 class="text-sm sm:text-base font-extrabold text-slate-900">全类目经营模式差异（快消 · 耐消 · 服务 · 虚拟）</h2></div>' +
                    '<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2 px-3">经营模式</th><th class="py-2 px-3">购买周期</th><th class="py-2 px-3">复购周期</th><th class="py-2 px-3">核心价值</th><th class="py-2 px-3">用户价值</th><th class="py-2 px-3">分析重点</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + modeRows + '</tbody></table></div>' +
                    '<div class="p-3.5 bg-amber-50/70 border-t border-amber-200/80 text-xs text-amber-950 leading-relaxed"><strong>' + esc(meta.baselinePrinciple) + '</strong></div>' +
                '</section>' +

                '<section class="course-card p-5 space-y-2">' +
                    '<div class="text-sm font-extrabold text-slate-900">五条执行铁律（防虚构 · 防混淆 · 独立判断）</div>' +
                    '<ul class="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">' +
                        meta.dataIntegrityPrinciples.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
                    '</ul>' +
                '</section>' +
            '</div>';
    }

    function renderTopicNew(el) {
        var t = OS.kbTopics.newCustomerTopic;
        var layersHtml = t.layers.map(function (ly) {
            return (
                '<section class="course-card p-5 space-y-3">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2"><h2 class="text-base sm:text-lg font-extrabold text-slate-900">' + esc(ly.code + ' · ' + ly.name) + '</h2><span class="stage-label">' + esc(ly.badge) + '</span></div>' +
                    '<p class="text-xs sm:text-sm text-slate-600">' + esc(ly.desc) + '</p>' +
                    '<div class="overflow-x-auto border border-stone-200 rounded-xl"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2 px-3">指标名称</th><th class="py-2 px-3">计算公式</th><th class="py-2 px-3">口径 / 缺口说明</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' +
                        ly.items.map(function (it) { return '<tr><td class="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">' + esc(it.name) + '</td><td class="py-2 px-3 font-mono text-xs text-indigo-950">' + esc(it.formula) + '</td><td class="py-2 px-3 text-xs text-slate-600">' + esc(it.note) + '</td></tr>'; }).join('') +
                    '</tbody></table></div>' +
                '</section>'
            );
        }).join('');

        var altHtml = t.alternatives.map(function (a) {
            return '<div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1"><div class="text-sm font-extrabold text-emerald-950">' + esc(a.name) + '</div><p class="text-xs text-emerald-900 leading-relaxed">' + esc(a.desc) + '</p></div>';
        }).join('');

        var diagRows = t.diagnostics.map(function (d) {
            return '<tr><td class="py-2.5 px-3 font-bold text-slate-900">' + esc(d.symptom) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(d.check) + '</td><td class="py-2.5 px-3 text-xs text-emerald-900 font-semibold">' + esc(d.action) + '</td></tr>';
        }).join('');

        el.innerHTML =
            '<div class="space-y-6">' +
                '<header class="space-y-2"><div class="flex flex-wrap items-center justify-between gap-2"><span class="stage-label">营销知识库 · 深度专题 01</span><a href="#/tools/' + esc(t.toolId) + '" class="px-3.5 py-1.5 rounded-lg bg-slate-900 text-amber-300 text-xs font-bold no-print">去工具 T06 实操测算 →</a></div><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">' + esc(t.title) + '</h1><p class="text-xs sm:text-sm text-slate-600">' + esc(t.subtitle) + '</p></header>' +
                '<div class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950 leading-relaxed"><strong>核心红线：</strong>' + esc(t.warning) + '</div>' +
                layersHtml +
                '<section class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900">缺少新客独立消耗时的三种合规替代分析法</h2><div class="grid grid-cols-1 md:grid-cols-3 gap-3">' + altHtml + '</div></section>' +
                '<section class="course-card overflow-hidden"><div class="px-5 py-3 bg-stone-50 border-b border-stone-200 font-extrabold text-sm text-slate-900">7.3 新客效率六维诊断矩阵</div><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2.5 px-3 w-48">异常/观察点</th><th class="py-2.5 px-3">必须核查的数据</th><th class="py-2.5 px-3">策略与动作方向</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + diagRows + '</tbody></table></div></section>' +
            '</div>';
    }

    function renderTopicOld(el) {
        var t = OS.kbTopics.oldCustomerTopic;
        var layersHtml = t.layers.map(function (ly) {
            return (
                '<section class="course-card p-5 space-y-3">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2"><h2 class="text-base sm:text-lg font-extrabold text-slate-900">' + esc(ly.code + ' · ' + ly.name) + '</h2><span class="stage-label">' + esc(ly.badge) + '</span></div>' +
                    '<div class="overflow-x-auto border border-stone-200 rounded-xl"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2 px-3">指标名称</th><th class="py-2 px-3">计算公式</th><th class="py-2 px-3">说明 / 需补数据</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' +
                        ly.items.map(function (it) { return '<tr><td class="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">' + esc(it.name) + '</td><td class="py-2 px-3 font-mono text-xs text-indigo-950">' + esc(it.formula) + '</td><td class="py-2 px-3 text-xs text-slate-600">' + esc(it.note) + '</td></tr>'; }).join('') +
                    '</tbody></table></div>' +
                '</section>'
            );
        }).join('');

        var cmpRows = t.comparisonTable.map(function (r) {
            return '<tr><td class="py-2.5 px-3 font-bold text-slate-900">' + esc(r.dim) + '</td><td class="py-2.5 px-3 text-xs text-indigo-900">' + esc(r.newK) + '</td><td class="py-2.5 px-3 text-xs text-emerald-900">' + esc(r.oldK) + '</td><td class="py-2.5 px-3"><span class="stage-label">' + esc(r.avail) + '</span></td></tr>';
        }).join('');

        var diagRows = t.diagnostics.map(function (d) {
            return '<tr><td class="py-2.5 px-3 font-bold text-slate-900">' + esc(d.symptom) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(d.check) + '</td><td class="py-2.5 px-3 text-xs text-emerald-900 font-semibold">' + esc(d.action) + '</td></tr>';
        }).join('');

        el.innerHTML =
            '<div class="space-y-6">' +
                '<header class="space-y-2"><div class="flex flex-wrap items-center justify-between gap-2"><span class="stage-label">营销知识库 · 深度专题 02</span><a href="#/tools/' + esc(t.toolId) + '" class="px-3.5 py-1.5 rounded-lg bg-slate-900 text-amber-300 text-xs font-bold no-print">去工具 T07 实操测算 →</a></div><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">' + esc(t.title) + '</h1><p class="text-xs sm:text-sm text-slate-600">' + esc(t.subtitle) + '</p></header>' +
                layersHtml +
                '<section class="course-card overflow-hidden"><div class="px-5 py-3 bg-stone-50 border-b border-stone-200 font-extrabold text-sm text-slate-900">新客 vs 老客 10 维度统一对比体系（第 9 节）</div><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2.5 px-3">分析维度</th><th class="py-2.5 px-3">新客指标</th><th class="py-2.5 px-3">老客指标</th><th class="py-2.5 px-3">当前数据可用性</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + cmpRows + '</tbody></table></div><div class="p-4 bg-amber-50/70 border-t border-amber-200 text-xs text-amber-950 space-y-1"><strong>全类目复购观察周期差异：</strong>' + t.cycleNotes.map(function (c) { return '<div>• ' + esc(c) + '</div>'; }).join('') + '</div></section>' +
                '<section class="course-card overflow-hidden"><div class="px-5 py-3 bg-stone-50 border-b border-stone-200 font-extrabold text-sm text-slate-900">8.4 老客效率六维诊断矩阵</div><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2.5 px-3 w-48">异常/观察点</th><th class="py-2.5 px-3">排查依据</th><th class="py-2.5 px-3">干预方向</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + diagRows + '</tbody></table></div></section>' +
            '</div>';
    }

    function renderTopicLtv30(el) {
        var t = OS.kbTopics.ltv30Topic;
        var vRows = t.verifyChecklist.map(function (v) {
            return '<tr><td class="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">' + esc(v.item) + '</td><td class="py-2.5 px-3 whitespace-nowrap"><span class="cred-badge cred-inference">' + esc(v.status) + '</span></td><td class="py-2.5 px-3 text-xs text-amber-950">' + esc(v.inference) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(v.how) + '</td></tr>';
        }).join('');
        var mCards = t.fourLayerModel.map(function (m) {
            return '<div class="course-card p-4 space-y-1.5"><span class="stage-label">' + esc(m.level) + '</span><div class="text-sm font-extrabold text-slate-900">' + esc(m.name) + '</div><div class="formula-block px-3 py-2 text-xs">' + esc(m.formula) + '</div><div class="text-[11px] text-amber-900 bg-amber-50/70 border border-amber-200/70 rounded-lg px-2.5 py-1.5">' + esc(m.warn) + '</div></div>';
        }).join('');
        var cRows = t.tenStepChain.map(function (s) {
            return '<tr><td class="py-2 px-3 font-mono text-indigo-700 font-bold">' + esc(s.step) + '</td><td class="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">' + esc(s.name) + '</td><td class="py-2 px-3 text-xs text-slate-600">' + esc(s.data) + '</td><td class="py-2 px-3 text-xs font-mono text-indigo-950">' + esc(s.calc) + '</td><td class="py-2 px-3 text-xs text-emerald-900">' + esc(s.judge) + '</td></tr>';
        }).join('');
        var caseCards = t.cases.map(function (cs) {
            return (
                '<div class="course-card p-5 space-y-2.5">' +
                    '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-xs font-bold">' + esc(cs.code) + '</span><h3 class="text-base font-extrabold text-slate-900">' + esc(cs.title) + '</h3></div>' +
                    '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">' +
                        '<div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200"><strong>1. 数据表现：</strong>' + esc(cs.pattern) + '</div>' +
                        '<div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200"><strong>2. 可能原因：</strong>' + esc(cs.reasons) + '</div>' +
                        '<div class="p-2.5 rounded-lg bg-sky-50/70 border border-sky-200 text-sky-950"><strong>3. 需验证数据：</strong>' + esc(cs.verify) + '</div>' +
                        '<div class="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200 text-rose-950"><strong>4. 不能直接下结论处：</strong>' + esc(cs.caution) + '</div>' +
                    '</div>' +
                    '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">' +
                        '<div class="p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200 text-emerald-950"><strong>5. 营销策略调整：</strong>' + esc(cs.action) + '</div>' +
                        '<div class="p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-200 text-indigo-950"><strong>6. 调整后验证指标：</strong>' + esc(cs.metrics) + '</div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');

        el.innerHTML =
            '<div class="space-y-6">' +
                '<header class="space-y-2"><div class="flex flex-wrap items-center justify-between gap-2"><span class="stage-label">营销知识库 · 深度专题 03</span><div class="flex gap-2 no-print"><a href="#/tools/t08" class="px-3 py-1.5 rounded-lg bg-slate-900 text-amber-300 text-xs font-bold">工具 T08 算30日价值 →</a><a href="#/tools/t09" class="px-3 py-1.5 rounded-lg bg-indigo-700 text-white text-xs font-bold">工具 T09 算LTV/CAC →</a></div></div><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">' + esc(t.title) + '</h1><p class="text-xs sm:text-sm text-slate-600">' + esc(t.subtitle) + '</p></header>' +
                '<section class="course-card overflow-hidden"><div class="px-5 py-3 bg-stone-50 border-b border-stone-200 font-extrabold text-sm text-slate-900">10.1 平台「新客30日长周期价值」8 项定义合理推断与核实清单</div><div class="p-3.5 border-b border-amber-200 bg-amber-50/60"><div class="inference-disclaimer-banner"><span class="text-base leading-none">⚠️</span><div><strong>声明：个人理解 / 基于现有指标体系推断，非平台官方定义，尚待验证。</strong> 以下 8 项推断供实盘交叉核对与防误判参考，最终仍须以千川后台浮窗说明及自身满 30 日订单队列为准。</div></div></div><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2 px-3 w-44">核实项</th><th class="py-2 px-3 w-36">可信度标记</th><th class="py-2 px-3 min-w-[240px]">个人理解与合理推断</th><th class="py-2 px-3 min-w-[220px]">验证方式与误用风险</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + vRows + '</tbody></table></div></section>' +
                '<section class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900">10.2 自建 30 日价值四层计算模型</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + mCards + '</div></section>' +
                '<section class="course-card overflow-hidden"><div class="px-5 py-3 bg-stone-50 border-b border-stone-200 font-extrabold text-sm text-slate-900">10.3 十环指标串联全链路表</div><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2 px-3 w-12">环</th><th class="py-2 px-3">环节名称</th><th class="py-2 px-3">所需原始数据</th><th class="py-2 px-3">计算方法</th><th class="py-2 px-3">诊断判断</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + cRows + '</tbody></table></div></section>' +
                '<section class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900">10.4 四大营销决策案例（A / B / C / D）</h2><div class="space-y-3.5">' + caseCards + '</div></section>' +
            '</div>';
    }

    function renderDiagnostics(el) {
        var list = OS.kbTopics.diagnosticSystems;
        var cards = list.map(function (d) {
            var tool = OS.toolsCatalog ? OS.toolsCatalog.findById(d.toolId) : null;
            return (
                '<div class="course-card p-5 space-y-3">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2">' +
                        '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-xs font-bold font-mono">' + esc(d.code) + '</span><h3 class="text-base sm:text-lg font-extrabold text-slate-900">' + esc(d.name) + '</h3></div>' +
                        (tool ? '<a href="#/tools/' + esc(tool.id) + '" class="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 text-[11px] font-bold no-print">工具 ' + esc(tool.code) + ' 实操 →</a>' : '') +
                    '</div>' +
                    '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">' +
                        '<div class="p-3 rounded-lg bg-stone-50 border border-stone-200"><strong>1. 数据表现：</strong>' + esc(d.signal) + '</div>' +
                        '<div class="p-3 rounded-lg bg-stone-50 border border-stone-200"><strong>2. 影响因素：</strong>' + esc(d.factors) + '</div>' +
                        '<div class="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-amber-950"><strong>3. 问题判断（表象≠因果）：</strong>' + esc(d.judgement) + '</div>' +
                        '<div class="p-3 rounded-lg bg-sky-50/70 border border-sky-200 text-sky-950"><strong>4. 根因验证：</strong>' + esc(d.verify) + '</div>' +
                        '<div class="p-3 rounded-lg bg-emerald-50/80 border border-emerald-200 text-emerald-950"><strong>5. 策略调整（可控动作）：</strong>' + esc(d.action) + '</div>' +
                        '<div class="p-3 rounded-lg bg-indigo-50/70 border border-indigo-200 text-indigo-950"><strong>6. 效果验证指标：</strong>' + esc(d.afterMetrics) + '</div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');

        el.innerHTML =
            '<div class="space-y-6">' +
                '<header class="space-y-2"><span class="stage-label">营销知识库 · 八大问题诊断与策略</span><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">八大经营问题诊断与策略体系</h1><p class="text-xs sm:text-sm text-slate-600">所有诊断均严格按「数据表现 → 影响因素 → 问题判断 → 根因验证 → 策略调整 → 效果验证」六层展开，严禁将相关性直接当成因果关系。</p></header>' +
                '<section class="course-card p-5 space-y-3"><div class="text-sm font-extrabold text-slate-900">交互式排错决策树演练</div><div id="diagTreeMount"></div></section>' +
                '<div class="space-y-4">' + cards + '</div>' +
            '</div>';

        if (OS.components.decisionTree && OS.kbTopics.decisionTrees) {
            OS.components.decisionTree.mount(el.querySelector('#diagTreeMount'), OS.kbTopics.decisionTrees);
        }
    }

    OS.renderer = {
        renderKbOverview: renderKbOverview,
        renderTopicNew: renderTopicNew,
        renderTopicOld: renderTopicOld,
        renderTopicLtv30: renderTopicLtv30,
        renderDiagnostics: renderDiagnostics
    };
})();
