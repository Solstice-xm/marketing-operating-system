/* =====================================================================
   营销知识库 · 指标浏览器（双目录 + A/B/C/D/E 五类分层 + 13+9 字段完整档案）
   严格分离：知识库只讲原理、口径、关系与跳转，不在档案页混入计算器表单
   ===================================================================== */
(function () {
    'use strict';

    var OS = window.CourseOS;
    var esc = OS.utils.escapeHtml;

    var listState = { panel: 'all', cls: 'all', cred: 'all', origin: 'all', query: '' };
    var abbrState = { cat: 'all', query: '' };

    function classBadge(kb, code) {
        var c = kb.sourceClasses[code];
        if (!c) return '';
        return '<span class="' + c.cls + '" title="' + esc(c.desc) + '">' + esc(c.short) + '</span>';
    }

    function credibilityBadge(kb, code) {
        var c = kb.credibilityLevels && kb.credibilityLevels[code];
        if (!c) return '';
        return '<span class="' + c.cls + '" title="' + esc(c.desc) + '">' + esc(c.label) + '</span>';
    }

    function formulaTypeBadge(kb, code) {
        var f = kb.formulaTypes && kb.formulaTypes[code];
        if (!f) return '';
        return '<span class="' + f.cls + '" title="' + esc(f.desc) + '">' + esc(f.label) + '</span>';
    }

    function renderStatsBar(kb) {
        var st = kb.getStats();
        return (
            '<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">' +
                '<div class="course-card p-3"><div class="text-[10px] text-stone-500">指标总数</div><div class="text-xl font-extrabold text-slate-900 tabular-nums">' + st.total + '</div><div class="text-[10px] text-stone-400">原图 ' + st.screenshot + ' + 扩展 ' + st.extended + '</div></div>' +
                '<div class="course-card p-3"><div class="text-[10px] text-indigo-700 font-bold">A 平台已核实</div><div class="text-xl font-extrabold text-indigo-900 tabular-nums">' + st.byCls.A + '</div><div class="text-[10px] text-stone-400">直供可用</div></div>' +
                '<div class="course-card p-3"><div class="text-[10px] text-sky-700 font-bold">B 原始可推导</div><div class="text-xl font-extrabold text-sky-900 tabular-nums">' + st.byCls.B + '</div><div class="text-[10px] text-stone-400">含15项官方核实</div></div>' +
                '<div class="course-card p-3"><div class="text-[10px] text-emerald-700 font-bold">C 账本可核算</div><div class="text-xl font-extrabold text-emerald-900 tabular-nums">' + st.byCls.C + '</div><div class="text-[10px] text-stone-400">需成本账本</div></div>' +
                '<div class="course-card p-3"><div class="text-[10px] text-amber-800 font-bold">D 需额外数据</div><div class="text-xl font-extrabold text-amber-900 tabular-nums">' + st.byCls.D + '</div><div class="text-[10px] text-stone-400">已标明缺口</div></div>' +
                '<div class="course-card p-3"><div class="text-[10px] text-rose-800 font-bold">E 个人理解推断</div><div class="text-xl font-extrabold text-rose-900 tabular-nums">' + st.byCls.E + '</div><div class="text-[10px] text-stone-400">9字段+待验证标注</div></div>' +
            '</div>'
        );
    }

    /* 第一套：平台原始数据目录（严格对照 6 张截图，76 项原名一字不改） */
    function renderRawCatalog(el) {
        var kb = OS.metricsKB;
        var groupsHtml = kb.rawCatalogTree.map(function (grp) {
            var subHtml = grp.subgroups.map(function (sg) {
                var rows = sg.metricIds.map(function (mid) {
                    var item = kb.findById(mid);
                    if (!item) return '';
                    return (
                        '<tr class="hover:bg-stone-50/80 transition">' +
                            '<td class="py-2 px-3">' +
                                '<a href="#/kb/metric/' + esc(item.id) + '" class="font-bold text-slate-900 hover:text-indigo-700 hover:underline">' + esc(item.name) + '</a>' +
                                (item.abbrNote ? '<span class="ml-1.5 text-[10px] text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">' + esc(item.abbrNote) + '</span>' : '') +
                                (item.checkedInScreenshot ? '<span class="ml-1 text-[10px] text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">原图勾选</span>' : '') +
                            '</td>' +
                            '<td class="py-2 px-3 whitespace-nowrap"><div class="flex flex-wrap items-center gap-1">' + classBadge(kb, item.sourceClass) + credibilityBadge(kb, item.credibility) + '</div></td>' +
                            '<td class="py-2 px-3 text-xs text-slate-700 whitespace-nowrap">' + esc(item.category) + '</td>' +
                            '<td class="py-2 px-3 text-right whitespace-nowrap"><a href="#/kb/metric/' + esc(item.id) + '" class="text-[11px] font-semibold text-indigo-700 hover:underline">完整档案 →</a></td>' +
                        '</tr>'
                    );
                }).join('');

                return (
                    '<div class="course-card overflow-hidden">' +
                        '<div class="px-4 py-2.5 bg-stone-50 border-b border-stone-200 flex items-center justify-between gap-2">' +
                            '<span class="text-xs sm:text-sm font-extrabold text-slate-900">' + esc(grp.groupName) + ' → ' + esc(sg.subName) + '</span>' +
                            '<span class="text-[11px] font-mono text-stone-500">' + sg.metricIds.length + ' 项原始字段</span>' +
                        '</div>' +
                        '<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm">' +
                            '<thead><tr class="bg-slate-900 text-white text-[11px]"><th class="py-2 px-3">平台原始指标名称（不改字）</th><th class="py-2 px-3 min-w-[180px]">来源分层 / 可信度</th><th class="py-2 px-3 w-40">映射经营分析模块</th><th class="py-2 px-3 text-right w-24">档案</th></tr></thead>' +
                            '<tbody class="divide-y divide-stone-100 bg-white">' + rows + '</tbody>' +
                        '</table></div>' +
                    '</div>'
                );
            }).join('');

            return '<section class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900 border-l-4 border-indigo-700 pl-3">' + esc(grp.groupName) + '</h2><div class="space-y-3">' + subHtml + '</div></section>';
        }).join('');

        el.innerHTML =
            '<div class="space-y-5">' +
                '<header class="space-y-2">' +
                    '<span class="stage-label">第一套目录 · 平台原始数据结构</span>' +
                    '<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">平台原始数据目录（76 项全量保留）</h1>' +
                    '<p class="text-xs sm:text-sm text-slate-600">严格对照 6 张后台截图的三大组、七个二级子组逐项收录，原图勾选与未勾选字段无一遗漏，并同步标注对应的「八大经营分析模块」与 A/B/C/D/E 分类。</p>' +
                '</header>' +
                renderStatsBar(kb) +
                '<div class="space-y-6">' + groupsHtml + '</div>' +
            '</div>';
    }

    /* 第二套：八大经营分析模块 */
    function renderAnalysisModules(el, queryParams) {
        var kb = OS.metricsKB;
        var mods = OS.meta.eightAnalysisModules;
        var activeMod = (queryParams && queryParams.mod) ? queryParams.mod : mods[0].id;

        function draw() {
            var cur = mods.find(function (m) { return m.id === activeMod; }) || mods[0];
            var list = kb.metrics.filter(function (it) { return it.panelId === cur.id; });
            var tool = OS.toolsCatalog ? OS.toolsCatalog.findById(cur.toolId) : null;

            var gridCards = mods.map(function (m) {
                var cnt = kb.metrics.filter(function (x) { return x.panelId === m.id; }).length;
                var act = m.id === cur.id;
                return (
                    '<button type="button" data-amod="' + m.id + '" class="text-left p-3.5 rounded-xl border transition cursor-pointer ' +
                        (act ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white border-stone-200 hover:border-slate-400 text-slate-900') + '">' +
                        '<div class="flex items-center justify-between gap-2 text-[11px] font-bold ' + (act ? 'text-amber-300' : 'text-indigo-700') + '"><span>模块 ' + m.code + '</span><span class="font-mono">' + cnt + ' 项</span></div>' +
                        '<div class="text-sm font-extrabold mt-0.5">' + esc(m.name) + '</div>' +
                    '</button>'
                );
            }).join('');

            var rows = list.map(function (it) {
                return (
                    '<tr class="hover:bg-stone-50/80 transition">' +
                        '<td class="py-2.5 px-3"><a href="#/kb/metric/' + esc(it.id) + '" class="font-bold text-slate-900 hover:text-indigo-700 hover:underline">' + esc(it.name) + '</a>' +
                        (it.abbrNote ? '<div class="text-[10px] text-indigo-700 mt-0.5">' + esc(it.abbrNote) + '</div>' : '') + '</td>' +
                        '<td class="py-2.5 px-3 whitespace-nowrap"><div class="flex flex-col gap-1 items-start">' + classBadge(kb, it.sourceClass) + credibilityBadge(kb, it.credibility) + '</div></td>' +
                        '<td class="py-2.5 px-3 text-xs text-stone-500">' + esc(it.rawPath) + '</td>' +
                        '<td class="py-2.5 px-3 text-xs text-slate-700">' + esc(it.definition) + '</td>' +
                        '<td class="py-2.5 px-3 text-right whitespace-nowrap"><a href="#/kb/metric/' + esc(it.id) + '" class="text-[11px] font-semibold text-indigo-700 hover:underline">13字段档案 →</a></td>' +
                    '</tr>'
                );
            }).join('');

            el.innerHTML =
                '<div class="space-y-5">' +
                    '<header class="space-y-2">' +
                        '<span class="stage-label">第二套目录 · 经营分析观察视角</span>' +
                        '<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">八大经营分析模块</h1>' +
                        '<p class="text-xs sm:text-sm text-slate-600">八大模块负责<strong>分析维度</strong>（看生意的八个视角），六阶段负责<strong>操盘流程</strong>（先后顺序），两者严格区分、互不混淆。</p>' +
                    '</header>' +
                    '<div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 no-print">' + gridCards + '</div>' +
                    '<div class="course-card p-5 space-y-3 border-2 border-indigo-200/80">' +
                        '<div class="flex flex-wrap items-center justify-between gap-2">' +
                            '<div><span class="stage-label">当前视角 · ' + esc(cur.code + '. ' + cur.name) + '</span><h2 class="text-lg font-extrabold text-slate-900 mt-1">' + esc(cur.core) + '</h2></div>' +
                            '<div class="flex flex-wrap gap-2 no-print">' +
                                '<a href="#/kb/diagnostics" class="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold">对应诊断体系 →</a>' +
                                (tool ? '<a href="#/tools/' + esc(tool.id) + '" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold">工具 ' + esc(tool.code) + ' 实操 →</a>' : '') +
                            '</div>' +
                        '</div>' +
                        '<p class="text-xs sm:text-sm text-slate-600"><strong>分析核心：</strong>' + esc(cur.focus) + '</p>' +
                        '<div class="overflow-x-auto border border-stone-200 rounded-xl"><table class="w-full text-left border-collapse text-xs sm:text-sm">' +
                            '<thead><tr class="bg-slate-900 text-white text-[11px]"><th class="py-2 px-3 min-w-[170px]">指标名称</th><th class="py-2 px-3 w-36">来源分层 / 可信度</th><th class="py-2 px-3 min-w-[170px]">平台原始目录路径</th><th class="py-2 px-3 min-w-[210px]">定义摘要</th><th class="py-2 px-3 text-right w-24">详情</th></tr></thead>' +
                            '<tbody class="divide-y divide-stone-100 bg-white">' + rows + '</tbody>' +
                        '</table></div>' +
                    '</div>' +
                '</div>';

            el.querySelectorAll('[data-amod]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    activeMod = btn.getAttribute('data-amod');
                    draw();
                });
            });
        }
        draw();
    }

    /* 全部指标搜索总表 */
    function renderAllMetrics(el) {
        var kb = OS.metricsKB;
        function draw() {
            var q = (listState.query || '').trim().toLowerCase();
            var filtered = kb.metrics.filter(function (it) {
                if (listState.panel !== 'all' && it.panelId !== listState.panel) return false;
                if (listState.cls !== 'all' && it.sourceClass !== listState.cls) return false;
                if (listState.cred !== 'all' && it.credibility !== listState.cred) return false;
                if (listState.origin === 'screenshot' && it.sourceOrigin !== 'screenshot') return false;
                if (listState.origin === 'extended' && it.sourceOrigin !== 'extended') return false;
                if (q) {
                    var hay = (it.name + ' ' + (it.abbrNote || '') + ' ' + it.rawPath + ' ' + it.category + ' ' + it.definition + ' ' + it.baseFormula).toLowerCase();
                    if (hay.indexOf(q) === -1) return false;
                }
                return true;
            });

            var rows = filtered.map(function (it) {
                return (
                    '<tr class="hover:bg-stone-50/80 transition">' +
                        '<td class="py-2.5 px-3"><a href="#/kb/metric/' + esc(it.id) + '" class="font-bold text-slate-900 hover:text-indigo-700 hover:underline">' + esc(it.name) + '</a>' +
                        (it.abbrNote ? '<div class="text-[10px] text-indigo-700 mt-0.5">' + esc(it.abbrNote) + '</div>' : '') +
                        '<div class="flex flex-wrap gap-1 mt-1">' + classBadge(kb, it.sourceClass) + credibilityBadge(kb, it.credibility) + (it.sourceOrigin === 'screenshot' ? '<span class="badge-screenshot">原图</span>' : '<span class="badge-extended">扩展</span>') + '</div></td>' +
                        '<td class="py-2.5 px-3 text-xs"><div class="font-semibold text-slate-800">' + esc(it.category) + '</div><div class="text-[10px] text-stone-400">' + esc(it.rawPath) + '</div></td>' +
                        '<td class="py-2.5 px-3 text-xs text-slate-600">' + esc(it.definition) + '</td>' +
                        '<td class="py-2.5 px-3 text-xs font-mono text-indigo-950"><div class="mb-1">' + formulaTypeBadge(kb, it.formulaType) + '</div><div>' + esc(it.baseFormula) + '</div></td>' +
                        '<td class="py-2.5 px-3 text-right whitespace-nowrap"><a href="#/kb/metric/' + esc(it.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold">档案 →</a></td>' +
                    '</tr>'
                );
            }).join('');

            el.innerHTML =
                '<div class="space-y-4">' +
                    '<header class="space-y-2">' +
                        '<span class="stage-label">营销知识库 · 全部指标检索</span>' +
                        '<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">全部指标知识档案总表（' + kb.metrics.length + ' 项）</h1>' +
                        '<p class="text-xs sm:text-sm text-slate-600">支持按双目录、A/B/C/D/E 五类来源层级与中英文关键词组合检索，点击任意指标打开 13 字段档案 + 9 项口径明细。</p>' +
                    '</header>' +
                    renderStatsBar(kb) +
                    '<div class="course-card p-4 space-y-3 no-print">' +
                        '<div class="flex flex-wrap gap-2">' +
                            '<input type="search" id="allSearch" value="' + esc(listState.query) + '" placeholder="搜索指标名、英文缩写、中文释义、公式…" class="calc-input flex-1 min-w-[200px]">' +
                            '<select id="allOrigin" class="calc-input w-auto"><option value="all">全部来源</option><option value="screenshot"' + (listState.origin === 'screenshot' ? ' selected' : '') + '>仅平台原图 (76)</option><option value="extended"' + (listState.origin === 'extended' ? ' selected' : '') + '>仅扩展指标</option></select>' +
                            '<select id="allCls" class="calc-input w-auto"><option value="all">全部分层(A～E)</option>' + ['A','B','C','D','E'].map(function(k){return '<option value="'+k+'"'+(listState.cls===k?' selected':'')+'>'+esc(kb.sourceClasses[k].short)+'</option>';}).join('') + '</select>' +
                            '<select id="allCred" class="calc-input w-auto"><option value="all">全部可信度</option>' + ['official_verified','math_confirmed','business_model','personal_inference','undetermined'].map(function(k){return '<option value="'+k+'"'+(listState.cred===k?' selected':'')+'>'+esc(kb.credibilityLevels[k].label)+'</option>';}).join('') + '</select>' +
                            '<a href="#/kb/abbrs" class="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold whitespace-nowrap">缩写速查表 →</a>' +
                        '</div>' +
                        '<div class="flex flex-wrap gap-1.5">' +
                            '<button type="button" data-mpanel="all" class="chip-btn' + (listState.panel === 'all' ? ' active' : '') + ' px-2.5 py-1 rounded-lg text-xs font-semibold">全部板块</button>' +
                            OS.meta.eightAnalysisModules.map(function (m) {
                                return '<button type="button" data-mpanel="' + m.id + '" class="chip-btn' + (listState.panel === m.id ? ' active' : '') + ' px-2.5 py-1 rounded-lg text-xs font-semibold">' + esc(m.code + '.' + m.name) + '</button>';
                            }).join('') +
                        '</div>' +
                    '</div>' +
                    '<div class="text-xs text-stone-500">匹配结果：<strong class="text-slate-900">' + filtered.length + '</strong> 条</div>' +
                    '<div class="course-card overflow-hidden"><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm">' +
                        '<thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2.5 px-3 min-w-[200px]">指标名称与分层</th><th class="py-2.5 px-3 min-w-[165px]">双目录路径</th><th class="py-2.5 px-3 min-w-[210px]">定义</th><th class="py-2.5 px-3 min-w-[200px]">基础公式</th><th class="py-2.5 px-3 text-right w-20">详情</th></tr></thead>' +
                        '<tbody class="divide-y divide-stone-100 bg-white">' + (rows || '<tr><td colspan="5" class="py-8 text-center text-stone-400">未找到匹配指标。</td></tr>') + '</tbody>' +
                    '</table></div></div>' +
                '</div>';

            var s = el.querySelector('#allSearch');
            if (s) s.addEventListener('input', function () { listState.query = s.value; draw(); var r = el.querySelector('#allSearch'); if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); } });
            var o = el.querySelector('#allOrigin');
            if (o) o.addEventListener('change', function () { listState.origin = o.value; draw(); });
            var c = el.querySelector('#allCls');
            if (c) c.addEventListener('change', function () { listState.cls = c.value; draw(); });
            var cr = el.querySelector('#allCred');
            if (cr) cr.addEventListener('change', function () { listState.cred = cr.value; draw(); });
            el.querySelectorAll('[data-mpanel]').forEach(function (b) { b.addEventListener('click', function () { listState.panel = b.getAttribute('data-mpanel'); draw(); }); });
        }
        draw();
    }

    /* 三级完整指标知识档案页（13 字段 + 9 口径要素 + 双向工具跳转，不含计算器） */
    function renderMetricDetail(el, metricId) {
        var kb = OS.metricsKB;
        var item = kb.findById(metricId);
        if (!item) {
            el.innerHTML = '<div class="course-card p-6 text-center space-y-3"><div class="text-base font-bold">未找到对应指标档案</div><a href="#/kb/metrics" class="inline-flex px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold">返回指标总表</a></div>';
            return;
        }
        var clsInfo = kb.sourceClasses[item.sourceClass];
        var tool = OS.toolsCatalog ? OS.toolsCatalog.findById(item.relatedToolId) : null;

        var calCells = kb.caliberFieldDefs.map(function (fd) {
            return '<div class="caliber-cell"><div class="text-[10px] font-bold text-stone-400 mb-0.5">' + esc(fd.label) + '</div><div class="text-xs text-slate-800 leading-relaxed">' + esc(item.caliberDetail[fd.key]) + '</div></div>';
        }).join('');

        var archiveRows = kb.archiveFieldDefs.map(function (fd) {
            var valHtml = '';
            if (fd.key === 'relatedMetrics') {
                valHtml = (item.relatedMetrics && item.relatedMetrics.length)
                    ? '<div class="flex flex-wrap gap-1.5">' + item.relatedMetrics.map(function (rid) {
                        var t = kb.findById(rid);
                        return t ? '<a href="#/kb/metric/' + esc(t.id) + '" class="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-indigo-50 text-slate-800 hover:text-indigo-800 border border-stone-200 text-xs font-semibold">' + esc(t.name) + ' →</a>' : '';
                    }).join('') + '</div>'
                    : '<span class="text-xs text-stone-400">独立基础指标</span>';
            } else if (fd.key === 'baseFormula') {
                valHtml = '<div class="mb-1.5">' + formulaTypeBadge(kb, item.formulaType) + '</div><div class="formula-block px-3 py-2 text-xs leading-relaxed">' + esc(item[fd.key]) + '</div>';
            } else if (fd.key === 'extendedFormula') {
                valHtml = '<div class="formula-block px-3 py-2 text-xs leading-relaxed">' + esc(item[fd.key]) + '</div>';
            } else {
                valHtml = '<div class="text-xs sm:text-sm text-slate-700 leading-relaxed">' + esc(item[fd.key]) + '</div>';
            }
            return '<div class="metric-archive-row"><div class="text-xs font-bold text-slate-900">' + esc(fd.label) + '</div><div>' + valHtml + '</div></div>';
        }).join('');

        var inferenceHtml = '';
        if (item.inferenceProfile && kb.inferenceFieldDefs) {
            var ip = item.inferenceProfile;
            var infRows = kb.inferenceFieldDefs.map(function (fd) {
                var val = ip[fd.key] || '';
                var bodyHtml = '';
                if (fd.key === 'possibleFormula') {
                    bodyHtml = '<div class="mb-1.5">' + formulaTypeBadge(kb, 'inferred') + '</div><div class="formula-block px-3 py-2 text-xs leading-relaxed" style="border-left-color:#D97706;background:#FFFBEB;">' + esc(val) + '</div>';
                } else if (fd.key === 'linkedMetricsNote') {
                    var chips = (item.relatedMetrics && item.relatedMetrics.length)
                        ? '<div class="flex flex-wrap gap-1.5 mb-2">' + item.relatedMetrics.map(function (rid) {
                            var t = kb.findById(rid);
                            return t ? '<a href="#/kb/metric/' + esc(t.id) + '" class="px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 text-xs font-semibold">' + esc(t.name) + ' →</a>' : '';
                        }).join('') + '</div>'
                        : '';
                    bodyHtml = chips + '<div class="text-xs sm:text-sm text-slate-700 leading-relaxed">' + esc(val) + '</div>';
                } else {
                    bodyHtml = '<div class="text-xs sm:text-sm text-slate-700 leading-relaxed">' + esc(val) + '</div>';
                }
                return '<div class="inference-row"><div class="text-xs font-bold text-amber-950">' + esc(fd.label) + '</div><div>' + bodyHtml + '</div></div>';
            }).join('');

            inferenceHtml =
                '<div class="inference-disclaimer-banner">' +
                    '<span class="text-base leading-none">⚠️</span>' +
                    '<div><strong>个人理解 / 基于现有指标体系推断，非平台官方定义，尚待验证。</strong> 以下 9 项推断基于指标名称、同板块字段、时间窗口与经营逻辑推导，供经营分析参考，切勿将其冒充平台官方计算公式。</div>' +
                '</div>' +
                '<section class="inference-card">' +
                    '<div class="inference-card-header">' +
                        '<span>E类指标第二轮深度解析 · 个人理解与合理推断档案（9 项完整要素）</span>' +
                        '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 text-[10px] font-bold">可信度：个人理解（待验证）</span>' +
                    '</div>' +
                    '<div>' + infRows + '</div>' +
                '</section>';
        }

        var officialVerifyHtml = '';
        if (item.officialVerifyNote) {
            officialVerifyHtml =
                '<div class="official-verify-banner">' +
                    '<span class="text-base leading-none">✓</span>' +
                    '<div><strong>官方口径核实依据：</strong>' + esc(item.officialVerifyNote) + '</div>' +
                '</div>';
        }

        el.innerHTML =
            '<div class="space-y-4">' +
                '<div class="flex flex-wrap items-center justify-between gap-2 no-print">' +
                    '<div class="flex flex-wrap gap-2">' +
                        '<a href="#/kb/metrics" class="px-3 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-slate-400 text-xs font-semibold text-slate-700">← 全部指标总表</a>' +
                        '<a href="#/kb/raw-catalog" class="px-3 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-slate-400 text-xs font-semibold text-slate-700">平台原始目录</a>' +
                    '</div>' +
                    (tool ? '<a href="#/tools/' + esc(tool.id) + '" class="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold">去营销工具库实操：' + esc(tool.code + ' ' + tool.name) + ' →</a>' : '') +
                '</div>' +

                '<header class="course-card p-5 sm:p-6 space-y-2.5">' +
                    '<div class="flex flex-wrap items-center gap-1.5">' +
                        classBadge(kb, item.sourceClass) +
                        credibilityBadge(kb, item.credibility) +
                        formulaTypeBadge(kb, item.formulaType) +
                        (item.sourceOrigin === 'screenshot' ? '<span class="badge-screenshot">平台截图原始指标</span>' : '<span class="badge-extended">经营扩展/衍生指标</span>') +
                        (item.checkedInScreenshot ? '<span class="px-2 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-semibold">原图已勾选</span>' : '') +
                    '</div>' +
                    '<h1 class="text-2xl font-extrabold text-slate-900">' + esc(item.name) + '</h1>' +
                    (item.abbrNote ? '<div class="inline-flex px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-indigo-900"><strong>缩写中文释义：</strong>' + esc(item.abbrNote) + '</div>' : '') +
                    '<div class="text-xs text-slate-600 leading-relaxed"><strong>双重分类：</strong>' + esc(item.dualCategory) + '</div>' +
                    (clsInfo ? '<div class="p-3 rounded-xl bg-[#FAF9F6] border border-stone-200 text-xs text-slate-700"><strong>' + esc(clsInfo.label) + '：</strong>' + esc(clsInfo.desc) + '</div>' : '') +
                '</header>' +

                officialVerifyHtml +
                inferenceHtml +

                '<section class="course-card overflow-hidden">' +
                    '<div class="bg-slate-800 text-white px-4 py-2.5 text-xs font-bold">九项精密统计口径要素（严防跨口径混算）</div>' +
                    '<div class="caliber-grid">' + calCells + '</div>' +
                '</section>' +

                '<section class="course-card overflow-hidden">' +
                    '<div class="bg-slate-900 text-white px-4 py-2.5 text-xs font-bold">十三字段标准知识档案（原理 · 计算 · 异常 · 归因 · 动作）</div>' +
                    '<div>' + archiveRows + '</div>' +
                '</section>' +
            '</div>';
    }

    function renderFormulas(el) {
        var kb = OS.metricsKB;
        var ftCards = ['official','math_derived','business_analytic','inferred'].map(function (k) {
            var ft = kb.formulaTypes[k];
            return '<div class="course-card p-3 space-y-1"><span class="' + ft.cls + '">' + esc(ft.label) + '</span><p class="text-[11px] text-slate-600 leading-relaxed pt-0.5">' + esc(ft.desc) + '</p></div>';
        }).join('');
        var html = kb.formulaTiers.map(function (t) {
            return (
                '<section class="space-y-3">' +
                    '<div class="border-l-4 border-indigo-700 pl-3"><h2 class="text-lg font-extrabold text-slate-900">' + esc(t.title) + '</h2><p class="text-xs sm:text-sm text-slate-600">' + esc(t.desc) + '</p></div>' +
                    '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + t.items.map(function (it) {
                        return '<div class="course-card p-4 space-y-2"><div class="flex flex-wrap items-center justify-between gap-2"><div class="text-sm font-bold text-slate-900">' + esc(it.name) + '</div><div class="flex items-center gap-1">' + (it.formulaType ? formulaTypeBadge(kb, it.formulaType) : '') + (it.status ? '<span class="stage-label">' + esc(it.status) + '</span>' : '') + '</div></div><div class="formula-block px-3 py-2 text-xs leading-relaxed">' + esc(it.formula) + '</div>' +
                            (it.note ? '<div class="text-xs text-slate-600">' + esc(it.note) + '</div>' : '') +
                            (it.condition ? '<div class="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1.5"><strong>适用条件：</strong>' + esc(it.condition) + '</div>' : '') +
                            (it.limit ? '<div class="text-xs text-amber-950 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1.5"><strong>计算限制：</strong>' + esc(it.limit) + '</div>' : '') +
                        '</div>';
                    }).join('') + '</div>' +
                '</section>'
            );
        }).join('');

        var winHtml = kb.timeWindows.map(function (w) {
            return '<div class="course-card p-3.5 space-y-1"><div class="flex items-center justify-between"><strong class="text-slate-900">' + esc(w.label) + '</strong><span class="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">' + esc(w.role) + '</span></div><div class="text-xs text-slate-700">' + esc(w.focus) + '</div><div class="text-[11px] text-amber-900">' + esc(w.limit) + '</div></div>';
        }).join('');

        el.innerHTML =
            '<div class="space-y-6">' +
                '<header class="space-y-2"><span class="stage-label">营销知识库 · 指标公式与口径</span><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">三层公式库与六大时间周期</h1><p class="text-xs sm:text-sm text-slate-600">按「基础公式 → 扩展推导 → 经营应用」逐层递进，并严格区分四类公式属性，严禁将经营分析公式或推测公式冒充平台官方后台公式。</p></header>' +
                '<section class="space-y-2"><h2 class="text-sm font-extrabold text-slate-900">四类公式严格区分原则</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' + ftCards + '</div></section>' +
                html +
                '<section class="space-y-3"><h2 class="text-lg font-extrabold text-slate-900">六大时间周期分析体系</h2><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">' + winHtml + '</div></section>' +
            '</div>';
    }

    function renderCalibers(el) {
        var kb = OS.metricsKB;
        var st = kb.getStats();
        var clsCards = ['A','B','C','D','E'].map(function (k) {
            var c = kb.sourceClasses[k];
            return '<div class="course-card p-3.5 space-y-1"><div class="flex items-center justify-between gap-1"><span class="' + c.cls + '">' + esc(c.short) + '</span><span class="font-mono text-xs font-extrabold text-slate-700">' + st.byCls[k] + ' 项</span></div><div class="text-[11px] font-bold text-slate-800 pt-0.5">' + esc(c.label) + '</div><p class="text-xs text-slate-600 leading-relaxed">' + esc(c.desc) + '</p></div>';
        }).join('');
        var credCards = ['official_verified','math_confirmed','business_model','personal_inference','undetermined'].map(function (k) {
            var c = kb.credibilityLevels[k];
            return '<div class="course-card p-3.5 space-y-1"><div class="flex items-center justify-between gap-1"><span class="' + c.cls + '">' + esc(c.label) + '</span><span class="font-mono text-xs font-extrabold text-slate-700">' + (st.byCred[k] || 0) + ' 项</span></div><p class="text-xs text-slate-600 leading-relaxed pt-1">' + esc(c.desc) + '</p></div>';
        }).join('');
        var ftCards = ['official','math_derived','business_analytic','inferred'].map(function (k) {
            var f = kb.formulaTypes[k];
            return '<div class="course-card p-3.5 space-y-1"><div class="flex items-center justify-between gap-1"><span class="' + f.cls + '">' + esc(f.label) + '</span><span class="font-mono text-xs font-extrabold text-slate-700">' + (st.byFormulaType[k] || 0) + ' 项</span></div><p class="text-xs text-slate-600 leading-relaxed pt-1">' + esc(f.desc) + '</p></div>';
        }).join('');
        var rows = kb.caliberDiffs.map(function (d) {
            return '<tr><td class="py-2.5 px-3 font-mono text-stone-400">' + esc(d.idx) + '</td><td class="py-2.5 px-3 font-bold text-slate-900">' + esc(d.topic) + '</td><td class="py-2.5 px-3 text-xs text-slate-700">' + esc(d.diff) + '</td><td class="py-2.5 px-3 text-xs text-rose-800 bg-rose-50/40">' + esc(d.risk) + '</td></tr>';
        }).join('');
        el.innerHTML =
            '<div class="space-y-6">' +
                '<header class="space-y-2"><span class="stage-label">营销知识库 · 数据边界与可信度体系</span><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">五类分层、五级定义可信度、四类公式与十一组口径差异</h1></header>' +
                '<section class="space-y-2"><h2 class="text-base font-extrabold text-slate-900">一、A/B/C/D/E 五类数据来源分层</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">' + clsCards + '</div></section>' +
                '<section class="space-y-2"><h2 class="text-base font-extrabold text-slate-900">二、五级定义可信度标记</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">' + credCards + '</div></section>' +
                '<section class="space-y-2"><h2 class="text-base font-extrabold text-slate-900">三、四类公式属性标记</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' + ftCards + '</div></section>' +
                '<section class="space-y-2"><h2 class="text-base font-extrabold text-slate-900">四、十一组核心统计口径差异对照表</h2><div class="course-card overflow-hidden"><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2.5 px-3 w-12">#</th><th class="py-2.5 px-3 min-w-[180px]">口径差异主题（11 组）</th><th class="py-2.5 px-3">核心差异与当前核实/推断说明</th><th class="py-2.5 px-3 min-w-[180px]">混淆风险</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + rows + '</tbody></table></div></div></section>' +
            '</div>';
    }

    function renderAbbrs(el) {
        var kb = OS.metricsKB;
        var list = kb.abbreviations || [];
        var cats = [];
        list.forEach(function (it) { if (cats.indexOf(it.category) === -1) cats.push(it.category); });

        function draw() {
            var q = (abbrState.query || '').trim().toLowerCase();
            var filtered = list.filter(function (it) {
                if (abbrState.cat !== 'all' && it.category !== abbrState.cat) return false;
                if (q && (it.abbr + ' ' + it.display + ' ' + it.en + ' ' + it.meaning + ' ' + it.formulaHint).toLowerCase().indexOf(q) === -1) return false;
                return true;
            });
            var rows = filtered.map(function (it) {
                return '<tr><td class="py-2.5 px-3 font-extrabold text-slate-900 whitespace-nowrap">' + esc(it.display) + '<div class="text-[10px] font-normal text-stone-400">' + esc(it.en) + '</div></td><td class="py-2.5 px-3"><span class="stage-label">' + esc(it.category) + '</span></td><td class="py-2.5 px-3 text-xs sm:text-sm text-slate-700">' + esc(it.meaning) + '</td><td class="py-2.5 px-3 text-xs font-mono text-indigo-950">' + esc(it.formulaHint) + '</td></tr>';
            }).join('');
            el.innerHTML =
                '<div class="space-y-4">' +
                    '<header class="space-y-2"><span class="stage-label">营销知识库 · 术语速查</span><h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">常用英文缩写与符号速查表（' + list.length + ' 项）</h1><p class="text-xs sm:text-sm text-slate-600">全系统统一采用「缩写（中文意思）」写法，例如 <strong>CPM（千次展现成本）</strong>。</p></header>' +
                    '<div class="course-card p-4 space-y-3 no-print"><input type="search" id="abQ" value="' + esc(abbrState.query) + '" placeholder="搜索 cpm、roi、gmv、千次、投入产出比…" class="calc-input"><div class="flex flex-wrap gap-1.5">' +
                        '<button type="button" data-ac="all" class="chip-btn' + (abbrState.cat === 'all' ? ' active' : '') + ' px-2.5 py-1 rounded-lg text-xs font-semibold">全部 (' + list.length + ')</button>' +
                        cats.map(function (c) { return '<button type="button" data-ac="' + esc(c) + '" class="chip-btn' + (abbrState.cat === c ? ' active' : '') + ' px-2.5 py-1 rounded-lg text-xs font-semibold">' + esc(c) + '</button>'; }).join('') +
                    '</div></div>' +
                    '<div class="course-card overflow-hidden"><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="bg-slate-900 text-white text-xs"><th class="py-2.5 px-3 min-w-[200px]">缩写（中文意思）/ 英文</th><th class="py-2.5 px-3 w-28">分类</th><th class="py-2.5 px-3 min-w-[220px]">一句话解释</th><th class="py-2.5 px-3 min-w-[190px]">计算提示</th></tr></thead><tbody class="divide-y divide-stone-100 bg-white">' + (rows || '<tr><td colspan="4" class="py-8 text-center text-stone-400">未找到匹配词条。</td></tr>') + '</tbody></table></div></div>' +
                '</div>';
            var qEl = el.querySelector('#abQ');
            if (qEl) qEl.addEventListener('input', function () { abbrState.query = qEl.value; draw(); var r = el.querySelector('#abQ'); if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); } });
            el.querySelectorAll('[data-ac]').forEach(function (b) { b.addEventListener('click', function () { abbrState.cat = b.getAttribute('data-ac'); draw(); }); });
        }
        draw();
    }

    OS.components.metricKbViewer = {
        renderRawCatalog: renderRawCatalog,
        renderAnalysisModules: renderAnalysisModules,
        renderAllMetrics: renderAllMetrics,
        renderMetricDetail: renderMetricDetail,
        renderFormulas: renderFormulas,
        renderCalibers: renderCalibers,
        renderAbbrs: renderAbbrs
    };
})();
