/* =====================================================================
   A4 交互式排错决策树组件（症状入口 → 假设分流 → 零假设定性 → 动作/不作为）
   ===================================================================== */
(function () {
    'use strict';

    var OS = window.CourseOS;
    var esc = OS.utils.escapeHtml;

    function mount(el, trees) {
        if (!el || !trees || !trees.length) return;

        var activeTree = trees[0];
        var history = [];
        var currentNodeId = 'start';

        function render() {
            var tabsHtml = trees.map(function (t) {
                var active = t.id === activeTree.id;
                return '<button type="button" data-tree="' + esc(t.id) + '" class="chip-btn' + (active ? ' active' : '') + ' px-3 py-1.5 rounded-lg text-xs font-semibold">' + esc(t.label) + '</button>';
            }).join('');

            var node = activeTree.nodes[currentNodeId];
            var breadcrumb = history.map(function (h, i) {
                return '<span class="px-2 py-0.5 rounded bg-stone-100 text-stone-600 text-[11px]">' + (i + 1) + '. ' + esc(h.choiceLabel) + '</span>';
            }).join('<span class="text-stone-300 text-xs">→</span>');

            var bodyHtml = '';
            if (node.type === 'question') {
                bodyHtml =
                    '<div class="space-y-4">' +
                        '<div class="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-2">' +
                            '<div class="text-[11px] font-bold text-indigo-700 uppercase">' + esc(node.stepTag || '观测验证') + '</div>' +
                            '<div class="text-base font-extrabold text-slate-900">' + esc(node.prompt) + '</div>' +
                            ((node.whereToLook || node.hint) ? '<div class="text-xs text-slate-700 bg-white border border-stone-200 rounded-lg px-3 py-2"><strong class="text-slate-900">数据来源：</strong>' + esc(node.whereToLook || node.hint) + '</div>' : '') +
                            (node.exampleHint ? '<div class="text-xs text-amber-950 bg-amber-50/70 border border-amber-200 rounded-lg px-3 py-2"><strong class="text-amber-900">观测示例：</strong>' + esc(node.exampleHint) + '</div>' : '') +
                        '</div>' +
                        '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
                            node.options.map(function (opt, idx) {
                                return '<button type="button" data-opt="' + idx + '" class="tree-option-btn">' +
                                    '<div class="text-sm font-bold text-slate-900 mb-0.5">' + esc(opt.label) + '</div>' +
                                    (opt.sub ? '<div class="text-xs text-slate-500">' + esc(opt.sub) + '</div>' : '') +
                                '</button>';
                            }).join('') +
                        '</div>' +
                    '</div>';
            } else {
                bodyHtml =
                    '<div class="rounded-2xl p-6 bg-slate-900 text-white space-y-4 print-dark-reset">' +
                        '<div class="flex flex-wrap items-center justify-between gap-2">' +
                            '<span class="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-xs font-bold">零假设定性结论</span>' +
                            '<span class="text-xs font-mono text-slate-400">' + esc(node.cycle || '') + '</span>' +
                        '</div>' +
                        '<h3 class="text-lg font-extrabold">' + esc(node.title) + '</h3>' +
                        '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + esc(node.rootCause) + '</p>' +
                        '<div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">' +
                            '<div class="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30"><div class="font-bold text-emerald-300 mb-1">优先动作（先做什么）</div><div class="text-slate-100 leading-relaxed">' + esc(node.action) + '</div></div>' +
                            '<div class="p-3.5 rounded-xl bg-white/10 border border-white/15"><div class="font-bold text-amber-300 mb-1">克制边界（此时不要做什么）</div><div class="text-slate-200 leading-relaxed">' + esc(node.doNot) + '</div></div>' +
                        '</div>' +
                        (node.noviceTrap ? '<div class="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-xs text-rose-100 leading-relaxed"><strong class="text-rose-300">防误归因提示：</strong>' + esc(node.noviceTrap) + '</div>' : '') +
                        (node.toolLink ? '<div class="pt-1 no-print"><a href="' + esc(node.toolLink.hash) + '" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition">' + esc(node.toolLink.label) + '</a></div>' : '') +
                    '</div>';
            }

            el.innerHTML =
                '<div class="space-y-4">' +
                    '<div class="flex flex-wrap gap-2 no-print">' + tabsHtml + '</div>' +
                    '<div class="flex flex-wrap items-center justify-between gap-2 pt-2">' +
                        '<div class="flex flex-wrap items-center gap-1.5">' + (breadcrumb || '<span class="text-xs text-stone-400">当前位于起点：' + esc(activeTree.label) + '</span>') + '</div>' +
                        '<div class="flex gap-2 no-print">' +
                            (history.length ? '<button type="button" data-back class="text-xs font-semibold px-3 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer">← 上一步</button>' : '') +
                            '<button type="button" data-restart class="text-xs font-semibold px-3 py-1 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-slate-700 cursor-pointer">重新排查</button>' +
                        '</div>' +
                    '</div>' +
                    bodyHtml +
                '</div>';

            el.querySelectorAll('[data-tree]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var found = trees.find(function (t) { return t.id === btn.getAttribute('data-tree'); });
                    if (found) {
                        activeTree = found;
                        history = [];
                        currentNodeId = 'start';
                        render();
                    }
                });
            });
            el.querySelectorAll('[data-opt]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var opt = node.options[parseInt(btn.getAttribute('data-opt'), 10)];
                    if (!opt) return;
                    history.push({ nodeId: currentNodeId, choiceLabel: opt.label });
                    currentNodeId = opt.next;
                    render();
                });
            });
            var backBtn = el.querySelector('[data-back]');
            if (backBtn) {
                backBtn.addEventListener('click', function () {
                    var prev = history.pop();
                    currentNodeId = prev ? prev.nodeId : 'start';
                    render();
                });
            }
            el.querySelector('[data-restart]').addEventListener('click', function () {
                history = [];
                currentNodeId = 'start';
                render();
            });
        }

        render();
    }

    OS.components.decisionTree = { mount: mount };
})();
