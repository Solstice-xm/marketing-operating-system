/* =====================================================================
   独立「营销工具库」目录与 10 要素元数据（8 大分类 · 13 个实操工具）
   严格遵守：默认空值待输入（禁止用虚构数据填充真实结果），演示按钮显式标注模拟数据
   ===================================================================== */
(function () {
    'use strict';

    var categories = [
        { id: 'ops_calc', name: '经营核算工具', desc: 'GMV、收入、利润、费比、盈亏平衡' },
        { id: 'cost_profit', name: '成本利润工具', desc: '综合成本、毛利、净利、利润敏感性' },
        { id: 'ads_eff', name: '投放效率工具', desc: 'ROI、ROAS、CAC、预算分配' },
        { id: 'conv_funnel', name: '成交转化工具', desc: '流量、点击率、转化率、客单价' },
        { id: 'user_eff', name: '用户效率工具', desc: '新客效率、老客效率、复购率、LTV' },
        { id: 'data_diag', name: '数据诊断工具', desc: '环比同比、异常识别、漏斗与退款分析' },
        { id: 'mkt_strategy', name: '营销策略工具', desc: '预算调整、资源分配、多方案模拟' },
        { id: 'review', name: '效果复盘工具', desc: '调整前后对比、目标达成率、策略验证' }
    ];

    var tools = [
        {
            id: 't01', code: 'T01', categoryId: 'ops_calc',
            name: '经营利润与盈亏平衡计算器',
            problem: '卖一单到底赚多少钱？支付、结算与全口径三条保本 ROI（投入产出比）红线分别是多少？',
            scene: '新品定价前核算、无历史数据时建立盈亏基线、切换渠道费率或达人佣金前压力测算。',
            inputDesc: '商品标价、商家自掏券补、平台技术服务费率、达人佣金率、COGS（商品拿货成本）、正向运费包材、售前退款率、签收后退货率、额外逆向损耗。',
            formula: '结算率 = 1 − 售前退款率 − 签收后退货率；\n每支付单期望边际贡献 = 结算率 × (净实收 − COGS) − 发货率 × 正向运费包材 − 签收退货率 × 额外逆向损耗；\n保本支付 ROI = 标价 ÷ 期望贡献；保本结算 ROI = (标价 × 结算率) ÷ 期望贡献。',
            logic: '先按物理履约状态切分未发货退单、发货后签收保留单与签收退货单，再把商家出资券补、平台费、佣金与逆向黑洞全部扣除，输出三条互不混淆的保本红线。',
            outputDesc: '真实结算率、单均净实收、单笔期望贡献利润、保本支付 ROI、保本结算 ROI、全口径保本 MER、结算订单成本上限。',
            limits: '不含公司房租、固定人力与税负（属纯营销交易闭环核算）；商家券补仅填商家出资部分，不含平台补贴。',
            fields: [
                { k: 'price', label: '商品标价', unit: '元', step: '1', req: true },
                { k: 'coupon', label: '商家自掏券补', unit: '元/单', step: '0.5', req: false, defZero: true },
                { k: 'fee', label: '平台技术服务费', unit: '%', step: '0.1', req: true },
                { k: 'comm', label: '达人佣金率', unit: '%', step: '0.5', req: false, defZero: true },
                { k: 'cogs', label: 'COGS（拿货成本）', unit: '元', step: '0.5', req: true },
                { k: 'fwd', label: '正向运费包材', unit: '元/单', step: '0.5', req: true },
                { k: 'preRef', label: '售前退款率(1h+24h)', unit: '%', step: '0.5', req: true },
                { k: 'postRef', label: '签收后退货率', unit: '%', step: '0.5', req: true },
                { k: 'revLoss', label: '退单额外逆向损耗', unit: '元/单', step: '0.5', req: false, defZero: true }
            ],
            demo: { price: 150, coupon: 10, fee: 0.6, comm: 0, cogs: 48, fwd: 8, preRef: 4, postRef: 8, revLoss: 22 },
            relatedKb: [
                { label: '06. 盈亏平衡 ROI', hash: '#/kb/metric/ext_be_roi' },
                { label: '06. 单笔订单贡献利润', hash: '#/kb/metric/ext_unit_contrib' },
                { label: '三层公式库', hash: '#/kb/formulas' }
            ]
        },
        {
            id: 't02', code: 'T02', categoryId: 'cost_profit',
            name: '综合费比与利润敏感性计算器',
            problem: '从 100% 支付 GMV（商品交易总额）出发，钱究竟被退款、券补、佣金、投流还是商品成本吃掉了？退货率上升 5% 会亏多少？',
            scene: '月度经营复盘、定位最大利润漏损口、多方案测算降退货/控券补/控佣金的利润弹性。',
            inputDesc: '周期支付 GMV、商家券补率、平台服务费率、达人佣金率、流量投放费率、售前退款率、签收退货率、COGS 成本率、正向履约率、签收退单逆向损耗率。',
            formula: '真实结算 GMV = 支付 GMV × (1 − 售前退款率 − 签收退货率)；\n经营贡献利润 = 真实结算 GMV − 七项交易成本支出；\n全口径 MER = 真实结算 GMV ÷ (广告消耗 + 达人佣金 + 商家券补)。',
            logic: '以支付 GMV = 100% 做严密闭合瀑布拆解，同步计算「仅退货造成的白烧广告费 + 双向履约折损」黑洞额及 +5 pct 退货敏感性冲击。',
            outputDesc: '真实结算 GMV、全口径 MER 与保本线、贡献利润与净利率、闭合瀑布图、退货黑洞额、退货率 +5 pct 利润敏感度。',
            limits: '不含固定管理费用与税负；若预售跨期尚未完结，需剔除未确认尾款后再核算。',
            fields: [
                { k: 'gmv', label: '周期支付 GMV', unit: '元', step: '1000', req: true },
                { k: 'coupon', label: '商家自掏券补率', unit: '%', step: '0.5', req: false, defZero: true },
                { k: 'fee', label: '平台技术服务费率', unit: '%', step: '0.1', req: true },
                { k: 'comm', label: '达人佣金率', unit: '%', step: '0.5', req: false, defZero: true },
                { k: 'ads', label: '流量投放费率', unit: '%', step: '0.5', req: true },
                { k: 'preRef', label: '售前退款率', unit: '%', step: '0.5', req: true },
                { k: 'postRef', label: '签收后退货率', unit: '%', step: '0.5', req: true },
                { k: 'cogs', label: 'COGS 拿货成本率', unit: '%', step: '0.5', req: true },
                { k: 'fwd', label: '正向履约包材率', unit: '%', step: '0.5', req: true },
                { k: 'revLoss', label: '退单额外逆向损耗率', unit: '%', step: '1', req: false, defZero: true }
            ],
            demo: { gmv: 1000000, coupon: 6, fee: 0.6, comm: 5, ads: 28, preRef: 8, postRef: 12, cogs: 32, fwd: 5, revLoss: 25 },
            relatedKb: [
                { label: '06. 综合营销成本率', hash: '#/kb/metric/ext_total_mkt_rate' },
                { label: '06. 净利润 / 净利率', hash: '#/kb/metric/ext_net_profit' },
                { label: '盈利诊断体系', hash: '#/kb/diagnostics' }
            ]
        },
        {
            id: 't03', code: 'T03', categoryId: 'cost_profit',
            name: '多口径单均成本计算器',
            problem: '支付、1小时净、24小时净、14日结算四个阶段的每一笔订单真实获取成本差了多少？',
            scene: '核算单笔获客负担、对比「纯投放消耗」与「综合成本」的差额。',
            inputDesc: '整体消耗、综合成本、整体成交订单数、1h/24h 净成交订单数、14日结算订单数。',
            formula: '某口径单均成本 = 对应成本 ÷ 对应有效订单数；\n非广告附加单均成本 = 单均综合成本 − 单均纯投放成本。',
            logic: '将总成本按不同成熟度有效订单数分层摊销，直观呈现退款对真实单均成本的放大效应。',
            outputDesc: '整体成交单均成本、1h/24h 净单均成本与综合成本、14日结算订单成本、退款成本放大倍数。',
            limits: '不同时间窗订单须取自同一批下单日期，否则跨期分母错配会导致成本失真。',
            fields: [
                { k: 'spend', label: '整体消耗（广告）', unit: '元', step: '100', req: true },
                { k: 'comp', label: '综合成本（可选）', unit: '元', step: '100', req: false },
                { k: 'payOrd', label: '整体成交订单数', unit: '笔', step: '1', req: true },
                { k: 'ord1h', label: '1小时净成交订单数', unit: '笔', step: '1', req: false },
                { k: 'ord24h', label: '24小时净成交订单数', unit: '笔', step: '1', req: false },
                { k: 'ord14d', label: '14日结算订单数', unit: '笔', step: '1', req: false }
            ],
            demo: { spend: 50000, comp: 58000, payOrd: 1200, ord1h: 1150, ord24h: 1090, ord14d: 960 },
            relatedKb: [
                { label: '05. 综合成本（E类）', hash: '#/kb/metric/cost_composite' },
                { label: '05. 14日结算订单成本', hash: '#/kb/metric/cost_14d_settle' },
                { label: '十一组口径差异', hash: '#/kb/calibers' }
            ]
        },
        {
            id: 't04', code: 'T04', categoryId: 'ads_eff',
            name: 'ROI 与 ROAS 多口径核算器',
            problem: '统一测算支付口径、净成交口径与结算口径下的 ROI（投入产出比）/ ROAS（广告支出回报率）及对应费比，防跨口径误比。',
            scene: '日常投放汇报、对比表观支付 ROI 与真实结算 ROI 水分、换算 ACOS（广告费比）。',
            inputDesc: '整体消耗、整体成交金额、24h 净成交金额、14日结算金额、整体成交订单数、选填商家券补与达人佣金。',
            formula: 'ROI = 对应成交额 ÷ 整体消耗；广告费比 ACOS = 1 ÷ ROI × 100%；\n全口径 MER = 14日结算额 ÷ (整体消耗 + 券补 + 佣金)。',
            logic: '并行输出支付、24h 净、14日结算与全口径 MER 四组回报率，直观标出表观与真账落差。',
            outputDesc: '支付 ROI / 费比、24h 净 ROI、14日结算 ROI / 费比、全口径 MER、支付订单均价 AOV、支付→结算折损幅度。',
            limits: '国内电商后台常将 ROAS 简称为 ROI；若分母改为综合成本须自行核对官方文档差额构成。',
            fields: [
                { k: 'spend', label: '整体消耗（广告）', unit: '元', step: '100', req: true },
                { k: 'payAmt', label: '整体成交金额', unit: '元', step: '100', req: true },
                { k: 'payOrd', label: '整体成交订单数', unit: '笔', step: '1', req: false },
                { k: 'amt24h', label: '24小时净成交金额', unit: '元', step: '100', req: false },
                { k: 'amt14d', label: '14日结算金额', unit: '元', step: '100', req: false },
                { k: 'extraMkt', label: '商家券补+达人佣金', unit: '元', step: '100', req: false, defZero: true }
            ],
            demo: { spend: 40000, payAmt: 120000, payOrd: 800, amt24h: 108000, amt14d: 96000, extraMkt: 10000 },
            relatedKb: [
                { label: '06. 整体支付ROI', hash: '#/kb/metric/roi_pay' },
                { label: '06. 14日结算ROI', hash: '#/kb/metric/set_14d_roi' },
                { label: '英文缩写速查表', hash: '#/kb/abbrs' }
            ]
        },
        {
            id: 't05', code: 'T05', categoryId: 'conv_funnel',
            name: '成交漏斗与流量转化测算工具',
            problem: '曝光→点击→加购→下单→支付→结算全链路每一层转化率是多少？CPM/CPC 与 Net GPM 放量线是否达标？',
            scene: '需要补充前端流量报表数据，排查点击率、转化率、客单价或放量瓶颈。',
            inputDesc: '曝光量、点击量、投放消耗、访客数 UV（选填）、加购人数（选填）、成交订单数、成交金额、结算率（%）、目标结算 ROI。',
            formula: 'CTR = 点击 ÷ 曝光；CPC = 消耗 ÷ 点击；CPM = 消耗 ÷ (曝光÷1,000)；\n点击后转化率 = 成交订单 ÷ 点击；Net GPM = (成交金额 ÷ 曝光 × 1,000) × 结算率。',
            logic: '沿流量获取→点击进店→加购/支付→千次展现净值逐层计算，自动判定当前放量是否跑赢 CPM × 目标结算 ROI。',
            outputDesc: 'CTR、CPC、CPM、UV 转化率、加购率、点击后支付转化率、订单均价 AOV、Gross/Net GPM 与放量差额。',
            limits: '当前平台 6 张截图不含曝光/点击/UV/加购数据（D 类），须从广告前端报表与店铺漏斗导入真实数值。',
            fields: [
                { k: 'imp', label: '曝光量（展现量）', unit: '次', step: '1000', req: true },
                { k: 'clk', label: '点击量', unit: '次', step: '10', req: true },
                { k: 'spend', label: '投放消耗', unit: '元', step: '100', req: true },
                { k: 'uv', label: 'UV（独立访客数）', unit: '人', step: '10', req: false },
                { k: 'cart', label: '加购人数', unit: '人', step: '1', req: false },
                { k: 'ord', label: '成交订单数', unit: '笔', step: '1', req: true },
                { k: 'gmv', label: '整体成交金额', unit: '元', step: '100', req: true },
                { k: 'setRate', label: '预计/实测结算率', unit: '%', step: '1', req: false },
                { k: 'targetRoi', label: '目标结算 ROI', unit: '倍', step: '0.1', req: false }
            ],
            demo: { imp: 500000, clk: 18000, spend: 30000, uv: 15000, cart: 1500, ord: 420, gmv: 63000, setRate: 85, targetRoi: 1.8 },
            relatedKb: [
                { label: '01. CPM（千次展现成本）', hash: '#/kb/metric/ext_cpm' },
                { label: '01. CTR（点击率）', hash: '#/kb/metric/ext_ctr' },
                { label: '03. CVR（支付转化率）', hash: '#/kb/metric/ext_cvr' }
            ]
        },
        {
            id: 't06', code: 'T06', categoryId: 'user_eff',
            name: '新客效率分析工具（分层解锁）',
            problem: '现有平台数据能算清哪些新客指标？补齐新客独立投入和去重人数后，真实新客 CAC 与新客 ROI 是多少？',
            scene: '日常新客成交结构监控，以及独立新客专链实测后的真 CAC / 真新客 ROI 核算。',
            inputDesc: '必填（平台直算层）：新客支付订单数、新客支付金额、老客支付金额（同为不含今日）。选填（额外数据解锁层）：去重新客人数、新客独立归因营销投入、整体消耗。',
            formula: '【可直算】新客订单均价 = 新客额 ÷ 新客单；新客金额占比 = 新客额 ÷ (新客额 + 老客额)；\n【需补数据解锁】新客 CAC = 新客独立投入 ÷ 新客去重人数；新客营销 ROI = 新客额 ÷ 新客独立投入。',
            logic: '严格隔离“截图可直算层”与“需额外数据解锁层”，缺少独立投入时明确锁定 CAC / 新客 ROI，拒绝按成交占比硬拆整体消耗。',
            outputDesc: '新客订单均价、新客金额占比、新客订单占比、表观新客保底下限（若填整体消耗）；解锁后输出真实新客 CAC 与新客营销 ROI。',
            limits: '严禁用订单数代替去重新客人数算 CAC，严禁用成交占比硬拆混跑整体消耗。',
            fields: [
                { k: 'newOrd', label: '新客支付订单数(不含今日)', unit: '笔', step: '1', req: true },
                { k: 'newAmt', label: '新客支付金额(不含今日)', unit: '元', step: '100', req: true },
                { k: 'oldOrd', label: '老客支付订单数(不含今日)', unit: '笔', step: '1', req: false },
                { k: 'oldAmt', label: '老客支付金额(不含今日)', unit: '元', step: '100', req: true },
                { k: 'totalSpend', label: '大盘整体消耗（算保底下限）', unit: '元', step: '100', req: false },
                { k: 'newUsers', label: '[补数据] 新客去重人数', unit: '人', step: '1', req: false },
                { k: 'newSpend', label: '[补数据] 新客独立营销投入', unit: '元', step: '100', req: false }
            ],
            demo: { newOrd: 600, newAmt: 90000, oldOrd: 500, oldAmt: 110000, totalSpend: 70000, newUsers: 560, newSpend: 48000 },
            relatedKb: [
                { label: '新客效率分析专题', hash: '#/kb/topic-new' },
                { label: '08. 新客支付金额', hash: '#/kb/metric/user_new_amt' },
                { label: '08. 新客 CAC（D类）', hash: '#/kb/metric/ext_new_cac' }
            ]
        },
        {
            id: 't07', code: 'T07', categoryId: 'user_eff',
            name: '老客效率与复购分析工具',
            problem: '老客基本盘稳不稳？会员渗透率、老客均价、购买频次与队列复购率如何表现？',
            scene: '老客月度复盘、会员权益效果评估与不同经营模式复购率校验。',
            inputDesc: '老客支付订单数、老客支付金额、新客支付金额（不含今日）；选填会员数据、老客去重人数、观察期复购人数与批次总人数。',
            formula: '老客订单均价 = 老客额 ÷ 老客单；老客金额占比 = 老客额 ÷ (新客额 + 老客额)；\n【补数据】老客购买频次 = 老客单 ÷ 老客去重人数；队列复购率 = 复购人数 ÷ 批次初始总人数 × 100%。',
            logic: '分层呈现截图直算结构与需补用户级数据后的经营效率指标，避免把订单数当作老客人数。',
            outputDesc: '老客订单均价、老客金额占比、会员金额渗透率、老客购买频次、队列复购率与老客专项 ROI（若填独立投入）。',
            limits: '快消、耐消、服务、虚拟产品的复购观察窗口各不相同，禁止跨模式套用固定合格线。',
            fields: [
                { k: 'oldOrd', label: '老客支付订单数(不含今日)', unit: '笔', step: '1', req: true },
                { k: 'oldAmt', label: '老客支付金额(不含今日)', unit: '元', step: '100', req: true },
                { k: 'newAmt', label: '新客支付金额(不含今日)', unit: '元', step: '100', req: true },
                { k: 'memAmt', label: '会员支付金额（选填）', unit: '元', step: '100', req: false },
                { k: 'nonMemAmt', label: '非会员支付金额（选填）', unit: '元', step: '100', req: false },
                { k: 'oldUsers', label: '[补数据] 老客去重人数', unit: '人', step: '1', req: false },
                { k: 'cohortBase', label: '[补数据] 观察批次总人数', unit: '人', step: '1', req: false },
                { k: 'repUsers', label: '[补数据] 窗口内复购人数', unit: '人', step: '1', req: false }
            ],
            demo: { oldOrd: 500, oldAmt: 110000, newAmt: 90000, memAmt: 125000, nonMemAmt: 75000, oldUsers: 380, cohortBase: 1000, repUsers: 280 },
            relatedKb: [
                { label: '老客效率与新老客对比', hash: '#/kb/topic-old' },
                { label: '08. 老客支付金额', hash: '#/kb/metric/user_old_amt' },
                { label: '08. 老客复购率（D类）', hash: '#/kb/metric/ext_old_repurchase_rate' }
            ]
        },
        {
            id: 't08', code: 'T08', categoryId: 'user_eff',
            name: '新客 30 日 LTV（长周期价值）计算器',
            problem: '满 30 天成熟批次新客，人均净成交价值、人均贡献毛利和 K30（30日复购放大倍数）到底是多少？',
            scene: '自建透明 30 日价值账本，校对平台「新客30日长周期价值」是否虚高。',
            inputDesc: '批次新客去重人数、首单净成交金额、30日内复购净成交金额、综合贡献毛利率（%）、二次复购触达/券补总费用（选填）。',
            formula: '30日累计净成交 = 首单净额 + 30日复购净额；K30 = 累计净成交 ÷ 首单净额；\n30日人均净成交价值 = 累计净成交 ÷ 新客人数；\n30日人均贡献毛利 = (累计净成交 × 贡献毛利率 − 二次触达券补费) ÷ 新客人数。',
            logic: '严格区分「收入流水」「净成交收入」「真实贡献毛利」三层口径，杜绝拿收入放大倍数盲目补贴首单亏损。',
            outputDesc: 'K30 放大倍数、30日人均净成交价值、30日人均贡献毛利、扣除二次费用后的单客净造血额。',
            limits: '仅适用于已满 30 日的成熟批次；低频耐消品 30 日未复购属正常物理规律。',
            fields: [
                { k: 'cohortUsers', label: '满30日批次新客人数', unit: '人', step: '1', req: true },
                { k: 'firstNet', label: '首单累计净成交金额', unit: '元', step: '100', req: true },
                { k: 'repNet', label: '30日内复购净成交金额', unit: '元', step: '100', req: true },
                { k: 'gmRate', label: '综合贡献毛利率', unit: '%', step: '1', req: true },
                { k: 'repCost', label: '二次复购触达/券补费', unit: '元', step: '100', req: false, defZero: true }
            ],
            demo: { cohortUsers: 1000, firstNet: 130000, repNet: 45000, gmRate: 48, repCost: 6000 },
            relatedKb: [
                { label: '新客30日价值专题', hash: '#/kb/topic-ltv30' },
                { label: '08. 新客30日长周期价值', hash: '#/kb/metric/user_new_ltv30' },
                { label: '08. 30日新客人均贡献毛利', hash: '#/kb/metric/ext_ltv30_gp_arpu' }
            ]
        },
        {
            id: 't09', code: 'T09', categoryId: 'user_eff',
            name: 'LTV / CAC 与获客回收测算工具',
            problem: '花当前 CAC（获客成本）拉来的新客，30 天或完整周期内能不能回本？投入杠杆倍数是多少？',
            scene: '评估案例 A/B/C/D（如 CAC 上升但 30 日价值同步上升）到底该加量还是该止损。',
            inputDesc: '新客 CAC（元/人）、30日人均净成交价值（元/人，选填）、30日人均贡献毛利（元/人）、长周期预期累计贡献毛利（选填）。',
            formula: '毛利版 LTV/CAC = 人均贡献毛利 ÷ CAC；\n30日获客回收比 = (30日人均贡献毛利 ÷ CAC) × 100%；净单客收益 = 贡献毛利 − CAC。',
            logic: '同屏对比“收入版”与“毛利版”两组比值，严防误用收入版高倍数做亏损扩张决策。',
            outputDesc: '30日收入版比值、30日毛利版 LTV/CAC、30日获客回收比、单客净盈亏额、长周期参考比值。',
            limits: '长周期预期值不得由短期数据拍脑袋乘倍数生成，必须基于满期历史队列滚动校准。',
            fields: [
                { k: 'cac', label: '新客 CAC（获客成本）', unit: '元/人', step: '1', req: true },
                { k: 'ltv30Gp', label: '30日人均贡献毛利', unit: '元/人', step: '1', req: true },
                { k: 'ltv30Rev', label: '30日人均净成交额（对比）', unit: '元/人', step: '1', req: false },
                { k: 'ltvLongGp', label: '实测长周期累计贡献毛利', unit: '元/人', step: '1', req: false }
            ],
            demo: { cac: 70, ltv30Gp: 78, ltv30Rev: 169, ltvLongGp: 115 },
            relatedKb: [
                { label: '新客30日价值专题(四案例)', hash: '#/kb/topic-ltv30' },
                { label: '08. 30日 LTV/CAC', hash: '#/kb/metric/ext_ltv_cac_30d' }
            ]
        },
        {
            id: 't10', code: 'T10', categoryId: 'data_diag',
            name: '退款与净成交 / 结算折损测算工具',
            problem: '真实实付比有多少？退款究竟发生在 1h 逼单、24h 比价还是签收后 14d 体验/品控段？',
            scene: '售后暴增复盘、区分售前话术问题与后端物流/品控问题、剥离券补水分。',
            inputDesc: '整体成交金额、用户实际支付金额、24h 净成交金额结算率、24h 净成交订单结算率、14日 GMV 结算率、14日订单结算率、1h/24h 退款率（选填）。',
            formula: '实付比 = 用户实付 ÷ 整体成交金额；\nGMV 延迟退款剪刀差 = 24h净成交金额结算率 − 14日GMV结算率；\n订单延迟退款剪刀差 = 24h净成交订单结算率 − 14日订单结算率。',
            logic: '严格强制“金额减金额、订单减订单”同单位运算，并内置物理单调性校验（1h退款率≤24h退款率，实付≤总额）。',
            outputDesc: '实付比与券补水分%、GMV/订单双剪刀差、14日大单/小单退款倾向提示、异常段定位建议。',
            limits: '必须取自同一批已满 14 日的下单日期；若含预售订单须剔除未完结批次。',
            fields: [
                { k: 'gmv', label: '整体成交金额', unit: '元', step: '100', req: true },
                { k: 'userPay', label: '用户实际支付金额', unit: '元', step: '100', req: true },
                { k: 's24Gmv', label: '24h净成交金额结算率', unit: '%', step: '0.5', req: true },
                { k: 's24Ord', label: '24h净成交订单结算率', unit: '%', step: '0.5', req: false },
                { k: 's14Gmv', label: '14日GMV结算率', unit: '%', step: '0.5', req: true },
                { k: 's14Ord', label: '14日订单结算率', unit: '%', step: '0.5', req: false },
                { k: 'r1h', label: '1h退款率（选填）', unit: '%', step: '0.5', req: false },
                { k: 'r24h', label: '24h退款率（选填）', unit: '%', step: '0.5', req: false }
            ],
            demo: { gmv: 200000, userPay: 162000, s24Gmv: 92, s24Ord: 93, s14Gmv: 78, s14Ord: 84, r1h: 3, r24h: 8 },
            relatedKb: [
                { label: '07. 签收后延迟退款剪刀差', hash: '#/kb/metric/ext_lag_refund_gap' },
                { label: '07. 14日GMV结算率', hash: '#/kb/metric/set_14d_gmv_rate' },
                { label: '退款与结算诊断体系', hash: '#/kb/diagnostics' }
            ]
        },
        {
            id: 't11', code: 'T11', categoryId: 'data_diag',
            name: '指标环比同比与历史基线异常诊断工具',
            problem: '本期核心指标相对自身历史基线到底变好了还是恶化了？多花的预算换回了多少边际增量？',
            scene: '周会/月会经营诊断、扩量后是否发生“边际递减/洗老客”快速验算。',
            inputDesc: '基期与本期同长度周期的综合成本、成交金额、结算率（%）、新客成交额（选填）、老客成交额（选填）。',
            formula: 'Δ 指标 = 本期 − 基期；变化率 = Δ ÷ 基期 × 100%；\n边际增量 ROI = Δ 成交金额 ÷ Δ 成本；增量新客贡献比 = Δ 新客额 ÷ Δ 总成交额。',
            logic: '用自身历史基线替代拍脑袋行业均值，重点突出 Δ 边际变化量与新增预算流向。',
            outputDesc: '各指标 Δ 变化量与环比变化率、边际增量 ROI、增量新客贡献比、异常优先级诊断提示。',
            limits: '两期对比必须天数相同、成熟度相同且尽可能剔除大促/断货等极端事件。',
            fields: [
                { k: 'c1', label: '基期综合成本', unit: '元', step: '100', req: true },
                { k: 'c2', label: '本期综合成本', unit: '元', step: '100', req: true },
                { k: 'g1', label: '基期成交金额', unit: '元', step: '100', req: true },
                { k: 'g2', label: '本期成交金额', unit: '元', step: '100', req: true },
                { k: 'n1', label: '基期新客金额（选填）', unit: '元', step: '100', req: false },
                { k: 'n2', label: '本期新客金额（选填）', unit: '元', step: '100', req: false },
                { k: 'o1', label: '基期老客金额（选填）', unit: '元', step: '100', req: false },
                { k: 'o2', label: '本期老客金额（选填）', unit: '元', step: '100', req: false }
            ],
            demo: { c1: 200000, c2: 300000, g1: 500000, g2: 770000, n1: 200000, n2: 220000, o1: 300000, o2: 550000 },
            relatedKb: [
                { label: '三维指标关系网络', hash: '#/kb/network' },
                { label: '八大经营问题诊断体系', hash: '#/kb/diagnostics' }
            ]
        },
        {
            id: 't12', code: 'T12', categoryId: 'mkt_strategy',
            name: '多方案预算分配与资源模拟工具',
            problem: '手头有一笔总营销预算，怎么在「拉新投放 / 老客复购 / 内容搜索协同」三条渠道间分配能实现最高预期贡献利润？',
            scene: '月度/大促预算排期、多方案（保守/平衡/激进）利润模拟与对比。',
            inputDesc: '总预算、三类渠道各自的分配占比（%）、预期结算 ROI、对应综合贡献毛利率（%）。',
            formula: '各渠道预算 = 总预算 × 占比；预期结算额 = 渠道预算 × 预期结算 ROI；\n预期净贡献利润 = ∑ (预期结算额 × 贡献毛利率 − 渠道预算)。',
            logic: '自动校验三项预算占比合计是否等于 100%，并支持将不同分配组合保存为方案 A/B/C 横向比对。',
            outputDesc: '各渠道预算与产出明细、加权综合结算 ROI、总预期结算额、总预期净贡献利润、占比合规校验。',
            limits: '预期 ROI 为规划假设，实际执行必须基于边际递减规律分批小步验证，不可一次砸满。',
            fields: [
                { k: 'budget', label: '总营销预算', unit: '元', step: '1000', req: true },
                { k: 'p1', label: '渠道A(拉新)预算占比', unit: '%', step: '1', req: true },
                { k: 'r1', label: '渠道A 预期结算ROI', unit: '倍', step: '0.1', req: true },
                { k: 'p2', label: '渠道B(老客/会员)占比', unit: '%', step: '1', req: true },
                { k: 'r2', label: '渠道B 预期结算ROI', unit: '倍', step: '0.1', req: true },
                { k: 'p3', label: '渠道C(搜索/协同)占比', unit: '%', step: '1', req: true },
                { k: 'r3', label: '渠道C 预期结算ROI', unit: '倍', step: '0.1', req: true },
                { k: 'cmRate', label: '综合贡献毛利率', unit: '%', step: '1', req: true }
            ],
            demo: { budget: 100000, p1: 55, r1: 2.0, p2: 20, r2: 4.2, p3: 25, r3: 3.1, cmRate: 42 },
            relatedKb: [
                { label: '06. 盈亏平衡费比', hash: '#/kb/metric/ext_be_ratio' },
                { label: '六阶段操盘流程', hash: '#/kb/overview' }
            ]
        },
        {
            id: 't13', code: 'T13', categoryId: 'review',
            name: '营销策略调整前后对比与效果验证工具',
            problem: '上一次执行的营销调整到底有没有效？目标达成率是多少？护栏指标（如结算率/利润）有没有被拖垮？',
            scene: '单变量实验复盘、周期性经营复盘与经验沉淀验收。',
            inputDesc: '调整前与调整后同长度周期的核心目标值（如结算成交额）、实测结算额、营销投入、结算率（%）与净利润。',
            formula: '目标达成率 = 调整后实测值 ÷ 设定目标值 × 100%；\nROI 变化 = 调整后 ROI − 调整前 ROI；净利润增量 = 调整后利润 − 调整前利润。',
            logic: '拒绝仅凭“销售额涨了”宣布成功——同时核查目标达成率、投入产出比变化与结算率/利润护栏指标。',
            outputDesc: '目标达成率、成交/利润/ROI 净变化、护栏指标安全检验、复盘结论判定（有效固化 / 局部改善 / 建议回退）。',
            limits: '须确保调整前后周期未同时叠加其他重大变量，且均已走完对应的物理退款/结算观察窗口。',
            fields: [
                { k: 'targetRev', label: '设定结算成交目标', unit: '元', step: '1000', req: true },
                { k: 'beforeRev', label: '调整前结算成交额', unit: '元', step: '1000', req: true },
                { k: 'afterRev', label: '调整后结算成交额', unit: '元', step: '1000', req: true },
                { k: 'beforeCost', label: '调整前总营销投入', unit: '元', step: '500', req: true },
                { k: 'afterCost', label: '调整后总营销投入', unit: '元', step: '500', req: true },
                { k: 'beforeSet', label: '调整前结算率', unit: '%', step: '0.5', req: false },
                { k: 'afterSet', label: '调整后结算率', unit: '%', step: '0.5', req: false },
                { k: 'beforeProfit', label: '调整前贡献净利润', unit: '元', step: '500', req: false },
                { k: 'afterProfit', label: '调整后贡献净利润', unit: '元', step: '500', req: false }
            ],
            demo: { targetRev: 300000, beforeRev: 240000, afterRev: 315000, beforeCost: 85000, afterCost: 98000, beforeSet: 79, afterSet: 84, beforeProfit: 22000, afterProfit: 41000 },
            relatedKb: [
                { label: '六阶段操盘流程', hash: '#/kb/overview' },
                { label: '八大经营问题诊断体系', hash: '#/kb/diagnostics' }
            ]
        }
    ];

    window.CourseOS.toolsCatalog = {
        categories: categories,
        tools: tools,
        findById: function (id) {
            return tools.find(function (t) { return t.id === id; }) || null;
        },
        getCategoryName: function (catId) {
            var c = categories.find(function (x) { return x.id === catId; });
            return c ? c.name : catId;
        }
    };
})();
