/* =====================================================================
   三维指标关系网络可视化组件：数学关系 · 经营影响关系 · 诊断关系
   （SVG 全景传导图谱 + 六要素卡片 + 双向跳转指标档案与工具库）
   ===================================================================== */
(function () {
    'use strict';

    var OS = window.CourseOS;
    var esc = OS.utils.escapeHtml;
    var activeTab = 'math';

    function renderOverviewSvg() {
        return (
            '<div class="course-card p-4 sm:p-5 overflow-x-auto">' +
                '<div class="text-xs font-bold text-slate-900 mb-3">核心指标全景传导图谱（点击任意节点直达对应经营分析模块）</div>' +
                '<svg viewBox="0 0 880 140" class="w-full min-w-[680px] h-auto">' +
                    '<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#94A3B8"/></marker></defs>' +
                    '<g font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="11" font-weight="700" text-anchor="middle">' +
                        '<a href="#/kb/analysis-modules?mod=traffic"><rect x="8" y="34" width="90" height="58" rx="10" fill="#EEF2FF" stroke="#818CF8"/><text x="53" y="59" fill="#312E81">01 流量获取</text><text x="53" y="76" font-size="9" font-weight="500" fill="#4338CA">曝光·点击·CPM</text></a>' +
                        '<line x1="98" y1="63" x2="116" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=engagement"><rect x="118" y="34" width="90" height="58" rx="10" fill="#EEF2FF" stroke="#818CF8"/><text x="163" y="59" fill="#312E81">02 触达兴趣</text><text x="163" y="76" font-size="9" font-weight="500" fill="#4338CA">播放·停留·互动</text></a>' +
                        '<line x1="208" y1="63" x2="226" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=conversion"><rect x="228" y="34" width="90" height="58" rx="10" fill="#F0F9FF" stroke="#38BDF8"/><text x="273" y="59" fill="#0C4A6E">03 决策转化</text><text x="273" y="76" font-size="9" font-weight="500" fill="#0369A1">加购·下单·CVR</text></a>' +
                        '<line x1="318" y1="63" x2="336" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=transaction"><rect x="338" y="34" width="90" height="58" rx="10" fill="#F0F9FF" stroke="#38BDF8"/><text x="383" y="59" fill="#0C4A6E">04 成交交易</text><text x="383" y="76" font-size="9" font-weight="500" fill="#0369A1">单量·金额·AOV</text></a>' +
                        '<line x1="428" y1="63" x2="446" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=refund_settlement"><rect x="448" y="34" width="90" height="58" rx="10" fill="#FFF1F2" stroke="#FB7185"/><text x="493" y="59" fill="#881337">07 退款结算</text><text x="493" y="76" font-size="9" font-weight="500" fill="#BE123C">1h/24h/14d/30d</text></a>' +
                        '<line x1="538" y1="63" x2="556" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=cost"><rect x="558" y="34" width="90" height="58" rx="10" fill="#FEF3C7" stroke="#F59E0B"/><text x="603" y="59" fill="#78350F">05 支出成本</text><text x="603" y="76" font-size="9" font-weight="500" fill="#B45309">消耗·综合·单均</text></a>' +
                        '<line x1="648" y1="63" x2="666" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=return_profit"><rect x="668" y="34" width="90" height="58" rx="10" fill="#ECFDF5" stroke="#34D399"/><text x="713" y="59" fill="#064E3B">06 回报利润</text><text x="713" y="76" font-size="9" font-weight="500" fill="#047857">ROI·毛利·净利</text></a>' +
                        '<line x1="758" y1="63" x2="776" y2="63" stroke="#94A3B8" stroke-width="1.5" marker-end="url(#arr)"/>' +
                        '<a href="#/kb/analysis-modules?mod=user_ltv"><rect x="778" y="34" width="94" height="58" rx="10" fill="#0F172A" stroke="#334155"/><text x="825" y="59" fill="#FDE68A">08 用户长期价值</text><text x="825" y="76" font-size="9" font-weight="500" fill="#CBD5E1">新老客·30日LTV</text></a>' +
                        '<path d="M825,92 L825,118 L53,118 L53,94" fill="none" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#arr)"/>' +
                        '<text x="440" y="132" font-size="9.5" fill="#64748B" font-weight="500">复购利润与口碑反哺预算及人群资产，形成持续迭代闭环（严禁把相关关系等同因果关系）</text>' +
                    '</g>' +
                '</svg>' +
            '</div>'
        );
    }

    function mount(el) {
        var kb = OS.metricsKB;
        if (!el || !kb || !kb.relationNetwork) return;

        var tabs = [
            { id: 'math', label: '1. 数学关系（' + kb.relationNetwork.math.length + ' 组）', desc: '恒等式、消元推导与同口径折算关系。' },
            { id: 'impact', label: '2. 经营影响关系（' + kb.relationNetwork.impact.length + ' 组）', desc: '一环波动如何沿交易链传导并侵蚀或放大最终利润。' },
            { id: 'diagnostic', label: '3. 问题诊断关系（' + kb.relationNetwork.diagnostic.length + ' 组）', desc: '发现单一异常表象后，按什么先后顺序逐层排查。' }
        ];

        function draw() {
            var curTab = tabs.find(function (t) { return t.id === activeTab; }) || tabs[0];
            var list = kb.relationNetwork[activeTab] || [];

            var cards = list.map(function (it, idx) {
                var mLinks = (it.metrics || []).map(function (mid) {
                    var mm = kb.findById(mid);
                    if (!mm) return '';
                    return '<a href="#/kb/metric/' + esc(mm.id) + '" class="px-2 py-0.5 rounded bg-stone-100 hover:bg-indigo-50 text-slate-800 hover:text-indigo-800 border border-stone-200 text-[11px] font-semibold transition">' + esc(mm.name) + '</a>';
                }).join('');
                var tool = OS.toolsCatalog ? OS.toolsCatalog.findById(it.toolId) : null;
                return (
                    '<div class="course-card p-5 space-y-3">' +
                        '<div class="flex flex-wrap items-center justify-between gap-2">' +
                            '<h3 class="text-base font-extrabold text-slate-900">' + (idx + 1) + '. ' + esc(it.title) + '</h3>' +
                            (tool ? '<a href="#/tools/' + esc(tool.id) + '" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 text-[11px] font-bold no-print">去工具 ' + esc(tool.code) + ' 演练 →</a>' : '') +
                        '</div>' +
                        '<div class="formula-block px-3.5 py-2 text-xs leading-relaxed">' + esc(it.formula) + '</div>' +
                        '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">' +
                            '<div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200"><strong class="text-slate-900">为什么关联：</strong>' + esc(it.why) + '</div>' +
                            '<div class="p-2.5 rounded-lg bg-stone-50 border border-stone-200"><strong class="text-slate-900">所需数据：</strong>' + esc(it.dataNeeded) + '</div>' +
                            '<div class="p-2.5 rounded-lg bg-sky-50/70 border border-sky-200/80 text-sky-950"><strong>如何计算：</strong>' + esc(it.calcMethod) + '</div>' +
                            '<div class="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-amber-950"><strong>结果代表什么：</strong>' + esc(it.meaning) + '</div>' +
                        '</div>' +
                        '<div class="p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200/80 text-xs text-emerald-950"><strong>对应经营决策：</strong>' + esc(it.decision) + '</div>' +
                        (mLinks ? '<div class="flex flex-wrap items-center gap-1.5 pt-1"><span class="text-[11px] text-stone-400">关联指标档案：</span>' + mLinks + '</div>' : '') +
                    '</div>'
                );
            }).join('');

            el.innerHTML =
                '<div class="space-y-5">' +
                    '<header class="space-y-2">' +
                        '<span class="stage-label">营销知识库 · 三维指标关系网络</span>' +
                        '<h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">指标关系网络：数学 · 经营影响 · 问题诊断</h1>' +
                        '<p class="text-xs sm:text-sm text-slate-600">指标关联不只是页面跳转。此处将全部关系拆解为三种维度，每条均写清原因、公式、所需数据、计算法、含义与决策。</p>' +
                    '</header>' +
                    renderOverviewSvg() +
                    '<div class="flex flex-wrap gap-2 no-print">' +
                        tabs.map(function (t) {
                            return '<button type="button" data-rtab="' + t.id + '" class="rel-type-tab' + (t.id === activeTab ? ' active' : '') + '">' + esc(t.label) + '</button>';
                        }).join('') +
                    '</div>' +
                    '<div class="text-xs text-slate-600 bg-[#FAF9F6] border border-stone-200 rounded-xl px-3.5 py-2">' + esc(curTab.desc) + '</div>' +
                    '<div class="space-y-3.5">' + cards + '</div>' +
                '</div>';

            el.querySelectorAll('[data-rtab]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    activeTab = btn.getAttribute('data-rtab');
                    draw();
                });
            });
        }
        draw();
    }

    OS.components.relationNetwork = { mount: mount };
})();
