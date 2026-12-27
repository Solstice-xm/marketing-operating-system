/* =====================================================================
   全局命名空间与工具函数（v5.0 · 兼容 file:// 零构建运行）
   ===================================================================== */
(function () {
    'use strict';

    window.CourseOS = {
        meta: null,
        metricsKB: null,
        kbTopics: null,
        toolsCatalog: null,
        components: {},
        utils: {}
    };

    var utils = window.CourseOS.utils;

    utils.escapeHtml = function (str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    utils.num = function (val, fallback) {
        var n = parseFloat(val);
        return isNaN(n) || !isFinite(n) ? (fallback || 0) : n;
    };

    utils.round = function (val, decimals) {
        var n = utils.num(val, 0);
        var d = typeof decimals === 'number' ? decimals : 2;
        var factor = Math.pow(10, d);
        return Math.round((n + Number.EPSILON) * factor) / factor;
    };

    utils.fmtMoney = function (val, decimals) {
        var n = utils.num(val, 0);
        var d = typeof decimals === 'number' ? decimals : 0;
        return n.toLocaleString('zh-CN', {
            minimumFractionDigits: d,
            maximumFractionDigits: d
        });
    };

    utils.fmtRatio = function (val, decimals) {
        var n = Number(val);
        if (!isFinite(n) || isNaN(n) || n <= 0) return '--';
        var d = typeof decimals === 'number' ? decimals : 2;
        return n.toFixed(d);
    };

    utils.toast = function (msg) {
        var el = document.getElementById('courseToast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(utils._toastTimer);
        utils._toastTimer = setTimeout(function () {
            el.classList.remove('show');
        }, 2200);
    };

    utils.getOrderedRoutes = function (section) {
        if (section === 'tools') {
            var list = [{ hash: '#/tools', title: '工具库总览与检索' }];
            if (window.CourseOS.toolsCatalog) {
                window.CourseOS.toolsCatalog.tools.forEach(function (t) {
                    list.push({ hash: '#/tools/' + t.id, title: t.code + ' ' + t.name });
                });
            }
            return list;
        }
        return [
            { hash: '#/kb/overview', title: '系统总览与六阶段闭环' },
            { hash: '#/kb/raw-catalog', title: '平台原始数据目录 (76项)' },
            { hash: '#/kb/analysis-modules', title: '八大经营分析模块' },
            { hash: '#/kb/metrics', title: '全部指标档案与搜索' },
            { hash: '#/kb/abbrs', title: '英文缩写速查表' },
            { hash: '#/kb/formulas', title: '三层公式库与时间周期' },
            { hash: '#/kb/calibers', title: '五类分层与十一组口径差异' },
            { hash: '#/kb/network', title: '三维指标关系网络' },
            { hash: '#/kb/topic-new', title: '新客效率分析专题' },
            { hash: '#/kb/topic-old', title: '老客效率与新老客对比' },
            { hash: '#/kb/topic-ltv30', title: '新客30日长周期价值专题' },
            { hash: '#/kb/diagnostics', title: '八大经营问题诊断与策略' }
        ];
    };
})();
