/* The Magpie Papers — lightweight trilingual layer.
   Source copy stays in English; locale changes only affect presentation.
   No dependency, build step, or page reload required. */
(() => {
  "use strict";

  const pairs = [
    ["Union President", "创新创业联合会会长"],
    ["Innovation & Entrepreneurship Union · 2024 — 2025", "2024 — 2025"],
    ["PULL BACK", "拉远镜头"],
    ["PUSH IN", "推近镜头"],
    ["Click the magpie to open", "点击喜鹊，展开长卷"],
    ["陈靖怡", "陈靖怡"],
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
    ["CAT ISLAND", "猫屿茶馆"],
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
    ["Apparel Export Orders", "服装外贸订单"],
    ["During my three-month internship in apparel exports,", "在为期三个月的服装外贸实习中，"],
    ["I helped manage orders", "我参与了订单跟进"],
    ["from initial enquiries to after-sales support.", "，从回复询盘到协助售后服务。"],
    ["Crimson engraving of an apparel trading desk with fabric rolls, an order ledger and a brass lamp", "深红色版画风格的服装外贸办公桌，摆放着布卷、订单账簿与黄铜台灯。"],
    ["PLATE II · THE TRADING DESK", "图版 II · 贸易工作台"],
    ["EXHIBIT 02 / BUSINESS", "展件 02 / 商业实践"],
    ["ORDER BOOK — APPAREL EXPORTS", "订单簿 — 服装出口"],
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
    ["Communicated with overseas clients on apparel enquiries and orders — engaged with", "与海外客户沟通服装询盘及订单，服务"],
    ["20+ clients", "20+ 位客户"],
    ["and assisted", "并协助完成"],
    ["30+ completed orders", "30+ 笔订单"],
    ["Prepared", "协助编制"],
    ["English quotations", "英文报价单"],
    [", compared prices and compiled order documents.", "，比较价格并整理订单文件。"],
    ["Followed up product quality and reported progress to clients promptly, supporting satisfaction and repeat purchases.", "跟进产品质量并及时向客户反馈进度，支持客户满意度与复购。"],
    ["Huizhou Century Sunshine Development Co., Ltd. · Sept 2025 — Dec 2025", "惠州世纪阳光发展有限公司 · 2025年9月—12月"],

    ["ENQUIRIES — handled apparel enquiries from", "询盘 — 回复海外服装询盘，服务"],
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
    ["Riyu Yiqi Cultural Media Co., Ltd. · OPERATIONS DIRECTOR", "日屿怡奇文化传媒有限公司 · 运营总监"],
    ["2023.04—2025.09", "2023.04—2025.09"],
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
    ["Riyu Yiqi Cultural Media Co., Ltd. · Operations Director · 2023.04—2025.09", "日屿怡奇文化传媒有限公司 · 运营总监 · 2023.04—2025.09"],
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
    ["Receipts from Cat Island Café", "猫屿茶馆的收据"],
    ["Founder of a student-run campus cat café.", "校园学生自主经营猫咖的创办者。"],
    ["Tear off the stub", "撕下收据存根"],
    ["to see what the till was really for.", "看看收银台背后的真正意义。"],
    ["Open exhibit: Receipts from Cat Island Café", "打开展件：猫屿茶馆的收据"],
    ["Crimson engraving of a cat café counter at night with two cats and a hanging lamp", "深红色版画风格的猫咖柜台，夜色中有两只猫与一盏吊灯。"],
    ["PLATE IV · AFTER CLOSING TIME", "图版 IV · 打烊之后"],
    ["EXHIBIT 04 / SOCIAL ENTERPRISE", "展件 04 / 社会企业"],
    ["CAT ISLAND CAFÉ", "猫屿茶馆"],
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
    ["Cat Island Café · Campus Creative Space · 2024 — 2026", "猫屿茶馆 · 校园创意空间 · 2024—2026"],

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

    ["PRESIDENT", "会长"],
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

  pairs.push(
    ["I founded Cat Island Café, developed around 12 drinks and built eight groups with about 600 members.","我创办了猫屿茶馆，研发约12款饮品，并运营8个社群，共约600名成员。"],
    ["As president, I brought five departments together to run competitions and forums. I connected students with industry partners and helped them understand entrepreneurship policies.","作为会长，我协调五个部门共同筹办创新创业比赛与论坛，对接企业合作资源，并为同学提供创业政策咨询。"],
    ["At Riyu Yiqi Cultural Media, I ran campus campaigns, produced brand content and coordinated the festival vendor area.","在日屿怡奇文化传媒担任运营总监期间，我负责校园品牌活动、小红书内容制作和佛山 Galaxy 音乐节商户区统筹。"],
    ["National College Student Advertising Art Competition · Provincial Third Prize","全国大学生广告艺术大赛 · 省级三等奖"],
    ["03 Visual Storytelling","03 影像叙事"],
    ["The Super School Bully System", "《超级校霸系统》"],
    ["Documentary · Post-production lead","纪录片 · 后期负责人"],
    ["Narrative editing","叙事与剪辑"],
    ["I shaped the documentary’s narrative in the edit, selecting and sequencing footage and adjusting the rhythm of each scene.","我负责梳理纪录片的叙事线索，筛选素材、安排镜头顺序，并根据情节推进调整剪辑节奏。"],
    ["Sound, effects & subtitles","音效、特效与字幕"],
    ["I timed sound effects to the cut, created visual effects in After Effects and synchronised subtitles with the dialogue.","我根据画面节奏制作音效，用 After Effects 完成视觉特效，并制作字幕、校对对白时间轴。"],
    ["Project lead · Advertising design","项目负责人 · 广告设计"],
    ["I led the creative planning, translated the campaign idea into a poster design and coordinated team assignments and deadlines.","我负责创意策划，将广告概念转化为海报的主视觉与版式，并统筹团队分工和制作进度。"],
    ["01 About Me","01 关于我"],
    ["02 Education","02 教育背景"],
    ["04 Brand & Media","04 品牌与媒体"],
    ["05 Entrepreneurship","05 创业实践"],
    ["07 Leadership","07 组织领导"],
    ["06 Creative Campaigns","06 创意广告"],
    ["Creative Campaigns","创意广告"],
    ["08 Toolkit & Awards","08 技能与奖项"],
    ["I founded Cat Island Café, designed its brand identity and developed around 12 drinks.","我创办了猫屿茶馆，负责品牌视觉设计，研发了约12款饮品。"],
    ["I managed the supply chain and daily operations, from sourcing ingredients to serving customers.","我负责原料采购、供应链管理和门店日常运营。"],
    ["I ran eight community groups with about 600 members in total. One themed event drew more than 200 people.","我运营了8个社群，成员共约600人。一次主题活动吸引了超过200人参加。"],
    ["Drinks","饮品"],
    ["Group members","社群成员"],
    ["Event attendance","单场参与人数"],
    ["GROUP MEMBERS","社群成员"],
    ["GROUPS","社群数量"],
    ["DRINKS","研发饮品"],
    ["EVENT ATTENDANCE","单场参与人数"],
    ["INTERNATIONAL BUSINESS","国际商务"],
    ["CITY & CULTURE","城市与文化"],
    ["CORRESPONDENCE","联系我"],
    ["BUSINESS","国际商务"],
    ["← BACK TO THE DOSSIER", "← 返回个人档案"],
    ["Lingnan University · Guangdong Neusoft University · 2022 — NOW", "岭南大学 · 广东东软学院 · 2022年至今"],
    ["FRAME 04 · NOW", "镜格 04 · 现在"],
    ["Took part in media coverage of the district’s", "参与该片区"],
    ["Foshan Talent Service District Launch Events · JUN — NOV 2023", "佛山人才服务片区启动活动 · 2023年6月至11月"],
    ["Talent-district launches", "人才片区启动活动"],
    ["Youth-entrepreneur voice", "青年创业代表发言"],
    ["at the street's opening — introducing talent-policy positioning and startup-support programmes.", "的身份在街区开幕式上发言，介绍人才政策与创业扶持计划。"]
  );
  const enToHans = new Map(pairs.map(([key, value]) => [key.replaceAll("&amp;", "&"), value]));
  const tradChars = { 装:"裝",
    爱:"愛",摆:"擺",办:"辦",帮:"幫",报:"報",贝:"貝",备:"備",笔:"筆",毕:"畢",闭:"閉",边:"邊",编:"編",
    变:"變",标:"標",别:"別",宾:"賓",参:"參",测:"測",产:"產",厂:"廠",场:"場",车:"車",陈:"陳",衬:"襯",
    宠:"寵",筹:"籌",处:"處",触:"觸",传:"傳",创:"創",从:"從",达:"達",带:"帶",担:"擔",单:"單",当:"當",
    档:"檔",导:"導",岛:"島",灯:"燈",点:"點",电:"電",调:"調",钉:"釘",订:"訂",东:"東",动:"動",独:"獨",
    读:"讀",队:"隊",对:"對",儿:"兒",发:"發",费:"費",风:"風",负:"負",复:"復",该:"該",盖:"蓋",个:"個",
    给:"給",沟:"溝",构:"構",购:"購",顾:"顧",关:"關",观:"觀",馆:"館",广:"廣",规:"規",国:"國",过:"過",
    还:"還",号:"號",红:"紅",户:"戶",华:"華",划:"劃",画:"畫",话:"話",欢:"歡",环:"環",黄:"黃",汇:"匯",
    会:"會",绘:"繪",获:"獲",击:"擊",机:"機",级:"級",辑:"輯",计:"計",记:"記",纪:"紀",际:"際",继:"繼",
    价:"價",间:"間",监:"監",检:"檢",简:"簡",见:"見",践:"踐",将:"將",讲:"講",奖:"獎",胶:"膠",较:"較",
    节:"節",结:"結",进:"進",经:"經",竞:"競",镜:"鏡",举:"舉",据:"據",觉:"覺",开:"開",课:"課",馈:"饋",
    来:"來",栏:"欄",览:"覽",乐:"樂",类:"類",历:"歷",连:"連",联:"聯",练:"練",链:"鏈",两:"兩",岭:"嶺",
    领:"領",浏:"瀏",录:"錄",轮:"輪",论:"論",络:"絡",满:"滿",猫:"貓",贸:"貿",门:"門",们:"們",内:"內",
    鸟:"鳥",宁:"寧",盘:"盤",启:"啟",铅:"鉛",亲:"親",请:"請",区:"區",确:"確",鹊:"鵲",让:"讓",认:"認",
    软:"軟",润:"潤",赛:"賽",筛:"篩",绍:"紹",设:"設",声:"聲",师:"師",时:"時",识:"識",实:"實",势:"勢",
    视:"視",书:"書",术:"術",数:"數",顺:"順",说:"說",硕:"碩",苏:"蘇",随:"隨",岁:"歲",锁:"鎖",台:"臺",
    摊:"攤",坛:"壇",题:"題",体:"體",条:"條",贴:"貼",听:"聽",铜:"銅",统:"統",头:"頭",图:"圖",团:"團",
    椭:"橢",湾:"灣",网:"網",为:"為",纹:"紋",闻:"聞",稳:"穩",问:"問",无:"無",务:"務",习:"習",细:"細",
    现:"現",线:"線",乡:"鄉",响:"響",项:"項",销:"銷",协:"協",写:"寫",兴:"興",叙:"敘",续:"續",选:"選",
    学:"學",询:"詢",训:"訓",讯:"訊",验:"驗",阳:"陽",养:"養",样:"樣",业:"業",页:"頁",义:"義",艺:"藝",
    议:"議",译:"譯",银:"銀",饮:"飲",应:"應",营:"營",优:"優",邮:"郵",与:"與",屿:"嶼",语:"語",预:"預",
    园:"園",员:"員",圆:"圓",远:"遠",约:"約",粤:"粵",运:"運",则:"則",责:"責",择:"擇",盏:"盞",张:"張",
    长:"長",账:"賬",这:"這",镇:"鎮",证:"證",织:"織",执:"執",职:"職",纸:"紙",质:"質",钟:"鐘",种:"種",
    众:"眾",轴:"軸",驻:"駐",专:"專",转:"轉",准:"準",资:"資",总:"總",组:"組",版:"版",展:"展",料:"料",
    后:"後",并:"並",么:"麼",境:"境",據:"據",只:"只",里:"裡",面:"面",干:"幹",系:"系",品:"品",牌:"牌",
    社:"社",群:"群",案:"案",研:"研",效:"效",采:"採",媒:"媒",咨:"諮"
  };
  const toTraditional = value => value.replace(/志愿/g, "志願").replace(/联系/g, "聯繫").replace(/制作/g, "製作").replace(/制片/g, "製片").replace(/[\u4e00-\u9fff]/g, ch => tradChars[ch] || ch);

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
    if (!raw.trim()) return;
    const leading = (raw.match(/^\s*/) || [""])[0];
    const trailing = (raw.match(/\s*$/) || [""])[0];
    const core = raw.slice(leading.length, raw.length - trailing.length);
    const key = core.replace(/\s+/g, " ").trim();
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
      try { localStorage.setItem("magpie-papers.language", next); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent("magpie-language-change", { detail: { locale: next } }));
  }

  const select = document.getElementById("languageSelect");
  if (select) select.addEventListener("change", () => setLanguage(select.value));
  let saved = "";
  try { saved = localStorage.getItem("magpie-papers.language") || ""; } catch (_) {}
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
