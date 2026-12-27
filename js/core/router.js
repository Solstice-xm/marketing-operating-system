/* =====================================================================
   双一级板块 Hash 路由器（1. 营销知识库 #/kb/...  |  2. 营销工具库 #/tools/...）
   完整兼容历史旧路由平滑跳转，彻底消除冗余菜单
   ===================================================================== */
(function () {
    'use strict';

    var OS = window.CourseOS;
    var esc = OS.utils.escapeHtml;
    var savedQuizStates = null;

    var LEGACY_MAP = {
        home: ['kb', 'overview'],
        course: ['kb', 'overview'],
        m01: ['kb', 'overview'],
        m02: ['kb', 'overview'],
        m03: ['kb', 'raw-catalog'],
        m04: ['kb', 'network'],
        m05: ['kb', 'diagnostics'],
        m06: ['kb', 'diagnostics'],
        p1: ['kb', 'raw-catalog'],
        p2: ['kb', 'diagnostics'],
        p3: ['kb', 'topic-new'],
        p4: ['kb', 'diagnostics'],
        sandbox: ['tools', 't02']
    };

    function parseQuery(qs) {
        var out = {};
        if (!qs) return out;
        qs.split('&').forEach(function (pair) {
            if (!pair) return;
            var i = pair.indexOf('=');
            var k = i === -1 ? pair : pair.slice(0, i);
            var v = i === -1 ? '' : pair.slice(i + 1);
            try { out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { out[k] = v; }
        });
        return out;
    }

    function expandAllQuizDisclosures() {
        var list = document.querySelectorAll('details.quiz-disclosure');
        savedQuizStates = [];
        list.forEach(function (el) { savedQuizStates.push({ el: el, wasOpen: el.open }); el.open = true; });
    }
    function restoreQuizDisclosures() {
        if (!savedQuizStates) return;
        savedQuizStates.forEach(function (it) { if (it.el) it.el.open = it.wasOpen; });
        savedQuizStates = null;
    }
    OS.utils.printCurrentPage = function () {
        expandAllQuizDisclosures();
        window.print();
        setTimeout(restoreQuizDisclosures, 300);
    };

    function buildNavHtml(section, sub, leaf) {
        var switcher =
            '<div class="primary-switch-bar mb-4">' +
                '<a href="#/kb/overview" class="primary-switch-btn' + (section === 'kb' ? ' active' : '') + '">1. 营销知识库</a>' +
                '<a href="#/tools" class="primary-switch-btn' + (section === 'tools' ? ' active' : '') + '">2. 营销工具库</a>' +
            '</div>';

        if (section === 'tools') {
            var cat = OS.toolsCatalog;
            if (!cat) return switcher;
            var groups = cat.categories.map(function (c) {
                var items = cat.tools.filter(function (t) { return t.categoryId === c.id; }).map(function (t) {
                    var act = (sub === t.id);
                    return '<a href="#/tools/' + esc(t.id) + '" class="nav-item' + (act ? ' active' : '') + '"><span class="truncate">' + esc(t.code + ' ' + t.name) + '</span></a>';
                }).join('');
                return '<div class="mt-2.5 space-y-0.5"><div class="px-2 text-[10px] font-bold text-stone-400 tracking-wider">' + esc(c.name) + '</div>' + items + '</div>';
            }).join('');
            return switcher +
                '<a href="#/tools" class="nav-item' + (!sub ? ' active' : '') + '"><span class="font-bold">工具库总览与搜索 (13个)</span></a>' +
                groups;
        }

        /* 营销知识库纯净导航 */
        var kbLinks = [
            { id: 'overview', label: '00. 总览与六阶段闭环' },
            { id: 'raw-catalog', label: '01. 平台原始数据目录 (76)' },
            { id: 'analysis-modules', label: '02. 八大经营分析模块' },
            { id: 'metrics', label: '03. 全部指标档案与搜索', matchLeaf: 'metric' },
            { id: 'abbrs', label: '04. 英文缩写速查表 (25)' },
            { id: 'formulas', label: '05. 公式推导与时间周期' },
            { id: 'calibers', label: '06. 五类分层与口径差异' },
            { id: 'network', label: '07. 三维指标关系网络' }
        ];
        var topicLinks = [
            { id: 'topic-new', label: '新客效率分析专题' },
            { id: 'topic-old', label: '老客效率与新老客对比' },
            { id: 'topic-ltv30', label: '新客30日长周期价值专题' },
            { id: 'diagnostics', label: '八大问题诊断与策略库' }
        ];

        return switcher +
            '<div class="space-y-0.5">' +
                '<div class="px-2 text-[10px] font-bold text-stone-400 tracking-wider mb-1">基础框架与数据体系</div>' +
                kbLinks.map(function (it) {
                    var act = (sub === it.id) || (it.matchLeaf && sub === it.matchLeaf);
                    return '<a href="#/kb/' + it.id + '" class="nav-item' + (act ? ' active' : '') + '"><span class="truncate">' + esc(it.label) + '</span></a>';
                }).join('') +
            '</div>' +
            '<div class="h-px bg-stone-200/80 my-3"></div>' +
            '<div class="space-y-0.5">' +
                '<div class="px-2 text-[10px] font-bold text-stone-400 tracking-wider mb-1">核心专题与诊断闭环</div>' +
                topicLinks.map(function (it) {
                    var act = (sub === it.id);
                    return '<a href="#/kb/' + it.id + '" class="nav-item' + (act ? ' active' : '') + '"><span class="truncate">' + esc(it.label) + '</span></a>';
                }).join('') +
            '</div>';
    }

    function renderPager(activeHash, section) {
        var pager = document.getElementById('pagerBar');
        if (!pager) return;
        var routes = OS.utils.getOrderedRoutes(section);
        var idx = routes.findIndex(function (r) { return r.hash === activeHash; });
        if (idx === -1) { pager.innerHTML = ''; return; }
        var prev = idx > 0 ? routes[idx - 1] : null;
        var next = idx < routes.length - 1 ? routes[idx + 1] : null;
        pager.innerHTML =
            '<div class="flex flex-wrap items-center justify-between gap-3 pt-6 mt-10 border-t border-stone-200">' +
                (prev ? '<a href="' + prev.hash + '" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-slate-400 text-xs sm:text-sm text-slate-700"><span>←</span><span><span class="block text-[10px] text-stone-400">上一页</span><span class="font-semibold">' + esc(prev.title) + '</span></span></a>' : '<div></div>') +
                (next ? '<a href="' + next.hash + '" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm text-right"><span><span class="block text-[10px] text-slate-400">下一页</span><span class="font-semibold">' + esc(next.title) + '</span></span><span>→</span></a>' : '<div></div>') +
            '</div>';
    }

    function handleRoute() {
        var raw = window.location.hash || '#/kb/overview';
        var qIdx = raw.indexOf('?');
        var routeRaw = (qIdx === -1 ? raw : raw.slice(0, qIdx)).replace(/\/+$/, '');
        var query = qIdx === -1 ? {} : parseQuery(raw.slice(qIdx + 1));
        if (!routeRaw || routeRaw === '#') routeRaw = '#/kb/overview';

        var parts = routeRaw.replace(/^#\/?/, '').split('/').filter(Boolean);
        if (parts[0] && LEGACY_MAP[parts[0]]) {
            if (parts[0] === 'm03' && parts[1] === 'metric' && parts[2]) {
                parts = ['kb', 'metric', parts[2]];
            } else if (parts[0] === 'm03' && parts[1] === 'abbrs') {
                parts = ['kb', 'abbrs'];
            } else {
                parts = LEGACY_MAP[parts[0]].slice();
            }
        }
        if (parts.length === 0) parts = ['kb', 'overview'];

        var section = parts[0] === 'tools' ? 'tools' : 'kb';
        var sub = parts[1] || (section === 'kb' ? 'overview' : '');
        var leaf = parts[2] || '';
        var view = document.getElementById('viewContainer');
        if (!view) return;
        var bc = document.getElementById('topBreadcrumb');
        var activeHash = section === 'tools' ? (sub ? '#/tools/' + sub : '#/tools') : '#/kb/' + sub;

        if (section === 'tools') {
            if (sub && OS.components.toolEngine) {
                OS.components.toolEngine.renderToolPage(view, sub);
                var t = OS.toolsCatalog.findById(sub);
                if (bc) bc.textContent = t ? ('营销工具库 / ' + t.code + ' ' + t.name) : '营销工具库';
            } else if (OS.components.toolEngine) {
                OS.components.toolEngine.renderHome(view);
                if (bc) bc.textContent = '营销工具库 / 总览与检索';
            }
        } else {
            var kv = OS.components.metricKbViewer;
            if (sub === 'raw-catalog') { kv.renderRawCatalog(view); if (bc) bc.textContent = '营销知识库 / 平台原始数据目录'; }
            else if (sub === 'analysis-modules') { kv.renderAnalysisModules(view, query); if (bc) bc.textContent = '营销知识库 / 八大经营分析模块'; }
            else if (sub === 'metrics') { kv.renderAllMetrics(view); if (bc) bc.textContent = '营销知识库 / 全部指标档案'; }
            else if (sub === 'metric' && leaf) { kv.renderMetricDetail(view, leaf); activeHash = '#/kb/metrics'; if (bc) bc.textContent = '营销知识库 / 指标完整档案'; }
            else if (sub === 'abbrs') { kv.renderAbbrs(view); if (bc) bc.textContent = '营销知识库 / 英文缩写速查表'; }
            else if (sub === 'formulas') { kv.renderFormulas(view); if (bc) bc.textContent = '营销知识库 / 公式推导与时间周期'; }
            else if (sub === 'calibers') { kv.renderCalibers(view); if (bc) bc.textContent = '营销知识库 / 五类分层与口径差异'; }
            else if (sub === 'network' && OS.components.relationNetwork) { OS.components.relationNetwork.mount(view); if (bc) bc.textContent = '营销知识库 / 三维指标关系网络'; }
            else if (sub === 'topic-new') { OS.renderer.renderTopicNew(view); if (bc) bc.textContent = '营销知识库 / 新客效率分析专题'; }
            else if (sub === 'topic-old') { OS.renderer.renderTopicOld(view); if (bc) bc.textContent = '营销知识库 / 老客效率与新老客对比'; }
            else if (sub === 'topic-ltv30') { OS.renderer.renderTopicLtv30(view); if (bc) bc.textContent = '营销知识库 / 新客30日长周期价值专题'; }
            else if (sub === 'diagnostics') { OS.renderer.renderDiagnostics(view); if (bc) bc.textContent = '营销知识库 / 八大问题诊断与策略库'; }
            else { OS.renderer.renderKbOverview(view); activeHash = '#/kb/overview'; if (bc) bc.textContent = '营销知识库 / 总览与六阶段闭环'; }
        }

        var navHtml = buildNavHtml(section, sub, leaf);
        var dn = document.getElementById('desktopNav');
        var mn = document.getElementById('mobileNav');
        if (dn) dn.innerHTML = navHtml;
        if (mn) {
            mn.innerHTML = navHtml;
            mn.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggleDrawer(false); }); });
        }
        renderPager(activeHash, section);
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function toggleDrawer(show) {
        var drawer = document.getElementById('mobileDrawer');
        if (!drawer) return;
        drawer.classList.toggle('hidden', !show);
        document.body.style.overflow = show ? 'hidden' : '';
    }
    function toggleProjectorMode(force) {
        var isOn = typeof force === 'boolean' ? force : !document.body.classList.contains('projector-mode');
        document.body.classList.toggle('projector-mode', isOn);
        var btn = document.getElementById('projectorToggleBtn');
        if (btn) btn.textContent = isOn ? '退出投影模式' : '投影讲课模式';
        OS.utils.toast(isOn ? '已开启投影讲课大字宽屏模式' : '已退出投影讲课模式');
    }

    window.addEventListener('beforeprint', expandAllQuizDisclosures);
    window.addEventListener('afterprint', restoreQuizDisclosures);

    document.addEventListener('DOMContentLoaded', function () {
        var menuBtn = document.getElementById('mobileMenuBtn');
        var closeBtn = document.getElementById('closeDrawerBtn');
        var backdrop = document.getElementById('mobileDrawerBackdrop');
        if (menuBtn) menuBtn.addEventListener('click', function () { toggleDrawer(true); });
        if (closeBtn) closeBtn.addEventListener('click', function () { toggleDrawer(false); });
        if (backdrop) backdrop.addEventListener('click', function () { toggleDrawer(false); });

        var projBtn = document.getElementById('projectorToggleBtn');
        var exitProjBtn = document.getElementById('exitProjectorBtn');
        if (projBtn) projBtn.addEventListener('click', function () { toggleProjectorMode(); });
        if (exitProjBtn) exitProjBtn.addEventListener('click', function () { toggleProjectorMode(false); });

        window.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && document.body.classList.contains('projector-mode')) toggleProjectorMode(false);
        });
        window.addEventListener('hashchange', handleRoute);
        handleRoute();
    });
})();
