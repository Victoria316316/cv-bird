/* The Magpie Papers — lightweight trilingual layer.
   Source copy stays in English; locale changes only affect presentation.
   No dependency, build step, or page reload required. */
(() => {
  "use strict";

  const pairs = [
    ["The Magpie Papers · CHEN JINGYI — An Interactive Dossier", "鹊影手记 · CHEN JINGYI — 交互式个人档案"],
    ["THE MAGPIE PAPERS", "鹊影手记"],
    ["AN INTERACTIVE DOSSIER · CHEN JINGYI", "交互式个人档案 · CHEN JINGYI"],
    ["Ambient score", "背景配乐"],
    ["SCORE", "配乐"],
    ["SCORE ON", "配乐已开启"],
    ["Select language", "选择语言"],
    ["Exhibit index", "展件目录"],
    ["CASE FILE Nº 316 — PERSONAL DOSSIER", "档案编号 Nº 316 — 个人档案"],
    ["THE MAGPIE", "鹊影"],
    ["PAPERS", "手记"],
    ["Art, technology & business — from animation", "艺术、科技与商业——从动画创作"],
    ["to brands, communities and city stages.", "到品牌、社群与城市舞台。"],
    ["OPEN THE DOSSIER", "打开个人档案"],
    ["PROLOGUE — A SUMMARY FOR THE RECORD", "序章 — 个人简介"],
    ["Chen Jingyi trained as an animator, then took that eye for story into brand campaigns, international trade and social enterprise. She has run a music-festival vendor floor, founded a cat café that funds animal rescue, and led a five-department student union. She is now reading for an MSc in Arts Technology & Business at Lingnan University — looking for the place where art, technology and business meet.", "陈靖怡接受过动画专业训练，并将叙事与视觉表达能力延伸至品牌活动、国际贸易与社会企业实践。她曾统筹音乐节商户区域、创办支持动物救助的校园猫咖，并带领由五个部门组成的学生组织。目前，她正在岭南大学攻读艺术科技与商业理学硕士，持续探索艺术、科技与商业的交汇点。"],
    ["MSC ARTS TECHNOLOGY & BUSINESS, LINGNAN UNIVERSITY · NOW READING · 2026", "岭南大学 · 艺术科技与商业理学硕士在读 · 2026"],

    ["OPENING", "序幕"],
    ["EDUCATION", "教育背景"],
    ["BUSINESS", "国际商务"],
    ["FESTIVAL", "音乐节运营"],
    ["CAT ISLAND", "猫岛咖啡"],
    ["LEADERSHIP", "校园领导力"],
    ["MARKETING", "社群营销"],
    ["CITY", "城市与文化"],
    ["TOOLKIT", "创意工具箱"],
    ["CONTACT", "联系方式"],

    ["EXHIBIT 01 · EDUCATION", "展件 01 · 教育背景"],
    ["The Film-School Years", "动画求学岁月"],
    ["A reel, not a line.", "不止是一行履历，而是一卷胶片。"],
    ["Drag the strip", "拖动胶片"],
    ["— every frame is a year of training.", "— 每一格，都是一年的专业训练。"],
    ["OPEN EXHIBIT ↗", "打开展件 ↗"],
    ["Open exhibit: The Film-School Years", "打开展件：动画求学岁月"],
    ["Crimson engraving of an old film projector, loose reels and a cone of projection light", "深红色版画风格的老式放映机、散落胶片卷与投影光束。"],
    ["PLATE I · THE PROJECTION ROOM", "图版 I · 放映室"],
    ["EXHIBIT 01 / EDUCATION", "展件 01 / 教育背景"],
    ["CLICK TO ENTER ↗", "点击进入 ↗"],
    ["DRAG", "拖动"],
    ["DOSSIER NOTES · EDUCATION", "档案注记 · 教育背景"],
    ["Lingnan University", "岭南大学"],
    ["— MSc in Arts Technology & Business,", "— 艺术科技与商业理学硕士，"],
    ["in progress", "在读"],
    ["Guangdong Neusoft University", "广东东软学院"],
    ["— BFA in Animation, Sept 2022 – Jun 2026.", "— 动画学士，2022年9月—2026年6月。"],
    ["Digital Film & Post-Production —", "数字影视与后期制作 —"],
    ["Original Animation Design —", "原创动画设计 —"],

    ["EXHIBIT 02 · INTERNATIONAL BUSINESS", "展件 02 · 国际商务"],
    ["A Denim Order Book", "丹宁订单簿"],
    ["Three months in international trade,", "三个月的国际贸易实习经历，"],
    ["kept as a ledger", "以账簿形式留存"],
    [". Run your cursor down the entries.", "。沿着记录，逐项查看。"],
    ["Crimson engraving of a denim trading desk with fabric rolls, an order ledger and a brass lamp", "深红色版画风格的丹宁布料交易桌，摆放着布卷、订单账簿与黄铜台灯。"],
    ["PLATE II · THE TRADING DESK", "图版 II · 贸易工作台"],
    ["EXHIBIT 02 / BUSINESS", "展件 02 / 商业实践"],
    ["ORDER BOOK — DENIM EXPORTS", "订单簿 — 丹宁出口"],
    ["Huizhou Century Sunshine Development Co., Ltd.", "惠州世纪阳光发展有限公司"],
    ["AUTUMN / WINTER · 2025", "2025 · 秋冬季"],
    ["KEPT BY C.J.Y. · TRADE INTERN", "记录人 C.J.Y. · 外贸实习生"],
    ["SEPT — DEC 2025", "2025年9月—12月"],
    ["30+ ORDERS", "30+ 笔订单"],
    ["COMPLETED", "已完成"],
    ["overseas clients", "海外客户"],
    ["orders assisted", "协助跟进订单"],
    ["quotations & documents", "报价与文件"],
    ["DOSSIER NOTES · INTERNATIONAL BUSINESS & MARKETING", "档案注记 · 国际业务与市场营销"],
    ["Communicated with overseas clients on denim enquiries and orders — engaged with", "与海外客户沟通丹宁产品询盘及订单，服务"],
    ["20+ clients", "20+ 位客户"],
    ["and assisted", "并协助完成"],
    ["30+ completed orders", "30+ 笔订单"],
    ["Prepared", "协助编制"],
    ["English quotations", "英文报价单"],
    [", compared prices and compiled order documents.", "，比较价格并整理订单文件。"],
    ["Followed up product quality and reported progress to clients promptly, supporting satisfaction and repeat purchases.", "跟进产品质量并及时向客户反馈进度，支持客户满意度与复购。"],
    ["Huizhou Century Sunshine Development Co., Ltd. · Sept 2025 — Dec 2025", "惠州世纪阳光发展有限公司 · 2025年9月—12月"],

    ["ENQUIRIES — answered overseas denim enquiries across", "询盘 — 回复丹宁产品海外询盘，覆盖"],
    ["20+ CLIENTS", "20+ 位客户"],
    ["QUOTATIONS — prepared", "报价 — 编制"],
    [", compared prices", "，比较价格"],
    ["EN / CIF", "英文 / CIF"],
    ["DOCUMENTS — compiled and checked order files", "文件 — 整理并核对订单资料"],
    ["QUALITY — followed up product quality with the factory", "品质 — 与工厂跟进产品质量"],
    ["QC PASS", "质检跟进"],
    ["AFTER-SALES — reported progress;", "售后 — 汇报进度；"],
    ["satisfaction & repeat buys", "客户满意度与复购"],
    ["REPEAT ✓", "复购 ✓"],

    ["EXHIBIT 03 · BRAND OPERATIONS", "展件 03 · 品牌运营"],
    ["Before the Music Begins", "音乐响起之前"],
    ["Operations director for the Foshan Galaxy Music Festival.", "担任佛山 Galaxy 音乐节运营总监。"],
    ["Tick the call-sheet", "勾选执行清单"],
    ["the way a stage manager would.", "像舞台监督一样逐项确认。"],
    ["Crimson engraving of a music festival vendor zone with striped booths, string lights and a distant stage", "深红色版画风格的音乐节商户区，呈现条纹摊位、串灯与远处舞台。"],
    ["PLATE III · THE VENDOR ZONE", "图版 III · 商户区域"],
    ["EXHIBIT 03 / FESTIVAL", "展件 03 / 音乐节"],
    ["SHOW CALL SHEET", "演出执行单"],
    ["GALAXY MUSIC FESTIVAL · FOSHAN · VENDOR ZONE", "佛山 Galaxy 音乐节 · 商户区域"],
    ["Riyu Yiqi Cultural Media Co., Ltd. · OPERATIONS DIRECTOR", "日予一奇文化传媒有限公司 · 运营总监"],
    ["JUL — NOV 2023", "2023年7月—11月"],
    ["volunteers coordinated", "协调志愿者"],
    ["vendors on site", "对接商户"],
    ["2,000+ students reached", "覆盖 2,000+ 名学生"],
    ["students reached", "覆盖学生"],
    ["DOSSIER NOTES · BRAND & CONTENT OPERATIONS", "档案注记 · 品牌与内容运营"],
    ["Executed school-enterprise campaigns — including a", "执行校企合作推广活动，包括"],
    ["China United Airlines", "中国联合航空"],
    ["campus promotion and a Guangdong provincial youth-entrepreneurship project — with brand exposure reaching", "校园推广及广东省青年创业项目，品牌曝光覆盖"],
    ["2,000+ students", "2,000+ 名学生"],
    ["Produced", "制作"],
    ["30+ Xiaohongshu", "30+ 篇小红书"],
    ["brand notes, lifting average views and user engagement.", "品牌笔记，提升平均浏览量与用户互动。"],
    ["Ran the vendor zone of the", "统筹"],
    ["Foshan Galaxy Music Festival", "佛山 Galaxy 音乐节"],
    [", coordinating 90+ volunteers and 30+ vendors.", "，协调 90+ 名志愿者及 30+ 家商户。"],
    ["Riyu Yiqi Cultural Media Co., Ltd. · Operations Director · Jul 2023 — Nov 2023", "日予一奇文化传媒有限公司 · 运营总监 · 2023年7月—11月"],
    ["Lock the vendor zone —", "锁定商户区域 —"],
    ["30+ stallholders", "30+ 家摊商"],
    ["placed and briefed.", "完成摊位安排与工作说明。"],
    ["Brief", "完成简报"],
    ["90+ volunteers", "90+ 名志愿者"],
    ["— zone map, shifts, radios.", "— 区域地图、轮班与对讲机。"],
    ["Campus promo recap on the big screen — China United Airlines tour,", "大屏幕播放校园推广回顾 — 中国联合航空校园推广，"],
    ["reached.", "触达。"],
    ["Content desk —", "内容工作台 —"],
    ["30+ Xiaohongshu notes", "30+ 篇小红书笔记"],
    ["go live during the show.", "在活动期间上线。"],

    ["EXHIBIT 04 · SOCIAL ENTERPRISE", "展件 04 · 社会企业"],
    ["Receipts from Cat Island Café", "猫岛咖啡馆的收据"],
    ["Founder of a student-run campus cat café.", "校园学生自主经营猫咖的创办者。"],
    ["Tear off the stub", "撕下收据存根"],
    ["to see what the till was really for.", "看看收银台背后的真正意义。"],
    ["Open exhibit: Receipts from Cat Island Café", "打开展件：猫岛咖啡馆的收据"],
    ["Crimson engraving of a cat café counter at night with two cats and a hanging lamp", "深红色版画风格的猫咖柜台，夜色中有两只猫与一盏吊灯。"],
    ["PLATE IV · AFTER CLOSING TIME", "图版 IV · 打烊之后"],
    ["EXHIBIT 04 / SOCIAL ENTERPRISE", "展件 04 / 社会企业"],
    ["CAT ISLAND CAFÉ", "猫岛咖啡"],
    ["CAMPUS CREATIVE SPACE · FOUNDER", "校园创意空间 · 创办人"],
    ["REGULAR VISITORS", "常客人数"],
    ["EVENTS HOSTED", "举办活动"],
    ["MONTHLY REVENUE", "月度营收"],
    ["STABLE", "稳定"],
    ["OPERATED SINCE", "创办时间"],
    ["PROFIT TO ANIMAL RESCUE ..... 100%", "全部利润用于动物救助 ..... 100%"],
    ["— — — PULL TO TEAR — — —", "— — — 向下撕开 — — —"],
    ["ADOPTIONS SUPPORTED", "支持领养"],
    ["YES", "是"],
    ["PET-FRIENDLY COMMUNITY", "宠物友好社群"],
    ["BUILT", "已建立"],
    ["EVERY CUP FEEDS A CAT", "每一杯，都在帮助猫咪"],
    ["DOSSIER NOTES · SOCIAL ENTERPRISE", "档案注记 · 社会企业"],
    ["Founded and operated a student-run campus cat café, drawing", "创办并运营校园学生猫咖，吸引"],
    ["600+ regular visitors", "600+ 名常客"],
    ["and stable monthly revenue.", "并实现稳定月度营收。"],
    ["Managed daily operations and organised", "负责日常运营，并组织"],
    ["8+ events", "8+ 场活动"],
    ["; every yuan of profit goes to animal rescue and adoption projects.", "；所有利润均投入动物救助与领养项目。"],
    ["Promoted animal-welfare ideas to the student body and built a", "向学生群体推广动物福利理念，建立"],
    ["pet-friendly community", "宠物友好社群"],
    ["Cat Island Café · Campus Creative Space · 2024 — 2026", "猫岛咖啡 · 校园创意空间 · 2024—2026"],

    ["EXHIBIT 05 · CAMPUS LEADERSHIP", "展件 05 · 校园领导力"],
    ["Connecting Five Departments", "联结五个部门"],
    ["President of the Innovation & Entrepreneurship Union.", "创新创业联合会主席。"],
    ["Touch a node", "触碰任一节点"],
    ["— the whole network answers.", "— 整个组织网络将随之响应。"],
    ["Crimson engraving of a student union meeting room with an oval table, five chairs and an organisation chart", "深红色版画风格的学生组织会议室，设有椭圆会议桌、五把椅子与组织架构图。"],
    ["PLATE V · THE COMMITTEE ROOM", "图版 V · 会议室"],
    ["EXHIBIT 05 / LEADERSHIP", "展件 05 / 领导力"],
    ["Five departments connected to one presidency", "五个部门与主席团的连接示意图"],
    ["ONE UNION, FIVE DEPARTMENTS", "一个组织，五个部门"],
    ["Eight competitions & forums staged. Five school-enterprise collaborations brokered. A communication web reaching 75% of the campus — with 1,000+ participants across the year.", "举办 8 场比赛与论坛，促成 5 场校企合作；建立覆盖 75% 校园的沟通网络，全年参与人数超过 1,000 人。"],
    ["INNOVATION & ENTREPRENEURSHIP UNION · PRESIDENT · 2024 — 2025", "创新创业联合会 · 主席 · 2024—2025"],
    ["DOSSIER NOTES · CAMPUS LEADERSHIP", "档案注记 · 校园领导力"],
    ["Coordinated", "协调"],
    ["5 functional departments", "5 个职能部门"],
    ["; planned", "；策划"],
    ["innovation & entrepreneurship competitions and forums.", "场创新创业比赛与论坛。"],
    ["Brokered", "促成"],
    ["5 school-enterprise collaboration", "5 场校企合作"],
    ["events.", "活动。"],
    ["Built a communication network covering", "建立沟通网络，覆盖"],
    ["75% of the student body", "75% 的学生群体"],
    [", providing policy consultation.", "，并提供政策咨询。"],
    ["Events drew", "活动累计吸引"],
    ["1,000+ participants", "1,000+ 名参与者"],
    ["in total.", "人次。"],
    ["Innovation & Entrepreneurship Union · President · 2024 — 2025", "创新创业联合会 · 主席 · 2024—2025"],

    ["EXHIBIT 06 · COMMUNITY MARKETING", "展件 06 · 社群营销"],
    ["Echoes on Campus", "校园回响"],
    ["Meituan Campus Club brand ambassador.", "美团校园俱乐部品牌大使。"],
    ["Lift a poster", "掀起一张海报"],
    ["off the board.", "从公告板上。"],
    ["Crimson engraving of a campus cork notice board covered with pinned flyers and posters", "深红色版画风格的校园软木公告栏，上面贴满传单与海报。"],
    ["PLATE VI · THE NOTICE BOARD", "图版 VI · 公告栏"],
    ["EXHIBIT 06 / MARKETING", "展件 06 / 市场营销"],
    ["CAMPAIGNS RUN", "执行活动"],
    ["campus brand campaigns, planned & executed end to end", "场校园品牌活动，全流程策划与执行"],
    ["COMMUNITIES BUILT", "建立社群"],
    ["student groups set up and run day to day", "个学生社群，负责搭建与日常运营"],
    ["NEW CORE USERS", "新增核心用户"],
    ["brought in by watching how students really behave", "通过观察学生真实行为吸引而来"],
    ["DOSSIER NOTES · COMMUNITY MARKETING", "档案注记 · 社群营销"],
    ["Planned and executed", "策划并执行"],
    ["6 campus brand campaigns", "6 场校园品牌活动"],
    ["for the Meituan Campus Club.", "为美团校园俱乐部。"],
    ["Observed consumer behaviour and analysed campaign engagement.", "观察消费者行为并分析活动参与度。"],
    ["Built and operated", "搭建并运营"],
    ["5 student communities", "5 个学生社群"],
    [", adding", "，新增"],
    ["500+ new core users", "500+ 名核心用户"],
    ["Meituan Campus Club · Campus Brand Ambassador · Jul 2024 — Jan 2025", "美团校园俱乐部 · 校园品牌大使 · 2024年7月—2025年1月"],

    ["EXHIBIT 07 · CITY & CULTURE", "展件 07 · 城市与文化"],
    ["A Map of Foshan", "佛山地图"],
    ["Youth-entrepreneur representative at two talent-district launches.", "以青年创业代表身份参与两个人才片区启动活动。"],
    ["Click a pin", "点击地图图钉"],
    [", then turn the postcard over.", "，再翻转明信片。"],
    ["Open exhibit: A Map of Foshan", "打开展件：佛山地图"],
    ["Crimson engraving of a southern Chinese old town street at dusk with a lamppost and postbox", "深红色版画风格的中国南方古镇街道，黄昏中有路灯与邮筒。"],
    ["PLATE VII · THE STREET AT DUSK", "图版 VII · 黄昏街道"],
    ["EXHIBIT 07 / CITY & CULTURE", "展件 07 / 城市与文化"],
    ["FOSHAN · NOT TO SCALE", "佛山 · 示意图（非按比例）"],
    ["ZHONGXIN", "中信社区"],
    ["MEITAO BAY", "美陶湾"],
    ["CITYWALK", "城市漫步"],
    ["COVERED", "已报道"],
    ["DOSSIER NOTES · CITY & CULTURE", "档案注记 · 城市与文化"],
    ["Attended the", "出席"],
    ["Zhongxin Community Talent Service Street", "中信社区人才服务街"],
    ["and", "与"],
    ["Meitao Bay Talent District", "美陶湾人才片区"],
    ["launch events as a youth-entrepreneur representative.", "启动活动，身份为青年创业代表。"],
    ["Introduced talent-policy positioning and startup-support programmes to young audiences.", "向青年群体介绍人才政策定位与创业扶持计划。"],
    ["Took part in media coverage of the district's", "参与该片区"],
    ["CityWalk", "城市漫步"],
    ["promotion campaigns.", "推广活动的媒体报道。"],
    ["Foshan Talent Service District Launch Events · Jun 2023 — Nov 2023", "佛山人才服务片区启动活动 · 2023年6月—11月"],

    ["EXHIBIT 08 · CREATIVE TOOLKIT", "展件 08 · 创意工具箱"],
    ["Tools at Hand", "得心应手的工具"],
    ["Trained as an animator, fluent as an operator.", "以动画训练打底，以运营实践拓展。"],
    ["Pick up a tool", "选择一件工具"],
    ["Crimson engraving of an animator's drawing desk with a tablet, lightbox, pencils and a desk lamp", "深红色版画风格的动画师绘图桌，摆放着数位板、拷贝台、铅笔与台灯。"],
    ["PLATE VIII · THE DRAWING DESK", "图版 VIII · 绘图桌"],
    ["EXHIBIT 08 / TOOLKIT", "展件 08 / 工具箱"],
    ["MANDARIN", "普通话"],
    ["— native", "— 母语"],
    ["CANTONESE", "粤语"],
    ["ENGLISH", "英语"],
    ["— IELTS 6.0", "— 雅思 6.0"],
    ["DOSSIER NOTES · CREATIVE TOOLKIT", "档案注记 · 创意工具箱"],
    ["Design & illustration:", "设计与插画："],
    ["Photoshop, Illustrator, Procreate", "Photoshop、Illustrator、Procreate"],
    ["Motion & editing:", "动效与剪辑："],
    ["After Effects, CapCut", "After Effects、CapCut"],
    ["Languages: Mandarin (native), Cantonese (native), English (IELTS 6.0).", "语言能力：普通话（母语）、粤语（母语）、英语（雅思 6.0）。"],

    ["EXHIBIT 09 · CORRESPONDENCE", "展件 09 · 联系方式"],
    ["Write to Me", "写信给我"],
    ["On art technology, brand campaigns and community operations —", "关于艺术科技、品牌活动与社群运营——"],
    ["open the envelope", "打开信封"],
    ["Crimson engraving of a night street corner with a postbox, sealed envelopes and a lamppost", "深红色版画风格的夜晚街角，设有邮筒、封好的信件与路灯。"],
    ["PLATE IX · THE LAST POST", "图版 IX · 最后一封信"],
    ["EXHIBIT 09 / CORRESPONDENCE", "展件 09 / 联系方式"],
    ["RE: THE MAGPIE PAPERS", "主题：鹊影手记"],
    ["To whom it may concern —", "致所有对此感兴趣的人——"],
    ["I make things people want to look at twice.", "我创作值得人们驻足再看一次的作品。"],
    ["CLICK TO OPEN", "点击打开"],
    ["THE MAGPIE PAPERS — set in serif & typewriter, on paper.", "《鹊影手记》——以衬线体与打字机字体，书写于纸上。"],
    ["↑ BACK TO THE COVER", "↑ 返回封面"],

    ["FRAME 01 · 2022", "镜格 01 · 2022"],
    ["Enrolled", "入学"],
    ["Guangdong Neusoft University — BFA in Animation.", "广东东软学院 — 动画学士。"],
    ["FRAME 02 · COURSEWORK", "镜格 02 · 课程"],
    ["Digital Film &amp; Post-Production", "数字影视与后期制作"],
    ["Digital Film & Post-Production", "数字影视与后期制作"],
    ["FRAME 03 · COURSEWORK", "镜格 03 · 课程"],
    ["Original Animation Design", "原创动画设计"],
    ["FRAME 04 · 2026", "镜格 04 · 2026"],
    ["Graduation", "毕业"],
    ["Expected June 2026 — four years of drawing, editing and storytelling.", "预计于2026年6月毕业——四年绘画、剪辑与叙事训练。"],
    ["FRAME 05 · NOW", "镜格 05 · 现在"],
    ["MSc in Arts Technology &amp; Business, in progress.", "艺术科技与商业理学硕士，在读。"],
    ["MSc in Arts Technology & Business, in progress.", "艺术科技与商业理学硕士，在读。"],

    ["Lock the vendor zone —", "锁定商户区域 —"],
    ["30+ stallholders", "30+ 家摊商"],
    ["placed and briefed.", "完成摊位安排与工作说明。"],
    ["Brief", "完成简报"],
    ["90+ volunteers", "90+ 名志愿者"],
    ["— zone map, shifts, radios.", "— 区域地图、轮班与对讲机。"],
    ["Campus promo recap on the big screen — China United Airlines tour,", "大屏幕播放校园推广回顾 — 中国联合航空校园推广，"],
    ["reached.", "触达。"],
    ["Content desk —", "内容工作台 —"],
    ["30+ Xiaohongshu notes", "30+ 篇小红书笔记"],
    ["go live during the show.", "在活动期间上线。"],

    ["PRESIDENT", "主席"],
    ["COMPETITIONS", "竞赛"],
    ["FORUMS", "论坛"],
    ["PARTNERSHIPS", "合作伙伴"],
    ["POLICY DESK", "政策咨询"],
    ["MEMBERSHIP", "会员"],
    ["Zhongxin Community", "中信社区"],
    ["Talent Service Street", "人才服务街"],
    ["LAUNCH EVENT · SPEAKER", "启动活动 · 发言嘉宾"],
    ["FOSHAN", "佛山"],
    ["Meitao Bay", "美陶湾"],
    ["Talent District", "人才片区"],
    ["LAUNCH EVENT · CITYWALK", "启动活动 · 城市漫步"],
    ["CLICK TO TURN OVER ✦", "点击翻面 ✦"],
    ["Flip postcard: LAUNCH EVENT · SPEAKER", "翻转明信片：启动活动 · 发言嘉宾"],
    ["Flip postcard: LAUNCH EVENT · CITYWALK", "翻转明信片：启动活动 · 城市漫步"],
    ["Spoke as a", "以"],
    ["youth-entrepreneur representative", "青年创业代表"],
    ["at the street's opening — introducing talent-policy positioning and startup-support programmes to young residents.", "在街区开幕活动上发言，向当地青年介绍人才政策定位与创业扶持计划。"],
    ["Joined the district launch and its", "参与片区启动及其"],
    ["CityWalk promotion campaign", "城市漫步推广活动"],
    [", taking part in the media coverage that carried the story across the city.", "，并参与相关媒体报道，让活动传播至全城。"],

    ["DESIGN & PAINT", "设计与绘画"],
    ["VECTOR ILLUSTRATION", "矢量插画"],
    ["MOTION & COMPOSITING", "动效与合成"],
    ["SKETCH & PAINT", "草图与绘画"],
    ["FAST EDITING", "快速剪辑"],

    ["BACK TO THE DOSSIER", "返回个人档案"],
    ["← PREV", "← 上一项"],
    ["NEXT →", "下一项 →"],
    ["INTERACTIVE EXHIBIT — DRAG THE FILM STRIP", "互动展件 — 拖动胶片"],
    ["INTERACTIVE EXHIBIT — TEAR THE RECEIPT", "互动展件 — 撕开收据"],
    ["INTERACTIVE EXHIBIT — TURN THE POSTCARDS", "互动展件 — 翻转明信片"],
    ["DRAG THE FILM STRIP", "拖动胶片"],
    ["TEAR THE RECEIPT", "撕开收据"],
    ["TURN THE POSTCARDS", "翻转明信片"],
    ["EXPLORE", "探索"],
    ["EXHIBIT 01 / 03", "展件 01 / 03"],
    ["EXHIBIT 02 / 03", "展件 02 / 03"],
    ["EXHIBIT 03 / 03", "展件 03 / 03"],
    ["PLATE I — THE STORYBOARD DESK", "图版 I — 分镜工作台"],
    ["PLATE IV — AFTER CLOSING TIME", "图版 IV — 打烊之后"],
    ["PLATE VII — THE ARCADE AT DUSK", "图版 VII — 黄昏街巷"],
    ["Four years of drawing, editing and storytelling — and a master’s still in progress.", "四年的绘画、剪辑与叙事训练，硕士学业仍在继续。"],
    ["Lingnan University · Guangdong Neusoft University", "岭南大学 · 广东东软学院"],
    ["Digital film & post-production", "数字影视与后期制作"],
    ["Original animation design", "原创动画设计"],
    ["4 years", "4 年"],
    ["BFA in animation", "动画学士"],
    ["A student-run café where every yuan of profit leaves the till for animal rescue.", "这是一家由学生经营的咖啡馆，所有利润均用于动物救助。"],
    ["Regular visitors", "常客"],
    ["Profit to rescue", "利润用于救助"],
    ["Two talent-district launches, a CityWalk campaign, and a city worth writing home about.", "两个人才片区启动活动、一场城市漫步推广，以及一座值得记录的城市。"],
    ["JUN — NOV 2023", "2023年6月—11月"],
    ["Media coverage", "媒体报道"],
    ["Flip postcard", "翻转明信片"],
    ["DRAG THE FILM STRIP", "拖动胶片"],
    ["TEAR THE RECEIPT", "撕开收据"],
    ["TURN THE POSTCARDS", "翻转明信片"],
    ["EXHIBIT — PUSHED IN", "展件 — 放大查看"],
    ["✕ CLOSE / ESC", "✕ 关闭 / ESC"],
    ["◁ PULL BACK", "◁ 后拉镜头"],
    ["▷ PUSH IN", "▷ 推近镜头"],
    ["Push in — examine this exhibit up close", "推近镜头，查看展件细节"],
    ["Push in to examine this exhibit", "推近以查看展件"],
    ["Tear off the receipt stub", "撕下收据存根"],
    ["Envelope opened", "信封已打开"],
    ["Open the envelope", "打开信封"],
    ["Five departments connected to one presidency", "五个部门与主席团的连接示意图"],
    ["Stylised map of Foshan with two pins", "带有两个图钉标记的佛山示意地图"],
    ["Zhongxin Community Talent Service Street", "中信社区人才服务街"],
    ["Meitao Bay Talent District", "美陶湾人才片区"],
    ["Flip postcard: LAUNCH EVENT · SPEAKER", "翻转明信片：启动活动 · 发言嘉宾"],
    ["Flip postcard: LAUNCH EVENT · CITYWALK", "翻转明信片：启动活动 · 城市漫步"]
  ];

  pairs.push(...[["An animation graduate at Lingnan University, Chen Jingyi works across visual storytelling, media production, brand operations and entrepreneurship. Her experience spans community documentary production, campus campaigns, international trade, live-event operations and a student venture built around cats. She brings an animator’s eye for narrative together with a practical instinct for turning ideas into experiences.","陈靖怡毕业于动画专业，现于岭南大学攻读艺术科技与商业理学硕士，实践横跨视觉叙事、媒体制作、品牌运营与创业。她参与社区纪录片制作、校园品牌活动、国际贸易与大型活动执行，也创办了以猫咪陪伴为特色的校园项目。她善于以动画专业训练建立叙事视角，并将创意转化为可落地的体验。"],["A reel, not a line.","不止是一行履历，而是一卷胶片。"],[" — from animation training to a master’s at Lingnan.","——从动画专业训练，走向岭南大学的跨学科硕士学习。"],["Short Video Operation — ","短视频运营 — "],["88 / 100","88 / 100"],["; Commercial Comic Creation — ","；商业漫画创作 — "],["87 / 100","87 / 100"],["; 3D Modelling & Rendering — ","；三维建模与渲染 — "],["89 / 100","89 / 100"],["Behind the Frame","镜头背后"],["From community documentary production to live festival operations. ","从社区纪录片制作到音乐节现场运营。"],["Check the call-sheet","查看执行单"],[" like a producer.","像制片人一样逐项核对。"],["EXHIBIT 03 · MEDIA & EVENT OPERATIONS","展件 03 · 媒体与活动运营"],["EXHIBIT 03 / MEDIA & EVENTS","展件 03 / 媒体与活动"],["RIYU YIQI CULTURAL MEDIA · OPERATIONS DIRECTOR","日屿怡奇文化传媒 · 运营负责人"],["2023 — 2025","2023—2025"],["Led campus-industry campaigns, including a ","主导校企合作校园推广活动，包括"],[" campus promotion and a youth-entrepreneurship programme with the Guangdong University Technology Transfer Centre; campaign exposure reached ","校园推广，以及与广东高校科技成果转化中心合作的青年创业项目；活动品牌曝光覆盖"],[" students.","名学生。"],["Produced ","制作"],["30+ Xiaohongshu brand posts","30+ 篇小红书品牌笔记"],[", coordinating content planning, publishing and engagement review.","，负责内容策划、发布安排与互动效果复盘。"],["Directed the vendor-zone operation at the ","负责统筹"],["Foshan Galaxy Music Festival","佛山银河音乐节"],[", coordinating ","商户区域运营，协调"],["90+ volunteers","90+ 名志愿者"],[" and ","及"],["30+ merchants","30+ 家商户"],[".","。"],["As Assistant Director at ","担任"],["Foshan Chenghao Cultural Development Co., Ltd.","佛山市承皓文化发展有限公司"],[", helped produce ","助理导演，协助制作"],["12 community promotional videos","12 条社区宣传视频"],[" for Nanhai District volunteer teams; also contributed to a hospital summer-camp documentary and appeared on camera for the Meitao Bay–Zhongxin Community project.","，服务于南海区社区志愿者团队；同时参与医院暑期儿童夏令营纪录片拍摄，并为美陶湾—忠信社区项目出镜。"],["Foshan Chenghao Cultural Development Co., Ltd. · Assistant Director · May — Aug 2023","佛山市承皓文化发展有限公司 · 助理导演 · 2023年5月—8月"],["Founder of a student-run cat café and tea space. ","校园猫咖与茶饮空间的创办者。"],[" to see where every profit goes.","看看每一份利润最终流向何处。"],["COMMUNITY MEMBERS","社群成员"],["THEMED EVENTS","主题活动"],["SIGNATURE DRINKS","特色饮品"],["FOUNDED","创办于"],["ALL PROFITS TO ANIMAL RESCUE ..... 100%","全部利润用于动物救助 ..... 100%"],["Founded the campus’s first cat-companionship, tea and light-meal space; developed around ","创办校内首家融合猫咪陪伴、茶饮与轻食的复合空间，并研发约"],["12 signature drinks","12 款特色饮品"],["Created the ","打造"],["MaoYu brand IP","猫屿品牌 IP"],[" and visual materials; themed events drew ","及配套视觉物料；主题活动每场吸引"],["200+ participants","200+ 人参与"],[" each.","。"],["Built ","建立"],["8 student communities","8 个学生社群"],[" with around ","，累计约有"],["600 members","600 名成员"],[", while managing staffing, suppliers, daily operations and food-safety routines.","，并负责人员管理、供应商对接、日常运营及食品安全管理。"],["Directed all profits to animal rescue and adoption programmes.","所有利润均用于动物救助与领养项目。"],["Cat Island Café / MaoYu · Campus Creative Space · Founded 2024","猫屿茶馆（MaoYu）· 校园创意空间 · 2024年创办"],["Receipts from Cat Island Café","猫屿茶馆的收据"],["Cat Island Café","猫屿茶馆"],["From Organisation Department Director to Union President, coordinated five departments, trained 16 members and helped deliver 8+ competitions and forums, alongside five university–enterprise collaborations and 1,000+ participants.","从组织部部长成长为联合会会长，统筹五个部门、培训16名成员，推动8场以上竞赛与论坛、5项校企合作，累计参与人数超过1,000人。"],["Progressed from ","从"],["Organisation Department Director","组织部部长"],[" to ","晋升为"],["Union President","联合会会长"],[", coordinating five departments: Publicity, Organisation, Administration, Innovation and Student Rights.","，统筹宣传部、组织部、行政部、创新部与权益部五个部门。"],["Delivered ","组织开展"],["8+ entrepreneurship events, competitions and forums","8场以上创新创业活动、竞赛与论坛"],[", with more than ","，累计参与人数超过"],["1,000 participants","1,000人"],["Facilitated ","促成"],["5 university–enterprise collaborations","5项校企合作"],[" and built campus-wide activity communities.","，并建立覆盖校园的活动社群。"],["Trained ","培训"],["16 members","16名成员"],[" in proposal writing, event-flow design, risk planning and budgeting.","，内容涵盖策划书撰写、活动流程设计、风险预案与预算编制。"],["Sept 2024 — Sept 2025","2024年9月—2025年9月"],["The Creative Workbench","创意工作台"],["The tools behind the work — and a selection of projects shaped with them.","创作背后的工具，以及由这些工具完成的精选项目。"],["TOOLKIT & WORKS","工具与作品"],["SELECTED CREATIVE WORK","精选创意项目"],["Three projects that move between film, advertising and live campus culture.","三个横跨影视、广告与校园现场文化的项目。"],["OPEN PROJECT FILE ↗","打开项目档案 ↗"],["Open selected creative projects","打开精选创意项目"],["MAY — JUN 2025 · DOCUMENTARY","2025年5月—6月 · 纪录片"],["Super School Leader System","《超级校霸系统》"],["POST-PRODUCTION LEAD","后期负责人"],["Final edit, music and sound design, narrative restructuring, title sequence, visual effects and subtitles; prepared subtitle and clean versions with organised source files.","负责最终剪辑、音乐与音效设计、叙事结构调整、片头片尾、画面特效及字幕制作，并整理输出字幕版、无字幕版与工程素材。"],["01 / FILM","01 / 影视"],["APR — JUN 2024 · ADVERTISING","2024年4月—6月 · 广告"],["National College Advertising Art Competition","全国大学生广告艺术大赛"],["PROJECT LEAD · PROVINCIAL THIRD PRIZE","项目负责人 · 省级三等奖"],["Led concept development and team workflow; coordinated copywriting, poster design, campaign proposal and final submission.","牵头确定创意方向并统筹团队进度，协调文案撰写、海报设计、策划案制作与最终提交。"],["02 / CAMPAIGN","02 / 品牌传播"],["SEP — OCT 2023 · CAMPUS EVENT","2023年9月—10月 · 校园活动"],["Campus Welcome Carnival","校园迎新嘉年华"],["PLANNING TEAM","策划组成员"],["Coordinated with 8 clubs, catalogued display materials from 88 clubs and designed a stamp-collection reward mechanic; the official post passed 2,000 reads.","对接8个社团，整理88个社团的展示物料，并设计集章兑奖互动机制；活动公众号推文阅读量超过2,000。"],["03 / EXPERIENCE","03 / 活动体验"],["Editorial publishing: ","编辑排版："],["Xiumi and 135 Editor","秀米与135编辑器"],["Additional experience: ","补充经历："],["UNIQLO Sales Floor Associate","优衣库卖场销售"],[", Feb — Mar 2023; served 80+ customers per day and supported visual merchandising, inventory and store operations.","，2023年2月—3月，日均接待80余位顾客，并协助商品陈列、库存管理与门店运营。"],["AWARDS & RECOGNITION","荣誉与奖项"],["Provincial Third Prize · National College Advertising Art Competition · 2024","全国大学生广告艺术大赛 · 省级三等奖 · 2024年"],["Best Individual Award & Best Department Award · Innovation & Entrepreneurship College · 2024","创新创业学院 · 最佳个人奖、最佳部门奖 · 2024年"],["Special Contribution Award & Second Prize · Student Entrepreneurship Team · 2023","学生创业团队 · 特别贡献奖、二等奖 · 2023年"],["Outstanding Volunteer · Fuzhi Xinling Student Aid Service Centre · 2023","福至心灵助学服务中心 · 优秀爱心志愿者 · 2023年"],["Stories Made Visible","让故事成为可见的作品"],["A selection of projects across documentary post-production, advertising concepts and campus storytelling.","精选纪录片后期制作、广告创意与校园叙事项目。"],["Selected Creative Projects · Chen Jingyi","陈靖怡 · 精选创意项目"],["2023 — 2025","2023—2025"],["2025 · DOCUMENTARY","2025 · 纪录片"],["2024 · ADVERTISING","2024 · 广告"],["2023 · CAMPUS EVENT","2023 · 校园活动"],["PROJECT INDEX","项目索引"],["Community film production (May–August 2023) — assistant director on 12 promotional videos for Nanhai District community volunteer teams; also contributed to hospital summer-camp documentary coverage and appeared on camera for the Meitao Bay–Zhongxin Community project.","社区影像制作（2023年5月—8月）——担任助理导演，参与南海区社区志愿者团队12条宣传视频制作；同时参与医院暑期儿童夏令营纪录片拍摄，并为美陶湾—忠信社区项目出镜。"],["The official article passed 2,000 reads.","活动官方推文阅读量超过2,000。"]]);

  pairs.push(...[["MEDIA","媒体与活动"],["VIDEO EDITING","视频剪辑"],["WECHAT LAYOUT","微信公众号排版"],["EDITORIAL FORMATTING","图文排版"],["Riyu Yiqi Cultural Media Co., Ltd. · Operations Director · 2023 — 2025","日屿怡奇文化传媒有限公司 · 运营负责人 · 2023—2025"],["Innovation & Entrepreneurship Union · President · Sept 2024 — Sept 2025","创新创业联合会 · 会长 · 2024年9月—2025年9月"],["Cat Island Café / MaoYu · Campus Creative Space · Founded 2024","猫屿茶馆（MaoYu）· 校园创意空间 · 2024年创办"],["RIYU YIQI CULTURAL MEDIA · OPERATIONS DIRECTOR","日屿怡奇文化传媒 · 运营负责人"],["GALAXY MUSIC FESTIVAL · FOSHAN · VENDOR ZONE","佛山银河音乐节 · 商户区域"],["Graduated","毕业"],["BFA in Animation completed in June 2026.","动画学士学位，于2026年6月完成。"],["Lingnan University — MSc in Arts Technology & Business, in progress.","岭南大学——艺术科技与商业理学硕士，在读。"],["Guangdong Neusoft University — BFA in Animation, completed June 2026.","广东东软学院——动画学士，2026年6月毕业。"],["Digital Film & Post-Production — 95 / 100; Original Animation Design — 91 / 100.","数字影视后期制作——95/100；原动画设计——91/100。"],["Short Video Operation — 88 / 100; Commercial Comic Creation — 87 / 100; 3D Modelling & Rendering — 89 / 100.","短视频运营——88/100；商业漫画创作——87/100；三维建模与渲染——89/100。"],["Four years of animation training, now carried into an MSc at the intersection of art, technology and business.","四年的动画专业训练，如今延伸至艺术、科技与商业交汇领域的硕士学习。"],["PLATE X — THE WORKBENCH","图版 X — 创意工作台"],["EXHIBIT 10 · SELECTED CREATIVE WORK","展件 10 · 精选创意项目"],["Selected Creative Projects · Chen Jingyi","陈靖怡 · 精选创意项目"],["Community promotional videos","社区宣传视频"],["Carnival article reads","嘉年华推文阅读量"],["Provincial competition prize","省级竞赛奖项"],["Super School Leader System documentary (May–June 2025) — post-production lead; completed the final edit, sound design, narrative restructuring, title sequence, visual effects and subtitles.","《超级校霸系统》纪录片（2025年5月—6月）——担任后期负责人，完成最终剪辑、声音设计、叙事结构调整、片头片尾、画面特效与字幕制作。"],["National College Advertising Art Competition (April–June 2024) — project lead; coordinated concept development, copywriting, poster design, campaign proposal and final submission. Awarded Provincial Third Prize in September 2024.","全国大学生广告艺术大赛（2024年4月—6月）——担任项目负责人，统筹创意构思、文案撰写、海报设计、策划案与最终提交，并于2024年9月获得省级三等奖。"],["Campus Welcome Carnival (September–October 2023) — planning team member; coordinated with 8 clubs, organised display materials from 88 clubs and designed a stamp-collection reward mechanic. The official article passed 2,000 reads.","校园迎新嘉年华（2023年9月—10月）——担任策划组成员，对接8个社团、整理88个社团的展示物料，并设计集章兑奖机制；活动官方推文阅读量超过2,000。"],["Community film production (May–August 2023) — assistant director on 12 promotional videos for Nanhai District community volunteer teams; also contributed to hospital summer-camp documentary coverage and appeared on camera for the Meitao Bay–Zhongxin Community project.","社区影像制作（2023年5月—8月）——担任助理导演，参与南海区社区志愿者团队12条宣传视频制作；同时参与医院暑期儿童夏令营纪录片拍摄，并为美陶湾—忠信社区项目出镜。"],["2025 · DOCUMENTARY","2025 · 纪录片"],["2024 · ADVERTISING","2024 · 广告"],["2023 · CAMPUS EVENT","2023 · 校园活动"],["Final edit, sound design, narrative restructuring, visual effects and subtitles.","最终剪辑、声音设计、叙事结构调整、画面特效与字幕制作。"],["Campaign concept, copywriting, poster design, proposal and final submission.","广告创意、文案撰写、海报设计、策划案与最终提交。"],["Eight clubs coordinated, 88 club displays organised and a stamp-collection reward mechanic designed.","对接8个社团、整理88个社团展示物料，并设计集章兑奖互动机制。"],["Cat Island Café","猫屿茶馆"],["CAT ISLAND CAFÉ","猫屿茶馆"],["ALL PROFITS TO ANIMAL RESCUE ..... 100%","全部利润用于动物救助 ..... 100%"]]);

  pairs.push(...[["~600","约600"],["~12","约12"]]);

  pairs.push(...[["Founded the campus’s first cat-companionship, tea and light-meal concept space; developed around 12 signature drinks.","创办校内首家融合猫咪陪伴、茶饮与轻食的复合空间，并研发约12款特色饮品。"],["Created the MaoYu brand IP and visual materials; themed events drew 200+ participants each.","打造猫屿品牌IP及配套视觉物料；主题活动每场吸引200多人参与。"],["Built 8 student communities with around 600 members while managing staffing, suppliers, daily operations and food-safety routines.","建立8个学生社群，成员约600人；同时负责人员管理、供应商对接、日常运营与食品安全。"],["All profits were directed to animal rescue and adoption programmes.","所有利润均用于动物救助与领养项目。"],["A campus venture built around cats, tea, light meals and a community that gives back.","一个围绕猫咪陪伴、茶饮轻食与公益回馈打造的校园创业项目。"],["Cat Island Café / MaoYu · Campus Creative Space","猫屿茶馆（MaoYu）· 校园创意空间"],["Attended the Zhongxin Community Talent Service Street and Meitao Bay Talent District launch events as a youth-entrepreneur representative.","以青年创业代表身份出席中信社区人才服务街与美陶湾人才片区启动活动。"],["Took part in media coverage of the district’s CityWalk promotion campaigns.","参与人才片区CityWalk推广活动的媒体报道。"]]);

  const enToHans = new Map(pairs);
  const tradChars = {
    "鹊":"鵲","记":"記","档":"檔","动":"動","艺":"藝","术":"術","与":"與","业":"業","从":"從","创":"創","这":"這","个":"個","陈":"陳","简":"簡","体":"體","档":"檔","历":"歷","页":"頁","开":"開","关":"關","闭":"閉","启":"啟","选":"選","择":"擇","语":"語","标":"標","题":"題","图":"圖","版":"版","展":"展","资":"資","料":"料","际":"際","务":"務","实":"實","习":"習","学":"學","东":"東","广":"廣","国":"國","贸":"貿","员":"員","协":"協","调":"調","节":"節","场":"場","区":"區","门":"門","团":"團","队":"隊","导":"導","领":"領","责":"責","负":"負","为":"為","时":"時","间":"間","价":"價","单":"單","质":"質","进":"進","报":"報","购":"購","优":"優","势":"勢","设":"設","计":"計","视":"視","觉":"覺","线":"線","销":"銷","数":"數","据":"據","验":"驗","览":"覽","邮":"郵","电":"電","话":"話","写":"寫","请":"請","问":"問","关":"關","闭":"閉","联":"聯","营":"營","术":"術","画":"畫","复":"復","后":"後","发":"發","台":"臺","并":"並","么":"麼","样":"樣","乐":"樂","经":"經","识":"識","书":"書","听":"聽","说":"說","边":"邊","见":"見","对":"對","应":"應","无":"無","产":"產","续":"續","来":"來","过":"過","点":"點","总":"總","欢":"歡","项":"項","参":"參","户":"戶","话":"話","馆":"館","猫":"貓","屿":"嶼","岛":"島","养":"養","爱":"愛","组":"組","织":"織","类":"類","别":"別","条":"條","达":"達","远":"遠","级":"級","统":"統","获":"獲","奖":"獎","赛":"賽","华":"華","湾":"灣","变":"變","张":"張","转":"轉","录":"錄","处":"處","种":"種","测":"測","带":"帶","们":"們","东":"東","张":"張","为":"為","内":"內","线":"線","认":"認","环":"環","境":"境","户":"戶","办":"辦","资":"資","划":"劃","员":"員","员":"員","据":"據","组":"組","织":"織","会":"會","务":"務","续":"續","项":"項","经":"經","历":"歷","还":"還","过":"過","让":"讓","动":"動","见":"見","问":"問","题":"題","听":"聽","笔":"筆","画":"畫","页":"頁","书":"書","数":"數","为":"為","种":"種","备":"備","对":"對","发":"發","现":"現","达":"達","环":"環","网":"網","络":"絡","闻":"聞","声":"聲","声":"聲","单":"單","当":"當","总":"總","规":"規","则":"則","报":"報","复":"復","写":"寫","专":"專","门":"門","别":"別","车":"車","乡":"鄉","亲":"親","众":"眾","区":"區","场":"場","艺":"藝","术":"術","业":"業","创":"創","运":"運","销":"銷","经":"經","资":"資","联":"聯","络":"絡","为":"為","线":"線","节":"節","东":"東","园":"園","苏":"蘇","黄":"黃","铜":"銅","灯":"燈","条":"條","页":"頁","结":"結","构":"構","头":"頭","边":"邊","声":"聲","观":"觀","众":"眾","时":"時","间":"間","线":"線","场":"場","务":"務","术":"術","数":"數","據":"據","营":"營","养":"養","续":"續","实":"實","现":"現","长":"長","书":"書","国":"國","东":"東","学":"學","儿":"兒","鸟":"鳥","鸟":"鳥","写":"寫","译":"譯","标":"標","准":"準","单":"單","独":"獨","页":"頁","对":"對","开":"開","后":"後","发":"發","为":"為","与":"與","么":"麼","样":"樣","只":"只","里":"裡","台":"臺","面":"面","干":"幹","系":"系","着":"著","着":"著","钟":"鐘","乐":"樂","头":"頭","数":"數","条":"條","项":"項","场":"場","间":"間","应":"應","书":"書","户":"戶","业":"業","动":"動","语":"語","习":"習","际":"際","画":"畫","猫":"貓","岛":"島","领":"領","导":"導","协":"協","调":"調","实":"實","践":"踐","创":"創","开":"開","发":"發","资":"資","讯":"訊","品":"品","牌":"牌","社":"社","区":"區","群":"群","体":"體","验":"驗","证":"證","书":"書","闻":"聞","录":"錄","档":"檔","案":"案"
  };
  const toTraditional = value => value.replace(/[\u4e00-\u9fff]/g, ch => tradChars[ch] || ch);

  const titles = {
    "zh-Hans": "鹊影手记 · 陈靖怡 — 交互式个人档案",
    "zh-Hant": "鵲影手記 · 陳靖怡 — 互動式個人檔案",
    "en": "The Magpie Papers · CHEN JINGYI — An Interactive Dossier"
  };
  const valid = ["zh-Hans", "zh-Hant", "en"];
  const textState = new WeakMap();
  const attrState = new WeakMap();
  const watchedAttrs = ["aria-label", "title", "alt"];
  let locale = "en";

  function localized(source) {
    if (locale === "en") return source;
    const hans = enToHans.get(source);
    if (!hans) return source;
    return locale === "zh-Hant" ? toTraditional(hans) : hans;
  }

  function translateText(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE || !node.parentElement) return;
    if (node.parentElement.closest("script,style,noscript,select,option,.lang-switcher")) return;
    let state = textState.get(node);
    if (!state || node.nodeValue !== state.last) {
      state = { source: node.nodeValue, last: node.nodeValue };
      textState.set(node, state);
    }
    const raw = state.source;
    const leading = (raw.match(/^\s*/) || [""])[0];
    const trailing = (raw.match(/\s*$/) || [""])[0];
    const core = raw.slice(leading.length, raw.length - trailing.length);
    const key = core.replace(/\s+/g, " ").trim().replace(/&/g, "&amp;");
    const next = leading + localized(key) + trailing;
    if (node.nodeValue !== next) {
      state.last = next;
      node.nodeValue = next;
    } else {
      state.last = node.nodeValue;
    }
  }

  function translateAttr(el, name) {
    if (!el.hasAttribute(name)) return;
    let states = attrState.get(el);
    if (!states) { states = {}; attrState.set(el, states); }
    const current = el.getAttribute(name);
    let state = states[name];
    if (!state || current !== state.last) {
      state = { source: current, last: current };
      states[name] = state;
    }
    const next = localized(state.source);
    if (current !== next) {
      state.last = next;
      el.setAttribute(name, next);
    } else {
      state.last = current;
    }
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { translateText(root); return; }
    if (root.nodeType === Node.ELEMENT_NODE) {
      watchedAttrs.forEach(name => translateAttr(root, name));
      if (root.matches && root.matches(".lang-select")) return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateText(node);
    if (root.querySelectorAll) root.querySelectorAll("*").forEach(el => watchedAttrs.forEach(name => translateAttr(el, name)));
  }

  function setLanguage(next, persist = true) {
    if (!valid.includes(next)) return;
    locale = next;
    document.documentElement.lang = next === "zh-Hans" ? "zh-CN" : next === "zh-Hant" ? "zh-Hant" : "en";
    document.body.dataset.locale = next;
    document.title = titles[next];
    const select = document.getElementById("languageSelect");
    if (select) select.value = next;
    scan(document.body);
    if (persist) {
      try { localStorage.setItem("magpie-papers.language.v2", next); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent("magpie-language-change", { detail: { locale: next } }));
  }

  const select = document.getElementById("languageSelect");
  if (select) select.addEventListener("change", () => setLanguage(select.value));
  let saved = "";
  try { saved = localStorage.getItem("magpie-papers.language.v2") || ""; } catch (_) {}
  const initial = valid.includes(saved) ? saved : "en";
  setLanguage(initial, false);

  const observer = new MutationObserver(records => {
    records.forEach(record => {
      if (record.type === "characterData") translateText(record.target);
      if (record.type === "attributes") translateAttr(record.target, record.attributeName);
      if (record.type === "childList") record.addedNodes.forEach(node => scan(node));
    });
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: watchedAttrs
  });

  window.MagpieI18n = {
    getLanguage: () => locale,
    setLanguage,
    translate: localized
  };
})();