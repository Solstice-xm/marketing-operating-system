/* =====================================================================
   独立「营销工具库」引擎：分类检索 + 13 个可操作计算器 + 多方案 A/B/C 对比
   严格原则：默认空值待输入，禁把虚构默认数据冒充真实结果；演示数据显式标注
   ===================================================================== */
(function () {
    'use strict';

    var OS = window.CourseOS;
    var esc = OS.utils.escapeHtml;
    var fmtMoney = OS.utils.fmtMoney;
    var fmtRatio = OS.utils.fmtRatio;

    var listFilter = { cat: 'all', query: '' };
    var toolValues = {};   // toolId -> { k: rawString }
    var toolIsDemo = {};   // toolId -> boolean
    var savedPlans = {};   // toolId -> { A: { summary, items }, B: ..., C: ... }

    function hasVal(v) {
        return v !== undefined && v !== null && String(v).trim() !== '' && !isNaN(parseFloat(v)) && isFinite(parseFloat(v));
    }

    function pv(vals, k, fallback) {
        return hasVal(vals[k]) ? parseFloat(vals[k]) : (fallback !== undefined ? fallback : null);
    }

    function computeTool(tool, vals) {
        var missing = [];
        tool.fields.forEach(function (f) {
            if (f.req && !hasVal(vals[f.k])) {
                missing.push(f.label + '（' + f.unit + '）');
            }
        });
        if (missing.length) {
            return { ready: false, missing: missing, errors: [], metrics: [], interpret: '', advice: '' };
        }

        var errors = [];
        var metrics = [];
        var interpret = '';
        var advice = '';
        var extraNote = '';

        var id = tool.id;
        if (id === 't01') {
            var price = pv(vals, 'price'), coupon = pv(vals, 'coupon', 0), fee = pv(vals, 'fee') / 100,
                comm = pv(vals, 'comm', 0) / 100, cogs = pv(vals, 'cogs'), fwd = pv(vals, 'fwd'),
                prePct = pv(vals, 'preRef'), postPct = pv(vals, 'postRef'), revLoss = pv(vals, 'revLoss', 0);
            if (prePct + postPct >= 100) errors.push('售前退款率 + 签收后退货率合计已 ≥ 100%，结算率无意义。');
            if (fee + comm >= 1) errors.push('平台技术服务费 + 达人佣金合计 ≥ 100%，请核对百分比。');
            if (!errors.length) {
                var pre = prePct / 100, post = postPct / 100;
                var settleRate = 1 - pre - post, shipped = 1 - pre;
                var netRev = Math.max(0, price - coupon) * (1 - fee - comm);
                var settleGm = netRev - cogs;
                var cm = settleRate * settleGm - shipped * fwd - post * revLoss;
                var payBe = cm > 0 ? price / cm : 0;
                var setBe = cm > 0 ? (price * settleRate) / cm : 0;
                var maxMkt = settleRate * (price - Math.max(0, price - coupon) * fee - cogs) - shipped * fwd - post * revLoss;
                var merBe = maxMkt > 0 ? (price * settleRate) / maxMkt : 0;
                var cpaLimit = settleRate > 0 ? cm / settleRate : 0;
                metrics = [
                    { label: '真实结算率', val: (settleRate * 100).toFixed(1) + '%', hl: false },
                    { label: '单笔到手净收入', val: fmtMoney(netRev, 2) + ' 元', hl: false },
                    { label: '每支付单期望贡献利润', val: fmtMoney(cm, 2) + ' 元', hl: cm > 0, bad: cm <= 0 },
                    { label: '保本支付 ROI（投入产出比）', val: payBe > 0 ? fmtRatio(payBe) : '单品亏损', hl: true },
                    { label: '保本结算 ROI（投入产出比）', val: setBe > 0 ? fmtRatio(setBe) : '单品亏损', hl: true },
                    { label: '全口径保本 MER', val: merBe > 0 ? fmtRatio(merBe) : '单品亏损', hl: false },
                    { label: '结算订单成本上限', val: cpaLimit > 0 ? fmtMoney(cpaLimit, 2) + ' 元/单' : '无法盈利', hl: false }
                ];
                interpret = cm > 0
                    ? '每卖出 1 笔支付订单，扣除全部变动成本与两段退货损耗后，平均留下 ' + fmtMoney(cm, 2) + ' 元可用于承担广告投放。'
                    : '当前单品在尚未投放广告前就已经期望亏损（' + fmtMoney(cm, 2) + ' 元/单），请立即检查售价、券补、COGS 或高退货率。';
                advice = cm > 0
                    ? '严守同口径对表：实时支付看板对 ' + fmtRatio(payBe) + '，14/30日结算看板对 ' + fmtRatio(setBe) + '，全店总账（含佣金+商家券）对 ' + fmtRatio(merBe) + '。'
                    : '切勿启动付费放量！优先提升客单/售价、压降退货率或削减券补与佣金。';
            }
        } else if (id === 't02') {
            var gmv = pv(vals, 'gmv'), cp = pv(vals, 'coupon', 0) / 100, fe = pv(vals, 'fee') / 100,
                cmr = pv(vals, 'comm', 0) / 100, ads = pv(vals, 'ads') / 100, prP = pv(vals, 'preRef'),
                poP = pv(vals, 'postRef'), cg = pv(vals, 'cogs') / 100, fw = pv(vals, 'fwd') / 100, rl = pv(vals, 'revLoss', 0) / 100;
            if (prP + poP >= 100) errors.push('售前退款率 + 签收退货率合计已 ≥ 100%。');
            if (!errors.length) {
                var pr = prP / 100, po = poP / 100, sr = 1 - pr - po, sh = 1 - pr;
                var setGmv = gmv * sr, cCoupon = setGmv * cp, aftC = setGmv - cCoupon;
                var cFee = aftC * fe, cComm = aftC * cmr, cAds = gmv * ads, cCogs = setGmv * cg;
                var cFwd = gmv * sh * fw, cRev = gmv * po * rl;
                var totCost = cCoupon + cFee + cComm + cAds + cCogs + cFwd + cRev;
                var profit = setGmv - totCost;
                var mktAll = cAds + cComm + cCoupon;
                var mer = mktAll > 0 ? setGmv / mktAll : 0;
                var merFloor = (setGmv - cFee - cCogs - cFwd - cRev) > 0 ? setGmv / (setGmv - cFee - cCogs - cFwd - cRev) : 0;
                var blackhole = gmv * (pr + po) * ads + gmv * po * (fw + rl);
                /* +5 pct 签收退货敏感度 */
                var po2 = Math.min(0.99 - pr, po + 0.05), sr2 = 1 - pr - po2, sg2 = gmv * sr2;
                var cc2 = sg2 * cp, ac2 = sg2 - cc2;
                var p2 = sg2 - (cc2 + ac2 * fe + ac2 * cmr + cAds + sg2 * cg + cFwd + gmv * po2 * rl);
                var delta5 = p2 - profit;
                metrics = [
                    { label: '真实结算 GMV', val: fmtMoney(setGmv, 0) + ' 元（' + (sr * 100).toFixed(1) + '%）', hl: false },
                    { label: '全口径 MER（综合回报）', val: mer > 0 ? fmtRatio(mer) : '--', hl: true },
                    { label: '全口径保本 MER', val: merFloor > 0 ? fmtRatio(merFloor) : '--', hl: false },
                    { label: '经营贡献利润', val: (profit >= 0 ? '+' : '') + fmtMoney(profit, 0) + ' 元', hl: profit >= 0, bad: profit < 0 },
                    { label: '占结算净利率 / 占支付', val: (setGmv > 0 ? (profit / setGmv * 100).toFixed(1) : '0.0') + '% / ' + (gmv > 0 ? (profit / gmv * 100).toFixed(1) : '0.0') + '%', hl: false },
                    { label: '退货黑洞吞噬金额', val: fmtMoney(blackhole, 0) + ' 元', hl: false, bad: blackhole > gmv * 0.1 },
                    { label: '敏感性：退货率 +5 pct', val: fmtMoney(delta5, 0) + ' 元', hl: false, bad: true }
                ];
                interpret = '全口径营销总支出（广告+佣金+商家券）为 ' + fmtMoney(mktAll, 0) + ' 元，其中仅退货产生的白烧广告与双向运费损耗就达 ' + fmtMoney(blackhole, 0) + ' 元。';
                advice = profit < 0
                    ? '当前处于结构性亏损，请对比保本 MER（' + fmtRatio(merFloor) + '），优先治理退货黑洞及券补/高佣叠加。'
                    : '利润为正但请警惕退货敏感度：签收退货率每升 5 个百分点，利润即减少约 ' + fmtMoney(Math.abs(delta5), 0) + ' 元。';
            }
        } else if (id === 't03') {
            var sp = pv(vals, 'spend'), cpT = pv(vals, 'comp'), pO = pv(vals, 'payOrd'),
                o1 = pv(vals, 'ord1h'), o24 = pv(vals, 'ord24h'), o14 = pv(vals, 'ord14d');
            if (pO <= 0) errors.push('整体成交订单数必须 > 0。');
            if (!errors.length) {
                var cpaPay = sp / pO;
                metrics.push({ label: '整体成交单均成本', val: fmtMoney(cpaPay, 2) + ' 元/笔', hl: true });
                if (o1 && o1 > 0) metrics.push({ label: '1h净成交单均成本', val: fmtMoney(sp / o1, 2) + ' 元/笔', hl: false });
                if (o24 && o24 > 0) metrics.push({ label: '24h净成交单均成本', val: fmtMoney(sp / o24, 2) + ' 元/笔', hl: false });
                if (o14 && o14 > 0) {
                    var c14 = sp / o14;
                    metrics.push({ label: '14日结算订单成本', val: fmtMoney(c14, 2) + ' 元/笔', hl: true });
                    metrics.push({ label: '退款放大倍数 (14d÷支付)', val: (c14 / cpaPay).toFixed(2) + ' 倍', hl: false, bad: c14 / cpaPay > 1.25 });
                }
                if (cpT && cpT > 0) {
                    metrics.push({ label: '非广告附加成本(综合−消耗)', val: fmtMoney(cpT - sp, 0) + ' 元', hl: false });
                    if (o24 && o24 > 0) metrics.push({ label: '24h单均综合成本', val: fmtMoney(cpT / o24, 2) + ' 元/笔', hl: false });
                }
                interpret = '支付端单均广告成本为 ' + fmtMoney(cpaPay, 2) + ' 元/笔。' + (o14 && o14 > 0 ? '经 14 日退款淘汰后，每笔真实结算单成本升至 ' + fmtMoney(sp / o14, 2) + ' 元/笔。' : '补充 14 日结算订单数后可测算退款放大倍数。');
                advice = '切勿拿支付单均成本去和单笔结算毛利比较，务必用 14 日结算订单成本核对盈利上限。';
            }
        } else if (id === 't04') {
            var sp4 = pv(vals, 'spend'), pa = pv(vals, 'payAmt'), po4 = pv(vals, 'payOrd'),
                a24 = pv(vals, 'amt24h'), a14 = pv(vals, 'amt14d'), em = pv(vals, 'extraMkt', 0);
            if (sp4 <= 0) errors.push('整体消耗必须 > 0。');
            if (!errors.length) {
                var rPay = pa / sp4;
                metrics.push({ label: '整体支付 ROI / ROAS', val: fmtRatio(rPay), hl: true });
                metrics.push({ label: '支付口径广告费比 (ACOS)', val: rPay > 0 ? (100 / rPay).toFixed(1) + '%' : '--', hl: false });
                if (po4 && po4 > 0) metrics.push({ label: '支付口径订单均价 (AOV)', val: fmtMoney(pa / po4, 2) + ' 元/笔', hl: false });
                if (a24 !== null) metrics.push({ label: '24h 净成交 ROI', val: fmtRatio(a24 / sp4), hl: false });
                if (a14 !== null) {
                    var r14 = a14 / sp4;
                    metrics.push({ label: '14日结算 ROI', val: fmtRatio(r14), hl: true });
                    metrics.push({ label: '14日结算费比', val: r14 > 0 ? (100 / r14).toFixed(1) + '%' : '--', hl: false });
                    metrics.push({ label: '支付→结算水分折损', val: ((1 - a14 / Math.max(pa, 1)) * 100).toFixed(1) + '%', hl: false, bad: (1 - a14 / Math.max(pa, 1)) > 0.25 });
                    if (em > 0) metrics.push({ label: '全口径 MER (含券+佣)', val: fmtRatio(a14 / (sp4 + em)), hl: true });
                }
                interpret = '支付口径表观 ROI 为 ' + fmtRatio(rPay) + '（费比 ' + (100 / rPay).toFixed(1) + '%）。' + (a14 !== null ? '折算为 14 日真实结算 ROI 后为 ' + fmtRatio(a14 / sp4) + '。' : '建议补填 14日结算金额查看真实结算回报。');
                advice = '考核与预算决策请统一使用 14/30 日结算 ROI 或全口径 MER，避免被支付表观数字误导。';
            }
        } else if (id === 't05') {
            var imp = pv(vals, 'imp'), clk = pv(vals, 'clk'), sp5 = pv(vals, 'spend'),
                uv = pv(vals, 'uv'), cart = pv(vals, 'cart'), ord = pv(vals, 'ord'),
                g5 = pv(vals, 'gmv'), sr5 = pv(vals, 'setRate'), tr5 = pv(vals, 'targetRoi');
            if (clk > imp) errors.push('点击量不应大于曝光量，请核对输入。');
            if (!errors.length) {
                var ctr = clk / imp * 100, cpm = sp5 / (imp / 1000), cpc = clk > 0 ? sp5 / clk : 0,
                    clickCvr = clk > 0 ? ord / clk * 100 : 0, aov = ord > 0 ? gmv / ord : 0,
                    grossGpm = (gmv / imp) * 1000;
                metrics.push({ label: 'CTR（点击率）', val: ctr.toFixed(2) + '%', hl: false });
                metrics.push({ label: 'CPM（千次展现成本）', val: fmtMoney(cpm, 2) + ' 元', hl: false });
                metrics.push({ label: 'CPC（单次点击成本）', val: fmtMoney(cpc, 2) + ' 元', hl: false });
                if (uv && uv > 0) {
                    metrics.push({ label: 'UV 口径订单转化参考', val: (ord / uv * 100).toFixed(2) + '%', hl: false });
                    if (cart !== null) metrics.push({ label: '加购率 (加购÷UV)', val: (cart / uv * 100).toFixed(2) + '%', hl: false });
                }
                metrics.push({ label: '点击后支付转化率(订单)', val: clickCvr.toFixed(2) + '%', hl: true });
                metrics.push({ label: '订单均价 (AOV)', val: fmtMoney(aov, 2) + ' 元/笔', hl: false });
                metrics.push({ label: 'Gross GPM (千次展现支付额)', val: fmtMoney(grossGpm, 2) + ' 元', hl: false });
                if (sr5 !== null) {
                    var netGpm = grossGpm * (sr5 / 100);
                    metrics.push({ label: 'Net GPM (千次展现净额)', val: fmtMoney(netGpm, 2) + ' 元', hl: true });
                    if (tr5 !== null) {
                        var passLine = cpm * tr5;
                        metrics.push({ label: '放量及格线 (CPM×目标ROI)', val: fmtMoney(passLine, 2) + ' 元', hl: false, bad: netGpm < passLine });
                        extraNote = netGpm >= passLine ? '当前 Net GPM 高于放量及格线 +' + fmtMoney(netGpm - passLine, 2) + ' 元，具备持续拿量条件。' : '当前 Net GPM 低于放量及格线 ' + fmtMoney(passLine - netGpm, 2) + ' 元，容易跑不动量或拒耗。';
                    }
                }
                interpret = '当前漏斗：每 1,000 次曝光花 ' + fmtMoney(cpm, 2) + ' 元，拉进 ' + (ctr * 10).toFixed(1) + ' 次点击，最终支付 ' + fmtMoney(grossGpm, 2) + ' 元。' + extraNote;
                advice = '若 CPC 偏高，先对比是 CPM 涨（外部竞价拥挤）还是 CTR 跌（创意疲劳）；若 CTR 稳而点击后转化低，重点查承接一致性与价格。';
            }
        } else if (id === 't06') {
            var no = pv(vals, 'newOrd'), na = pv(vals, 'newAmt'), oo = pv(vals, 'oldOrd'), oa = pv(vals, 'oldAmt'),
                ts = pv(vals, 'totalSpend'), nu = pv(vals, 'newUsers'), ns = pv(vals, 'newSpend');
            if (no <= 0) errors.push('新客支付订单数必须 > 0。');
            if (!errors.length) {
                var sumAmt = na + oa;
                metrics.push({ label: '[B类直算] 新客订单均价', val: fmtMoney(na / no, 2) + ' 元/笔', hl: true });
                metrics.push({ label: '[B类直算] 新客金额占比', val: sumAmt > 0 ? (na / sumAmt * 100).toFixed(1) + '%' : '--', hl: true });
                if (oo !== null && (no + oo) > 0) metrics.push({ label: '[B类直算] 新客订单占比', val: (no / (no + oo) * 100).toFixed(1) + '%', hl: false });
                if (ts && ts > 0) metrics.push({ label: '表观新客保底下限 ROI', val: fmtRatio(na / ts) + ' (老客0消耗极限)', hl: false });
                if (nu && nu > 0 && ns && ns > 0) {
                    metrics.push({ label: '[已解锁] 真实新客 CAC', val: fmtMoney(ns / nu, 2) + ' 元/人', hl: true });
                    metrics.push({ label: '[已解锁] 真实新客营销 ROI', val: fmtRatio(na / ns), hl: true });
                    interpret = '已解锁独立营销效率：每获 1 名去重新客真实花费 ' + fmtMoney(ns / nu, 2) + ' 元，新客营销 ROI = ' + fmtRatio(na / ns) + '。';
                    advice = '请将真实新客 CAC 与「30日新客人均贡献毛利（工具 T08）」对比，检验拉新是否可回收。';
                } else {
                    metrics.push({ label: '[D类锁定] 新客 CAC', val: '缺少去重人数或独立投入', hl: false, bad: true });
                    metrics.push({ label: '[D类锁定] 新客营销 ROI', val: '缺少新客独立投入', hl: false, bad: true });
                    interpret = '当前仅完成平台截图直算层（新客成交贡献与订单均价）。由于缺少独立新客投入，本工具严格锁定真实新客 CAC 与 ROI，拒绝按成交占比硬拆整体消耗。';
                    advice = '若要解锁真实新客效率，请补充「独立新客专链投入」与「去重新客人数」。';
                }
            }
        } else if (id === 't07') {
            var oo7 = pv(vals, 'oldOrd'), oa7 = pv(vals, 'oldAmt'), na7 = pv(vals, 'newAmt'),
                ma = pv(vals, 'memAmt'), nma = pv(vals, 'nonMemAmt'),
                ou = pv(vals, 'oldUsers'), cb = pv(vals, 'cohortBase'), ru = pv(vals, 'repUsers');
            if (oo7 <= 0) errors.push('老客支付订单数必须 > 0。');
            if (!errors.length) {
                var sum7 = oa7 + na7;
                metrics.push({ label: '[B类直算] 老客订单均价', val: fmtMoney(oa7 / oo7, 2) + ' 元/笔', hl: true });
                metrics.push({ label: '[B类直算] 老客金额占比', val: sum7 > 0 ? (oa7 / sum7 * 100).toFixed(1) + '%' : '--', hl: true });
                if (ma !== null && nma !== null && (ma + nma) > 0) metrics.push({ label: '会员金额渗透率', val: (ma / (ma + nma) * 100).toFixed(1) + '%', hl: false });
                if (ou && ou > 0) metrics.push({ label: '[已解锁] 老客购买频次', val: (oo7 / ou).toFixed(2) + ' 笔/人', hl: true });
                if (cb && cb > 0 && ru !== null) metrics.push({ label: '[已解锁] 队列复购率', val: (ru / cb * 100).toFixed(1) + '%', hl: true });
                else metrics.push({ label: '[D类锁定] 队列复购率', val: '需补充批次人数与复购人数', hl: false, bad: true });
                interpret = '老客贡献了 ' + (sum7 > 0 ? (oa7 / sum7 * 100).toFixed(1) : '0') + '% 的成交额，订单均价 ' + fmtMoney(oa7 / oo7, 2) + ' 元/笔。';
                advice = '老客分析须同时核查新客绝对额是否停滞；不同经营模式（快消/耐消/服务/虚拟）须采用各自匹配的复购观察窗口。';
            }
        } else if (id === 't08') {
            var cu = pv(vals, 'cohortUsers'), fn = pv(vals, 'firstNet'), rn = pv(vals, 'repNet'),
                gmR = pv(vals, 'gmRate') / 100, rc = pv(vals, 'repCost', 0);
            if (cu <= 0 || fn <= 0) errors.push('批次新客人数与首单净成交金额均须 > 0。');
            if (!errors.length) {
                var totN = fn + rn, k30 = totN / fn, revArpu = totN / cu;
                var gpTot = totN * gmR - rc, gpArpu = gpTot / cu;
                metrics = [
                    { label: '30日累计净成交总额', val: fmtMoney(totN, 0) + ' 元', hl: false },
                    { label: 'K30（30日复购放大倍数）', val: k30.toFixed(2) + ' 倍', hl: true },
                    { label: '30日新客人均净成交价值', val: fmtMoney(revArpu, 2) + ' 元/人', hl: false },
                    { label: '30日新客人均贡献毛利', val: fmtMoney(gpArpu, 2) + ' 元/人', hl: true, bad: gpArpu <= 0 }
                ];
                interpret = '该满 30 天批次新客从首单净额放大了 ' + k30.toFixed(2) + ' 倍。剔除商品/履约成本与二次复购费用后，人均真实贡献毛利为 ' + fmtMoney(gpArpu, 2) + ' 元/人。';
                advice = '请将「人均贡献毛利 ' + fmtMoney(gpArpu, 2) + ' 元/人」带入工具 T09（LTV/CAC），绝不要用收入版价值 ' + fmtMoney(revArpu, 2) + ' 元直接对标获客成本！';
            }
        } else if (id === 't09') {
            var cac = pv(vals, 'cac'), lGp = pv(vals, 'ltv30Gp'), lRev = pv(vals, 'ltv30Rev'), lLong = pv(vals, 'ltvLongGp');
            if (cac <= 0) errors.push('新客 CAC 必须 > 0。');
            if (!errors.length) {
                var ratioGp = lGp / cac, netU = lGp - cac;
                metrics.push({ label: '30日毛利版 LTV/CAC', val: ratioGp.toFixed(2), hl: true, bad: ratioGp < 1 });
                metrics.push({ label: '30日获客回收比', val: (ratioGp * 100).toFixed(1) + '%', hl: true, bad: ratioGp < 1 });
                metrics.push({ label: '30日单客净盈亏', val: (netU >= 0 ? '+' : '') + fmtMoney(netU, 2) + ' 元/人', hl: netU >= 0, bad: netU < 0 });
                if (lRev !== null) metrics.push({ label: '30日收入版比值(勿混淆)', val: (lRev / cac).toFixed(2), hl: false });
                if (lLong !== null) metrics.push({ label: '长周期实测 LTV/CAC', val: (lLong / cac).toFixed(2), hl: false });
                interpret = ratioGp >= 1
                    ? '当前批次新客在 30 天内已收回全部获客成本（回收比 ' + (ratioGp * 100).toFixed(1) + '%），单客净赚 ' + fmtMoney(netU, 2) + ' 元。'
                    : '当前批次 30 天内尚未打平获客成本（缺口 ' + fmtMoney(Math.abs(netU), 2) + ' 元/人），需核实是否属于更长周期复购品。';
                advice = ratioGp >= 1 ? '在现金流允许且边际不恶化前提下，可保持获客模型并小步扩盘。' : '低频耐消品请拉长至匹配生命周期验真；高频快消品请优先排查 CAC 过高或复购/毛利过低。';
            }
        } else if (id === 't10') {
            var g10 = pv(vals, 'gmv'), up = pv(vals, 'userPay'), s24g = pv(vals, 's24Gmv'), s24o = pv(vals, 's24Ord'),
                s14g = pv(vals, 's14Gmv'), s14o = pv(vals, 's14Ord'), r1 = pv(vals, 'r1h'), r24 = pv(vals, 'r24h');
            if (up > g10) errors.push('金额冲突：用户实际支付金额不可能大于整体成交金额。');
            if (r1 !== null && r24 !== null && r1 > r24) errors.push('时间窗冲突：1h 退款率不可能大于 24h 退款率。');
            if (!errors.length) {
                var rp = up / g10 * 100, gapG = s24g - s14g;
                metrics.push({ label: '用户实付比', val: rp.toFixed(1) + '%', hl: false });
                metrics.push({ label: '券补水分占比', val: (100 - rp).toFixed(1) + '%', hl: false });
                metrics.push({ label: 'GMV 延迟退款剪刀差', val: gapG.toFixed(1) + ' pct', hl: true, bad: gapG >= 10 });
                if (s24o !== null && s14o !== null) metrics.push({ label: '订单延迟退款剪刀差', val: (s24o - s14o).toFixed(1) + ' pct', hl: false });
                if (s14o !== null) {
                    var strGap = s14g - s14o;
                    metrics.push({ label: '14d GMV−订单结算差', val: (strGap >= 0 ? '+' : '') + strGap.toFixed(1) + ' pct', hl: false, bad: strGap < -3 });
                }
                if (r1 !== null && r24 !== null) metrics.push({ label: '隔夜新增退(24h−1h)', val: (r24 - r1).toFixed(1) + ' pct', hl: false, bad: (r24 - r1) >= 5 });
                interpret = '实付含金量 ' + rp.toFixed(1) + '%，发货签收后（24h→14d）金额结算率额外流失 ' + gapG.toFixed(1) + ' 个百分点。';
                advice = gapG >= 10 ? '延迟退款剪刀差偏大！切勿只降广告出价，应直奔物流破损、品控质量与描述预期一致排查。' : '继续跟踪售前 1h/24h 与售后 14d 曲线是否稳定，保持同批下单日期对照。';
            }
        } else if (id === 't11') {
            var c1 = pv(vals, 'c1'), c2 = pv(vals, 'c2'), g1 = pv(vals, 'g1'), g2 = pv(vals, 'g2'),
                n1 = pv(vals, 'n1'), n2 = pv(vals, 'n2'), o1 = pv(vals, 'o1'), o2 = pv(vals, 'o2');
            var dc = c2 - c1, dg = g2 - g1;
            metrics.push({ label: 'Δ 综合成本变化', val: (dc >= 0 ? '+' : '') + fmtMoney(dc, 0) + ' 元 (' + (c1 > 0 ? (dc / c1 * 100).toFixed(1) : '0') + '%)', hl: false });
            metrics.push({ label: 'Δ 成交金额变化', val: (dg >= 0 ? '+' : '') + fmtMoney(dg, 0) + ' 元 (' + (g1 > 0 ? (dg / g1 * 100).toFixed(1) : '0') + '%)', hl: true, bad: dg < 0 });
            if (dc !== 0) metrics.push({ label: '边际增量 ROI (Δ成交÷Δ成本)', val: (dg / dc).toFixed(2), hl: true, bad: dc > 0 && (dg / dc) < 1 });
            if (n1 !== null && n2 !== null && o1 !== null && o2 !== null) {
                var dn = n2 - n1, dTot = dn + (o2 - o1);
                metrics.push({ label: 'Δ 新客金额变化', val: (dn >= 0 ? '+' : '') + fmtMoney(dn, 0) + ' 元', hl: false });
                if (dTot !== 0) metrics.push({ label: '增量新客贡献比', val: (dn / dTot * 100).toFixed(1) + '%', hl: true, bad: (dn / dTot) < 0.25 && dc > 0 });
            }
            interpret = '本期成本变动 ' + (dc >= 0 ? '+' : '') + fmtMoney(dc, 0) + ' 元，成交变动 ' + (dg >= 0 ? '+' : '') + fmtMoney(dg, 0) + ' 元。';
            advice = dc > 0 && (dg / dc) < 1 ? '新增预算边际回报低于 1，已出现明显空烧，请立刻停加预算排查人群上限与转化漏斗。' : '对照单品保本线评估边际增量 ROI，并用新老客增量比防范“洗老客”假扩量。';
        } else if (id === 't12') {
            var bud = pv(vals, 'budget'), p1 = pv(vals, 'p1'), r1_ = pv(vals, 'r1'),
                p2 = pv(vals, 'p2'), r2_ = pv(vals, 'r2'), p3 = pv(vals, 'p3'), r3_ = pv(vals, 'r3'),
                cmR = pv(vals, 'cmRate') / 100;
            if (Math.abs((p1 + p2 + p3) - 100) > 0.1) errors.push('三类渠道预算占比之和必须等于 100%（当前合计 ' + (p1 + p2 + p3).toFixed(1) + '%）。');
            if (!errors.length) {
                var b1 = bud * p1 / 100, b2 = bud * p2 / 100, b3 = bud * p3 / 100;
                var revAll = b1 * r1_ + b2 * r2_ + b3 * r3_;
                var profAll = revAll * cmR - bud;
                metrics = [
                    { label: '渠道A(拉新)预算 / 产出', val: fmtMoney(b1, 0) + ' / ' + fmtMoney(b1 * r1_, 0), hl: false },
                    { label: '渠道B(老客)预算 / 产出', val: fmtMoney(b2, 0) + ' / ' + fmtMoney(b2 * r2_, 0), hl: false },
                    { label: '渠道C(搜索)预算 / 产出', val: fmtMoney(b3, 0) + ' / ' + fmtMoney(b3 * r3_, 0), hl: false },
                    { label: '加权预期结算 ROI', val: bud > 0 ? fmtRatio(revAll / bud) : '--', hl: true },
                    { label: '预期总结算金额', val: fmtMoney(revAll, 0) + ' 元', hl: false },
                    { label: '预期净贡献利润', val: (profAll >= 0 ? '+' : '') + fmtMoney(profAll, 0) + ' 元', hl: profAll >= 0, bad: profAll < 0 }
                ];
                interpret = '在当前分配组合下，预期加权结算 ROI = ' + fmtRatio(revAll / bud) + '，扣除总预算后预期净贡献利润 ' + fmtMoney(profAll, 0) + ' 元。';
                advice = '可点击下方「保存为方案 A / B / C」调整占比做并排压力测试；实际投放务必分批验证边际递减。';
            }
        } else if (id === 't13') {
            var tR = pv(vals, 'targetRev'), bR = pv(vals, 'beforeRev'), aR = pv(vals, 'afterRev'),
                bC = pv(vals, 'beforeCost'), aC = pv(vals, 'afterCost'),
                bS = pv(vals, 'beforeSet'), aS = pv(vals, 'afterSet'),
                bP = pv(vals, 'beforeProfit'), aP = pv(vals, 'afterProfit');
            if (tR <= 0 || bC <= 0 || aC <= 0) errors.push('目标值与调整前后营销投入均须 > 0。');
            if (!errors.length) {
                var ach = aR / tR * 100, dR = aR - bR, rB = bR / bC, rA = aR / aC;
                metrics.push({ label: '目标达成率', val: ach.toFixed(1) + '%', hl: true, bad: ach < 90 });
                metrics.push({ label: '调整前后成交变化', val: (dR >= 0 ? '+' : '') + fmtMoney(dR, 0) + ' 元', hl: false, bad: dR < 0 });
                metrics.push({ label: 'ROI 变化 (前→后)', val: rB.toFixed(2) + ' → ' + rA.toFixed(2), hl: true, bad: rA < rB });
                if (bS !== null && aS !== null) metrics.push({ label: '护栏：结算率变化', val: bS.toFixed(1) + '% → ' + aS.toFixed(1) + '%', hl: false, bad: aS < bS - 1 });
                if (bP !== null && aP !== null) metrics.push({ label: '护栏：净利润增量', val: (aP - bP >= 0 ? '+' : '') + fmtMoney(aP - bP, 0) + ' 元', hl: aP >= bP, bad: aP < bP });
                var passGuard = (aP === null || bP === null || aP >= bP) && (aS === null || bS === null || aS >= bS - 1);
                interpret = '本次调整目标达成率 ' + ach.toFixed(1) + '%，ROI 从 ' + rB.toFixed(2) + ' 变动为 ' + rA.toFixed(2) + '。' + (passGuard ? '护栏指标表现稳定。' : '注意：护栏指标（利润或结算率）出现回落风险！');
                advice = (ach >= 100 && passGuard) ? '复盘结论：【有效动作】可固化为标准策略并沉淀至团队经验库。' : (!passGuard ? '复盘结论：【警惕副作用】虽冲高部分指标但伤害护栏，建议回退或二次调参。' : '复盘结论：【局部改善】未达预期目标，请回查是否观察窗口未满或另有并发干扰因素。');
            }
        }

        return { ready: errors.length === 0, missing: [], errors: errors, metrics: metrics, interpret: interpret, advice: advice };
    }

    function renderHome(el) {
        var cat = OS.toolsCatalog;
        if (!el || !cat) return;

        function draw() {
            var q = (listFilter.query || '').trim().toLowerCase();
            var filtered = cat.tools.filter(function (t) {
                if (listFilter.cat !== 'all' && t.categoryId !== listFilter.cat) return false;
                if (q) {
                    var hay = (t.code + ' ' + t.name + ' ' + t.problem + ' ' + t.scene + ' ' + cat.getCategoryName(t.categoryId)).toLowerCase();
                    if (hay.indexOf(q) === -1) return false;
                }
                return true;
            });

            var chips = '<button type="button" data-tcat="all" class="chip-btn' + (listFilter.cat === 'all' ? ' active' : '') + ' px-3 py-1.5 rounded-lg text-xs font-semibold">全部工具 (' + cat.tools.length + ')</button>' +
                cat.categories.map(function (c) {
                    var cnt = cat.tools.filter(function (x) { return x.categoryId === c.id; }).length;
                    return '<button type="button" data-tcat="' + c.id + '" class="chip-btn' + (listFilter.cat === c.id ? ' active' : '') + ' px-3 py-1.5 rounded-lg text-xs font-semibold">' + esc(c.name) + ' (' + cnt + ')</button>';
                }).join('');

            var cards = filtered.map(function (t) {
                return (
                    '<div class="course-card p-5 flex flex-col justify-between gap-3 hover:border-slate-400 transition">' +
                        '<div class="space-y-2">' +
                            '<div class="flex items-center justify-between gap-2">' +
                                '<span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-[10px] font-bold font-mono">' + esc(t.code) + '</span>' +
                                '<span class="stage-label">' + esc(cat.getCategoryName(t.categoryId)) + '</span>' +
                            '</div>' +
                            '<a href="#/tools/' + esc(t.id) + '" class="block text-base font-extrabold text-slate-900 hover:text-indigo-700">' + esc(t.name) + '</a>' +
                            '<p class="text-xs text-slate-600 leading-relaxed">' + esc(t.problem) + '</p>' +
                        '</div>' +
                        '<div class="flex items-center justify-between pt-2 border-t border-stone-100">' +
                            '<span class="text-[10px] text-stone-400">' + t.fields.length + ' 项输入 · 支持多方案对比</span>' +
                            '<a href="#/tools/' + esc(t.id) + '" class="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold">进入工具 →</a>' +
                        '</div>' +
                    '</div>'
                );
            }).join('');

            el.innerHTML =
                '<div class="space-y-6">' +
                    '<header class="rounded-3xl bg-slate-900 text-white p-6 sm:p-7 space-y-3 print-dark-reset">' +
                        '<span class="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold">一级板块 02 · 营销工具库</span>' +
                        '<h1 class="text-2xl sm:text-3xl font-extrabold">独立计算、诊断、模拟与决策辅助工具库</h1>' +
                        '<p class="text-xs sm:text-sm text-slate-300 leading-relaxed">覆盖 8 大工具分类、13 个独立可操作工具。所有工具默认空值待输入（绝不以虚构默认数据冒充真实经营结果），支持一键载入教学模拟数据及保存方案 A/B/C 并排对比。</p>' +
                        '<div class="pt-1 no-print"><a href="#/kb/overview" class="text-xs text-amber-300 font-semibold hover:underline">← 返回营销知识库（查看底层原理与口径）</a></div>' +
                    '</header>' +
                    '<div class="course-card p-4 space-y-3 no-print">' +
                        '<input type="search" id="toolSearchInput" value="' + esc(listFilter.query) + '" placeholder="搜索工具名称、解决的问题或分类，例如 保本、退货、新客、LTV、预算…" class="calc-input">' +
                        '<div class="flex flex-wrap gap-1.5">' + chips + '</div>' +
                    '</div>' +
                    '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">' + (cards || '<div class="col-span-full py-10 text-center text-stone-400 text-sm">未找到匹配工具，请调整关键词或分类。</div>') + '</div>' +
                '</div>';

            var sInp = el.querySelector('#toolSearchInput');
            if (sInp) {
                sInp.addEventListener('input', function () {
                    listFilter.query = sInp.value;
                    draw();
                    var ref = el.querySelector('#toolSearchInput');
                    if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
                });
            }
            el.querySelectorAll('[data-tcat]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    listFilter.cat = btn.getAttribute('data-tcat');
                    draw();
                });
            });
        }
        draw();
    }

    function renderToolPage(el, toolId) {
        var cat = OS.toolsCatalog;
        var tool = cat.findById(toolId);
        if (!tool) { renderHome(el); return; }

        if (!toolValues[tool.id]) toolValues[tool.id] = {};
        if (!savedPlans[tool.id]) savedPlans[tool.id] = {};

        function updateResults() {
            var vals = toolValues[tool.id];
            var res = computeTool(tool, vals);
            var outBox = el.querySelector('#toolResultBox');
            var cmpBox = el.querySelector('#toolCompareBox');
            if (!outBox) return;

            var demoBanner = toolIsDemo[tool.id]
                ? '<div class="p-2.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[11px] font-semibold">当前为教学演示【模拟数据】，实际经营决策请点击“清空”并替换为真实数据。</div>'
                : '';

            if (res.missing && res.missing.length) {
                outBox.innerHTML =
                    '<div class="tool-missing-box rounded-xl p-4 space-y-2 text-xs leading-relaxed">' +
                        '<div class="font-extrabold text-amber-300">数据待输入 / 缺失提醒</div>' +
                        '<p>为避免以虚构数据冒充真实经营结果，本工具默认保持空白。请输入以下必填字段后自动计算：</p>' +
                        '<ul class="list-disc pl-5 space-y-0.5">' + res.missing.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' +
                        '<div class="text-[11px] opacity-90 pt-1">提示：若仅想熟悉计算逻辑，可点击左上方「载入教学演示值（模拟数据）」。</div>' +
                    '</div>';
            } else if (res.errors && res.errors.length) {
                outBox.innerHTML =
                    demoBanner +
                    '<div class="p-4 rounded-xl bg-rose-500/25 border border-rose-400/50 text-rose-100 text-xs space-y-1">' +
                        '<div class="font-extrabold">输入校验拦截（请核对口径）</div>' +
                        res.errors.map(function (e) { return '<div>• ' + esc(e) + '</div>'; }).join('') +
                    '</div>';
            } else {
                var grid = res.metrics.map(function (m) {
                    var cls = m.bad ? 'text-rose-300' : (m.hl ? 'text-amber-300 text-base' : 'text-white');
                    return (
                        '<div class="p-2.5 rounded-xl bg-white/5 border border-white/10">' +
                            '<div class="text-[10px] text-slate-300">' + esc(m.label) + '</div>' +
                            '<div class="font-mono font-extrabold mt-0.5 ' + cls + '">' + esc(m.val) + '</div>' +
                        '</div>'
                    );
                }).join('');
                outBox.innerHTML =
                    demoBanner +
                    '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + grid + '</div>' +
                    '<div class="p-3.5 rounded-xl bg-white/10 text-xs leading-relaxed"><strong class="text-sky-300">结果解释：</strong>' + esc(res.interpret) + '</div>' +
                    '<div class="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-xs text-emerald-100 leading-relaxed"><strong class="text-emerald-300">决策建议：</strong>' + esc(res.advice) + '</div>';
            }

            if (cmpBox) {
                var slots = ['A', 'B', 'C'].filter(function (s) { return !!savedPlans[tool.id][s]; });
                if (!slots.length) {
                    cmpBox.innerHTML = '<div class="text-xs text-stone-400">完成计算后，可点击上方「保存为方案 A / B / C」进行多方案并排对比。</div>';
                } else {
                    var firstM = savedPlans[tool.id][slots[0]].metrics;
                    var headCols = slots.map(function (s) { return '<th>方案 ' + s + (savedPlans[tool.id][s].isDemo ? ' (模拟)' : '') + '</th>'; }).join('');
                    var bodyRows = firstM.map(function (fm, idx) {
                        var cells = slots.map(function (s) {
                            var pm = savedPlans[tool.id][s].metrics[idx];
                            return '<td class="font-mono font-semibold text-slate-900">' + esc(pm ? pm.val : '--') + '</td>';
                        }).join('');
                        return '<tr><td class="font-semibold text-slate-700">' + esc(fm.label) + '</td>' + cells + '</tr>';
                    }).join('');
                    cmpBox.innerHTML =
                        '<div class="overflow-x-auto"><table class="w-full text-left border-collapse compare-table">' +
                            '<thead><tr><th>输出指标</th>' + headCols + '</tr></thead>' +
                            '<tbody class="bg-white">' + bodyRows + '</tbody>' +
                        '</table></div>';
                }
            }
        }

        var fieldsHtml = tool.fields.map(function (f) {
            var val = toolValues[tool.id][f.k] !== undefined ? toolValues[tool.id][f.k] : '';
            return (
                '<div>' +
                    '<label class="block text-xs font-medium text-slate-700 mb-1">' +
                        esc(f.label) + ' <span class="text-stone-400">(' + esc(f.unit) + ')</span>' +
                        (f.req ? ' <span class="text-rose-600">*</span>' : '') +
                    '</label>' +
                    '<input data-tk="' + esc(f.k) + '" type="number" step="' + esc(f.step || 'any') + '" value="' + esc(val) + '" placeholder="待输入真实数据" class="calc-input">' +
                '</div>'
            );
        }).join('');

        var kbLinks = (tool.relatedKb || []).map(function (lk) {
            return '<a href="' + esc(lk.hash) + '" class="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-semibold transition">' + esc(lk.label) + ' →</a>';
        }).join('');

        el.innerHTML =
            '<div class="space-y-5">' +
                '<div class="flex flex-wrap items-center justify-between gap-2 no-print">' +
                    '<a href="#/tools" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-200 hover:border-slate-400 text-xs font-semibold text-slate-700">← 返回工具库总览</a>' +
                    '<span class="stage-label">' + esc(cat.getCategoryName(tool.categoryId)) + '</span>' +
                '</div>' +

                '<header class="course-card p-5 sm:p-6 space-y-2.5">' +
                    '<div class="flex flex-wrap items-center gap-2">' +
                        '<span class="px-2 py-0.5 rounded bg-slate-900 text-amber-300 text-xs font-bold font-mono">' + esc(tool.code) + '</span>' +
                        '<h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">' + esc(tool.name) + '</h1>' +
                    '</div>' +
                    '<p class="text-xs sm:text-sm text-slate-700"><strong>解决的问题：</strong>' + esc(tool.problem) + '</p>' +
                    '<p class="text-xs text-stone-600"><strong>适用场景：</strong>' + esc(tool.scene) + '</p>' +
                '</header>' +

                '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
                    '<section class="lg:col-span-5 course-card p-5 space-y-4">' +
                        '<div class="flex flex-wrap items-center justify-between gap-2">' +
                            '<h2 class="text-sm font-extrabold text-slate-900">输入真实经营数据</h2>' +
                            '<div class="flex gap-1.5 no-print">' +
                                '<button type="button" id="btnLoadDemo" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold cursor-pointer">载入教学演示值</button>' +
                                '<button type="button" id="btnClearTool" class="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 text-[11px] font-semibold cursor-pointer">清空</button>' +
                            '</div>' +
                        '</div>' +
                        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + fieldsHtml + '</div>' +
                        '<div class="text-[11px] text-stone-500 pt-1">标注 <span class="text-rose-600">*</span> 为核心必填字段。' + esc(tool.inputDesc) + '</div>' +
                    '</section>' +

                    '<section class="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 space-y-4 print-dark-reset">' +
                        '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">' +
                            '<h2 class="text-sm font-extrabold">实时计算结果、解释与决策建议</h2>' +
                            '<div class="flex gap-1.5 no-print">' +
                                '<button type="button" data-save="A" class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] font-bold cursor-pointer">存为方案A</button>' +
                                '<button type="button" data-save="B" class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] font-bold cursor-pointer">存为方案B</button>' +
                                '<button type="button" data-save="C" class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] font-bold cursor-pointer">存为方案C</button>' +
                            '</div>' +
                        '</div>' +
                        '<div id="toolResultBox" class="space-y-3"></div>' +
                    '</section>' +
                '</div>' +

                '<section class="course-card p-5 space-y-3">' +
                    '<div class="flex flex-wrap items-center justify-between gap-2">' +
                        '<h2 class="text-sm font-extrabold text-slate-900">多方案并排对比（方案 A / B / C）</h2>' +
                        '<button type="button" id="btnClearPlans" class="text-[11px] text-stone-500 hover:text-rose-700 cursor-pointer no-print">清空已存方案</button>' +
                    '</div>' +
                    '<div id="toolCompareBox"></div>' +
                '</section>' +

                '<details class="course-card quiz-disclosure p-5" open>' +
                    '<summary class="flex items-center justify-between text-sm font-extrabold text-slate-900">' +
                        '<span>计算公式、计算逻辑与使用限制</span><span class="disclosure-arrow text-stone-400">▸</span>' +
                    '</summary>' +
                    '<div class="mt-3 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">' +
                        '<div class="formula-block px-3.5 py-2.5 text-xs whitespace-pre-line">' + esc(tool.formula) + '</div>' +
                        '<p><strong>计算逻辑：</strong>' + esc(tool.logic) + '</p>' +
                        '<p><strong>输出结果说明：</strong>' + esc(tool.outputDesc) + '</p>' +
                        '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><strong>使用限制与防误用说明：</strong>' + esc(tool.limits) + '</div>' +
                    '</div>' +
                '</details>' +

                '<section class="course-card p-5 space-y-2.5">' +
                    '<div class="text-xs font-bold text-slate-900">反向关联 · 营销知识库原理与指标档案</div>' +
                    '<div class="flex flex-wrap gap-2">' + kbLinks + '</div>' +
                '</section>' +
            '</div>';

        el.querySelectorAll('[data-tk]').forEach(function (inp) {
            inp.addEventListener('input', function () {
                toolValues[tool.id][inp.getAttribute('data-tk')] = inp.value;
                toolIsDemo[tool.id] = false;
                updateResults();
            });
        });
        el.querySelector('#btnLoadDemo').addEventListener('click', function () {
            toolValues[tool.id] = {};
            Object.keys(tool.demo).forEach(function (k) {
                toolValues[tool.id][k] = String(tool.demo[k]);
                var inp = el.querySelector('[data-tk="' + k + '"]');
                if (inp) inp.value = String(tool.demo[k]);
            });
            toolIsDemo[tool.id] = true;
            updateResults();
            OS.utils.toast('已载入教学演示值（模拟数据）');
        });
        el.querySelector('#btnClearTool').addEventListener('click', function () {
            toolValues[tool.id] = {};
            toolIsDemo[tool.id] = false;
            el.querySelectorAll('[data-tk]').forEach(function (inp) { inp.value = ''; });
            updateResults();
        });
        el.querySelectorAll('[data-save]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var slot = btn.getAttribute('data-save');
                var res = computeTool(tool, toolValues[tool.id]);
                if (!res.ready || !res.metrics.length) {
                    OS.utils.toast('请先完成必填数据输入后再保存方案');
                    return;
                }
                savedPlans[tool.id][slot] = { metrics: res.metrics, isDemo: !!toolIsDemo[tool.id] };
                updateResults();
                OS.utils.toast('已保存为方案 ' + slot);
            });
        });
        el.querySelector('#btnClearPlans').addEventListener('click', function () {
            savedPlans[tool.id] = {};
            updateResults();
        });

        updateResults();
    }

    OS.components.toolEngine = {
        renderHome: renderHome,
        renderToolPage: renderToolPage
    };
})();
