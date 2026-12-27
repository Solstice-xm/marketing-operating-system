/* =====================================================================
   指标知识库 Part 1：双重目录 · A/B/C/D/E 五类分层 · 缩写词典 · 板块 01～06
   严格遵循：76 个平台截图原始指标原名一字不改；13 字段 + 9 口径要素 100% 实质填充
   ===================================================================== */
(function () {
    'use strict';

    var sourceClasses = {
        A: { code: 'A', label: 'A类 · 平台直供且口径已核实', short: 'A 平台已核实', desc: '后台直接提供，统计对象与基础计数含义明确，可直接引用。', cls: 'badge-cls-A' },
        B: { code: 'B', label: 'B类 · 平台原始数据推导', short: 'B 原始可推导', desc: '仅用当前截图已提供的 76 项原始指标，在同窗口同口径下即可直接计算。', cls: 'badge-cls-B' },
        C: { code: 'C', label: 'C类 · 经营账本计算', short: 'C 账本可核算', desc: '需结合商家内部商品成本、平台费率、达人佣金与履约退货账本计算。', cls: 'badge-cls-C' },
        D: { code: 'D', label: 'D类 · 需要额外数据才能计算', short: 'D 需额外数据', desc: '当前后台截图未提供所需底层字段，已明确列出数据缺口与合规获取方式。', cls: 'badge-cls-D' },
        E: { code: 'E', label: 'E类 · 官方细则未公开（已建个人理解推断）', short: 'E 个人理解推断', desc: '后台公开文档暂未逐字锁定全部细则；已基于指标名称、同板块字段与业务逻辑建立 9 字段「个人理解」合理推断，并强制标注不确定性与核实方式。', cls: 'badge-cls-E' }
    };

    /* 五级定义可信度标记 */
    var credibilityLevels = {
        official_verified: { code: 'official_verified', label: '官方已核实', desc: '有可靠官方帮助文档、产品手册或标准后台定义支持。', cls: 'cred-badge cred-official' },
        math_confirmed: { code: 'math_confirmed', label: '数学关系已确认', desc: '公式由明确的已知指标数学关系推导确认。', cls: 'cred-badge cred-math' },
        business_model: { code: 'business_model', label: '经营模型', desc: '为了分析经营与盈亏问题而建立的计算模型，非后台原始定义。', cls: 'cred-badge cred-model' },
        personal_inference: { code: 'personal_inference', label: '个人理解', desc: '个人理解 / 基于现有指标体系推断，非平台官方定义，尚待验证。', cls: 'cred-badge cred-inference' },
        undetermined: { code: 'undetermined', label: '暂无法判断', desc: '现有信息不足以形成合理推断，暂不做猜测。', cls: 'cred-badge cred-unknown' }
    };

    /* 四类公式属性标记 */
    var formulaTypes = {
        official: { code: 'official', label: '平台官方公式', desc: '有可靠官方资料或后台直供基础计数依据。', cls: 'ftype-badge ftype-official' },
        math_derived: { code: 'math_derived', label: '数学推导公式', desc: '由已知指标之间的数学关系严格推导得出。', cls: 'ftype-badge ftype-math' },
        business_analytic: { code: 'business_analytic', label: '经营分析公式', desc: '为了分析经营决策问题建立的计算模型，非后台原始计算公式。', cls: 'ftype-badge ftype-business' },
        inferred: { code: 'inferred', label: '推测公式', desc: '根据指标名称、同板块字段与业务逻辑推断，尚未验证。', cls: 'ftype-badge ftype-inferred' }
    };

    /* E类未核实指标 9 字段「个人理解」结构化档案 */
    var inferenceFieldDefs = [
        { key: 'officialDef', label: '1. 官方定义' },
        { key: 'personalUnderstanding', label: '2. 个人理解' },
        { key: 'inferenceBasis', label: '3. 推断依据' },
        { key: 'possibleCaliber', label: '4. 可能的统计口径' },
        { key: 'possibleFormula', label: '5. 可能的计算逻辑' },
        { key: 'businessAnalysisValue', label: '6. 经营分析价值' },
        { key: 'linkedMetricsNote', label: '7. 关联指标' },
        { key: 'uncertainties', label: '8. 不确定性' },
        { key: 'verificationMethod', label: '9. 核实方式' }
    ];

    var archiveFieldDefs = [
        { key: 'name', label: '1. 指标名称' },
        { key: 'dualCategory', label: '2. 指标分类（双目录）' },
        { key: 'definition', label: '3. 指标定义' },
        { key: 'caliber', label: '4. 统计口径总述' },
        { key: 'baseFormula', label: '5. 基础公式' },
        { key: 'variables', label: '6. 公式变量及单位' },
        { key: 'extendedFormula', label: '7. 扩展公式' },
        { key: 'platformPurpose', label: '8. 平台设置目的' },
        { key: 'businessValue', label: '9. 经营价值' },
        { key: 'relatedMetrics', label: '10. 关联指标' },
        { key: 'anomalySignals', label: '11. 异常表现' },
        { key: 'analysisMethod', label: '12. 分析方法' },
        { key: 'actionDirection', label: '13. 解决方向' }
    ];

    var caliberFieldDefs = [
        { key: 'numerator', label: '分子' },
        { key: 'denominator', label: '分母' },
        { key: 'timeWindow', label: '时间周期' },
        { key: 'statObject', label: '统计对象' },
        { key: 'amountCaliber', label: '金额口径' },
        { key: 'deductRefund', label: '是否扣除退款' },
        { key: 'includeCouponSubsidy', label: '是否含优惠券与平台补贴' },
        { key: 'applicableCondition', label: '适用条件' },
        { key: 'dataSource', label: '数据来源 / 缺口 / 待核实资料' }
    ];

    /* 第一套目录：严格对照 6 张原始平台截图（三大组 → 七个二级分组 → 精确 76 项） */
    var rawCatalogTree = [
        {
            groupId: 'raw_cost',
            groupName: '支出与成本',
            subgroups: [
                {
                    subId: 'raw_cost_main',
                    subName: '支出与成本',
                    metricIds: [
                        'cost_composite', 'cost_spend', 'cost_1h_mer', 'cost_24h_mer',
                        'cost_1h_net', 'cost_24h_net', 'cost_pay_order',
                        'cost_7d_settle', 'cost_14d_settle', 'cost_30d_settle', 'cost_90d_settle'
                    ]
                }
            ]
        },
        {
            groupId: 'raw_tx_return',
            groupName: '成交与回报',
            subgroups: [
                {
                    subId: 'raw_1h',
                    subName: '1小时净成交口径',
                    metricIds: [
                        'roi_1h_mer', 'roi_1h_net', 'tx_1h_amt', 'tx_1h_orders',
                        'tx_1h_user_pay', 'ref_1h_orders', 'ref_1h_amt', 'ref_1h_rate',
                        'set_1h_gmv_rate', 'set_1h_order_rate', 'tx_1h_coupon', 'tx_1h_subsidy'
                    ]
                },
                {
                    subId: 'raw_24h',
                    subName: '24小时净成交口径',
                    metricIds: [
                        'roi_24h_mer', 'tx_24h_amt', 'tx_24h_orders', 'tx_24h_user_pay',
                        'ref_24h_orders', 'ref_24h_amt', 'ref_24h_rate',
                        'set_24h_gmv_rate', 'set_24h_order_rate', 'tx_24h_coupon', 'tx_24h_subsidy'
                    ]
                },
                {
                    subId: 'raw_pay',
                    subName: '支付口径',
                    metricIds: [
                        'tx_pay_orders', 'tx_pay_amt', 'tx_user_pay', 'tx_coupon', 'tx_subsidy',
                        'tx_presale_est', 'roi_pay', 'tx_presale_orders', 'tx_presale_amt'
                    ]
                },
                {
                    subId: 'raw_settle',
                    subName: '结算口径',
                    metricIds: [
                        'set_7d_roi', 'set_7d_amt', 'set_7d_orders', 'set_7d_gmv_rate', 'set_7d_order_rate',
                        'set_14d_roi', 'set_14d_amt', 'set_14d_orders', 'set_14d_gmv_rate', 'set_14d_order_rate',
                        'set_30d_roi', 'set_30d_amt', 'set_30d_orders', 'set_30d_gmv_rate', 'set_30d_order_rate',
                        'set_90d_roi', 'set_90d_amt', 'set_90d_orders', 'set_90d_gmv_rate', 'set_90d_order_rate'
                    ]
                }
            ]
        },
        {
            groupId: 'raw_crowd',
            groupName: '人群效果（不含今日）',
            subgroups: [
                {
                    subId: 'raw_newold',
                    subName: '拉新复购',
                    metricIds: ['user_new_orders', 'user_new_amt', 'user_new_ltv30', 'user_old_orders', 'user_old_amt']
                },
                {
                    subId: 'raw_member',
                    subName: '会员数据',
                    metricIds: [
                        'mem_new_orders', 'mem_old_orders', 'mem_all_orders', 'nonmem_orders',
                        'mem_all_amt', 'mem_new_amt', 'mem_old_amt', 'nonmem_amt'
                    ]
                }
            ]
        }
    ];

    var modLabelMap = {
        traffic: '01. 流量获取',
        engagement: '02. 用户触达与兴趣',
        conversion: '03. 购买决策与转化',
        transaction: '04. 成交与交易',
        cost: '05. 支出与成本',
        return_profit: '06. 回报与利润',
        refund_settlement: '07. 退款与结算',
        user_ltv: '08. 用户与长期价值'
    };

    function detectAbbrNote(name) {
        var notes = [];
        var s = String(name || '');
        if (/ROAS/.test(s)) notes.push('ROAS（广告支出回报率）');
        else if (/ROI/.test(s)) notes.push('ROI（投入产出比）');
        if (/GMV/.test(s)) notes.push('GMV（商品交易总额）');
        if (/CPM/.test(s)) notes.push('CPM（千次展现成本）');
        if (/CPC/.test(s)) notes.push('CPC（单次点击成本）');
        if (/CPA/.test(s)) notes.push('CPA（单次成交成本）');
        if (/CTR/.test(s)) notes.push('CTR（点击率）');
        if (/CVR/.test(s)) notes.push('CVR（转化率）');
        if (/AOV/.test(s)) notes.push('AOV（客单价）');
        if (/CAC/.test(s)) notes.push('CAC（获客成本）');
        if (/LTV/.test(s)) notes.push('LTV（用户生命周期价值）');
        if (/\bUV\b/.test(s)) notes.push('UV（独立访客数）');
        return notes.join(' · ');
    }

    function defaultCredibility(cls) {
        if (cls === 'A') return 'official_verified';
        if (cls === 'B') return 'math_confirmed';
        if (cls === 'E') return 'personal_inference';
        return 'business_model';
    }

    function defaultFormulaType(cls) {
        if (cls === 'A') return 'official';
        if (cls === 'B') return 'math_derived';
        if (cls === 'E') return 'inferred';
        return 'business_analytic';
    }

    function buildMetric(c) {
        var isSS = c.sourceOrigin === 'screenshot';
        var rawPath = c.rawPath || (isSS ? c.rawGroup : '非截图范围（扩展/经营分析指标）');
        var analysisLabel = modLabelMap[c.panelId] || c.panelId;
        var cred = c.cred || defaultCredibility(c.cls);
        var ftype = c.ftype || defaultFormulaType(c.cls);
        return {
            id: c.id,
            name: c.name,
            abbrNote: c.abbrNote !== undefined ? c.abbrNote : (isSS ? detectAbbrNote(c.name) : ''),
            panelId: c.panelId,
            category: analysisLabel,
            rawPath: rawPath,
            dualCategory: '平台原始目录：' + rawPath + ' ｜ 经营分析模块：' + analysisLabel,
            sourceOrigin: c.sourceOrigin || (isSS ? 'screenshot' : 'extended'),
            checkedInScreenshot: !!c.checked,
            sourceClass: c.cls, // 'A' | 'B' | 'C' | 'D' | 'E'
            credibility: cred,
            formulaType: ftype,
            officialVerifyNote: c.verifyNote || '',
            inferenceProfile: c.infer || null,
            relatedToolId: c.tool || 't01',
            definition: c.def,
            caliber: c.cal,
            baseFormula: c.f1,
            variables: c.vars,
            extendedFormula: c.f2,
            platformPurpose: c.purpose,
            businessValue: c.value,
            relatedMetrics: c.rel || [],
            anomalySignals: c.anom,
            analysisMethod: c.method,
            actionDirection: c.act,
            caliberDetail: {
                numerator: c.num,
                denominator: c.den,
                timeWindow: c.win,
                statObject: c.obj,
                amountCaliber: c.amt,
                deductRefund: c.ref,
                includeCouponSubsidy: c.cpn,
                applicableCondition: c.cond,
                dataSource: c.src
            }
        };
    }

    var abbreviations = [
        { abbr: 'CPM', display: 'CPM（千次展现成本）', en: 'Cost Per Mille', category: '流量与成本', meaning: '每获得 1,000 次展现（曝光）所花费的投放成本。', formulaHint: '投放消耗 ÷ (展现量 ÷ 1,000)' },
        { abbr: 'CPC', display: 'CPC（单次点击成本）', en: 'Cost Per Click', category: '流量与成本', meaning: '每获得 1 次点击所花费的投放成本。', formulaHint: '投放消耗 ÷ 点击量 = CPM ÷ (1,000 × CTR)' },
        { abbr: 'CPA', display: 'CPA（单次成交/转化成本）', en: 'Cost Per Action', category: '流量与成本', meaning: '每获得 1 笔成交订单（或目标转化）所花费的成本。', formulaHint: '投放消耗 ÷ 成交订单数' },
        { abbr: 'CTR', display: 'CTR（点击率）', en: 'Click-Through Rate', category: '流量与转化', meaning: '点击次数占展现（曝光）次数的百分比，衡量入口吸引力。', formulaHint: '点击量 ÷ 展现量 × 100%' },
        { abbr: 'CVR', display: 'CVR（转化率）', en: 'Conversion Rate', category: '流量与转化', meaning: '完成购买/转化的用户（或订单）占访问/点击的百分比。', formulaHint: '成交人数 ÷ 对应统计口径访客数 × 100%' },
        { abbr: 'UV', display: 'UV（独立访客数）', en: 'Unique Visitor', category: '流量与转化', meaning: '统计周期内去重后的访问用户人数（1 人多次访问仅计 1）。', formulaHint: '平台去重统计（勿与点击次数混淆）' },
        { abbr: 'PV', display: 'PV（页面浏览量）', en: 'Page View', category: '流量与转化', meaning: '页面或内容被查看的总次数（不去重）。', formulaHint: '平台累计浏览计数' },
        { abbr: 'GMV', display: 'GMV（商品交易总额）', en: 'Gross Merchandise Volume', category: '成交与回报', meaning: '一定周期内成交的商品总金额（注意区分支付口径与结算口径）。', formulaHint: '成交订单数 × AOV（客单价）' },
        { abbr: 'AOV', display: 'AOV（客单价）', en: 'Average Order Value', category: '成交与回报', meaning: '平均每笔成交订单（或每位成交用户）的金额。', formulaHint: '成交金额 ÷ 成交订单数（或成交人数）' },
        { abbr: 'ROI', display: 'ROI（投入产出比）', en: 'Return on Investment', category: '成交与回报', meaning: '花 1 元营销投入换回多少元成交额（需区分支付、净成交与结算口径）。', formulaHint: '归因成交（或结算）金额 ÷ 营销投入金额' },
        { abbr: 'ROAS', display: 'ROAS（广告支出回报率）', en: 'Return on Ad Spend', category: '成交与回报', meaning: '广告归因成交收入 ÷ 广告消耗，国内后台常简称为支付/结算 ROI。', formulaHint: '广告归因成交额 ÷ 广告消耗' },
        { abbr: 'MER', display: 'MER（全口径综合投入产出比）', en: 'Marketing Efficiency Ratio', category: '成交与回报', meaning: '真实结算 GMV 除以全部营销总支出（投流 + 达人佣金 + 商家券补）。', formulaHint: '真实结算 GMV ÷ 全口径营销总支出' },
        { abbr: 'ACOS', display: 'ACOS（广告费比）', en: 'Advertising Cost of Sale', category: '成交与回报', meaning: '营销投入占对应销售额的百分比，即 ROI（投入产出比）的倒数。', formulaHint: '营销投入 ÷ 销售额 × 100% = 1 ÷ ROI' },
        { abbr: 'CAC', display: 'CAC（获客成本）', en: 'Customer Acquisition Cost', category: '用户与价值', meaning: '获取 1 名新成交客户所花费的平均营销成本。', formulaHint: '新客归因营销投入 ÷ 新增成交客户人数' },
        { abbr: 'LTV', display: 'LTV（用户生命周期价值）', en: 'Lifetime Value', category: '用户与价值', meaning: '单个用户在生命周期内累计创造的价值（区分收入与贡献毛利口径）。', formulaHint: '周期累计贡献毛利 − 复购触达费用' },
        { abbr: 'LTV30', display: 'LTV30（新客30日长周期价值）', en: '30-Day Lifetime Value', category: '用户与价值', meaning: '新客首次成交后 30 日内的累计价值（平台是否含预估需核实）。', formulaHint: '首单价值 + 30日内复购累计价值' },
        { abbr: 'K30', display: 'K30（30日复购放大倍数）', en: '30-Day Multiplier', category: '用户与价值', meaning: '新客 30 日长周期价值 ÷ 新客首单成交额的放大倍数。', formulaHint: '新客30日价值 ÷ 新客首单支付额' },
        { abbr: 'GPM', display: 'GPM（千次展现成交额）', en: 'GMV Per Mille', category: '效率与放量', meaning: '每 1,000 次展现带来的成交金额。', formulaHint: 'CTR × CVR × AOV × 1,000' },
        { abbr: 'Gross GPM', display: 'Gross GPM（千次展现支付成交额）', en: 'Gross GMV Per Mille', category: '效率与放量', meaning: '每 1,000 次展现带来的支付成交额（未扣退款）。', formulaHint: 'CTR × CVR × AOV × 1,000' },
        { abbr: 'Net GPM', display: 'Net GPM（千次展现净结算成交额）', en: 'Net GMV Per Mille', category: '效率与放量', meaning: '每 1,000 次展现带来的净结算成交额（已扣退款）。', formulaHint: 'Gross GPM × 结算率' },
        { abbr: 'COGS', display: 'COGS（商品拿货成本）', en: 'Cost of Goods Sold', category: '账本与经营', meaning: '商品本身的采购、生产或直接供货成本。', formulaHint: '不含广告费、运费与平台佣金' },
        { abbr: 'SKU', display: 'SKU（单品规格）', en: 'Stock Keeping Unit', category: '账本与经营', meaning: '具体到颜色、尺码、口味或包装规格的最小单品单元。', formulaHint: '例：体验装与正装属于不同 SKU' },
        { abbr: 'KPI', display: 'KPI（关键绩效指标）', en: 'Key Performance Indicator', category: '账本与经营', meaning: '衡量经营阶段目标是否达成的核心考核指标。', formulaHint: '随经营阶段在规模/利润/留存间切换' },
        { abbr: 'R²', display: 'R²（拟合优度）', en: 'R-Squared', category: '统计与符号', meaning: '衡量回归直线对多期真实数据贴合程度的指标（0～1，越近 1 越稳定）。', formulaHint: '多期回归时判断外部噪点是否过大' },
        { abbr: 'Δ / pct', display: 'Δ（边际变化量）/ pct（百分点）', en: 'Delta / Percentage Point', category: '统计与符号', meaning: 'Δ 为本期减基期的变化量；pct 为两个百分比直接相减的差值。', formulaHint: '例：40% 降到 35% 为 −5 pct' }
    ];

    /* 板块 01～06 完整指标档案（共 62 条：01=6, 02=5, 03=5, 04=20, 05=12, 06=14） */
    var metricsPart1 = [
        /* ====== 01. 流量获取（6 条 D 类：需额外前端流量报表） ====== */
        buildMetric({
            id: 'ext_impressions', name: '曝光量', panelId: 'traffic', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '广告、短视频、直播间或商品卡在统计周期内被展示给用户的总次数（不去重）。',
            cal: '计数型流量起点指标；同一用户重复看到多次会累加计次，必须与去重触达人数区分。',
            f1: '平台直接计数（总展示次数）', vars: '展现次数（次）；1 人看 3 次计为 3 次曝光。',
            f2: '点击量 = 曝光量 × CTR（点击率）；整体消耗 = (曝光量 ÷ 1,000) × CPM（千次展现成本）。',
            purpose: '衡量渠道与投放体系为生意分配了多大的初始流量池，是评估市场空间与竞价拿量能力的第一道关口。',
            value: '用于区分“流量池变小导致的成交下滑”与“转化效率下降导致的成交下滑”，避免在曝光受阻时错改内容或详情页。',
            rel: ['ext_clicks', 'ext_ctr', 'ext_cpm', 'cost_spend'],
            anom: '【上升】预算加码、内容起量或大盘流量高峰；【下降】出价竞争力不足、计划审核受限、预算耗尽或市场需求转淡；【波动】竞价时段竞争激烈或新素材探索期流量分发不稳定。',
            method: '先对照自身历史同周期基线确认是否真实下跌，再同步检查 CPM（千次展现成本）、预算消耗进度、计划状态与 CTR（点击率）是否稳定。',
            act: '若曝光降而 CTR 稳，优先检查出价竞争力、预算上限、定向覆盖与多渠道拓展；若曝光升而转化降，先检查流量人群纯度。',
            num: '展示总次数（次）', den: '无（基础计数）', win: '小时 / 日 / 7日 / 30日', obj: '广告或内容展示事件', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '须与对应点击量处于同一统计时间与渠道口径', src: '数据缺口：当前 6 张截图未含前端流量报表。获取方式：从千川/广告前端基础报表或商品流量分析导出「曝光/展现量」。'
        }),
        buildMetric({
            id: 'ext_clicks', name: '点击量', panelId: 'traffic', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '用户在统计周期内点击广告、内容组件、直播间入口或商品卡的总次数。',
            cal: '计数型行为指标；同一用户多次点击可能重复计次，需明确是「内容点击」还是「商品点击」。',
            f1: '平台直接计数（总点击次数）', vars: '点击次数（次）；需标注具体点击位置口径。',
            f2: '点击量 = 曝光量 × CTR（点击率）；整体消耗 = 点击量 × CPC（单次点击成本）。',
            purpose: '记录从“被动看到”到“主动产生兴趣点击”的用户规模，是连接流量获取与承接转化的桥梁。',
            value: '用于拆解成交波动：快速分辨流量规模不足究竟是没人看到（曝光少）还是看了不想点（点击少）。',
            rel: ['ext_impressions', 'ext_ctr', 'ext_cpc', 'ext_uv'],
            anom: '【上升】曝光扩大或素材吸引力提升；【下降】曝光收缩、封面/前 3 秒钩子疲劳或定向偏离；【波动】热点话题或促销节点引发短暂点击脉冲。',
            method: '将点击量拆解为「曝光量 × CTR（点击率）」，定位主要变化来源，并检查点击后的 UV（独立访客数）与 CVR（支付转化率）是否同步。',
            act: '曝光稳而点击降时，重点迭代封面、标题与前段卖点表达；点击升而成交不升时，检查是否误导点击导致流量泛化。',
            num: '点击总次数（次）', den: '无（基础计数）', win: '小时 / 日 / 7日 / 30日', obj: '点击事件（非去重人数）', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '分子与曝光量须取自同一计划或渠道层级', src: '数据缺口：当前截图未提供。获取方式：广告投放前端报表导出「点击数/商品点击数」。'
        }),
        buildMetric({
            id: 'ext_ctr', name: 'CTR（点击率）', panelId: 'traffic', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '点击次数占展现（曝光）次数的百分比，衡量前端内容、主图或广告创意的吸引效率。',
            cal: '比例型效率指标；分子（点击）与分母（曝光）必须严格保持同口径（次数对次数，或人数对人数）。',
            f1: 'CTR（点击率）= 点击量 ÷ 曝光量 × 100%', vars: '点击量（次）、曝光量（次）；结果单位为百分比（%）。',
            f2: '点击量 = 曝光量 × CTR；成交金额 = 曝光量 × CTR × 点击后转化率 × AOV（客单价）；CPC = CPM ÷ (1,000 × CTR)。',
            purpose: '帮助经营者在不花额外预算前提下衡量“每展示 100 次能拉进多少次兴趣点击”，是筛选内容与主图的核心标尺。',
            value: '直接决定流量获取成本 CPC（单次点击成本）；CTR 偏低会抬高获客成本，但虚高 CTR 若吸来泛流量同样会拖垮后端转化。',
            rel: ['ext_impressions', 'ext_clicks', 'ext_cpc', 'ext_cvr'],
            anom: '【上升】创意钩子更匹配人群痛点，但需警惕标题党拉低后续 CVR；【下降】素材审美疲劳、人群跑偏、竞品视觉更强或淡季需求减弱；【波动】曝光样本过小（如几百次）导致的随机起伏。',
            method: '严禁看到 CTR 下降就武断责怪剪辑素材；须先检查样本量是否充足、人群标签是否偏移、CPM（千次展现成本）与同期 CVR（支付转化率）是否联动变化。',
            act: '真疲劳则迭代开头钩子与核心痛点场景；人群偏移则校准定向与前段筛人话术；竞品压制则强化差异化视觉与利益点。',
            num: '点击量（次）', den: '曝光量（次）', win: '小时 / 日 / 7日', obj: '点击事件 / 展示事件', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '曝光量须足够大以降低小样本噪声；分子分母口径一致', src: '数据缺口：当前截图未提供。获取方式：广告投放前端报表导出或按点击量÷曝光量自行计算。'
        }),
        buildMetric({
            id: 'ext_uv', name: 'UV（独立访客数）', panelId: 'traffic', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '统计周期内去重后访问店铺、直播间或商品详情页的独立用户人数。',
            cal: '去重人数指标；同一用户在统计周期内多次访问仅计为 1 个 UV，因此跨日 UV 不可简单相加。',
            f1: '去重访问用户人数（平台按设备/账号去重统计）', vars: '独立访客数（人）；注意与 PV（页面浏览量）及点击次数区分。',
            f2: 'CVR（支付转化率）= 成交人数 ÷ UV；访客价值 = 成交金额 ÷ UV（UV 价值）。',
            purpose: '还原真正到访的“独立潜在客户规模”，消除同一用户反复点击或刷新造成的流量虚胖。',
            value: '是计算店铺/页面转化率、加购率与 UV 价值的正确分母，便于跨渠道公平比较承接效率。',
            rel: ['ext_clicks', 'ext_cvr', 'ext_cart', 'ext_buyers'],
            anom: '【上升】有效触达人群扩大或自然搜索增长；【下降】渠道流量下滑或重复触达占比升高；【波动】点击量升但 UV 不升，说明多为老访客反复进入。',
            method: '对比点击量与 UV 的比值，识别流量新度与重复度；再按自然流、付费流、搜索流拆分 UV 结构。',
            act: '点击高而 UV 低说明触达集中在窄人群，需拓展新人群包或新种草渠道；UV 高而成交低则重点优化承接页与价格竞争力。',
            num: '去重访问用户数（人）', den: '无（基础去重计数）', win: '日 / 7日 / 30日（跨周期不可直接相加）', obj: '独立用户（人）', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '作为转化率分母时须与分子处于相同周期与页面范围', src: '数据缺口：当前截图未提供。获取方式：店铺/商品后台流量分析面板导出访客数。'
        }),
        buildMetric({
            id: 'ext_cpm', name: 'CPM（千次展现成本）', panelId: 'traffic', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '展现即曝光；广告投放中每获得 1,000 次展现（曝光）所需支付的费用。',
            cal: '市场竞价成本指标；反映当前目标人群在竞价池中的拥挤程度与出价水位。',
            f1: 'CPM（千次展现成本）= 投放消耗 ÷ (曝光量 ÷ 1,000)', vars: '投放消耗（元）、曝光量（次）；结果单位为元/千次展现。',
            f2: 'CPC（单次点击成本）= CPM ÷ (1,000 × CTR)；放量及格线需满足 Net GPM（千次展现净结算成交额）≥ CPM × 目标结算 ROI。',
            purpose: '将广告花销统一折算到“每千次展示”的标准化竞价价格，便于横向比较不同渠道、人群与节点的流量贵贱。',
            value: '帮助判断成本上涨究竟源自外部竞价变贵（CPM 飙升）还是自身内容转化效率变差（CTR/CVR 下滑）。',
            rel: ['ext_impressions', 'cost_spend', 'ext_cpc', 'ext_ctr'],
            anom: '【上升】大促抢量、目标人群竞价拥挤、出价激进或人群过窄；【下降】流量淡季、人群放宽（需警惕泛化）或内容质量分提升；【波动】早晚高峰与活动切换导致实时波动。',
            method: '将 CPM 与 CTR、CVR、Net GPM 并排对比：高 CPM 但高转化的精准人群未必比低 CPM 泛流量更贵。',
            act: 'CPM 异常飙升时可测试错峰投放、拓宽相关场景人群、优化内容互动以提升竞争力，或避开无效高价竞拍。',
            num: '投放消耗（元）', den: '曝光量 ÷ 1,000（千次）', win: '小时 / 日 / 7日', obj: '广告展示竞价单元', amt: '广告现金消耗口径', ref: '不扣退款（消耗发生即计费）', cpn: '不含商品券补', cond: '曝光量 > 0 且消耗与曝光来自同一账户/计划', src: '数据缺口：当前截图未提供曝光量。获取方式：广告投放前端报表导出「千次展现费用（CPM）」及曝光量。'
        }),
        buildMetric({
            id: 'ext_cpc', name: 'CPC（单次点击成本）', panelId: 'traffic', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '获得每一次用户点击所支付的平均广告投放费用。',
            cal: '流量进店成本指标；同时受竞价水位（CPM）和自身创意吸引效率（CTR）双重驱动。',
            f1: 'CPC（单次点击成本）= 投放消耗 ÷ 点击量', vars: '投放消耗（元）、点击量（次）；结果单位为元/次点击。',
            f2: 'CPC = CPM（千次展现成本）÷ [1,000 × CTR（点击率）]；单均成本 = CPC ÷ 点击后支付转化率。',
            purpose: '衡量“每拉来一次主动点击到底花了多少钱”，把竞价贵贱与素材好坏合成一个直观进店单价。',
            value: '直接决定拉新流量成本上限：当单笔毛利空间固定时，CPC 超过“点击后转化率 × 单笔贡献利润上限”就会亏损。',
            rel: ['ext_cpm', 'ext_ctr', 'ext_clicks', 'cost_pay_order'],
            anom: '【上升】CPM 上涨或 CTR 下滑（或两者同时发生）；【下降】流量单价回落或创意点击率提升（仍需核验后端 CVR）；【波动】小样本点击波动较大。',
            method: '先用「CPM ÷ (1,000 × CTR)」拆解 CPC 变贵的主因：看是外部竞价推高还是内部创意失效。',
            act: 'CPM 主导上升则调人群/时段/渠道结构；CTR 主导下降则优化创意钩子；若 CPC 便宜但无转化，立刻排查低质泛点击。',
            num: '投放消耗（元）', den: '点击量（次）', win: '小时 / 日 / 7日', obj: '点击事件', amt: '广告现金消耗口径', ref: '不扣退款', cpn: '不含券补', cond: '点击量 > 0 且分母与消耗口径一致', src: '数据缺口：当前截图未提供点击量。获取方式：广告投放前端报表导出「平均点击单价（CPC）」及点击量。'
        }),

        /* ====== 02. 用户触达与兴趣（5 条 D 类） ====== */
        buildMetric({
            id: 'ext_play_rate', name: '3秒播放率 / 完播率', panelId: 'engagement', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '短视频播放达到 3 秒或完整播完的次数占总播放次数的百分比，衡量内容留人能力。',
            cal: '内容前段与整体节奏指标；3秒播放率反映开头钩子，完播率反映叙事密度与时长匹配度。',
            f1: '播放达标率 = 达到指定时长播放次数 ÷ 总播放次数 × 100%', vars: '达标播放次数（次）、总播放次数（次）；单位为百分比（%）。',
            f2: '结合商品点击率串联评估：有效看播量 = 曝光量 × 3秒播放率 × 完播率。',
            purpose: '帮助内容运营定位视频究竟是在“开头 3 秒滑走”还是“中后段拖沓流失”。',
            value: '用于指导短视频批量迭代：保住高留人结构，只针对流失断层节点做单变量改版。',
            rel: ['ext_dwell', 'ext_engage_rate', 'ext_prod_ctr', 'ext_ctr'],
            anom: '【上升】节奏紧凑或话题吸睛，需确认是否吸引目标买家；【下降】前 3 秒无信息量、画面模糊、同质化严重；【波动】不同视频时长不可直接混比完播率。',
            method: '按同长度视频分组与自身历史基线对比，再结合评论区反馈与商品点击率判断“留住的是不是精准人”。',
            act: '3秒播放率低改开头画面与痛点句；完播低删冗余铺垫、前置证据与场景；高完播低商品点击则强化产品引入与行动引导。',
            num: '达到 3秒（或完播）播放次数（次）', den: '总播放次数（次）', win: '日 / 7日', obj: '视频播放事件', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '仅在相同时长区间内横向对比完播率', src: '数据缺口：当前截图未提供。获取方式：素材中心/内容后台导出视频播放漏斗数据。'
        }),
        buildMetric({
            id: 'ext_dwell', name: '平均停留时长', panelId: 'engagement', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '用户在视频、直播间或商品详情页的平均有效停留时间。',
            cal: '兴趣深度指标；易受极少数长时间挂机用户拉高均值，有条件时结合中位数或停留分布观察。',
            f1: '平均停留时长 = 总停留时长 ÷ 有效进入次数（或人数）', vars: '总停留时长（秒）、进入次数/人数（次或人）；单位为秒/次。',
            f2: '高停留若伴随高商品点击与加购，代表深度信任建立；高停留低转化则可能是价格/顾虑卡点。',
            purpose: '衡量承接场（直播间/详情页/内容）对用户注意力的保持能力。',
            value: '帮助耐消品、服务类与高客单产品判断用户是否在认真理解产品价值。',
            rel: ['ext_play_rate', 'ext_engage_rate', 'ext_prod_ctr', 'ext_cvr'],
            anom: '【上升】讲解扎实、信息有用，或因规则复杂用户反复查看；【下降】承接内容与前端宣传脱节、主播状态弱或页面加载卡顿；【波动】流量来源切换（搜素 vs 推荐）会自然改变停留水位。',
            method: '将平均停留时长按渠道与场次拆开，同步检查互动率、商品点击率与转化率。',
            act: '停留短查开场承接一致性与页面首屏信息；停留长不下单查价格锚点、参数疑问与售后保障表达。',
            num: '总停留时长（秒）', den: '有效进入次数或人数', win: '单场 / 日 / 7日', obj: '进入内容或页面用户', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '需区分推荐流冷启人群与主动搜索精准人群', src: '数据缺口：当前截图未提供。获取方式：直播间复盘台、内容分析或商品页面数据导出。'
        }),
        buildMetric({
            id: 'ext_engage_rate', name: '互动率（点赞/评论/分享/关注）', panelId: 'engagement', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '用户发生点赞、评论、分享、收藏或关注等主动互动占曝光或观看的比例。',
            cal: '情绪共鸣与信任反馈指标；可按总互动或细分动作（尤其评论区提问、收藏分享）单独分析。',
            f1: '互动率 = 互动行为次数 ÷ 对应曝光或观看量 × 100%', vars: '互动次数（次）、曝光或观看量（次）；单位为百分比（%）。',
            f2: '高意向互动比 = (评论咨询 + 收藏 + 分享) ÷ 总互动次数，比纯点赞更贴近成交意向。',
            purpose: '记录内容是否激发用户主动表达需求、提出疑虑或产生传播意愿。',
            value: '评论区与高频提问直接暴露用户未满足的决策顾虑，是优化卖点与详情页 FAQ 的一手金矿。',
            rel: ['ext_play_rate', 'ext_dwell', 'ext_prod_ctr'],
            anom: '【上升】击中痛点/争议话题或引导互动有效；【下降】内容平淡缺乏共鸣或泛人群误投；【波动】负面舆情或争议评论可能异常推高评论量。',
            method: '定量看互动率变化，定性必须人工抽检高频评论与私信问题，区分“求链接”与“质疑吐槽”。',
            act: '把评论区高频顾虑前置写入下一批素材、直播话术与详情页首屏；警惕纯粹博眼球的无效争议互动。',
            num: '点赞/评论/分享/关注等互动次数', den: '对应曝光或观看次数', win: '日 / 7日', obj: '内容互动事件', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '区分正向咨询互动与负向争议互动', src: '数据缺口：当前截图未提供。获取方式：内容后台/直播复盘台导出互动明细与评论文本。'
        }),
        buildMetric({
            id: 'ext_prod_ctr', name: '商品点击率', panelId: 'engagement', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '进入内容、直播间或搜索结果页的用户中，点击商品链接或购物袋的比例。',
            cal: '核心种草转交易桥梁指标；衡量“看内容”向“看商品”迈出关键一步的效率。',
            f1: '商品点击率 = 商品点击量 ÷ 对应内容曝光或进入量 × 100%', vars: '商品点击次数（或人数）、内容曝光或进入次数（或人数）；单位为百分比（%）。',
            f2: '全链路转化率 ≈ 商品点击率 × 点击后支付转化率。',
            purpose: '隔离“内容好看但没人点商品”与“点了商品但没人买”两类完全不同的问题。',
            value: '直接决定直播间讲解节奏、挂车位置、短视频卖点收口与商品主图吸引力的优化优先级。',
            rel: ['ext_ctr', 'ext_cart', 'ext_cvr', 'ext_dwell'],
            anom: '【上升】产品痛点衔接顺畅、价格/利益点明确；【下降】泛娱乐内容吸错人、挂车提示弱或选品与受众不匹配；【波动】主播上下架节奏与讲解频次变化。',
            method: '结合观看停留与商品点击后转化率一起看：内容完播高但商品点击低，说明“故事和货脱节”。',
            act: '强化“痛点→产品解决→行动引导”过渡，优化主图核心卖点与规格标签，必要时调整排品顺序。',
            num: '商品链接点击次数（或人数）', den: '内容曝光或进入次数（或人数）', win: '单场 / 日 / 7日', obj: '商品入口点击行为', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '明确分子分母同为次数或同为去重人数', src: '数据缺口：当前截图未提供。获取方式：直播商品分析、短视频带货数据或货架流量报表。'
        }),
        buildMetric({
            id: 'ext_reach_users', name: '有效触达人群数', panelId: 'engagement', sourceOrigin: 'extended', cls: 'D', tool: 't05',
            def: '在统计周期内被广告或内容有效触达（如达成基础停留、播放或互动）的去重用户规模。',
            cal: '人群资产扩展指标；跨天/跨计划须去重后统计，避免重复计算同一拨老熟人。',
            f1: '平台按去重规则统计的有效触达独立用户数', vars: '有效触达用户数（人）；单位为人。',
            f2: '人均触达频次 = 总曝光量 ÷ 触达人数（用于判断人群是否被反复过度轰炸）。',
            purpose: '帮助中长决策周期产品（耐消/服务）衡量蓄水覆盖广度，避免只看当日即时成交。',
            value: '用于监控人群天花板：当消耗增长但有效触达人数不涨、人均频次激增时，提示已触及存量重复触达瓶颈。',
            rel: ['ext_impressions', 'ext_uv', 'user_new_amt'],
            anom: '【上升】成功破圈触达新人群包；【下降】流量收窄或频次过高导致触达枯竭；【波动】人群包调整或大盘节点变化。',
            method: '计算「总曝光 ÷ 有效触达人数」监测频次变化，并观察后续搜索量与新客支付金额是否滞后跟涨。',
            act: '人均频次过高且新客停滞时，切换新场景内容、拓展关联兴趣人群或更换种草渠道破圈。',
            num: '去重有效触达用户数（人）', den: '无（去重人数计数）', win: '7日 / 14日 / 30日', obj: '独立用户（人）', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '须明确“有效触达”的判定阈值（如播放≥3秒或互动）', src: '数据缺口：当前截图未提供。获取方式：品牌人群资产平台或广告受众分析报告。'
        }),

        /* ====== 03. 购买决策与转化（5 条 D 类） ====== */
        buildMetric({
            id: 'ext_cart', name: '加购人数 / 加购率', panelId: 'conversion', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '将商品加入购物车的去重人数，及其占对应统计口径访客数（UV）的比例。',
            cal: '中段购买意向指标；对耐消品、多规格组合购与大促蓄水具有极高前瞻指示价值。',
            f1: '加购率 = 加购人数 ÷ 对应统计口径访客数（UV）× 100%', vars: '加购人数（人）、访客数 UV（人）；单位为百分比（%）。',
            f2: '加购转支付率 = 由加购完成支付的人数 ÷ 加购人数。',
            purpose: '在用户最终付款之前捕捉“已有明确兴趣但在等待决策/比价/凑单”的潜在订单池。',
            value: '区分“根本没兴趣（加购低）”与“有兴趣但在临门一脚被劝退（加购高、下单支付低）”。',
            rel: ['ext_uv', 'ext_order_cvr', 'ext_cvr', 'ext_prod_ctr'],
            anom: '【上升】商品吸引力增强或大促前用户加购囤货；【下降】详情页价值传递弱、价格超预期或断码缺货；【波动】活动预告期间加购激增但即时支付偏低属正常等待。',
            method: '对比加购率与下单支付转化率的剪刀差，并检查断码、满减门槛、运费提示与竞品同期报价。',
            act: '加购低改详情页卖点、评价信任与规格选择；加购高不付款查凑单门槛、价保承诺、配送时效与客服跟进。',
            num: '去重加购人数（人）', den: '对应统计口径 UV（人）', win: '日 / 7日 / 30日', obj: '独立用户（人）', amt: '非金额指标', ref: '不适用', cpn: '不适用', cond: '分子分母须取自同一商品/店铺与时间窗口', src: '数据缺口：当前截图未提供。获取方式：店铺后台商品转化漏斗导出加购数据。'
        }),
        buildMetric({
            id: 'ext_order_cvr', name: '下单人数 / 下单转化率', panelId: 'conversion', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '点击提交订单的去重人数（含未支付订单），及其占访客数（UV）的比例。',
            cal: '下单提交环节指标；必须与最终完成付款的「成交人数 / 支付转化率」严格区分。',
            f1: '下单转化率 = 下单人数 ÷ 对应访客数（UV）× 100%', vars: '提交下单人数（人）、访客数 UV（人）；单位为百分比（%）。',
            f2: '下单未支付流失率 = 1 − (成交人数 ÷ 下单人数)。',
            purpose: '识别结算页、券码使用、运费与支付方式等“最后一厘米”的交易摩擦。',
            value: '防止运营误把提交未付款订单当成成交；若下单高而支付低，往往是优惠未生效或支付故障导致。',
            rel: ['ext_cart', 'ext_cvr', 'ext_buyers', 'tx_pay_orders'],
            anom: '【上升】决策顾虑解除、促销门槛清晰；【下降】价格阻力或页面表达弱；【波动】下单激增但未支付占比同步飙升，需立刻排查结算故障。',
            method: '核对下单人数与成交人数差额，亲自实操下单路径检查券码叠加、运费、地址与支付环节。',
            act: '修复异常高运费提示、无效券码与库存锁定问题；对下单未付人群设置合规客服提醒。',
            num: '去重提交下单人数（人）', den: '对应统计口径 UV（人）', win: '日 / 7日', obj: '独立用户（人）', amt: '非金额指标', ref: '未扣未支付取消与退款', cpn: '涉及券码试算', cond: '须与支付口径分开统计，不可混作真实成交', src: '数据缺口：当前截图未提供。获取方式：店铺交易漏斗导出「下单人数」与「支付人数」。'
        }),
        buildMetric({
            id: 'ext_cvr', name: 'CVR（支付转化率）', panelId: 'conversion', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '统计周期内完成支付的成交人数占对应口径访客数（UV）的百分比，反映整体成交效率。',
            cal: '终局转化效率指标；严禁用「订单数 ÷ 点击次数」直接冒充「去重人数支付转化率」。',
            f1: 'CVR（支付转化率）= 成交人数 ÷ 对应统计口径 UV（独立访客数）× 100%', vars: '成交人数（人）、访客数 UV（人）；单位为百分比（%）。',
            f2: 'CVR = 加购率 × 加购转下单率 × 下单转支付率；UV 价值 = CVR × 人均成交额。',
            purpose: '将商品吸引力、价格竞争力、信任基建与承接体验凝聚为一个直观的“每 100 位访客成交几人”指标。',
            value: '直接撬动 ROI（投入产出比）与获客成本：CVR 翻倍意味着相同流量成本下可承受的单价与利润空间大幅提升。',
            rel: ['ext_uv', 'ext_buyers', 'ext_click_cvr', 'ext_ctr', 'tx_pay_amt'],
            anom: '【上升】人群精准、价格与信任表达到位或限时促销刺激（须警惕冲动退款）；【下降】流量泛化、页面承接断层、竞品破价或差评增加；【波动】小流量日随机起伏明显。',
            method: '严禁看到 CVR 下降就立刻改详情页或降价；先核查 CTR（点击率）是否虚高吸泛流量、新客占比是否变化、评价区是否新增差评及竞品同期动作。',
            act: '按断层定位：流量泛化修前端筛人；承接断层对齐素材与页面；信任不足补证据与评价；价格劣势优化规格组合。',
            num: '去重成交（支付）人数（人）', den: '对应统计口径 UV（人）', win: '日 / 7日 / 30日', obj: '独立用户（人）', amt: '非金额指标', ref: '支付口径未扣退款', cpn: '受券补实付价格影响', cond: '分子分母严格同渠道、同周期、同对象', src: '数据缺口：当前截图未提供 UV 与成交人数。获取方式：店铺后台商品/直播转化报表导出。'
        }),
        buildMetric({
            id: 'ext_click_cvr', name: '点击后支付转化率', panelId: 'conversion', sourceOrigin: 'extended', cls: 'D', cred: 'math_confirmed', ftype: 'math_derived', tool: 't05',
            def: '以广告或入口点击量（或点击人数）为分母衡量的支付转化效率，用于串联前端流量漏斗。',
            cal: '连乘恒等式专用口径；按「订单数 ÷ 点击量」还是「成交人数 ÷ 点击人数」计算须显式统一。',
            f1: '点击后支付转化率 = 成交订单数 ÷ 点击量 × 100%（订单口径）', vars: '成交订单数（笔）、点击量（次）；单位为百分比（%）。',
            f2: '成交金额 = 曝光量 × CTR（点击率）× 点击后支付转化率 × AOV（客单价）。',
            purpose: '在没有独立去重访客数时，让广告投放侧也能从点击端直接打通到成交订单与金额。',
            value: '用于投放侧快速计算 CPC（单次点击成本）上限：允许最大 CPC = 点击后转化率 × 单笔贡献利润上限。',
            rel: ['ext_ctr', 'ext_clicks', 'ext_aov', 'tx_pay_amt'],
            anom: '【上升】点击流量纯度提高或促销力度加大；【下降】创意误导点击、加载跳转异常或价格吸引力下降；【波动】长决策耐消品在当日窗口内会被严重低估。',
            method: '按「订单数/点击量」保持分子分母同口径；对长决策周期品类需拉长至 7/14 日归因窗口再评估。',
            act: '与 CTR 联动看：CTR 升而点击后转化降说明创意过度标题党，应优先纠偏素材承诺一致性。',
            num: '成交订单数（笔）', den: '点击量（次）', win: '日 / 7日 / 14日', obj: '点击到支付事件', amt: '非金额指标', ref: '支付口径未扣退款', cpn: '受券后价格影响', cond: '分子分母均为计数（笔÷次）或均为人数（人÷人）', src: '数据缺口：当前截图未提供点击量。获取方式：广告投放前端报表导出点击量，结合成交订单数计算。'
        }),
        buildMetric({
            id: 'ext_buyers', name: '成交人数（购买用户数）', panelId: 'conversion', sourceOrigin: 'extended', cls: 'D', tool: 't06',
            def: '统计周期内完成至少一笔支付的去重独立用户数（一人下多单仅计 1 人）。',
            cal: '核心用户规模指标；必须与「整体成交订单数」严格区分，后者一人多单会重复计数。',
            f1: '去重支付用户数（平台按账号/用户 ID 去重）', vars: '成交人数（人）；单位为人。',
            f2: '人均订单数 = 成交订单数 ÷ 成交人数；人均客单额（ARPU）= 成交金额 ÷ 成交人数。',
            purpose: '准确衡量真正被生意转化的客户群体规模，避免把“少量人重复凑单”误判为“获客面扩大”。',
            value: '是计算真实 CAC（获客成本）、去重人均客单价与队列复购率不可或缺的底层分母。',
            rel: ['tx_pay_orders', 'ext_uv', 'ext_cvr', 'ext_cac'],
            anom: '【上升】真实买单客户池扩容；【下降】流量或转化萎缩；【波动】订单数涨但成交人数不涨，说明同一批人下单更频繁（多为凑单/拆单/囤货）。',
            method: '同步比对「订单数 ÷ 成交人数」的变化趋势，识别增长来自新人数增加还是单人多单。',
            act: '人数不涨但单量涨时，核查是否因满减拆单或老客囤货；需要规模增长时重点拓展新客人群。',
            num: '去重支付用户数（人）', den: '无（去重人数计数）', win: '日 / 7日 / 30日（跨期不可相加）', obj: '独立购买用户（人）', amt: '非金额指标', ref: '支付口径未扣退款', cpn: '不适用', cond: '作为人均客单或 CAC 分母时须与分子同批次', src: '数据缺口：当前截图仅提供订单数，未提供去重成交人数。获取方式：店铺/人群后台订单用户去重导出。'
        }),

        /* ====== 04. 成交与交易（18 条截图原始 + 2 条 B 类衍生） ====== */
        buildMetric({
            id: 'tx_pay_orders', name: '整体成交订单数', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 整体成交订单数', cls: 'A', tool: 't04',
            def: '归因周期内完成支付的整体订单总数（未扣减后续退款订单）。',
            cal: '支付口径原始订单计数；注意一人下多单会计为多笔订单，且包含后续可能取消/退款的订单。',
            f1: '平台直接计数（归因窗口内完成支付的订单笔数）', vars: '成交订单数（笔）；单位为笔。',
            f2: '整体成交金额 = 整体成交订单数 × 支付口径订单均价；整体成交订单成本 = 整体消耗 ÷ 整体成交订单数。',
            purpose: '快速记录营销活动驱动的即时订单规模，作为成本摊销与后续各周期结算率（订单口径）的分母基准。',
            value: '用于观察交易量级变化、判断履约打包压力，并与 1小时/24小时/7/14/30/90 日订单结算数对比测算流失比例。',
            rel: ['tx_pay_amt', 'cost_pay_order', 'ext_aov', 'tx_1h_orders', 'set_7d_orders'],
            anom: '【上升】转化提升、低价入门规格放量或活动凑单；【下降】流量收缩、转化下滑或高客单占比升导致单量略降；【波动】直播间秒杀波峰或大促节点集中支付。',
            method: '务必与「整体成交金额」和「1小时/24小时/14日订单结算率」联合观察，识别单量增长是否伴随着高退款或低客单。',
            act: '单量降先查前端流量与转化链路；单量升但利润降则重点核查小规格亏损、低实付比与退款率飙升。',
            num: '归因支付成功订单笔数', den: '无（原始计数）', win: '选定归因时间范围', obj: '支付成功订单（笔）', amt: '非金额指标', ref: '否（未扣退款）', cpn: '含用券支付的订单', cond: '作为结算率分母时须严格对齐同一批下单日期', src: '平台原始截图直供（成交与回报 → 支付口径）。'
        }),
        buildMetric({
            id: 'tx_pay_amt', name: '整体成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 整体成交金额', cls: 'A', cred: 'official_verified', ftype: 'official', tool: 't04',
            verifyNote: '依据巨量千川官方成交金额构成说明（jinritemai.com）：整体成交金额汇总归因窗口内支付成功的订单总额，由「用户实际支付金额 + 智能优惠券金额 + 电商平台补贴金额」构成，并自动剔除下单 1 分钟内购物车拆单等异常取消订单；预售计入范围随账户预售口径设置而定。',
            def: '归因周期内完成支付的订单总金额（由用户实际支付金额、智能优惠券金额及电商平台补贴金额构成，未扣退款）。',
            cal: '支付口径官方核心规模指标，已自动剔除下单 1 分钟内异常取消单；不含后续退款扣减。',
            f1: '整体成交金额 = 用户实际支付金额 + 智能优惠券金额 + 电商平台补贴金额（预售口径依账户开关计入）', vars: '各项金额单位均为元。',
            f2: '整体支付 ROI = 整体成交金额 ÷ 整体消耗；用户实付金额占比 = 用户实际支付金额 ÷ 整体成交金额 × 100%。',
            purpose: '衡量营销活动在支付端撬动的总交易流水（账面 GMV 规模），是计算整体支付 ROI 的分子。',
            value: '用于观察短期销售体量，但绝不可直接当作真实营业收入或利润核算基础，必须经由券补剥离与退款结算校准。',
            rel: ['tx_user_pay', 'tx_coupon', 'tx_subsidy', 'roi_pay', 'tx_1h_amt'],
            anom: '【上升】单量增长、客单价提升或平台大额补贴拉动；【下降】流量/转化下降或促销退坡；【波动】预售定金与尾款日会出现脉冲跳变。',
            method: '同步对照「用户实际支付金额占比」与「14/30日 GMV 结算率」，剥离券补和退款两大水分后再评估真实增长。',
            act: '若增长主要由平台补贴或低结算率订单贡献，须提前做好补贴退坡后的价格与内容预案。',
            num: '归因支付成交总额（元）', den: '无（汇总金额）', win: '选定归因时间范围', obj: '支付成功订单', amt: '支付总额口径（用户实付+智能券+平台补贴）', ref: '否（未扣退款）', cpn: '包含智能优惠券与电商平台补贴金额', cond: '核算真实收入时不得直接替代结算金额', src: '平台原始截图直供（已升为 A类 · 官方已核实）：依据巨量千川成交金额构成官方说明确认。'
        }),
        buildMetric({
            id: 'tx_user_pay', name: '用户实际支付金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 用户实际支付金额', cls: 'A', tool: 't10',
            def: '成交订单中扣除各类优惠券、满减及平台补贴后，由消费者本人实际掏出支付的现金金额。',
            cal: '支付口径实付真金指标（未扣退款），最直接反映消费者真实的支付意愿与价格承受力。',
            f1: '平台直接汇总消费者实付资金金额', vars: '用户实际支付金额（元）。',
            f2: '用户实付金额占比 = 用户实际支付金额 ÷ 整体成交金额 × 100%；券补依赖度 = 1 − 用户实付金额占比。',
            purpose: '帮助商家穿透标价和补贴泡沫，看清消费者真正为商品买了多少单。',
            value: '监控商品“自然价格竞争力”的核心标尺；实付比持续下滑说明交易正越来越依赖发券与补贴硬撬。',
            rel: ['tx_pay_amt', 'tx_coupon', 'tx_subsidy', 'ext_user_pay_ratio'],
            anom: '【上升】用户对正价认可度高或补贴退坡；【下降】券补加码、破价促销或低价规格占比上升；【波动】平台大促发券日会明显走低。',
            method: '将用户实际支付金额与整体成交金额并列观察，计算「用户实付金额占比」趋势变化。',
            act: '当实付比异常偏低时，检查商家自掏券比例是否吞噬毛利，避免形成用户对低券价的长期脱敏依赖。',
            num: '消费者实际支付金额汇总（元）', den: '无（汇总金额）', win: '选定归因时间范围', obj: '支付成功订单', amt: '消费者现金实付口径', ref: '否（未扣退款）', cpn: '不含抵扣的优惠券与补贴部分', cond: '须与整体成交金额在同一归因周期对比', src: '平台原始截图直供（成交与回报 → 支付口径）。'
        }),
        buildMetric({
            id: 'tx_coupon', name: '智能优惠券金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 智能优惠券金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't10',
            infer: {
                officialDef: '暂未找到逐字锁定出资分摊与退单扣减细则的公开官方定义。',
                personalUnderstanding: '个人理解：平台算法在投放过程中自动匹配发放并被核销的“智能优惠券”抵扣面额汇总，是整体成交金额与用户实付金额之间的重要差额项。',
                inferenceBasis: '同板块并列出现「整体成交金额」「用户实际支付金额」「智能优惠券金额」「电商平台补贴金额」四项，符合“总成交 = 用户实付 + 智能券 + 平台补贴”的账面拆解结构。',
                possibleCaliber: '统计归因窗口内支付成功订单所核销的智能优惠券抵扣面额（元），支付口径下尚未扣除后续退款。',
                possibleFormula: '[推测公式] 智能优惠券金额 = ∑ 归因支付订单的智能优惠券抵扣额；并满足：智能优惠券金额 ≈ 整体成交金额 − 用户实际支付金额 − 电商平台补贴金额（待后台校验）。',
                businessAnalysisValue: '用于剥离“发券撬动成交”的水分规模，评估自然价格转化力，并在商家承担出资时防漏算隐性营销成本。',
                linkedMetricsNote: '需与「整体成交金额」「用户实际支付金额」「电商平台补贴金额」「智能优惠券1小时/24小时内净成交金额」及「综合成本」联合核对。',
                uncertainties: '① 券资金究竟由商家全额承担、平台全额补贴还是按活动比例共担，随计划配置而异；② 订单部分退款时智能券金额如何分摊扣回需以账单为准。',
                verificationMethod: '在抖店资金账单与千川后台各导出同 1 天订单明细，核对智能券核销额是否等于本字段，并查明每笔券的出资方科目（商家营销费用 vs 平台补贴）。'
            },
            def: '支付订单中通过平台智能优惠券机制抵扣的金额部分。',
            cal: '券补构成指标；关键在于出资方（商家全出、平台全出或按比例分摊）直接决定商家是否真扣利润。',
            f1: '平台直接汇总智能优惠券抵扣金额（出资归属与加总边界待核实）', vars: '智能优惠券金额（元）。',
            f2: '智能券占总成交比 = 智能优惠券金额 ÷ 整体成交金额 × 100%。',
            purpose: '剥离“优惠券撬动成交”的水分规模，让商家区分自然价格成交与券促成交。',
            value: '用于核算真实营销成本：若出资归商家，必须计入全口径营销支出，防止表观 ROI 虚高掩盖亏钱。',
            rel: ['tx_pay_amt', 'tx_user_pay', 'tx_subsidy'],
            anom: '【上升】系统加码发券促单或大促券池放大；【下降】券策略收紧或预算耗尽；【波动】不同人群触达的智能券面额差异大。',
            method: '对照账单核实每笔订单智能优惠券的真实出资方，再与整体成交金额及实付比交叉比对。',
            act: '确认属商家出资且亏损时立刻收敛发券门槛；切勿把券补拉动的短暂高转化误当成自然产品力提升。',
            num: '智能优惠券抵扣金额（元）', den: '无（汇总金额）', win: '选定归因时间范围', obj: '用券支付订单', amt: '券面抵扣口径', ref: '否（未扣退款）', cpn: '专项统计智能优惠券', cond: '核算利润前必须明确商家/平台分摊比例', src: '平台原始截图直供。E类待核实：须查抖店/千川账单规则，确认智能优惠券出资归属及结算扣减方式。'
        }),
        buildMetric({
            id: 'tx_subsidy', name: '电商平台补贴金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 电商平台补贴金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't10',
            infer: {
                officialDef: '暂未找到逐字锁定所有活动场景退单回算规则的公开官方定义。',
                personalUnderstanding: '个人理解：由电商平台出资提供给消费者的平台立减、满减或百亿补贴等金额汇总，它计入账面成交额，但不属于消费者自掏腰包的现金。',
                inferenceBasis: '指标命名明确标注“电商平台补贴”，且与「用户实际支付金额」「智能优惠券金额」并列位于支付口径面板，共同构成整体成交金额。',
                possibleCaliber: '统计归因支付订单中所享受的平台侧补贴面额汇总（元），未扣退款。',
                possibleFormula: '[推测公式] 电商平台补贴金额 = ∑ 归因支付订单的平台出资补贴金额；核对式：电商平台补贴占比 = 电商平台补贴金额 ÷ 整体成交金额 × 100%。',
                businessAnalysisValue: '识别成交高转化中有多少靠平台短期输血支撑，提前预警“补贴退坡后原价转化断崖”的风险。',
                linkedMetricsNote: '需与「整体成交金额」「用户实际支付金额」「智能优惠券金额」「电商平台补贴1小时/24小时内净成交金额」联看。',
                uncertainties: '① 个别混合活动是否存在商家共担补贴比例；② 退货或部分退款时，平台补贴在商家结算账单中的追回与入账时点差异。',
                verificationMethod: '抽取 1 笔含平台补贴的已结算订单，在抖店「订单详情-结算明细」中核对平台补贴入账与售后追回规则。'
            },
            def: '支付订单中由电商平台侧提供的立减或补贴金额部分。',
            cal: '补贴构成指标；通常平台出资部分会回款结算给商家，但不代表商家可以长期稳定依赖该低价红利。',
            f1: '平台直接汇总电商平台补贴金额（最终结算计入细则待核实）', vars: '电商平台补贴金额（元）。',
            f2: '平台补贴占比 = 电商平台补贴金额 ÷ 整体成交金额 × 100%。',
            purpose: '将平台短期输血金额从用户实付金额中单独拆出，避免误判真实市场定价接受度。',
            value: '用于预警“补贴退坡风险”：一旦补贴取消，前台售价陡升会瞬间拉低转化率并诱发比价退款。',
            rel: ['tx_pay_amt', 'tx_user_pay', 'tx_coupon'],
            anom: '【上升】入选平台百亿补贴/节点活动或系统加码；【下降】活动期结束或补贴资格变动；【波动】按商品与时段动态调整。',
            method: '单独剥离平台补贴金额，评估在“无平台补贴恢复原价”情况下单品 CVR（转化率）是否还能跑赢保本线。',
            act: '趁补贴期积累评价、信任与复购基数，同时准备补贴撤出后的组合装或价值型卖点承接方案。',
            num: '电商平台补贴金额（元）', den: '无（汇总金额）', win: '选定归因时间范围', obj: '含平台补贴的支付订单', amt: '补贴面额口径', ref: '否（未扣退款）', cpn: '专项统计平台补贴', cond: '不可将平台补贴当作可长期复制的自然低价优势', src: '平台原始截图直供。E类待核实：须查阅平台补贴结算协议，确认补贴在退单/部分退时如何追回与入账。'
        }),
        buildMetric({
            id: 'tx_presale_est', name: '整体未完结预售订单预估金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 整体未完结预售订单预估金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't04',
            infer: {
                officialDef: '暂未找到逐字公开尾款折算系数与是否并入总成交额的官方细则。',
                personalUnderstanding: '个人理解：处于“已付定金、尚未支付尾款”状态的预售订单，由平台预计最终可能完成的成交总金额。',
                inferenceBasis: '指标位于支付口径且带“未完结”“预估”双重限定词，同组配对存在「整体预售订单数」与「整体预售订单金额」。',
                possibleCaliber: '统计归因窗口内尚未完结的定金预售订单之预计最终交易总额（元），属于前瞻估算而非已落袋现金收入。',
                possibleFormula: '[推测公式] 可能性A：∑（已付定金 + 待付尾款全额面值）；可能性B：∑（已付定金 + 待付尾款 × 平台历史尾款支付率预估）。',
                businessAnalysisValue: '大促预售蓄水期辅助判断潜在尾款池规模、提前安排排产与备货，但绝不能直接当已实现 GMV 扩大亏损投放。',
                linkedMetricsNote: '需与「整体预售订单数」「整体预售订单金额」「整体成交金额」及实际历史尾款支付率联动判读。',
                uncertainties: '① 未付尾款是按 100% 面额计入还是按历史转化率打折预估；② 在当前账户开关下，该预估金额是否已同步加总进「整体成交金额」。',
                verificationMethod: '找 1 个仅发生 1 笔预售定金单的时段，对照后台「整体预售订单金额」「未完结预售预估金额」与订单商品全款/定金金额即可立刻判定。'
            },
            def: '尚未完成尾款支付与完结流程的预售订单，由平台预计最终可能产生的成交总金额。',
            cal: '前瞻预估指标（非已实现现金收入）；消费者未付尾款前存在较大取消不确定性。',
            f1: '平台内部预估逻辑计算（尾款折算规则与是否并入整体成交金额待核实）', vars: '预估金额（元）。',
            f2: '结合整体预售订单数估算平均每笔未完结预售单预计金额 = 未完结预估金额 ÷ 对应未完结预售单数。',
            purpose: '在大促蓄水预售期提供对后续尾款体量的早期参考，辅助备货与排期决策。',
            value: '帮助商家提前预估仓配与现金流压力，但绝不能把它直接当成已经落袋的销售业绩来扩大投放亏损。',
            rel: ['tx_presale_orders', 'tx_presale_amt', 'tx_pay_amt'],
            anom: '【上升】预售期蓄水强劲；【下降】尾款逐步支付完结或预售活动结束；【波动】节点期定金与尾款切换阶段波动剧烈。',
            method: '将预售预估金额与历史同期“实际尾款支付率”对照折算，保守评估真实可能成交规模。',
            act: '备货与预算决策务必预留尾款流失缓冲，尾款支付期前做好触达提醒降低弃单率。',
            num: '未完结预售预计金额（元）', den: '无（预估汇总）', win: '选定归因时间范围', obj: '未完结预售订单', amt: '平台预估口径（非已实现收入）', ref: '未完结阶段尚未结算', cpn: '待核实尾款券补预估方式', cond: '仅作前瞻参考，不可用于利润结账', src: '平台原始截图直供。E类待核实：须查千川官方说明，确认预估金额是否包含未付尾款及是否与整体成交金额叠加。'
        }),
        buildMetric({
            id: 'tx_presale_orders', name: '整体预售订单数', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 整体预售订单数', cls: 'A', tool: 't04',
            def: '归因周期内产生的预售订单总数。',
            cal: '预售专项计数指标，用于在现货与预售混卖时单独剥离延迟履约订单。',
            f1: '平台直接计数（归因窗口内预售订单笔数）', vars: '预售订单数（笔）。',
            f2: '预售订单占比 = 整体预售订单数 ÷ 整体成交订单数 × 100%。',
            purpose: '区分现货即时发货订单与长周期预售订单，防止履约延迟干扰 7 日/14 日结算率判断。',
            value: '用于预警仓配与退款周期拉长风险：预售占比高时，短期结算率偏低不一定代表产品退款率高。',
            rel: ['tx_presale_amt', 'tx_presale_est', 'tx_pay_orders'],
            anom: '【上升】开启预售活动或断货转预售；【下降】现货恢复或预售期结束；【波动】节点切换期集中变动。',
            method: '计算预售订单占比，并与 7/14 日结算率一起判读，剔除预售延迟造成的结算假象。',
            act: '预售占比过高时在商品页与直播中明确预计发货时间，降低消费者等货焦躁引发的售前退款。',
            num: '预售订单笔数（笔）', den: '无（原始计数）', win: '选定归因时间范围', obj: '预售订单（笔）', amt: '非金额指标', ref: '否（未扣后续退订）', cpn: '不适用', cond: '与现货订单分开解读结算率', src: '平台原始截图直供（成交与回报 → 支付口径）。'
        }),
        buildMetric({
            id: 'tx_presale_amt', name: '整体预售订单金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 整体预售订单金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't04',
            infer: {
                officialDef: '暂未找到逐字说明定金阶段记录“定金金额”还是“订单全款”的公开官方细则。',
                personalUnderstanding: '个人理解：归因窗口内产生的预售订单当前已记录的金额汇总，用于和现货即时成交额区分。',
                inferenceBasis: '与「整体预售订单数」「整体未完结预售订单预估金额」同属支付口径预售子组，存在“已记录预售额 vs 未完结预估额”的语义对照。',
                possibleCaliber: '归因周期内预售订单金额汇总（元），未扣后续弃单或退款。',
                possibleFormula: '[推测公式] 可能性A（已付口径）：仅汇总已付定金 + 已付尾款实收额；可能性B（订单总价口径）：按预售订单商品标价全额汇总。',
                businessAnalysisValue: '衡量预售业务体量、规划现金回款与发货排期，避免预售延迟误导短期 7/14 日结算率。',
                linkedMetricsNote: '需与「整体预售订单数」「整体未完结预售订单预估金额」「7日/14日结算金额」联合观察。',
                uncertainties: '① 尾款尚未支付时，本字段记的是定金还是商品总价；② 与「整体未完结预售订单预估金额」是否存在数值重叠。',
                verificationMethod: '在预售期任选 1 天计算「整体预售订单金额 ÷ 整体预售订单数」，若均值接近定金价则为定金口径，接近商品全价则为全款口径。'
            },
            def: '归因周期内预售订单对应的已记录订单金额。',
            cal: '预售专项金额指标，须确认记录口径为“仅已付定金”还是“定金+尾款全额”。',
            f1: '平台直接汇总（定金 vs 全额统计口径待核实）', vars: '预售订单金额（元）。',
            f2: '预售订单均价 = 整体预售订单金额 ÷ 整体预售订单数（仅在同一口径下有效）。',
            purpose: '辅助区分预售资金体量与现货即时回款体量。',
            value: '用于准确规划货盘现金流与排产，避免把未完结预售当成现货结算金额。',
            rel: ['tx_presale_orders', 'tx_presale_est', 'tx_pay_amt'],
            anom: '【上升】预售放量；【下降】转现货销售或活动收尾；【波动】尾款支付日金额跳跃。',
            method: '结合整体预售订单数和未完结预估金额交叉核对，确认预售订单平均单额是否符合实际定价。',
            act: '长周期预售需紧盯发货兑现时效与用户预期管理，防止集中取消。',
            num: '预售订单金额（元）', den: '无（汇总金额）', win: '选定归因时间范围', obj: '预售订单', amt: '待核实（定金 vs 全额）', ref: '否（未扣退订）', cpn: '待核实', cond: '跨期与现货对比前先确认统计口径', src: '平台原始截图直供。E类待核实：须查后台字段浮窗说明，确认记录的是定金金额还是全款金额。'
        }),

        /* 1小时净成交口径（5 条） */
        buildMetric({
            id: 'tx_1h_amt', name: '1小时净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 1小时净成交金额', checked: true, cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't10',
            verifyNote: '依据巨量千川《“直播全域-净成交出价”产品手册》官方说明：“秒退订单”指支付后 1 小时内发起退款的订单；1小时净成交金额即整体成交金额剔除 1 小时内退款金额后的净留存交易额。',
            def: '支付后 1 小时内剔除即时退款（秒退）后的净成交金额。',
            cal: '短周期净成交官方核心指标，过滤了拍后 1 小时内冲动秒退水分，但不含 1 小时后及签收后退款。',
            f1: '1小时净成交金额 = 整体成交金额 − 1小时内退款金额', vars: '各项金额单位均为元。',
            f2: '1小时净成交金额结算率 = 1小时净成交金额 ÷ 整体成交金额；1小时净成交 ROI = 1小时净成交金额 ÷ 整体消耗。',
            purpose: '在当天实时盯盘时提供比纯支付金额更干净的即时成交参考，及时捕捉逼单秒退异常。',
            value: '帮助操盘手在 1 小时内快速预警“话术过度承诺、拍错规格或异常刷单退款”。',
            rel: ['tx_pay_amt', 'ref_1h_amt', 'roi_1h_mer', 'roi_1h_net', 'tx_24h_amt'],
            anom: '【上升】有效即时成交增加或秒退改善；【下降】支付额下降或 1 小时内退款激增；【波动】低单量时段单笔大额秒退会造成剧烈跳动。',
            method: '同步对比「整体成交金额」与「24小时净成交金额」，观察 0→1小时与 1→24小时哪一段流失更重。',
            act: '若 1 小时净成交相对支付明显折损，立即复盘主播逼单话术、规格设置与价格说明清晰度。',
            num: '整体成交金额 − 1小时内退款金额（元）', den: '无（汇总金额）', win: '支付后 1 小时窗口', obj: '支付订单的 1小时净留存部分', amt: '净成交口径（含留存智能券与补贴）', ref: '仅扣除支付后 1 小时内退款', cpn: '含对应留存智能券与平台补贴', cond: '不可替代 14/30 日结算金额核算利润', src: '平台原始截图直供（原图已勾选；已升为 B类 · 官方已核实）：依据巨量千川《直播全域-净成交出价》产品手册确认。'
        }),
        buildMetric({
            id: 'tx_1h_orders', name: '1小时净成交订单数', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 1小时净成交订单数', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't10',
            verifyNote: '依据巨量千川《“直播全域-净成交出价”产品手册》官方秒退定义，与同面板「整体成交订单数」「1小时内退款订单数」构成精确减法关系。',
            def: '支付后 1 小时内剔除退款订单后的净成交订单数。',
            cal: '短周期净单量官方指标，用于过滤拍后 1 小时内秒退单。',
            f1: '1小时净成交订单数 = 整体成交订单数 − 1小时内退款订单数', vars: '订单数（笔）。',
            f2: '1小时净成交单均成本 = 整体消耗 ÷ 1小时净成交订单数；1小时净成交单均综合成本 = 综合成本 ÷ 1小时净成交订单数。',
            purpose: '与 1 小时净成交金额配对，为实时单均成本提供过滤掉秒退后的分母。',
            value: '帮助辨别 1 小时净额下跌究竟是“退单多”还是“退了高客单大单”。',
            rel: ['tx_pay_orders', 'ref_1h_orders', 'cost_1h_mer', 'cost_1h_net'],
            anom: '【上升】即时净单量改善；【下降】支付放缓或秒退单数上升；【波动】抢购秒杀时段波动较大。',
            method: '对比「1小时净成交金额结算率」与「1小时净成交订单结算率」，判断秒退集中在高价还是低价单。',
            act: '高价单秒退多查大规格性价比与逼单话术；低价单秒退多查凑单与拍错规格。',
            num: '整体成交订单数 − 1小时内退款订单数（笔）', den: '无（计数）', win: '支付后 1 小时窗口', obj: '订单（笔）', amt: '非金额指标', ref: '仅扣 1 小时内退款', cpn: '不适用', cond: '同一批支付订单对照', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川净成交口径定义确认。'
        }),
        buildMetric({
            id: 'tx_1h_user_pay', name: '用户实际支付1小时净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 用户实际支付1小时净成交金额', cls: 'A', tool: 't10',
            def: '支付后 1 小时内剔除退款后，由用户本人实际现金支付的净成交金额。',
            cal: '同时剥离了“券补水分”与“1小时秒退水分”的实时真金净额指标。',
            f1: '平台直接按消费者实付口径扣除 1 小时内退款汇总', vars: '实付净额（元）。',
            f2: '1小时净成交实付比 = 用户实际支付1小时净成交金额 ÷ 1小时净成交金额 × 100%。',
            purpose: '在实时监测中排除平台券补与冲动秒退双重干扰，直视最硬的即时现金留存。',
            value: '用于对比不同场次、不同达人带货的真实客群支付力，避免被高补贴低留存的虚假热闹误导。',
            rel: ['tx_1h_amt', 'tx_1h_coupon', 'tx_1h_subsidy'],
            anom: '【上升】真实付费力与即时留存双升；【下降】券补占比升高或秒退加重；【波动】活动券发放波次引起变动。',
            method: '将其除以「1小时净成交金额」观察实付比走势，并与自身常态基线比较。',
            act: '实付净额不涨但总净额涨时，排查是否正在过度依赖优惠券冲量。',
            num: '扣除 1小时退款的用户实付金额（元）', den: '无（汇总金额）', win: '支付后 1 小时窗口', obj: '1小时净留存支付订单', amt: '消费者现金实付口径', ref: '仅扣 1 小时内退款', cpn: '不含券补抵扣部分', cond: '不含 1 小时后的退款损耗', src: '平台原始截图直供（成交与回报 → 1小时净成交口径）。'
        }),
        buildMetric({
            id: 'tx_1h_coupon', name: '智能优惠券1小时内净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 智能优惠券1小时内净成交金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't10',
            infer: {
                officialDef: '暂未找到逐字锁定智能券出资归属与退单券额扣减细节的公开官方定义。',
                personalUnderstanding: '个人理解：支付后 1 小时内未发生秒退的留存订单中，所包含的智能优惠券抵扣金额汇总。',
                inferenceBasis: '同板块存在「1小时净成交金额」「用户实际支付1小时净成交金额」「电商平台补贴1小时内净成交金额」，构成与支付口径一一对应的 1 小时净留存拆解。',
                possibleCaliber: '支付后 1 小时窗口内净留存订单对应的智能优惠券金额（元），已剔除 1 小时内退款订单上的券额。',
                possibleFormula: '[推测公式] 智能优惠券1小时内净成交金额 = 智能优惠券金额 − 1小时内退款订单对应的智能优惠券额。',
                businessAnalysisValue: '实时观察扣除秒退后留存订单中的用券比例，识别“用券单是否比原价单更容易秒退”。',
                linkedMetricsNote: '需与「1小时净成交金额」「用户实际支付1小时净成交金额」「电商平台补贴1小时内净成交金额」及「智能优惠券金额」联看。',
                uncertainties: '① 券资金的商家/平台实际出资比例；② 部分退款订单中智能优惠券的扣回计算方式。',
                verificationMethod: '任取 1 天同时查看这 4 项 1 小时口径字段，核对是否满足「用户实付 + 智能券 + 平台补贴 ≈ 1小时净成交金额」。'
            },
            def: '1 小时净成交订单中对应的智能优惠券金额。',
            cal: '短周期净成交的券补构成项；出资归属与结算边界待核实。',
            f1: '平台直接汇总（与净成交总额的精确加总关系及出资方待核实）', vars: '智能优惠券净金额（元）。',
            f2: '1小时智能券占比 = 智能优惠券1小时内净成交金额 ÷ 1小时净成交金额 × 100%。',
            purpose: '观察在扣除即时秒退后，留存成交中智能优惠券仍占有多大比重。',
            value: '避免商家在复盘实时 ROI 时遗漏智能券成本水分。',
            rel: ['tx_1h_amt', 'tx_1h_user_pay', 'tx_1h_subsidy'],
            anom: '【上升】用券单占比扩大；【下降】用券单退得多或发券收紧；【波动】随系统券策略波动。',
            method: '对比支付口径智能券占比与 1小时净口径占比，识别用券订单是否更容易秒退。',
            act: '核实账单出资方，若属商家出资须合并计算真实费比与盈亏线。',
            num: '1小时净成交对应的智能优惠券额（元）', den: '无（汇总金额）', win: '支付后 1 小时窗口', obj: '1小时净留存用券订单', amt: '券面抵扣口径', ref: '仅扣 1 小时内退款', cpn: '专项统计智能优惠券', cond: '出资归属明确后方可用于利润扣减', src: '平台原始截图直供。E类待核实：须查官方说明确认出资归属及退单券额扣减细节。'
        }),
        buildMetric({
            id: 'tx_1h_subsidy', name: '电商平台补贴1小时内净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 电商平台补贴1小时内净成交金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't10',
            infer: {
                officialDef: '暂未找到逐字说明退单与部分退时平台补贴回算细则的公开官方定义。',
                personalUnderstanding: '个人理解：支付后 1 小时内未发生秒退的留存订单中，所包含的电商平台补贴金额汇总。',
                inferenceBasis: '与「电商平台补贴金额」形成时间窗口对应关系，并与同组「用户实际支付1小时净成交金额」「智能优惠券1小时内净成交金额」互补构成 1 小时净成交总额。',
                possibleCaliber: '支付后 1 小时净留存订单所含平台出资补贴金额（元）。',
                possibleFormula: '[推测公式] 电商平台补贴1小时内净成交金额 = 电商平台补贴金额 − 1小时内退款订单对应的平台补贴额。',
                businessAnalysisValue: '实时评估留存下来的即时交易有多大比例依赖平台补贴支撑，防补贴退坡误判。',
                linkedMetricsNote: '需与「1小时净成交金额」「用户实际支付1小时净成交金额」「电商平台补贴金额」联看。',
                uncertainties: '① 平台与商家混合出资场景下的口径切分；② 退单时平台补贴是否立即同步扣减。',
                verificationMethod: '核对 1 小时口径下「实付 + 智能券 + 平台补贴」加总差额，并对比补贴退坡日前后变化。'
            },
            def: '1 小时净成交订单中对应的电商平台补贴金额。',
            cal: '短周期净成交的平台补贴构成项；补贴结算细则待核实。',
            f1: '平台直接汇总（退单与部分退的补贴回算规则待核实）', vars: '平台补贴净金额（元）。',
            f2: '1小时平台补贴占比 = 电商平台补贴1小时内净成交金额 ÷ 1小时净成交金额 × 100%。',
            purpose: '帮助经营者看清留存下来的 1 小时净成交中有多少依赖平台补贴支撑。',
            value: '评估即时高转化是否具备脱离补贴后的持续性。',
            rel: ['tx_1h_amt', 'tx_1h_user_pay', 'tx_1h_coupon'],
            anom: '【上升】平台加码补贴；【下降】补贴退坡或补贴单秒退；【波动】活动时段变化。',
            method: '同步比对用户实付净额，区分“平台给红利”与“自身经营能力提升”。',
            act: '制定补贴退坡预案，切勿把补贴期高 ROI 当成无补贴常态基准。',
            num: '1小时净成交对应的平台补贴额（元）', den: '无（汇总金额）', win: '支付后 1 小时窗口', obj: '1小时净留存补贴订单', amt: '补贴面额口径', ref: '仅扣 1 小时内退款', cpn: '专项统计平台补贴', cond: '不等于商家自有定价优势', src: '平台原始截图直供。E类待核实：须查平台补贴退单扣减细则。'
        }),

        /* 24小时净成交口径（5 条） */
        buildMetric({
            id: 'tx_24h_amt', name: '24小时净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 24小时净成交口径 → 24小时净成交金额', checked: true, cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't10',
            verifyNote: '依据巨量千川净成交口径定义，将 1 小时秒退剔除逻辑延伸至支付后 24 小时窗口：24小时净成交金额 = 整体成交金额 − 24小时内退款金额。',
            def: '支付后 24 小时内剔除退款后的净成交金额。',
            cal: '日常经营复盘官方基准净额指标，过滤了拍后秒退和隔夜比价反悔，但尚未覆盖签收后售后退货。',
            f1: '24小时净成交金额 = 整体成交金额 − 24小时内退款金额', vars: '各项金额单位均为元。',
            f2: '24小时净成交金额结算率 = 24小时净成交金额 ÷ 整体成交金额；24小时→14日延迟退款差 = 24小时净成交金额结算率 − 14日 GMV 结算率。',
            purpose: '在物流签收数据到来之前，提供日常经营相对可靠的“当日净成交底盘”。',
            value: '作为区分“售前退款问题”与“签收后物流/品控问题”的关键时间分界点。',
            rel: ['tx_1h_amt', 'ref_24h_amt', 'roi_24h_mer', 'set_7d_amt', 'set_24h_gmv_rate'],
            anom: '【上升】日常净成交增长或售前退款压降；【下降】支付下滑或隔夜比价退单激增；【波动】达人破价券差当日会拖低该值。',
            method: '将 24 小时净成交金额与 1 小时净成交金额（看隔夜退）及 14 日结算金额（看签收退）三点连线分析。',
            act: '若 1h 稳但 24h 大幅下挫，重点查全店/达人破价券差与发错券导致的重拍退旧。',
            num: '整体成交金额 − 24小时内退款金额（元）', den: '无（汇总金额）', win: '支付后 24 小时窗口', obj: '支付订单 24小时净留存部分', amt: '净成交口径（含留存券补）', ref: '仅扣除支付后 24 小时内退款', cpn: '含对应留存智能券与补贴', cond: '不可替代 14/30 日最终结算金额', src: '平台原始截图直供（原图已勾选；已升为 B类 · 官方已核实）：依据巨量千川净成交口径定义确认。'
        }),
        buildMetric({
            id: 'tx_24h_orders', name: '24小时净成交订单数', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 24小时净成交口径 → 24小时净成交订单数', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't10',
            verifyNote: '依据巨量千川净成交口径定义，与同面板「整体成交订单数」「24小时内退款订单数」构成精确减法关系。',
            def: '支付后 24 小时内剔除退款订单后的净成交订单数。',
            cal: '日常发货前的净订单官方基准。',
            f1: '24小时净成交订单数 = 整体成交订单数 − 24小时内退款订单数', vars: '订单数（笔）。',
            f2: '24小时净成交单均成本 = 整体消耗 ÷ 24小时净成交订单数；24小时净成交单均综合成本 = 综合成本 ÷ 24小时净成交订单数。',
            purpose: '与 24 小时净成交金额匹配，给出日常成本分摊更贴近实际的订单分母。',
            value: '用于衔接仓储发货预估与 24 小时订单结算率计算。',
            rel: ['tx_pay_orders', 'ref_24h_orders', 'cost_24h_mer', 'cost_24h_net'],
            anom: '【上升】净单量增长；【下降】支付减弱或隔夜退单增加；【波动】活动价格波动引发批量重拍。',
            method: '同步对比「24小时净成交订单结算率」与「14日订单结算率」，锁定发货后新增退单比例。',
            act: '若 24h 订单流失远低于 14日订单流失，切勿错怪直播逼单，应直奔物流与品控排查。',
            num: '整体成交订单数 − 24小时内退款订单数（笔）', den: '无（计数）', win: '支付后 24 小时窗口', obj: '订单（笔）', amt: '非金额指标', ref: '仅扣 24 小时内退款', cpn: '不适用', cond: '同一批支付订单对照', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川净成交口径定义确认。'
        }),
        buildMetric({
            id: 'tx_24h_user_pay', name: '用户实际支付24小时净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 24小时净成交口径 → 用户实际支付24小时净成交金额', cls: 'A', tool: 't10',
            def: '支付后 24 小时内剔除退款后，由消费者本人实际支付的净成交金额。',
            cal: '剥离了券补与 24 小时内退款的双重水分，是日常经营最接近现金流的实时指标。',
            f1: '平台直接按消费者实付口径扣除 24 小时内退款汇总', vars: '实付净额（元）。',
            f2: '24小时净成交实付比 = 用户实际支付24小时净成交金额 ÷ 24小时净成交金额 × 100%。',
            purpose: '在日维度复盘中衡量除去优惠券与隔夜后悔后留下的消费者真金支付额。',
            value: '用于追踪商品日常真实吸金能力，识别“高补贴低实付”的虚假繁荣。',
            rel: ['tx_24h_amt', 'tx_24h_coupon', 'tx_24h_subsidy'],
            anom: '【上升】真实付费力提升；【下降】券补占比升高或隔夜退单加重；【波动】活动券切换日变动明显。',
            method: '按周对比 24 小时实付净额与总净额两条曲线，观察剪刀差是否拉大。',
            act: '曲线开口拉大时审查促销发券策略，保持正价与活动价合理梯度。',
            num: '扣除 24小时退款的用户实付金额（元）', den: '无（汇总金额）', win: '支付后 24 小时窗口', obj: '24小时净留存支付订单', amt: '消费者现金实付口径', ref: '仅扣 24 小时内退款', cpn: '不含券补抵扣部分', cond: '不含物流签收后的售后退货', src: '平台原始截图直供（成交与回报 → 24小时净成交口径）。'
        }),
        buildMetric({
            id: 'tx_24h_coupon', name: '智能优惠券24小时内净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 24小时净成交口径 → 智能优惠券24小时内净成交金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't10',
            infer: {
                officialDef: '暂未找到逐字锁定智能券出资归属与结算扣减细则的公开官方定义。',
                personalUnderstanding: '个人理解：支付后 24 小时内未发生退款的留存订单中，所包含的智能优惠券抵扣金额汇总。',
                inferenceBasis: '结构上与支付口径、1 小时口径完全镜像，共同组成 24 小时净成交金额的资金来源拆解。',
                possibleCaliber: '支付后 24 小时净留存订单对应的智能优惠券金额（元），已剔除 24 小时内退款订单上的券额。',
                possibleFormula: '[推测公式] 智能优惠券24小时内净成交金额 = 智能优惠券金额 − 24小时内退款订单对应的智能优惠券额。',
                businessAnalysisValue: '在次日复盘维度监控留存成交的用券依赖度，防止漏算商家出资券成本。',
                linkedMetricsNote: '需与「24小时净成交金额」「用户实际支付24小时净成交金额」「智能优惠券1小时内净成交金额」联看。',
                uncertainties: '① 券的实际出资方归属（平台 vs 商家共担）；② 领券重拍退旧单场景下的时间窗归属。',
                verificationMethod: '核对 24 小时口径四项加总恒等关系，并在财务账单核对同批次智能券出资科目。'
            },
            def: '24 小时净成交订单中对应的智能优惠券金额。',
            cal: '日维度券补构成项；出资归属与结算扣减细则待核实。',
            f1: '平台直接汇总（出资方与加总边界待核实）', vars: '智能优惠券净金额（元）。',
            f2: '24小时智能券占比 = 智能优惠券24小时内净成交金额 ÷ 24小时净成交金额 × 100%。',
            purpose: '监控留存至次日的净成交中，智能优惠券的占比变化。',
            value: '防止复盘时忽略隐性券补成本。',
            rel: ['tx_24h_amt', 'tx_24h_user_pay', 'tx_24h_subsidy'],
            anom: '【上升】用券成交占比走高；【下降】发券收缩或用券单退款增加；【波动】智能发券规则动态变动。',
            method: '对照财务账单确认出资方，再与整体毛利空间匹配核查。',
            act: '若确认商家承担且导致净亏，收紧高券补贴条件或调整定价结构。',
            num: '24小时净成交对应智能券金额（元）', den: '无（汇总金额）', win: '支付后 24 小时窗口', obj: '24小时净留存用券订单', amt: '券面抵扣口径', ref: '仅扣 24 小时内退款', cpn: '专项统计智能优惠券', cond: '须核实出资比例', src: '平台原始截图直供。E类待核实：须查官方说明确认出资归属与结算扣除规则。'
        }),
        buildMetric({
            id: 'tx_24h_subsidy', name: '电商平台补贴24小时内净成交金额', panelId: 'transaction', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 24小时净成交口径 → 电商平台补贴24小时内净成交金额', cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't10',
            infer: {
                officialDef: '暂未找到逐字说明退单与部分退时平台补贴回算细则的公开官方定义。',
                personalUnderstanding: '个人理解：支付后 24 小时内未发生退款的留存订单中，所包含的电商平台补贴金额汇总。',
                inferenceBasis: '与「电商平台补贴金额」「电商平台补贴1小时内净成交金额」形成跨窗口镜像，用于剥离日维度净成交中的补贴水分。',
                possibleCaliber: '支付后 24 小时净留存订单所含平台补贴金额（元）。',
                possibleFormula: '[推测公式] 电商平台补贴24小时内净成交金额 = 电商平台补贴金额 − 24小时内退款订单对应的平台补贴额。',
                businessAnalysisValue: '量化次日留存成交中平台补贴所占比重，评估无补贴状态下产品的自然价格竞争力。',
                linkedMetricsNote: '需与「24小时净成交金额」「用户实际支付24小时净成交金额」「电商平台补贴1小时内净成交金额」联看。',
                uncertainties: '① 补贴资金中是否混入联合营销商家出资部分；② 24 小时后退货的补贴回算不在本字段体现。',
                verificationMethod: '对比 24 小时口径下「实付 + 智能券 + 平台补贴」与「24小时净成交金额」，并对照抖店补贴结算明细核验。'
            },
            def: '24 小时净成交订单中对应的电商平台补贴金额。',
            cal: '日维度平台补贴构成项；补贴退单回算细则待核实。',
            f1: '平台直接汇总（结算规则待核实）', vars: '平台补贴净金额（元）。',
            f2: '24小时平台补贴占比 = 电商平台补贴24小时内净成交金额 ÷ 24小时净成交金额 × 100%。',
            purpose: '量化留存净成交中由平台补贴支撑的部分。',
            value: '监控补贴依赖度，提前防控补贴退出引发的转化断崖。',
            rel: ['tx_24h_amt', 'tx_24h_user_pay', 'tx_24h_coupon'],
            anom: '【上升】平台补贴加码；【下降】补贴退坡；【波动】活动场次动态变动。',
            method: '与用户实付净额联看，评估真实自然价格成交能力。',
            act: '趁补贴窗口做好评价沉淀与会员引导，同步准备常态价格带卖点。',
            num: '24小时净成交对应平台补贴额（元）', den: '无（汇总金额）', win: '支付后 24 小时窗口', obj: '24小时净留存补贴订单', amt: '补贴面额口径', ref: '仅扣 24 小时内退款', cpn: '专项统计平台补贴', cond: '不等于商家自有定价力', src: '平台原始截图直供。E类待核实：须查补贴结算及退单追回说明。'
        }),

        /* 板块 04 B类衍生指标（2 条） */
        buildMetric({
            id: 'ext_aov', name: 'AOV（客单价 / 支付口径订单均价）', panelId: 'transaction', sourceOrigin: 'extended', cls: 'B', tool: 't04',
            def: '指定统计口径下平均每笔成交订单的金额（无去重人数时仅代表订单均价，不等同人均客单价）。',
            cal: '衍生比值指标；分子与分母必须同口径（支付额÷支付单，或结算额÷结算单）。',
            f1: 'AOV（订单均价）= 整体成交金额 ÷ 整体成交订单数', vars: '整体成交金额（元）、整体成交订单数（笔）；单位为元/笔。',
            f2: '整体成交金额 = 订单数 × AOV；单均成本 × 对应 ROI = 对应口径 AOV（分母有效前提）。',
            purpose: '将交易额拆解为“单量 × 均价”，判别增长来自卖更多单还是卖更贵的组合/规格。',
            value: '直接决定商家每笔订单能摊薄多少固定正向履约成本与客服打包费用。',
            rel: ['tx_pay_amt', 'tx_pay_orders', 'ext_click_cvr'],
            anom: '【上升】高价大规格/组合装占比上升或凑单有效；【下降】低价入门装放量或破价打折；【波动】活动日凑单与满减门槛变动。',
            method: '拆分主推规格销量结构，辨别 AOV 上升是“单件涨价/组合购”还是“高价单未退但低价单退”。',
            act: 'AOV 偏低难以覆盖履约与获客成本时，优化规格阶梯、组合装与连带推荐；切勿盲目抬价压垮 CVR。',
            num: '整体成交金额（元）', den: '整体成交订单数（笔）', win: '选定归因时间范围', obj: '支付成功订单', amt: '支付总额口径', ref: '否（未扣退款）', cpn: '含对应券补部分', cond: '注意区分订单均价（÷订单数）与人均客单（÷去重人数）', src: 'B类平台原始数据推导：由截图「整体成交金额 ÷ 整体成交订单数」直接计算。'
        }),
        buildMetric({
            id: 'ext_user_pay_ratio', name: '用户实付金额占比', panelId: 'transaction', sourceOrigin: 'extended', cls: 'B', tool: 't10',
            def: '用户实际支付金额占整体成交金额的百分比，直观量化成交额中的“真实现金含金量”。',
            cal: '衍生水分剥离指标；其补数（1 − 用户实付金额占比）即为券补合计占比。',
            f1: '用户实付金额占比 = 用户实际支付金额 ÷ 整体成交金额 × 100%', vars: '用户实际支付金额（元）、整体成交金额（元）；单位为百分比（%）。',
            f2: '券补总水分占比 = 100% − 用户实付金额占比。',
            purpose: '穿透账面 GMV 泡沫，监控交易是否过度依靠优惠券和平台补贴撑场面。',
            value: '帮助防止促销脱敏与毛利隐性流失，是定价与促销健康度的预警仪表。',
            rel: ['tx_user_pay', 'tx_pay_amt', 'tx_coupon', 'tx_subsidy'],
            anom: '【上升】正价接受度好、促销收敛；【下降】券补放大、破价依赖加重；【波动】活动日自然回落。',
            method: '对照自身历史常态基线观察变化幅度，下降时联动检查智能券与平台补贴分别增加多少。',
            act: '实付比下滑伴随利润走弱时，收紧商家出资券补并强化产品价值塑造。',
            num: '用户实际支付金额（元）', den: '整体成交金额（元）', win: '选定归因时间范围', obj: '支付成功订单', amt: '实付 ÷ 总额', ref: '否（若使用净成交实付比则仅扣对应短窗退款）', cpn: '显式剥离券补水分', cond: '分子分母须同时间窗与同口径（支付对支付，净成交对净成交）', src: 'B类平台原始数据推导：由截图「用户实际支付金额 ÷ 整体成交金额」计算。'
        }),

        /* ====== 05. 支出与成本（11 条截图原始 + 1 条 C 类） ====== */
        buildMetric({
            id: 'cost_composite', name: '综合成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 综合成本', checked: true, cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't02',
            infer: {
                officialDef: '暂未找到公开文档逐字列明「综合成本 − 整体消耗」全部子项明细的统一定义。',
                personalUnderstanding: '个人理解：平台在一体化营销（如全域推广叠加智能券或千川·乘方一本账）口径下汇总的总营销支出，数值上通常 ≥ 纯广告「整体消耗」，差额部分即为平台纳入核算的附加营销费用。',
                inferenceBasis: '同面板同时出现「综合成本」与「整体消耗」，且对应存在两套平行的单均成本与 ROI（带“综合”前缀 vs 不带“综合”前缀），符合“综合总成本 = 广告消耗 + 附加营销成本”的命名层级。',
                possibleCaliber: '统计选定周期内账户产生的全部平台认定营销支出总额（元），费用发生即计入。',
                possibleFormula: '[推测公式] 综合成本 = 整体消耗 + 附加营销支出（可能包含商家出资智能优惠券成本、乘方达人佣金或其他平台认定营销服务费，具体依账户开通模式而定）。',
                businessAnalysisValue: '避免只盯纯广告消耗而漏算隐性营销成本，更贴近全口径营销总账视角。',
                linkedMetricsNote: '务必与「整体消耗」「1小时/24小时净成交单均综合成本」「1小时/24小时净成交综合营销ROI」及「智能优惠券金额」联看。',
                uncertainties: '不同账户投放模式（标准全域推广+智能券 vs 千川·乘方全托管一本账）所纳入的附加成本子项可能完全不同。',
                verificationMethod: '任取 1 天数据计算差额「综合成本 − 整体消耗」，将该差额与当天抖店账单中的「智能优惠券商家成本」「达人佣金」逐项比对，1 分钟即可锁定包含项。'
            },
            def: '平台综合营销口径下的总支出成本（覆盖范围较纯广告账户消耗更广）。',
            cal: '总成本核心指标；与「整体消耗」之间的精确差额构成项需核实官方说明。',
            f1: '平台直接汇总（待核实相对整体消耗额外计入的明细项）', vars: '综合成本（元）。',
            f2: '1小时/24小时净成交单均综合成本 = 综合成本 ÷ 对应净成交订单数；综合营销 ROI = 对应净成交金额 ÷ 综合成本（待核实）。',
            purpose: '在一体化营销模式下汇总全部平台认定营销成本，避免漏算隐性营销支出导致盈利虚胖。',
            value: '用于统筹全口径投入规模，与单品可承担的营销预算上限直接对账。',
            rel: ['cost_spend', 'cost_1h_mer', 'cost_24h_mer', 'roi_1h_mer', 'roi_24h_mer'],
            anom: '【上升】投放预算扩量、券补或平台附加营销成本增加；【下降】主动控量或活动收尾；【波动】综合成本与整体消耗差额突然拉大，说明非广告营销项异常增加。',
            method: '务必同时调出「综合成本」与「整体消耗」做差值核对，识别多出来的成本来自哪里。',
            act: '若差额异常扩大导致净利承压，排查对应券补、佣金或营销服务扣费规则并核准盈亏平衡线。',
            num: '平台认定综合营销总成本（元）', den: '无（汇总金额）', win: '选定时间范围', obj: '营销账户/商品/计划', amt: '综合成本口径（明细待核实）', ref: '成本发生即计入', cpn: '可能含相关营销/券补成本（待核实）', cond: '严禁与整体消耗混用为不同分母对比', src: '平台原始截图直供（原图已勾选）。E类待核实：须查阅千川·乘方官方字段说明确认与「整体消耗」的准确差额组成。'
        }),
        buildMetric({
            id: 'cost_spend', name: '整体消耗', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 整体消耗', cls: 'A', tool: 't03',
            def: '统计周期内广告投放账户实际发生的整体投放消耗金额（未按新老客或素材意图拆分）。',
            cal: '纯广告现金消耗指标；注意这是一个混合总盘，平台不直接拆出新客消耗与老客消耗。',
            f1: '平台广告账户实际扣费消耗汇总', vars: '整体消耗（元）。',
            f2: '整体支付 ROI = 整体成交金额 ÷ 整体消耗；整体成交订单成本 = 整体消耗 ÷ 整体成交订单数；Δ 边际效率 = Δ 成交额 ÷ Δ 整体消耗。',
            purpose: '准确记录广告竞价投放的现金流出总额，是衡量付费流量规模与边际收益的基础分母。',
            value: '用于控制投放预算节奏、计算多周期平均 ROI 与 Δ 边际增量回报；严禁按成交占比硬拆本指标充当新老客成本。',
            rel: ['cost_composite', 'roi_pay', 'cost_pay_order', 'set_7d_roi'],
            anom: '【上升】主动加预算或放宽出价；【下降】出价过紧拒耗、预算耗尽、素材衰退或计划异常；【波动】时段竞价高峰消耗加快。',
            method: '将消耗变化（Δ 整体消耗）与成交变化（Δ 成交额）配对审计，观察每多花 1 元是否仍在赚钱。',
            act: '拒耗检查 Net GPM 与目标出价是否过苛；扩量空烧立刻停止加预算并查人群天花板与素材纯度。',
            num: '广告账户实际消耗金额（元）', den: '无（汇总金额）', win: '选定时间范围', obj: '广告账户/计划', amt: '现金消耗口径', ref: '不扣退款（消耗不因退单退回）', cpn: '不含商品券补与达人佣金', cond: '作为 ROI 分母时须与分子同周期', src: '平台原始截图直供（支出与成本 → 支出与成本）。'
        }),
        buildMetric({
            id: 'cost_1h_mer', name: '1小时净成交单均综合成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 1小时净成交单均综合成本', checked: true, cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't03',
            infer: {
                officialDef: '暂未找到逐字锁定分子「综合成本」全部子项明细的公开官方定义。',
                personalUnderstanding: '个人理解：每留下一笔 1 小时净成交订单所分摊的平台综合营销总成本（含纯广告消耗及平台认定的附加营销费用）。',
                inferenceBasis: '同板块存在「1小时净成交单均成本（=整体消耗 ÷ 1小时净成交订单数）」与「1小时净成交单均综合成本」的严格平行命名关系。',
                possibleCaliber: '单位为元/笔；分子为综合成本（元），分母为支付后 1 小时净成交订单数（笔）。',
                possibleFormula: '[推测公式] 1小时净成交单均综合成本 = 综合成本 ÷ 1小时净成交订单数。',
                businessAnalysisValue: '实时监控每笔净成交订单背负的综合营销代价，避免只看纯广告单均成本忽略券补/佣金叠加超支。',
                linkedMetricsNote: '需与「综合成本」「1小时净成交订单数」「1小时净成交单均成本」「1小时净成交综合营销ROI」联看。',
                uncertainties: '分子「综合成本」具体纳入了哪些附加费用取决于账户投放产品模式；未满 1 小时订单存在秒退变动。',
                verificationMethod: '在后台任选 1 天同时勾选「综合成本」「1小时净成交订单数」「1小时净成交单均综合成本」，验证除法结果是否完全一致。'
            },
            def: '1 小时净成交口径下，平均每笔净成交订单分摊的综合成本。',
            cal: '实时单均总成本指标；分子是否严格取「综合成本」须核实官方说明。',
            f1: '综合成本 ÷ 1小时净成交订单数（分子精确口径待核实）', vars: '综合成本（元）、1小时净成交订单数（笔）；单位为元/笔。',
            f2: '1小时单均综合成本 × 1小时净成交综合营销 ROI = 1小时净成交订单均价（同口径前提）。',
            purpose: '实时评估每留下一笔净订单的综合代价，过滤即时秒退带来的虚假低成本错觉。',
            value: '用于与单品“每支付单贡献利润上限（折算净单）”对比，实时预警是否超支。',
            rel: ['cost_composite', 'tx_1h_orders', 'cost_1h_net', 'cost_24h_mer'],
            anom: '【上升】获客变贵、秒退增加或客单价提高（高价单能承受更高单均成本）；【下降】转化改善或小规格低价单放量；【波动】小单量时段波动大。',
            method: '切忌孤立看单均成本高低，务必结合「1小时净成交订单均价」与单笔毛利上限一起判读。',
            act: '若单均成本上升且均价未涨，立刻排查秒退率、竞价 CPM 与转化率。',
            num: '综合成本（元，待核实）', den: '1小时净成交订单数（笔）', win: '支付后 1 小时窗口', obj: '1小时净留存订单', amt: '综合成本口径', ref: '仅扣 1 小时内退款单', cpn: '随综合成本口径而定', cond: '不可直接拿去和纯支付毛利对比', src: '平台原始截图直供（原图已勾选）。E类待核实：须确认分子是否精确对应「综合成本」。'
        }),
        buildMetric({
            id: 'cost_24h_mer', name: '24小时净成交单均综合成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 24小时净成交单均综合成本', checked: true, cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't03',
            infer: {
                officialDef: '暂未找到逐字锁定分子「综合成本」全部子项明细的公开官方定义。',
                personalUnderstanding: '个人理解：每留下一笔 24 小时净成交订单所分摊的平台综合营销总成本，是日常发货前最严格的平台内单均总成本指标。',
                inferenceBasis: '与「24小时净成交单均成本（=整体消耗 ÷ 24小时净成交订单数）」形成严格平行命名对照。',
                possibleCaliber: '单位为元/笔；分子为综合成本（元），分母为支付后 24 小时净成交订单数（笔）。',
                possibleFormula: '[推测公式] 24小时净成交单均综合成本 = 综合成本 ÷ 24小时净成交订单数。',
                businessAnalysisValue: '用于日常控成本预警，并与「1小时净成交单均综合成本」作差观察隔夜退单对综合成本的抬升。',
                linkedMetricsNote: '需与「综合成本」「24小时净成交订单数」「24小时净成交单均成本」「14日结算订单成本」联看。',
                uncertainties: '分子「综合成本」子项随账户模式变化；且尚未涵盖 24 小时后的物流签收退货。',
                verificationMethod: '任取满 24 小时的一天数据，直接核算「综合成本 ÷ 24小时净成交订单数」对照后台显示值。'
            },
            def: '24 小时净成交口径下，平均每笔净成交订单分摊的综合成本。',
            cal: '日维度单均总成本指标；分子精确口径待核实。',
            f1: '综合成本 ÷ 24小时净成交订单数（分子精确口径待核实）', vars: '综合成本（元）、24小时净成交订单数（笔）；单位为元/笔。',
            f2: '与「1小时净成交单均综合成本」的差值反映隔夜退款对单均成本的抬升幅度。',
            purpose: '在次日维度考核每留下一笔待发货订单的真实综合营销成本。',
            value: '比 1 小时口径更稳健，适合用作日常控成本报警线（但仍需留足签收后退货缓冲）。',
            rel: ['cost_composite', 'tx_24h_orders', 'cost_24h_net', 'cost_1h_mer'],
            anom: '【上升】隔夜退单加重、流量成本涨或高价单占比提高；【下降】转化效率提升或低价规格占比升；【波动】破价活动日明显波动。',
            method: '对比 1h → 24h → 7/14日结算订单成本的攀升斜率，评估退款对成本的侵蚀速度。',
            act: '若 24h 成本已逼近单品毛利上限，应先收敛低效投放或修复隔夜退因再考虑放量。',
            num: '综合成本（元，待核实）', den: '24小时净成交订单数（笔）', win: '支付后 24 小时窗口', obj: '24小时净留存订单', amt: '综合成本口径', ref: '仅扣 24 小时内退款单', cpn: '随综合成本口径而定', cond: '须与单品订单均价同步比对', src: '平台原始截图直供（原图已勾选）。E类待核实：须确认分子精确组成。'
        }),
        buildMetric({
            id: 'cost_1h_net', name: '1小时净成交单均成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 1小时净成交单均成本', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't03',
            verifyNote: '依据巨量千川纯投放成本命名规则：不带「综合」前缀的单均成本以「整体消耗」为分子，除以「1小时净成交订单数」。',
            def: '1 小时净成交口径下，平均每笔净成交订单分摊的广告投放成本。',
            cal: '单均纯投放成本官方口径，分子为「整体消耗」。',
            f1: '1小时净成交单均成本 = 整体消耗 ÷ 1小时净成交订单数', vars: '整体消耗（元）、1小时净成交订单数（笔）；单位为元/笔。',
            f2: '1小时净成交单均综合成本 − 1小时净成交单均成本 = 非广告附加营销成本在每笔 1 小时净单上的分摊额。',
            purpose: '将纯广告获客成本与综合营销成本拆开观察，帮助定位成本上涨的来源。',
            value: '便于投放操盘手单独评估广告投放效率变化，不受券补政策改动混淆。',
            rel: ['cost_spend', 'tx_1h_orders', 'cost_1h_mer'],
            anom: '【上升】竞价变贵、点击率/转化率降或秒退增加；【下降】投放效率优化或小规格占比升；【波动】小单量时段不稳定。',
            method: '与「1小时净成交单均综合成本」作差对比，分离投放问题与券补/佣金问题。',
            act: '纯投放成本上升先查 CTR、CVR、CPM 与人群纯度；差额上升则查券补与佣金。',
            num: '整体消耗（元）', den: '1小时净成交订单数（笔）', win: '支付后 1 小时窗口', obj: '1小时净留存订单', amt: '广告消耗口径', ref: '仅扣 1 小时内退款单', cpn: '不含券补与佣金', cond: '须与订单均价及毛利匹配', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川纯消耗单均成本口径确认。'
        }),
        buildMetric({
            id: 'cost_24h_net', name: '24小时净成交单均成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 24小时净成交单均成本', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't03',
            verifyNote: '依据巨量千川纯投放成本命名规则：分子为「整体消耗」，分母为「24小时净成交订单数」，与带「综合」前缀指标严格区分。',
            def: '24 小时净成交口径下，平均每笔净成交订单分摊的广告投放成本。',
            cal: '日维度单均纯投放成本官方口径。',
            f1: '24小时净成交单均成本 = 整体消耗 ÷ 24小时净成交订单数', vars: '整体消耗（元）、24小时净成交订单数（笔）；单位为元/笔。',
            f2: '与「24小时净成交单均综合成本」对照，拆解广告与附加营销费用。',
            purpose: '评估在过滤隔夜退款后，广告投放获取每笔有效订单的纯投放成本。',
            value: '用于检验日常投放动作是否真正降低了单均获客负担。',
            rel: ['cost_spend', 'tx_24h_orders', 'cost_24h_mer'],
            anom: '【上升】流量变贵、隔夜退升高或转化减弱；【下降】创意与投放结构改善；【波动】受节点竞价波动影响。',
            method: '按周对比自身历史基线，同步核验是否以牺牲客单价换取低单均成本。',
            act: '单均成本升且利润受压时，从转化漏斗与隔夜退原因双管齐下排查。',
            num: '整体消耗（元）', den: '24小时净成交订单数（笔）', win: '支付后 24 小时窗口', obj: '24小时净留存订单', amt: '广告消耗口径', ref: '仅扣 24 小时内退款单', cpn: '不含券补与佣金', cond: '不含物流签收后退单', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川纯消耗单均成本口径确认。'
        }),
        buildMetric({
            id: 'cost_pay_order', name: '整体成交订单成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 整体成交订单成本', cls: 'B', tool: 't03',
            def: '整体支付口径下，平均每笔成交订单所对应的广告投放消耗。',
            cal: '最基础的支付端单均获客成本（CPA），未扣减任何后续退款订单。',
            f1: '整体成交订单成本 = 整体消耗 ÷ 整体成交订单数', vars: '整体消耗（元）、整体成交订单数（笔）；单位为元/笔。',
            f2: '整体成交订单成本 × 整体支付 ROI = 支付口径订单均价；结算订单成本 ≈ 整体成交订单成本 ÷ 结算订单率。',
            purpose: '在最前端实时计算每一笔拍下付款订单的广告获取成本。',
            value: '用于快速对齐 CPC ÷ 点击后支付转化率，评估前端流量转化健康度，但不应用于最终利润定论。',
            rel: ['cost_spend', 'tx_pay_orders', 'cost_7d_settle', 'ext_aov'],
            anom: '【上升】点击成本高、转化降或客单价上升；【下降】转化好或低价单占比扩大；【波动】高退款活动期间看似便宜实则结算成本高。',
            method: '将其与 7/14/30 日结算订单成本并排对照，核算退款造成的隐性成本放大倍数。',
            act: '前端成本合理但结算成本超标时，切勿盲目调低前端出价，应优先治理后端退货率。',
            num: '整体消耗（元）', den: '整体成交订单数（笔）', win: '选定归因时间范围', obj: '支付成功订单', amt: '广告消耗口径', ref: '否（未扣退款）', cpn: '不含券补与佣金', cond: '作为利润判断前须折算订单结算率', src: 'B类平台原始数据推导：由截图「整体消耗 ÷ 整体成交订单数」计算（同时平台列表直接展示该字段）。'
        }),
        buildMetric({
            id: 'cost_7d_settle', name: '7日结算订单成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 7日结算订单成本', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't03',
            verifyNote: '依据巨量千川结算口径规则：结算订单成本以「整体消耗」为分子，除以对应周期结算订单数（此处为 7日结算订单数）。',
            def: '支付后 7 日窗口内完成结算的每一笔有效订单分摊的广告投放成本。',
            cal: '中短期结算端单均纯投放成本官方口径。',
            f1: '7日结算订单成本 = 整体消耗 ÷ 7日结算订单数', vars: '整体消耗（元）、7日结算订单数（笔）；单位为元/笔。',
            f2: '较整体成交订单成本的涨幅 = (7日结算订单成本 ÷ 整体成交订单成本) − 1。',
            purpose: '在 7 日节点修正退款对订单成本的稀释，给出阶段性真实拿单成本。',
            value: '用于短物流快消品的周度复盘成本对账；长物流与耐消品仍需后延至 14/30 日。',
            rel: ['set_7d_orders', 'cost_pay_order', 'cost_14d_settle'],
            anom: '【上升】7日内退单上升或前端获客变贵；【下降】前端效率改善或发货拦截退单减少；【波动】未满 7 日的近期批次数据失真。',
            method: '仅选取已满 7 日的成熟下单批次做同环比对比。',
            act: '与每笔结算订单净毛利上限核对，超过红线立即查退款节点与投放结构。',
            num: '整体消耗（元）', den: '7日结算订单数（笔）', win: '支付后 7 日结算窗口', obj: '7日结算订单', amt: '广告消耗 ÷ 结算订单', ref: '是（扣除 7日内退款）', cpn: '不含商家券补与佣金', cond: '仅对已满 7 日的成熟批次有效', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川结算口径规则确认。'
        }),
        buildMetric({
            id: 'cost_14d_settle', name: '14日结算订单成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 14日结算订单成本', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't03',
            verifyNote: '依据巨量千川结算口径规则：14日结算订单成本 = 整体消耗 ÷ 14日结算订单数，是评估常规实物商品真实拿单成本的核心锚点。',
            def: '支付后 14 日窗口内完成结算的每一笔有效订单分摊的广告投放成本。',
            cal: '电商交易物理收口关键节点的单均纯投放成本官方口径（覆盖多数物流签收与 7 天无理由）。',
            f1: '14日结算订单成本 = 整体消耗 ÷ 14日结算订单数', vars: '整体消耗（元）、14日结算订单数（笔）；单位为元/笔。',
            f2: '合规红线判定：14日结算订单成本 ≤ 每支付单期望边际贡献 ÷ 14日订单结算率。',
            purpose: '穿透售前退款和签收退货后，校准真正落袋成交的每笔订单获取成本。',
            value: '是评估投放策略是否“真正赚钱”的核心硬成本标尺之一。',
            rel: ['set_14d_orders', 'cost_7d_settle', 'cost_30d_settle'],
            anom: '【上升】签收后退货暴增或前端成本上升；【下降】退货治理生效或获客效率提升；【波动】未满 14 日数据不可与满期批次混比。',
            method: '对比 24h 与 14日订单成本差距，判定成本高究竟是前端买贵还是签收后退垮。',
            act: '若 14日成本高于单笔结算贡献红线，先治高退货 SKU 与物流品控，再控投放预算。',
            num: '整体消耗（元）', den: '14日结算订单数（笔）', win: '支付后 14 日结算窗口', obj: '14日结算订单', amt: '广告消耗 ÷ 结算订单', ref: '是（扣除 14日内退款退货）', cpn: '不含商家券补与佣金', cond: '仅对已满 14 日的成熟批次有效', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川结算口径规则确认。'
        }),
        buildMetric({
            id: 'cost_30d_settle', name: '30日结算订单成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 30日结算订单成本', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't03',
            verifyNote: '依据巨量千川结算口径规则：30日结算订单成本 = 整体消耗 ÷ 30日结算订单数，用于对齐月度财务对账。',
            def: '支付后 30 日窗口内完成结算的每一笔有效订单分摊的广告投放成本。',
            cal: '月度财务结算口径下的单均纯投放成本官方口径。',
            f1: '30日结算订单成本 = 整体消耗 ÷ 30日结算订单数', vars: '整体消耗（元）、30日结算订单数（笔）；单位为元/笔。',
            f2: '与「14日结算订单成本」差额反映售后长尾退换货带来的额外成本抬升。',
            purpose: '与月度经营账本核销周期对齐，给出更接近财务实收的订单获取成本。',
            value: '用于月度战略复盘、产品结构淘汰与跨渠道真实获客成本比较。',
            rel: ['set_30d_orders', 'cost_14d_settle', 'cost_90d_settle'],
            anom: '【上升】长尾售后退货增多或获客恶化；【下降】品控稳定且前端效率提升；【波动】预售转尾款批次切换期。',
            method: '按满 30 天月份队列对比历史趋势，同步核对单笔结算毛利余额。',
            act: '连续高于单品利润承受上限的渠道或货盘应果断优化或缩减投放。',
            num: '整体消耗（元）', den: '30日结算订单数（笔）', win: '支付后 30 日结算窗口', obj: '30日结算订单', amt: '广告消耗 ÷ 结算订单', ref: '是（扣除 30日内退款退货）', cpn: '不含商家券补与佣金', cond: '仅对已满 30 日的成熟批次有效', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川结算口径规则确认。'
        }),
        buildMetric({
            id: 'cost_90d_settle', name: '90日结算订单成本', panelId: 'cost', sourceOrigin: 'screenshot', rawPath: '支出与成本 → 支出与成本 → 90日结算订单成本', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't03',
            verifyNote: '依据巨量千川结算口径规则：90日结算订单成本 = 整体消耗 ÷ 90日结算订单数，覆盖耐消品与超长预售安装售后。',
            def: '支付后 90 日窗口内完成结算的每一笔有效订单分摊的广告投放成本。',
            cal: '季度长周期结算单均纯投放成本官方口径，适合耐消品与超长预售/安装类业务核销。',
            f1: '90日结算订单成本 = 整体消耗 ÷ 90日结算订单数', vars: '整体消耗（元）、90日结算订单数（笔）；单位为元/笔。',
            f2: '与 30日结算订单成本比对，评估超长售后质保/退订损耗。',
            purpose: '覆盖长交付周期产品的最终交易收口成本。',
            value: '帮助耐消品与大额服务类业务做季度盈利复盘，避免只看短期低退率盲目乐观。',
            rel: ['set_90d_orders', 'cost_30d_settle'],
            anom: '【上升】长周期质保退货或交付履约问题集中爆发；【下降】品控稳定；【波动】大件安装旺季波动。',
            method: '结合季度售后原因报表分析 30日→90日之间的新增退单占比。',
            act: '若 30日后退单集中，重点修复交付验收、安装体验与产品耐用度。',
            num: '整体消耗（元）', den: '90日结算订单数（笔）', win: '支付后 90 日结算窗口', obj: '90日结算订单', amt: '广告消耗 ÷ 结算订单', ref: '是（扣除 90日内退款退货）', cpn: '不含商家券补与佣金', cond: '仅对已满 90 日的成熟批次有效', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川结算口径规则确认。'
        }),
        buildMetric({
            id: 'ext_cost_ratio', name: '营销费比（ACOS / 广告费比）', panelId: 'cost', sourceOrigin: 'extended', cls: 'C', tool: 't02',
            def: '营销总投入占对应口径销售额（成交额或结算额）的百分比，在数值上互为 ROI（投入产出比）的倒数。',
            cal: '经营账本效率指标；分子（营销投入）与分母（销售额）必须在同一口径下对齐。',
            f1: '营销费比 = 营销总支出 ÷ 对应口径销售额 × 100% = 1 ÷ ROI × 100%', vars: '营销总支出（元）、销售额（元）；单位为百分比（%）。',
            f2: '经营净利率 ≈ 贡献毛利率 − 营销费比（统一结算口径下）。',
            purpose: '用更直观的“每卖 100 元要花掉多少元营销费”替代抽象倍数，方便与毛利率直接相减算利润。',
            value: '比单纯看 ROI 更容易在团队与跨部门会议中对齐“到底还剩多少利润”。',
            rel: ['ext_be_ratio', 'roi_pay', 'ext_net_profit', 'ext_total_mkt_rate'],
            anom: '【上升】营销效率恶化或主动拉新投入加大；【下降】自然流与复购占比提升或投放效率优化；【波动】活动期券补叠加导致飙升。',
            method: '将实际营销费比与盈亏平衡费比直接作差：差额即为净利率空间。',
            act: '当费比逼近或超过盈亏平衡费比时，立即拆分广告费率、佣金率与商家券补率逐项治理。',
            num: '营销总支出（元）', den: '对应口径净/结算销售额（元）', win: '周 / 月 / 季', obj: '经营单元（单品/店铺/渠道）', amt: '现金成本÷收入口径', ref: '推荐使用已扣退款结算额作为分母', cpn: '若含商家券补需在分子中统一计入', cond: '严禁分子用综合成本而分母用未扣退款支付额', src: 'C类经营账本计算：需结合内部投放账单、佣金结算与商家券补数据核算。'
        }),

        /* ====== 06. 回报与利润（8 条截图原始 + 6 条 C 类） ====== */
        buildMetric({
            id: 'roi_1h_mer', name: '1小时净成交综合营销ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 1小时净成交综合营销ROI', checked: true, cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't04',
            infer: {
                officialDef: '暂未找到公开文档逐字锁定分母「综合成本」全部子项明细的统一定义。',
                personalUnderstanding: '个人理解：1 小时净成交口径下的综合投入产出比，相较纯投放「1小时净成交ROI」，把平台认定的附加营销成本一并放进分母考核。',
                inferenceBasis: '同板块并列出现「1小时净成交综合营销ROI」与「1小时净成交ROI（已核实为 ÷ 整体消耗）」，两者差异与「综合成本 vs 整体消耗」一一对应。',
                possibleCaliber: '单位为倍数（无量纲）；分子为 1 小时净成交金额（元），分母为综合成本（元）。',
                possibleFormula: '[推测公式] 1小时净成交综合营销ROI = 1小时净成交金额 ÷ 综合成本。',
                businessAnalysisValue: '实时盘中更克制地评估营销效率，防止只看纯广告 ROI 忽略附加营销成本。',
                linkedMetricsNote: '需与「1小时净成交金额」「综合成本」「1小时净成交ROI」「24小时净成交综合营销ROI」联看。',
                uncertainties: '分母「综合成本」的具体构成因账户投放产品模式而异，且不可直接拿去与保本结算 ROI 对表。',
                verificationMethod: '任取 1 天数据同时勾选「1小时净成交金额」「综合成本」「1小时净成交综合营销ROI」，验证除法是否相等。'
            },
            def: '1 小时净成交金额与综合成本的投入产出比。',
            cal: '实时综合回报核心盯盘指标；分子与分母（综合成本）的精确细节待核实。',
            f1: '1小时净成交综合营销 ROI = 1小时净成交金额 ÷ 综合成本（待核实）', vars: '净成交额（元）、综合成本（元）；单位为倍数（无量纲）。',
            f2: '1小时净成交单均综合成本 × 1小时净成交综合营销 ROI = 1小时净成交订单均价。',
            purpose: '在实时盘中把“秒退水分”和“附加营销成本”一并纳入考虑，提供更克制的实时回报标尺。',
            value: '用于日常盘中快速识别是否出现异常失速或秒退侵蚀回报。',
            rel: ['tx_1h_amt', 'cost_composite', 'roi_1h_net', 'roi_24h_mer'],
            anom: '【上升】转化提升、秒退压降或低价促销收紧；【下降】流量效率走弱、秒退激增或综合成本抬高；【波动】低单量时段易受单笔波动干扰。',
            method: '严禁只看这一个数决定加减预算；须对照自身基线、24h 净成交 ROI 与 14日结算 ROI 联动核验。',
            act: '实时骤降先排查 1h 退款率与消耗突变，避免盲目频繁调价（遵守平台改出价频次红线）。',
            num: '1小时净成交金额（元，待核实）', den: '综合成本（元，待核实）', win: '支付后 1 小时窗口', obj: '账户/计划/商品', amt: '净额 ÷ 综合成本', ref: '仅扣 1 小时内退款', cpn: '随综合成本与净额口径', cond: '不可直接与保本结算 ROI 对比', src: '平台原始截图直供（原图已勾选）。E类待核实：须查阅千川·乘方官方公式确认分子分母明细。'
        }),
        buildMetric({
            id: 'roi_1h_net', name: '1小时净成交ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 1小时净成交口径 → 1小时净成交ROI', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't04',
            verifyNote: '依据巨量千川《“直播全域-净成交出价”产品手册》官方定义：1小时净成交ROI = 1小时净成交金额 ÷ 整体消耗，用于与带“综合营销”前缀的指标严格区分。',
            def: '1 小时净成交金额与整体广告消耗的投入产出比。',
            cal: '实时纯投放回报官方指标，分母为「整体消耗」。',
            f1: '1小时净成交 ROI = 1小时净成交金额 ÷ 整体消耗', vars: '1小时净成交金额（元）、整体消耗（元）；单位为倍数。',
            f2: '与「1小时净成交综合营销 ROI」的比值差反映非广告附加营销成本的拖累幅度。',
            purpose: '在剥离秒退水分的前提下单独观察纯广告竞价投放的实时效率。',
            value: '帮助区分回报下滑来自广告投放变差还是额外营销成本增加。',
            rel: ['tx_1h_amt', 'cost_spend', 'roi_1h_mer'],
            anom: '【上升】投放效率好或即时留存升；【下降】广告买贵、转化差或秒退多；【波动】时段流量结构变动。',
            method: '与整体支付 ROI 对照看 1h 退款损失，与综合营销 ROI 对照看附加成本。',
            act: '先修秒退与转化，勿仅因短期小样本波动频繁修改计划出价。',
            num: '1小时净成交金额（元）', den: '整体消耗（元）', win: '支付后 1 小时窗口', obj: '账户/计划/商品', amt: '净额 ÷ 整体消耗', ref: '仅扣 1 小时内退款', cpn: '分母不含券补与达人佣金', cond: '须与同口径目标线比对', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川净成交出价产品手册确认。'
        }),
        buildMetric({
            id: 'roi_24h_mer', name: '24小时净成交综合营销ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 24小时净成交口径 → 24小时净成交综合营销ROI', checked: true, cls: 'E', cred: 'personal_inference', ftype: 'inferred', tool: 't04',
            infer: {
                officialDef: '暂未找到公开文档逐字锁定分母「综合成本」全部子项明细的统一定义。',
                personalUnderstanding: '个人理解：24 小时净成交口径下的综合投入产出比，是日常复盘中剔除了隔夜退款并考虑平台附加营销成本后的综合回报指标。',
                inferenceBasis: '结构上与「1小时净成交综合营销ROI」完全平行，仅将分子时间窗扩展至支付后 24 小时。',
                possibleCaliber: '单位为倍数（无量纲）；分子为 24 小时净成交金额（元），分母为综合成本（元）。',
                possibleFormula: '[推测公式] 24小时净成交综合营销ROI = 24小时净成交金额 ÷ 综合成本。',
                businessAnalysisValue: '用于连续 3～7 日观察综合投放效率趋势，比 1 小时口径更稳健。',
                linkedMetricsNote: '需与「24小时净成交金额」「综合成本」「1小时净成交综合营销ROI」「14日结算ROI」联看。',
                uncertainties: '分母「综合成本」包含的子项随账户模式变化；且尚未扣除物流签收后 24h～14d 的退货损耗。',
                verificationMethod: '任取满 24 小时的一天数据，直接核算「24小时净成交金额 ÷ 综合成本」对照后台显示值。'
            },
            def: '24 小时净成交金额与综合成本的投入产出比。',
            cal: '日维度核心综合回报标尺；分子分母精确明细待核实。',
            f1: '24小时净成交综合营销 ROI = 24小时净成交金额 ÷ 综合成本（待核实）', vars: '24小时净成交额（元）、综合成本（元）；单位为倍数。',
            f2: '较 1h 净成交综合营销 ROI 的回落幅度反映隔夜退款的侵蚀强度。',
            purpose: '提供经过当日 24 小时冷却与退款过滤后的综合投放回报指标。',
            value: '适合用于日常复盘与跨天趋势跟踪（仍须结合 14/30 日结算 ROI 做最终校验）。',
            rel: ['tx_24h_amt', 'cost_composite', 'roi_1h_mer', 'set_7d_roi'],
            anom: '【上升】净成交效率提升；【下降】隔夜退增加、转化差或综合成本抬高；【波动】破价活动日明显失真。',
            method: '按连续 3～7 日观察趋势线，避免被单日波动诱导误操作。',
            act: '与 14日结算 ROI 联动核对差距，若长期偏低先查签收后退货再调整投放策略。',
            num: '24小时净成交金额（元，待核实）', den: '综合成本（元，待核实）', win: '支付后 24 小时窗口', obj: '账户/计划/商品', amt: '净额 ÷ 综合成本', ref: '仅扣 24 小时内退款', cpn: '随综合成本与净额口径', cond: '不含物流签收后退货损耗', src: '平台原始截图直供（原图已勾选）。E类待核实：须查官方说明确认分子分母精确构成。'
        }),
        buildMetric({
            id: 'roi_pay', name: '整体支付ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 支付口径 → 整体支付ROI', cls: 'B', tool: 't04',
            def: '归因周期内整体成交金额与整体消耗的比值（未扣减任何退款）。',
            cal: '最前端表观回报率指标；包含退款与券补双重水分，在数学上永远高于同投入下的真实结算 ROI。',
            f1: '整体支付 ROI = 整体成交金额 ÷ 整体消耗', vars: '整体成交金额（元）、整体消耗（元）；单位为倍数。',
            f2: '7/14/30日结算 ROI ≈ 整体支付 ROI × 对应周期 GMV 结算率（同一投入分母前提）。',
            purpose: '快速衡量每花 1 元广告消耗在支付端能撬动多少账面成交金额。',
            value: '只能用于与「保本支付 ROI」或自身历史支付 ROI 对比；严禁直接拿来与「保本结算 ROI」比较或直接用于发提成。',
            rel: ['tx_pay_amt', 'cost_spend', 'roi_1h_net', 'set_7d_roi'],
            anom: '【上升】前端转化强或券补/高退品冲高账面流水；【下降】流量效率走低、扩量边际递减或客单下滑；【波动】预售尾款日脉冲跳高。',
            method: '同步对照「24h净成交 ROI」与「14日结算 ROI」，把表观支付 ROI 的水分层层挤干。',
            act: '表观高但结算低时重点治退款；表观低且低于保本支付线时排查流量、内容、价格与人群结构。',
            num: '整体成交金额（元）', den: '整体消耗（元）', win: '选定归因时间范围', obj: '账户/计划/商品', amt: '支付总额 ÷ 现金消耗', ref: '否（未扣退款）', cpn: '分子含对应券补部分', cond: '仅可与同为支付口径的保本线比对', src: 'B类平台原始数据推导：由截图「整体成交金额 ÷ 整体消耗」计算（同时平台直接提供该字段）。'
        }),
        buildMetric({
            id: 'set_7d_roi', name: '7日结算ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 结算口径 → 7日结算ROI', checked: true, cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't04',
            verifyNote: '依据巨量千川结算 ROI 官方口径：N日结算ROI = N日结算金额 ÷ 整体消耗（广告消耗含现金/赠款/红包；与带“综合营销”前缀指标严格区分）。',
            def: '支付后 7 日结算金额与整体广告消耗的比值。',
            cal: '中短期结算回报官方指标，分母为「整体消耗」。',
            f1: '7日结算 ROI = 7日结算金额 ÷ 整体消耗', vars: '7日结算金额（元）、整体消耗（元）；单位为倍数。',
            f2: '7日结算 ROI ≈ 整体支付 ROI × 7日 GMV 结算率（同一批下单队列前提）。',
            purpose: '在周维度校准真实回款回报，剔除 7 天内已完成的取消与退款。',
            value: '用于短物流品类的周度投放考核与策略初判。',
            rel: ['set_7d_amt', 'cost_spend', 'set_14d_roi', 'set_30d_roi'],
            anom: '【上升】转化及周内留存改善；【下降】周内退款增加或前端获客变贵；【波动】未满 7 日的数据会偏低失真。',
            method: '仅取满 7 日成熟周期样本，对比自身历史 7日结算 ROI 基线与 14日收口差。',
            act: '与保本结算 ROI 对照，未达标前谨慎放大预算。',
            num: '7日结算金额（元）', den: '整体消耗（元）', win: '支付后 7 日结算窗口', obj: '7日结算成熟批次', amt: '结算额 ÷ 整体消耗', ref: '是（扣除 7日内退款）', cpn: '分母不含商家券补与佣金', cond: '仅限已满 7 日批次对比', src: '平台原始截图直供（原图已勾选；已升为 B类 · 官方已核实）：依据巨量千川结算 ROI 官方说明确认。'
        }),
        buildMetric({
            id: 'set_14d_roi', name: '14日结算ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 结算口径 → 14日结算ROI', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't04',
            verifyNote: '依据巨量千川结算 ROI 官方口径：14日结算ROI = 14日结算金额 ÷ 整体消耗；多数实物订单已走完发货、签收与七天无理由窗口。',
            def: '支付后 14 日结算金额与整体广告消耗的比值。',
            cal: '交易物理终局官方核心校准指标，分母为「整体消耗」。',
            f1: '14日结算 ROI = 14日结算金额 ÷ 整体消耗', vars: '14日结算金额（元）、整体消耗（元）；单位为倍数。',
            f2: '14日结算回报折损 = 整体支付 ROI − 14日结算 ROI（同一批下单队列前提）。',
            purpose: '穿透几乎全部售前与常见售后退货周期，给出可信的经营回报真值。',
            value: '作为绝大多数快消与常规实物商品调整预算、考核投放团队的核心基准线。',
            rel: ['set_14d_amt', 'set_7d_roi', 'set_30d_roi', 'cost_14d_settle'],
            anom: '【上升】后端退货压降或前端效率提高；【下降】签收后退货暴增或获客变贵；【波动】未满 14 日样本偏低。',
            method: '将 14日结算 ROI 与 7日、30日结算 ROI 并排看收口斜率，并核对单品保本结算 ROI。',
            act: '跌破保本结算线时立刻定位退货主因与亏损渠道，优先止漏再谈扩量。',
            num: '14日结算金额（元）', den: '整体消耗（元）', win: '支付后 14 日结算窗口', obj: '14日结算成熟批次', amt: '结算额 ÷ 整体消耗', ref: '是（扣除 14日内退款退货）', cpn: '分母不含商家券补与佣金', cond: '仅限已满 14 日批次对比', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川结算 ROI 官方说明确认。'
        }),
        buildMetric({
            id: 'set_30d_roi', name: '30日结算ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 结算口径 → 30日结算ROI', checked: true, cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't04',
            verifyNote: '依据巨量千川结算 ROI 官方口径：30日结算ROI = 30日结算金额 ÷ 整体消耗，对齐月度财务对账与长尾售后收口。',
            def: '支付后 30 日结算金额与整体广告消耗的比值。',
            cal: '月度财务结算口径回报率官方指标，分母为「整体消耗」。',
            f1: '30日结算 ROI = 30日结算金额 ÷ 整体消耗', vars: '30日结算金额（元）、整体消耗（元）；单位为倍数。',
            f2: '结合保本结算 ROI 可算出该批次广告投放盈亏平衡安全边际。',
            purpose: '覆盖长尾退换货与平台账期收口，支撑月度经营盈利核算。',
            value: '用于财务对账、年度/季度预算分配及跨渠道真实回报排序。',
            rel: ['set_30d_amt', 'set_14d_roi', 'set_90d_roi'],
            anom: '【上升】月度经营质量向好；【下降】长尾售后恶化或投入效率下降；【波动】预售跨月尾款期。',
            method: '按满 30 天批次滚动复盘，对比「保本结算 ROI」验证真实净盈利。',
            act: '持续跑输保本结算线的计划/货盘应果断收缩或重塑产品与价格结构。',
            num: '30日结算金额（元）', den: '整体消耗（元）', win: '支付后 30 日结算窗口', obj: '30日结算成熟批次', amt: '结算额 ÷ 整体消耗', ref: '是（扣除 30日内退款退货）', cpn: '分母不含商家券补与佣金', cond: '仅限已满 30 日批次对比', src: '平台原始截图直供（原图已勾选；已升为 B类 · 官方已核实）：依据巨量千川结算 ROI 官方说明确认。'
        }),
        buildMetric({
            id: 'set_90d_roi', name: '90日结算ROI', panelId: 'return_profit', sourceOrigin: 'screenshot', rawPath: '成交与回报 → 结算口径 → 90日结算ROI', cls: 'B', cred: 'official_verified', ftype: 'official', tool: 't04',
            verifyNote: '依据巨量千川结算 ROI 官方口径：90日结算ROI = 90日结算金额 ÷ 整体消耗，适用于耐消品与超长交付服务核销。',
            def: '支付后 90 日结算金额与整体广告消耗的比值。',
            cal: '季度超长周期结算回报官方指标，分母为「整体消耗」。',
            f1: '90日结算 ROI = 90日结算金额 ÷ 整体消耗', vars: '90日结算金额（元）、整体消耗（元）；单位为倍数。',
            f2: '与 30日结算 ROI 对照，量化季度内超长尾退货/退费损耗。',
            purpose: '为长售后与长周期服务型产品提供最终结算验真依据。',
            value: '防止长交付业务在前期误判盈利、在季度末遭遇退费反噬。',
            rel: ['set_90d_amt', 'set_30d_roi'],
            anom: '【上升】长周期交付稳健；【下降】售后/续费退订在 30～90 日爆发；【波动】季节性退换货高峰。',
            method: '对比 30日与 90日差值，定位超长尾流失集中发生在哪个环节。',
            act: '重点优化长周期交付体验、安装质保与售后响应机制。',
            num: '90日结算金额（元）', den: '整体消耗（元）', win: '支付后 90 日结算窗口', obj: '90日结算成熟批次', amt: '结算额 ÷ 整体消耗', ref: '是（扣除 90日内退款退货）', cpn: '分母不含商家券补与佣金', cond: '仅限已满 90 日批次对比', src: '平台原始截图直供（已升为 B类 · 官方已核实）：依据巨量千川结算 ROI 官方说明确认。'
        }),

        /* 板块 06 C类经营账本指标（6 条） */
        buildMetric({
            id: 'ext_gross_profit', name: '毛利 / 毛利率', panelId: 'return_profit', sourceOrigin: 'extended', cls: 'C', tool: 't01',
            def: '净结算销售收入扣除商品直接拿货/生产成本（COGS）后的余额及其占净收入的比例。',
            cal: '基础盈利能力指标；尚未扣除平台服务费、达人佣金、履约退货与营销投放费用。',
            f1: '毛利 = 净销售额 − 商品拿货成本（COGS）；毛利率 = 毛利 ÷ 净销售额 × 100%', vars: '净销售额（元）、COGS（元）；毛利单位为元，毛利率单位为%。',
            f2: '高毛利并不自动代表高净利润，须继续扣除费率、佣金、履约与退货黑洞得出贡献毛利。',
            purpose: '衡量商品本身在定价与供应链端的基本盈利底盘。',
            value: '用于判断某商品是否有足够的利润空间承受流量竞争与退货波动。',
            rel: ['ext_unit_contrib', 'ext_net_profit', 'ext_be_roi'],
            anom: '【上升】售价提升、采购降本或高毛利规格占比增加；【下降】原材料涨价、低价促销或低毛利引流品占比过高；【波动】规格组合切换。',
            method: '按 SKU 逐个核算毛利率，区分“引流款”与“利润款”，核查整体加权毛利率变化。',
            act: '毛利率过薄时切勿硬拼高价付费流量，应优化成本、重塑规格组合或转向高溢价卖点。',
            num: '净销售额 − COGS（元）', den: '净销售额（元）', win: '周 / 月 / 季', obj: 'SKU / 店铺 / 渠道', amt: '结算收入与采购成本口径', ref: '是（应以净销售额计）', cpn: '需扣除商家自掏券补', cond: '仅反映商品本身价差，不等于最终利润', src: 'C类经营账本计算：需接入内部采购/生产成本账本（ERP/财务表）。'
        }),
        buildMetric({
            id: 'ext_unit_contrib', name: '单笔订单贡献利润', panelId: 'return_profit', sourceOrigin: 'extended', cls: 'C', tool: 't01',
            def: '单笔成交订单扣除商品成本、平台技术服务费、达人佣金、正向履约与逆向退货损耗后，在投放广告前可用于承担营销费用的余额。',
            cal: '单品决策最核心的盈亏底盘指标；严禁把未扣退货与履约的“账面毛利”当成贡献利润。',
            f1: '每支付单期望贡献 = 结算率 × (净实收 − COGS) − 发货率 × 正向运费包材 − 签收退货率 × 退单额外逆向损耗', vars: '金额项单位为元/单，比率项为小数或百分比。',
            f2: '保本支付 ROI = 商品标价 ÷ 每支付单期望贡献；保本结算 ROI = (商品标价 × 结算率) ÷ 每支付单期望贡献。',
            purpose: '在花每一分钱打广告之前，先把“卖一单到底最多能拿出多少钱买流量”算得清清楚楚。',
            value: '无历史数据时建立营销基线的唯一科学锚点，杜绝拍脑袋定 ROI 目标。',
            rel: ['ext_be_roi', 'ext_net_profit', 'cost_pay_order', 'ext_gross_profit'],
            anom: '【上升】降本、提价、压退货或降佣金；【下降】退货率上升、券补加大、高佣放量或物流涨价；【波动】大小规格结构切换。',
            method: '将单品价格、券补、服务费、佣金、COGS、正逆向运费与两段退货率代入工具 T01 拆解敏感度。',
            act: '优先治理“对单笔贡献吞噬最大”的一环（通常是签收退货率、券补叠加或低价规格运费占比）。',
            num: '扣除全部变动成本后的期望贡献额（元/单）', den: '无（单笔口径）', win: '单品核算期', obj: '单个支付/结算订单', amt: '真实交易账本口径', ref: '是（已纳入售前与签收退货）', cpn: '仅扣商家自掏券补', cond: '不含广告投放费及公司房租/固定人力', src: 'C类经营账本计算：需结合商家价格、成本、费率、佣金及 ERP 履约退货账本。'
        }),
        buildMetric({
            id: 'ext_net_profit', name: '净利润 / 净利率（经营贡献）', panelId: 'return_profit', sourceOrigin: 'extended', cls: 'C', tool: 't01',
            def: '总贡献利润扣除全部营销投放支出（及约定分摊费用）后真正赚到的最终利润余额及其占比。',
            cal: '营销闭环终局检验指标；口径上需明确注明是否包含房租、固定人力与税负（纯营销交易闭环仅扣变动成本与营销投入）。',
            f1: '经营净利润 = 总贡献利润 − 营销投放支出；净利率 = 经营净利润 ÷ 净结算销售额 × 100%', vars: '利润与支出单位为元，净利率单位为%。',
            f2: '净利率 = 贡献毛利率 − 营销费比（同结算口径下）。',
            purpose: '检验一切增长动作到底是在“赚钱扩张”还是在“亏本冲 GMV”。',
            value: '最终决定策略优先级：当规模增长而净利润下降时，必须停止无效放量、回查漏损瀑布。',
            rel: ['ext_gross_profit', 'ext_unit_contrib', 'ext_cost_ratio'],
            anom: '【上升】结算率稳、毛利高且费比受控；【下降】退货黑洞扩大、券补高佣失控或无效放量；【波动】跨月预售确认与投放错期。',
            method: '在工具 T01/T02 中将 GMV 从支付端逐项扣减至净利润，锁定最大漏损模块。',
            act: '按“利润影响幅度 × 可控确定性”排序治理，优先砍掉净亏且无真实长期复购支撑的环节。',
            num: '总贡献利润 − 营销投放支出（元）', den: '净结算销售额（元）', win: '周 / 月 / 季 / 年', obj: '单品/店铺/渠道', amt: '真实经营现金流口径', ref: '是（全额扣减退款与退货损耗）', cpn: '已扣商家出资券补', cond: '须统一注明是否含公司固定管理费用', src: 'C类经营账本计算：需整合平台结算数据、投放消耗与内部成本费用账本。'
        }),
        buildMetric({
            id: 'ext_be_roi', name: '盈亏平衡 ROI（保本投入产出比）', panelId: 'return_profit', sourceOrigin: 'extended', cls: 'C', tool: 't01',
            def: '在不亏不赚（贡献利润刚好覆盖营销投入）状态下，必须达到的最低投入产出比阈值。',
            cal: '严禁只算一个数字混用——必须区分「保本支付 ROI」「保本结算 ROI」与「全口径保本 MER」。',
            f1: '盈亏平衡 ROI = 1 ÷ 可承担营销费用的贡献毛利率（= 结算额 ÷ 最大可承受营销投入）', vars: '贡献毛利率（小数）、投入产出比（倍数）。',
            f2: '盈亏平衡费比 = 1 ÷ 盈亏平衡 ROI；实际结算 ROI ＞ 保本结算 ROI 即为当期盈利。',
            purpose: '划定营销投放不可逾越的盈亏红线，杜绝主观拍脑袋制定“保本 ROI = 2.0”。',
            value: '无历史数据时建立科学决策基线的核心锚点；当成本或退货率波动时需动态重算。',
            rel: ['ext_be_ratio', 'ext_unit_contrib', 'roi_pay', 'set_14d_roi'],
            anom: '【上升】商品成本涨、退货恶化、券补加大或佣金抬高，保本难度加大；【下降】成本降低、提价或退货压降，盈利门槛变低；【波动】规格结构变动。',
            method: '用工具 T01 分别输出支付口径、结算口径与全口径 MER 三条保本线，严格“同口径对表”。',
            act: '若实际 ROI 低于保本线，首先判定是“成本/退货推高了保本线”还是“流量/转化压低了实际 ROI”，再对症干预。',
            num: '对应口径成交额或结算额（元）', den: '最大可承受营销投入额（元）', win: '随成本与退货率更新', obj: '单品 / 货盘 / 渠道', amt: '交易账本核算口径', ref: '是（已扣预计退货率）', cpn: '须明确是否将商家券补计入分母', cond: '三类保本线必须对应同口径实际面板指标', src: 'C类经营账本计算：由内部商品成本、费率、履约与退货率账本推导。'
        }),
        buildMetric({
            id: 'ext_be_ratio', name: '盈亏平衡费比', panelId: 'return_profit', sourceOrigin: 'extended', cls: 'C', tool: 't02',
            def: '在不亏不赚状态下，营销投入占对应销售额的最高允许百分比。',
            cal: '盈亏平衡 ROI 的倒数表达；与实际营销费比直接相减即为净利率缓冲带。',
            f1: '盈亏平衡费比 = 可承担营销费用的贡献毛利率（= 1 ÷ 盈亏平衡 ROI × 100%）', vars: '百分比（%）。',
            f2: '利润安全边际 = 盈亏平衡费比 − 实际营销费比。',
            purpose: '用更直观的百分比上限管控投放、达人佣金与促销发券总预算。',
            value: '便于预算制定：直接回答“每卖出 100 元最多允许花掉几元做营销”。',
            rel: ['ext_be_roi', 'ext_cost_ratio', 'ext_net_profit'],
            anom: '【上升】毛利提升或履约退货改善，可投空间扩大；【下降】成本与退货挤压，必须压缩营销支出；【波动】活动价格切换。',
            method: '用工具 T02 对券补、佣金、投流费比做敏感性压力测试，确定安全经营区间。',
            act: '实际费比超过盈亏平衡费比时立即冻结无证据的扩量预算并逐项核查失血项。',
            num: '最大可承受营销投入（元）', den: '对应口径销售额（元）', win: '随成本与退货更新', obj: '单品 / 店铺 / 渠道', amt: '交易账本口径', ref: '是', cpn: '须与实际费比一致', cond: '跨品类、跨渠道不可共用同一固定费比上限', src: 'C类经营账本计算：由盈亏平衡 ROI 取倒数得出。'
        }),
        buildMetric({
            id: 'ext_total_mkt_rate', name: '综合营销成本率', panelId: 'return_profit', sourceOrigin: 'extended', cls: 'C', tool: 't02',
            def: '将广告投放消耗、商家自掏券补与达人佣金等全部营销相关支出合并后，占真实结算销售额的比例。',
            cal: '全口径真实营销效率标尺，避免“只算广告费不看高佣与大券”导致的假盈利。',
            f1: '综合营销成本率 = (广告投放消耗 + 达人佣金 + 商家自掏券补) ÷ 真实结算销售额 × 100%', vars: '各项支出与销售额单位均为元；结果单位为%。',
            f2: '全口径 MER（综合投入产出比）= 1 ÷ (综合营销成本率 ÷ 100%)。',
            purpose: '打通投放部门、达人部门与运营促销部门的各自为战，用同一本总账评估营销总效率。',
            value: '识别“广告 ROI 看起来很好但被高佣和大券吃光全部利润”的典型隐性亏损陷阱。',
            rel: ['cost_composite', 'ext_cost_ratio', 'ext_be_ratio'],
            anom: '【上升】多渠道营销动作叠加失控或结算率下滑；【下降】自然复购提升、高佣收紧或券补减量；【波动】大促发券峰值期。',
            method: '拆分广告费率、佣金费率与商家券补率三段堆叠对比，识别最大增长项。',
            act: '收敛高亏叠加（如同时给高佣+大额商家券+高价投流），按全口径 MER 统一考核预算。',
            num: '广告消耗 + 达人佣金 + 商家自掏券补（元）', den: '真实结算销售额（元）', win: '周 / 月 / 季', obj: '全店 / 单品 / 渠道', amt: '现金总成本 ÷ 结算收入', ref: '是（分母为真实结算额）', cpn: '商家券补计入分子', cond: '平台出资补贴不计入商家营销成本', src: 'C类经营账本计算：需整合广告账单、达人佣金账单与商家券补结算表。'
        })
    ];

    window.CourseOS._metricsPart1 = metricsPart1;
    window.CourseOS._kbCore = {
        sourceClasses: sourceClasses,
        credibilityLevels: credibilityLevels,
        formulaTypes: formulaTypes,
        inferenceFieldDefs: inferenceFieldDefs,
        archiveFieldDefs: archiveFieldDefs,
        caliberFieldDefs: caliberFieldDefs,
        rawCatalogTree: rawCatalogTree,
        modLabelMap: modLabelMap,
        abbreviations: abbreviations,
        buildMetric: buildMetric
    };
})();
