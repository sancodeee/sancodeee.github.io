"use strict";
const portfolioLanguage = (() => {
  const english = {
    "使用英文": "Use English",
    "开源贡献": "Open-source contributions",
    "GitHub 主页": "GitHub profile",
    "贡献介绍": "Contributions",
    "查看开源贡献": "Explore open-source work",
    "王森的开发工具、Obsidian 插件与开源社区协作记录。": "Developer tools, Obsidian plugins, and open-source collaborations by Sen Wang.",
    "开源贡献 · 王森 SEN": "Open-source contributions · Sen Wang",
    "回到主页 · AI 实践": "Back to AI Practice",
    "我把 Java 编码规范、浏览器集成测试和 Git Worktree 操作整理成按需安装的插件。Claude Code 和 Codex 使用各自的市场清单，读取同一套技能文件。": "I package Java conventions, browser integration tests, and Git worktree tasks as installable plugins. Claude Code and Codex have their own marketplace manifests and read the same skill files.",
    "项目仓库": "Repository",
    "浏览插件": "Browse plugins",
    "我希望在 Obsidian 里直接改 JSON，写到一半也能保存。插件会指出第一个错误的行和列，并在格式化时保留键的顺序、重复键和原始数字写法。": "I wanted to edit JSON in Obsidian and save a draft halfway through. The plugin identifies the first error by line and column. Formatting preserves key order, duplicate keys, and the original number literals.",
    "在 Obsidian 安装": "Install in Obsidian",
    "源码": "Source",
    "本地 HTML 原型经常和设计笔记放在同一个库里。我做了一个桌面阅读器，让原型在 Obsidian 内运行，能加载相对路径资源，也能缩放和查找文字。": "I keep local HTML prototypes next to my design notes. This desktop reader runs them inside Obsidian with relative assets, zoom, and text search.",
    "ChatGPT 原样长截图": "ChatGPT Native Longshot",
    "我想把选中的对话分享为图片，同时保留代码、公式、表格和原来的主题。这个浏览器扩展按对话顺序拼接消息，导出的 PNG 可以直接复制或保存。": "I wanted to share selected messages as an image with the original code, equations, tables, and theme. The extension stitches messages in conversation order and lets you copy or save the PNG.",
    "查看扩展": "View extension",
    "我为 Windows 上的 Clash Party 编写了独立的命令行工具。平时可以交互查看运行状态，写自动化脚本时则用 JSON 输出读取配置与连接信息。": "I built a standalone command-line tool for Clash Party on Windows. Its interactive shell shows the current state, and its JSON output lets scripts read configuration and connection details.",
    "使用说明": "Usage guide",
    "已显示": "Visible",
    "已隐藏": "Hidden",
    "切换工作树可见性 main": "Toggle visibility of main",
    "切换工作树可见性 feat/sidebar": "Toggle visibility of feat/sidebar",
    "切换工作树可见性 fix/cache": "Toggle visibility of fix/cache",
    "个人主页": "Homepage",
    "项目分类": "Project categories",
    "工作树可见性演示": "Worktree visibility demo",
    "我把开发中反复遇到的问题做成工具，也为常用的开源项目复现问题、提交修复和回归测试。": "I build tools for problems I encounter repeatedly in development. I also reproduce issues, propose fixes, and write regression tests for projects I use.",
    "看我的工具": "Explore my tools",
    "看社区协作": "Community work",
    "在 Orca 侧栏按项目查找、批量显示或隐藏工作树，并与原侧栏共用可见性设置。": "Find, show, or hide worktrees by project in Orca’s sidebar, individually or in bulk. Visibility stays in sync with the built-in panel.",
    "可见性演示": "Visibility demo",
    "撤销": "Undo",
    "查看 Worktree Lens": "View Worktree Lens",
    "工具与插件": "Tools and plugins",
    "从日常使用的编辑器、命令行和浏览器出发。": "Built for the editors, terminals, and browsers I use every day.",
    "社区协作": "Community contributions",
    "从问题复现到维护者反馈，记录我在其他项目里参与的工作。": "A record of my work in other projects, from reproducing issues to following up with maintainers.",
    "为什么有技能的仓库会显示为 0？": "Why did a repository with skills show zero?",
    "我发现配置为 HEAD 的仓库在实际读取 main 分支后仍会误报数量，读取失败和导入新仓库也会留下过期结果。我提交了复现步骤、修复 PR 和回归测试。": "I found that a repository configured for HEAD could report zero after reading main. Failed reads and new imports could also leave stale results. I submitted reproduction steps, a proposed fix, and regression tests.",
    "维护者确认了三个问题，并在 v4.0.27 发布了项目方的修复。我的 PR 已关闭，未合并。": "The maintainer confirmed three issues and released the upstream fixes in v4.0.27. My PR was closed without merging.",
    "发布说明": "Release notes",
    "我提出了将历史会话拖入新聊天以复用上下文的交互建议，也向维护者询问了 Worktree Lens 的上架审核要求。": "I proposed dragging a past session into a new chat to reuse its context. I also asked the maintainers about listing requirements for Worktree Lens.",
    "交互提议": "Feature proposal",
    "审核讨论": "Listing discussion",
    "我报告了 macOS 上 TUN 错误日志持续增长、图形界面 CPU 占用升高的问题，并记录了运行环境与症状。": "I reported repeated TUN error logs and high CPU use in the macOS interface, documenting the environment and symptoms.",
    "问题记录": "Issue report",
    "王森 SEN · Java 后端研发工程师与 AI Coding 全栈开发者。个人介绍、工作经历、代表项目、技术能力与开源实践。": "Sen Wang is a Java backend engineer and full-stack developer working with AI. Explore his experience, projects, technical skills and open-source work.",
    "SEN · 个人主页": "Sen Wang · Portfolio",
    "跳转到主要内容": "Skip to main content",
    "王森个人主页": "Sen Wang’s homepage",
    "打开导航": "Open navigation",
    "页面导航": "Main navigation",
    "关于我": "About",
    "工作经历": "Experience",
    "项目经历": "Projects",
    "专业技能": "Skills",
    "AI 实践": "AI Practice",
    "教育背景": "Education",
    "切换至浅色模式": "Switch to light mode",
    "切换颜色主题": "Change color theme",
    "你好，我是": "Hi, I’m",
    "王森": "Sen Wang",
    "Java 后端工程师": "Java Backend Engineer",
    "AI-Native 全栈研发": "AI-Native Full-Stack Developer",
    "4 年以上 Java 服务端研发经验，专注复杂业务建模与微服务架构。探索 AI Agent 驱动的全栈协作，将需求、设计、开发、测试与交付连接成完整工程闭环": "I have over four years of experience building Java services, with a focus on domain modeling and microservices. I use AI agents across the stack, from requirements and design through implementation, testing and delivery.",
    "探索我的项目": "Explore my projects",
    "了解工作经历": "View my experience",
    "个人技术档案": "Technical profile",
    "个人技术档案 JSON": "Technical profile in JSON",
    "研发闭环": "Delivery cycle",
    "专业方向": "Areas of focus",
    "后端开发": "Backend development",
    "Java · Spring Boot · 微服务": "Java · Spring Boot · Microservices",
    "系统设计": "System design",
    "领域建模 · 数据一致性 · 权限": "Domain modeling · Data consistency · Access control",
    "AI 工程化": "AI engineering",
    "Agent 协作 · 全栈 · 自动化测试": "Agent collaboration · Full-stack development · Automated testing",
    "让复杂业务变得": "Making complex systems",
    "清晰、可靠、可演进": "easier to build and evolve",
    "以 Java 为主线，向系统设计与完整产品交付持续拓展": "From Java services to system design and end-to-end delivery",
    "我的工作领域从企业 SaaS 到汽车金融。面对复杂业务规则、跨机构集成和多端交付，我习惯先理解业务边界、抽象领域模型，再解决状态一致性、权限与可靠性问题。": "I’ve worked on enterprise SaaS and automotive finance platforms. When a project spans organizations and interfaces, I start by mapping the business boundaries and building the domain model. That gives me a foundation for handling state, permissions and reliability.",
    "我将 AI Agent 融入日常研发，以清晰的需求、接口契约和质量门禁为基础，协同完成后端、前端与自动化测试，而设计决策、代码审查和最终验收始终由我负责。": "I use AI agents for backend development, frontend work and automated testing. I define the requirements, API contracts and quality checks, and take responsibility for design decisions, code review and final acceptance.",
    "领域建模": "Domain modeling",
    "系统可靠性": "System reliability",
    "工程质量": "Engineering quality",
    "持续演进": "Continuous improvement",
    "从服务端研发，到复杂业务系统的设计与全栈交付": "From backend engineering to designing and shipping complex systems",
    "2025.05 — 至今": "May 2025 — Present",
    "当前": "Current",
    "车车科技集团官方品牌标识": "Cheche Group logo",
    "车车科技集团": "Cheche Group",
    "Java 研发工程师 · AI Coding 全栈开发": "Java Engineer · AI-Assisted Full-Stack Development",
    "金融科技 / SaaS": "Fintech / SaaS",
    "核心业务研发：": "Core product development. ",
    "作为 Finance 业务线核心后端研发，从 0 到 1 主导 C 端核心问题接口及问答主链路，持续承担 B/C 端核心业务的需求分析、领域建模、系统设计与迭代交付。": "As a core backend engineer on the Finance product, I led the initial design and delivery of the customer questionnaire API and workflow. I continue to analyze requirements, model domains, design systems and deliver features for customers and business users.",
    "金融生态接入：": "Financial integrations. ",
    "主导多家 Lender 及外部服务的接入设计，负责统一业务模型、适配契约与系统边界，处理不同金融机构在协议、字段、业务规则和状态上的差异。": "I led the integration design for multiple lenders and external services. I defined a shared business model, adapter contracts and system boundaries to handle differences in protocols, fields, business rules and status codes.",
    "自动化与数据建设：": "Automation and data. ",
    "主导第三方平台自动化提单及外部数据目录建设，覆盖任务编排、异常兜底、数据采集、质量校验与同步入库，扩展非标准外部系统的集成能力。": "I led work on automated submissions to third-party portals and built external data directories. This covered task orchestration, recovery, collection, validation and database synchronization for systems without standard interfaces.",
    "权限与工程质量：": "Access control and quality. ",
    "在 CRM 模块中设计并落地 RBAC + ABAC 权限模型，持续治理数据一致性、并发幂等、异常恢复与外部依赖，并完善分层自动化测试。": "I implemented role- and attribute-based access control in the CRM. I also worked on data consistency, idempotency under concurrency, recovery from failures, external dependencies and automated tests at multiple levels.",
    "AI Coding 全栈交付：": "Full-stack delivery with AI. ",
    "以 Java 后端为核心，通过 AI Agent 完成 React 前端及测试开发；负责需求分析、接口契约、生成代码审查修正、跨端联调和真实场景验证，形成全栈交付闭环。": "Alongside the Java backend, I used AI agents to build React features and tests. I owned the requirements and API contracts, reviewed and corrected generated code, integrated the frontend and backend, and verified real business scenarios.",
    "团队 AI Native 建设：": "AI development practices. ",
    "为团队贡献code-style规范插件、业务 Skills 及 Grafana、Jenkins 等 MCP 接入文档，将编码标准、业务规则和工具边界沉淀为 AI 可复用上下文，推进团队 AI 辅助研发落地。": "I contributed a coding standards plugin, domain-specific skills and MCP integration guides for Grafana and Jenkins. These give the team reusable context on coding conventions, business rules and tool permissions.",
    "卓望公司官方品牌标识": "Aspire logo",
    "中国移动卓望公司": "Aspire, China Mobile",
    "Java 研发工程师": "Java Software Engineer",
    "企业 SaaS / 微服务": "Enterprise SaaS / Microservices",
    "服务端模块设计与开发：": "Backend modules. ",
    "负责SaaS平台服务端核心模块领域模型抽象、数据模型设计与编码实现，从0-1推进达人营销项目需求落地并保障交付质量。": "I modeled core SaaS domains, designed data structures and implemented backend modules. I helped take the influencer marketing platform from initial requirements to delivery.",
    "微服务搭建：": "Microservice foundations. ",
    "参与业务服务基础框架、公共模块和组件建设，完成接口、库表及业务逻辑设计开发。": "I helped build the service framework, shared modules and reusable components, and designed and implemented APIs, database schemas and business logic.",
    "项目基建优化：": "Build and release infrastructure. ",
    "优化Jenkins Pipeline、镜像构建和Kubernetes发布流程，解决常见构建与部署问题。": "I improved Jenkins pipelines, container image builds and Kubernetes releases, and resolved recurring build and deployment issues.",
    "线上问题处理：": "Production support. ",
    "负责线上Bug定位、排查与修复，制定发布与回归验证方案。": "I diagnosed and fixed production bugs and planned releases and regression checks.",
    "项目协作与治理：": "Project delivery. ",
    "承担多个项目的需求落地、关键问题治理和持续维护。": "I delivered requirements across several projects, resolved critical issues and maintained the services over time.",
    "技术面试：": "Technical interviews. ",
    "参与Java技术栈面试，多维度评估候选人，为团队选优提供决策支持。": "I interviewed Java candidates and assessed their technical skills to support hiring decisions.",
    "阳光保险集团品牌标识": "Sunshine Insurance Group logo",
    "阳光财产保险股份有限公司": "Sunshine Property and Casualty Insurance",
    "Java 研发实习生": "Java Engineering Intern",
    "保险科技": "Insurance technology",
    "API 接口文档：": "API documentation. ",
    "编写和更新 Java 服务端 API 文档，说明调用方需要传入哪些参数、如何解析响应字段，以及接口异常时的返回格式和处理方式。": "I wrote and updated Java API documentation covering request parameters, response fields, error formats and how callers should handle failures.",
    "数据库设计：": "Database design. ",
    "参与业务表字段、索引和表间关系的设计，梳理业务数据如何关联，并结合常用的查询条件讨论索引设置。": "I helped design columns, indexes and table relationships. I traced how business records related to one another and used common query patterns to inform indexing decisions.",
    "慢查询与冗余数据分析：": "Slow queries and redundant data. ",
    "协助排查慢查询，结合 SQL 的过滤条件、表关联和已有索引提出优化建议。对表中重复存储的数据，参与讨论调整字段或表结构的方案。": "I helped investigate slow queries by reviewing SQL filters, joins and existing indexes. I also assessed changes to columns and tables where data was stored more than once.",
    "通过真实的业务场景，展示我解决复杂工程问题的思路与实践": "How I approached engineering problems in production systems",
    "业务申请": "Application intake",
    "统一领域模型": "Domain model",
    "机构集成": "Provider integration",
    "汽车金融 · SaaS": "Automotive finance · SaaS",
    "2025.06 — 至今": "Jun 2025 — Present",
    "Fintorq 汽车金融服务平台(澳洲)": "Fintorq Automotive Finance Platform (Australia)",
    "Java 后端开发 / AI Coding 全栈开发": "Java Backend / AI-Assisted Full-Stack Development",
    "面向澳洲汽车金融市场的 SaaS 平台，覆盖 Finance 与 Novated Lease 两条业务线。客户、车企与经销商（OEM / Dealer）、经纪人（Broker）、运营人员及多家 Lender / Provider 在平台上协作，业务从获客、动态问答、报价申请延伸到征信签署、资料补件、外部提单和 B 端 CRM 运营。": "Fintorq serves the Australian automotive finance and novated leasing markets. Customers, manufacturers, dealers, brokers, operations teams, lenders and providers use it to manage leads, complete questionnaires, request quotes, sign credit authorizations, supply documents and submit applications. Business teams manage this work through the CRM.",
    "动态问答体系": "Dynamic questionnaires",
    "从 0 到 1 构建配置化动态问答内核，支持多机构、多问卷版本及中断恢复。": "Built a configurable questionnaire engine supporting multiple lenders, concurrent form versions and resumable sessions.",
    "多机构集成": "Lender integrations",
    "抽象统一领域模型与 Provider Adapter，隔离不同机构的规则及流程差异。": "Designed a common domain model and provider adapters to isolate lender-specific rules and workflows.",
    "核心模块与授权": "Core modules and permissions",
    "交付 B/C 端核心业务与 CRM 权限体系，治理行级、操作及字段可见性。": "Delivered customer and business workflows with CRM controls for rows, actions and field visibility.",
    "全栈与质量闭环": "Full-stack quality",
    "以 Java 为核心，借助 AI 完成 React、单元、集成与 E2E 测试，负责审查与联调。": "Built the Java backend and used AI for React development and unit, integration and end-to-end tests. I owned code review and integration.",
    "汽车金融报价链路": "Automotive finance quote flow",
    "贷款申请经过动态问答，再分别适配两家模拟机构，最后汇总报价": "An application passes through a questionnaire, goes to two simulated lenders and returns a combined set of quotes.",
    "贷款申请": "Application",
    "动态问答": "Questions",
    "机构 A": "Lender A",
    "机构 B": "Lender B",
    "报价汇总": "Quotes",
    "等待演示": "Waiting for demo",
    "详细职责与技术实践": "Responsibilities and technical details",
    "9 项主要职责": "9 responsibilities",
    "项目技术栈": "Technology stack",
    "动态问答内核（从 0 到 1）": "Building the questionnaire engine",
    "问题获取与答案保存": "Retrieving questions and saving answers",
    "从 0 到 1 主导 C 端核心问题接口和问答主链路。围绕页面、问题、选项、答案、阶段和版本建立模型，完成问题获取、答案保存、页面导航和中断恢复，并将问答结果与业务数据联动。": "I led the initial customer-facing question API and questionnaire workflow. I modeled pages, questions, options, answers, stages and versions so customers could retrieve questions, save answers, navigate and resume an application. I connected the results to the relevant business records.",
    "多端、多机构复用": "Reuse across channels and lenders",
    "持续将页面级接口演进为基于 CEL 表达式的动态问答体系。C 端和 B 端复用同一套内核，各家贷款机构（Lender）可以配置自己的问卷规则，并行使用不同问卷版本。": "I evolved page-specific APIs into a dynamic questionnaire engine driven by CEL expressions. Customer and business portals share the engine, while each lender can configure its own rules and run different questionnaire versions in parallel.",
    "复杂规则与数据一致性": "Complex rules and consistent data",
    "本次答案优先": "Prioritizing the latest answer",
    "计算下一页时，先用本次请求中的答案覆盖已保存的答案，再执行跳页规则。即使新答案尚未落库，返回的下一页也能反映用户刚作出的选择。": "The engine overlays answers from the current request onto saved answers before evaluating branching rules. The next page reflects the user’s latest choice even before it reaches the database.",
    "回退后的数据清理": "Cleaning up after a change of path",
    "用户回到前页修改答案时，清理因改走新路径而失效的数据，再将有效答案映射到相关业务对象，避免旧路径的答案继续参与报价或提单。": "When a user goes back and changes an answer, the engine clears data that no longer applies. It maps valid answers to business records so obsolete answers cannot affect a quote or submission.",
    "历史申请的版本绑定": "Pinning applications to a version",
    "将 Application 与问卷版本绑定，并按 Lender 和版本隔离规则。问卷升级后，已发起的申请仍按原版本继续办理。": "Each application is bound to a questionnaire version, with rules isolated by lender and version. Applications already in progress continue under their original rules after an upgrade.",
    "B/C 端核心业务交付": "Core customer and business workflows",
    "业务模块": "Product modules",
    "主导 Customer Portal、Pipeline、Quotes 和 Application Centre 的交付，并负责 Documents 文档中心的核心建设。": "I led delivery of the Customer Portal, Pipeline, Quotes and Application Centre, and built core features of the Documents center.",
    "领域边界": "Domain boundaries",
    "围绕线索（Lead）、申请（Application）和报价（Quotation）划分职责，处理跨模块流转时的状态一致性。": "I separated responsibilities for leads, applications and quotations and kept their states consistent as records moved between modules.",
    "前后端交付": "Frontend and backend delivery",
    "以 Java 后端为主，借助 AI 完成 React 页面开发及接口契约。我负责生成代码的审查与修正、前后端联调、测试和最终交付。": "I developed the Java backend and used AI to implement React screens and API contracts. I reviewed and corrected generated code, integrated both ends, tested the workflows and owned final delivery.",
    "多家金融机构与外部服务接入": "Lender and external service integrations",
    "机构适配": "Provider adapters",
    "主导多家 Lender 的接入与整体设计，抽象统一业务快照、报价策略和提单策略。通过 Provider Adapter 适配各机构的字段、业务规则及流程差异。": "I led the integration design for multiple lenders. I defined common application snapshots and strategies for quotes and submissions, then used provider adapters for lender-specific fields, rules and workflows.",
    "协议、认证与回调": "Protocols, authentication and callbacks",
    "承担 Equifax、DocuSign、Loqate 接入的核心开发，处理 SOAP / WSDL 协议对接、OAuth / JWT 认证以及 Webhook 的 HMAC 验签。针对重复和乱序回调，进行幂等处理并维护业务状态一致。": "I implemented core integrations for Equifax, DocuSign and Loqate, covering SOAP/WSDL, OAuth/JWT and HMAC verification for webhooks. I handled duplicate and out-of-order callbacks idempotently to keep business records consistent.",
    "Lender Portal 自动化提单": "Automated lender portal submissions",
    "后端与浏览器协作": "Backend and browser coordination",
    "针对缺少标准 API 的机构，主导后端与 Playwright Worker 的架构设计和核心流程开发。后端以任务状态机跟踪进度，Worker 在机构门户执行操作，通过带 HMAC 签名的回调同步任务结果。": "For lenders without a standard API, I designed the backend and Playwright worker architecture and built the core submission flow. A backend state machine tracked tasks, workers operated the lender portals, and HMAC-signed callbacks reported results.",
    "不可逆提交": "Handling irreversible submissions",
    "通过 Dry Run 试运行验证流程，在需要时引入一次性验证码（OTP）和人工确认，用 Watchdog 监控任务超时。遇到无法确认是否已提交的情况，将任务转交人工核查，避免重复提单。": "I validated workflows with dry runs, used one-time passwords and human confirmation where required, and monitored timeouts with a watchdog. If the submission outcome was uncertain, the task went to manual review to prevent duplicate submissions.",
    "外部雇主数据目录建设": "External employer directory",
    "采集与标准化": "Collection and normalization",
    "负责 SMART、MAXXIA 两个来源的雇主数据采集和同步。解析外部数据、统一字段格式，并在写入前校验记录总数及相对上批的降幅。": "I collected and synchronized employer records from SMART and MAXXIA. Before writing records, I normalized their fields, validated the total count and checked for an unusual drop from the previous batch.",
    "更新、回滚与缓存": "Updates, rollback and cache invalidation",
    "在事务内通过 Upsert 新增或更新雇主记录，并将失效记录标记为 inactive。同步失败时回滚，保留上一批有效数据。更新成功后使相关缓存失效，让业务能读到最新的可用目录。": "Each sync updates or inserts employers in a transaction and marks obsolete records inactive. A failed sync rolls back to the previous valid batch. A successful sync invalidates the relevant cache so readers see the latest directory.",
    "CRM 权限与数据隔离": "CRM permissions and data isolation",
    "授权条件": "Authorization criteria",
    "面向多组织、多角色和跨业务线的数据隔离，在负责的 CRM 模块中设计并落地 RBAC、ABAC 与 DataScope。将角色权限与组织层级、记录所有者（Owner）、经办人（Assignee）、业务状态和敏感字段策略组合判断。": "I implemented RBAC, ABAC and DataScope in my CRM modules to isolate data across organizations, roles and business lines. Access decisions combine role permissions, reporting hierarchy, record ownership, assignee, business status and policies for sensitive fields.",
    "读写两侧的校验": "Read and write checks",
    "前端在缺少明确授权时默认限制访问（fail-closed）。后端对查询和写入命令分别复核权限，分层控制菜单、操作、行级数据以及字段可见性。": "The frontend denies access by default when explicit authorization is missing. The backend independently verifies permissions on queries and commands, controlling menus, actions, rows and field visibility.",
    "团队 AI Native 研发规范": "AI development standards for the team",
    "代码插件与业务 Skills": "Coding plugin and domain skills",
    "面向项目组开发 Fintorq Code Style 代码规范插件，并将问卷问题配置等业务知识整理为可复用的 Skills。": "I developed the Fintorq Code Style plugin for the project team and packaged domain knowledge, including questionnaire configuration, into reusable skills.",
    "工具接入与使用边界": "Tool integration and permissions",
    "整理 Grafana、Jenkins 等系统的 MCP 接入、配置和使用文档，写清工具的操作边界。团队在辅助需求分析、编码、排障和验证时，可以复用同一套规范与上下文。": "I documented MCP setup and usage for Grafana and Jenkins, including which operations each tool can perform. The team can reuse these conventions and context during requirements analysis, coding, troubleshooting and verification.",
    "AI Coding 全栈研发与测试": "AI-assisted full-stack development and testing",
    "设计与实现": "Design and implementation",
    "以 Java 为核心，通过 AI Coding 协同完成 Spring Boot 后端与 React 前端开发。我负责需求分析、领域与接口设计、生成代码的审查和修正，以及前后端联调。": "I used AI coding tools across the Spring Boot backend and React frontend. I owned requirements analysis, domain and API design, review and correction of generated code, and integration across both layers.",
    "分层验证与验收": "Testing and acceptance",
    "使用 JUnit 编写单元测试，通过 Testcontainers 启动 MySQL 和 Redis 执行集成测试，再用 Playwright 验证端到端业务流程。最终结合真实业务场景完成验证和验收。": "I wrote unit tests with JUnit, ran integration tests against MySQL and Redis with Testcontainers, and verified end-to-end workflows with Playwright. I completed acceptance testing against real business scenarios.",
    "流程驱动的": "Workflow-driven",
    "营销协作": "marketing partnerships",
    "合作申请提交审核。退回后补充资料并重新提交，复核通过后开始执行合作": "A partnership request goes to review. If returned, the applicant adds the missing information and resubmits. Work begins once the request is approved.",
    "提交申请": "Submit",
    "审核": "Review",
    "通过": "Approved",
    "退回修改": "Revise",
    "提交申请，等待审核": "Application submitted for review",
    "企业 SaaS · 微服务": "Enterprise SaaS · Microservices",
    "达人营销平台": "Influencer Marketing Platform",
    "Java 服务端开发": "Java Backend Development",
    "公司在线下签约有广告推广需求的客户。客户在平台的达人广场寻找合适的媒体达人，提交合作申请。审批通过后，双方签约，由达人按客户需求开展广告推广。客户还可以接收直播加速订单的报告，平台提供多维度统计图表。": "The company signs advertising clients offline. Clients use the platform to find creators and request partnerships. Once approved, both parties sign a contract and the creator runs the campaign. Clients can also receive reports on livestream promotion orders and explore campaign statistics.",
    "流程引擎服务": "Workflow engine",
    "搭建独立的 Activiti 流程引擎服务，按广告合作审批逻辑绘制 BPMN 流程图，并向业务服务提供统一接口。": "Built a standalone Activiti service, modeled partnership approvals in BPMN and exposed a shared API to business services.",
    "微服务及业务研发": "Microservices and product development",
    "参与服务拆分与公共组件建设，负责客户中心、达人广场和订单等核心模块。": "Helped split services and build shared components. I owned core modules for clients, the creator marketplace and orders.",
    "工程与性能治理": "Reliability and performance",
    "通过注解实现接口限流和公网请求校验，使用线程池优化 OpenFeign 调用，并通过 SQL 改写与索引调整治理慢查询。": "Used annotations for rate limiting and public API validation. I used thread pools for OpenFeign calls and improved slow queries through SQL rewrites and index changes.",
    "自动化交付": "Automated delivery",
    "编写和优化 Jenkins Pipeline，支持 Docker 与 Kubernetes 容器化发布。": "Wrote and improved Jenkins pipelines for Docker image builds and Kubernetes deployments.",
    "5 项主要职责": "5 responsibilities",
    "独立审批流程服务": "Standalone approval service",
    "为满足广告合作审批需求，基于 Spring Cloud 搭建独立的 Activiti 流程引擎微服务。将引擎 API 封装为服务接口，供其他业务微服务调用，业务侧无需直接操作引擎。": "I built a dedicated Activiti workflow microservice with Spring Cloud to support advertising approvals. Business services access the engine through a shared service API.",
    "核心业务模块设计与开发": "Core business modules",
    "微服务与公共模块": "Microservices and shared modules",
    "参与微服务拆分与设计，主导微服务搭建及公共模块的设计实现。统一公共响应体和自定义异常，编写全局异常拦截器与接口日志打印拦截器，供各服务复用。": "I helped design the service boundaries and led the setup of microservices and shared modules. I standardized response bodies and custom exceptions, and wrote reusable interceptors for global exception handling and API request logging.",
    "审批流程建模": "Modeling approval workflows",
    "按业务审批逻辑绘制 BPMN 流程图，并封装 Activiti 7 原生 API。业务服务通过统一接口调用审批流程，流程定义和引擎调用集中在流程服务中。": "I mapped business approval rules into BPMN diagrams and wrapped the native Activiti 7 APIs. Business services call a single interface, while workflow definitions and engine operations stay in the workflow service.",
    "用户操作日志": "User activity logs",
    "使用 Spring AOP 和自定义注解记录用户在业务系统中的操作。业务方法通过注解标记需要记录的操作，由切面统一采集日志。": "I used Spring AOP and custom annotations to record users’ operations. Business methods declare which actions to log, and the aspect collects the events.",
    "接口级限流": "API rate limiting",
    "采用令牌桶算法，结合 Guava Cache、Guava RateLimiter、自定义注解和 AOP 切面实现接口级限流。在类或方法上添加注解并配置参数，即可控制相应接口的请求速率。": "I implemented token-bucket rate limiting with Guava Cache, Guava RateLimiter, custom annotations and AOP. Teams can set a request rate on a class or method by adding an annotation and configuring its parameters.",
    "达人广场与客户中心": "Creator marketplace and client center",
    "负责达人广场和客户中心两个核心模块的数据库表设计、业务接口设计及服务端实现，支撑客户线上查找媒体达人并开展合作。": "I designed the database tables and APIs and implemented the backend for both modules, allowing clients to find creators and manage partnerships online.",
    "直播加速订单服务": "Livestream promotion orders",
    "订单建模": "Order modeling",
    "负责直播加速订单模块的业务接口、数据库表设计及服务端实现。": "I designed the APIs and database tables for livestream promotion orders and implemented the service.",
    "第三方接入": "Third-party integration",
    "接入火山引擎（抖音）直播加速 API，将外部接口封装为客户端，供订单服务调用。": "I integrated the Volcengine livestream promotion API for Douyin, wrapping it in a client for the order service.",
    "报告交付": "Report delivery",
    "第三方回调返回直播加速报告的文件 URL。通过 RabbitMQ 异步处理回调，根据 URL 下载报告、持久化存储文件，并向这笔订单对应的客户发送报告邮件。": "The provider sends the report URL in a callback. A RabbitMQ consumer downloads and stores the report, then emails it to the client associated with the order.",
    "回调接口校验": "Callback validation",
    "为公网开放的 API 实现注解式安全校验。在 AOP 切面校验请求身份、数字签名、SecretKey，并检查请求重放。将切面绑定到自定义注解，其他对外接口也可复用同一套校验。": "I built annotation-based validation for public APIs. A Spring AOP aspect verifies the caller, signature and secret key and checks for replayed requests. Other endpoints can reuse the same checks through the annotation.",
    "平台数据分析": "Platform analytics",
    "实现全平台多维度的数据统计图表。将不同日期维度的统计逻辑分别封装为策略，生成图表时按所需的日期维度选择统计方式。": "I implemented multidimensional analytics charts. Each date granularity has its own aggregation strategy, which the chart selects for the requested period.",
    "公网 API 安全封装": "Shared security for public APIs",
    "平台还需向第三方提供可从公网访问的服务 API。我在 Spring AOP 切面中集成 SM3 和 SM4，统一处理安全密钥、数字签名和请求防重放校验，让各业务接口复用相同的验证逻辑。": "I integrated SM3 and SM4 into a Spring AOP aspect to centralize key handling, digital signatures and replay protection for public-facing service APIs.",
    "OpenFeign 调用与慢 SQL 优化": "OpenFeign calls and SQL optimization",
    "服务间调用": "Service-to-service calls",
    "排查 OpenFeign 调用中的同步等待问题，通过线程池将可并行的服务请求改为多线程异步调用，以额外的并发资源换取更短的阻塞和等待时间，并使用 Postman 验证接口响应耗时。": "I investigated blocking OpenFeign calls and used a thread pool to run independent requests concurrently. I measured response times with Postman to verify the reduction in waiting time.",
    "数据库查询": "Database queries",
    "针对慢查询同时检查 SQL 写法和索引，改写相关查询并调整索引，治理数据库侧的性能问题。": "I reviewed query structure and indexes together, rewrote slow SQL and adjusted indexes to reduce database bottlenecks.",
    "自动化构建与发布": "Automated builds and releases",
    "使用 Groovy 编写 Jenkins Pipeline 流水线脚本，将项目构建、Docker 镜像构建和 Kubernetes 部署串成自动发布流程，缩短开发完成到发布的交付周期，加快项目迭代。": "I wrote Groovy-based Jenkins pipelines that connected project builds, Docker image creation and Kubernetes deployments, shortening the time between development and release.",
    "以 Java 服务端为核心，构建涵盖系统架构、数据、中间件、工程交付与 AI 研发的完整技术能力": "My Java backend toolkit spans architecture, data, middleware, delivery and AI-assisted engineering.",
    "编程基础": "Programming foundations",
    "编程语言": "Programming languages",
    "丰富的 Java 服务端开发经验，熟练掌握 Java 基础、集合框架、并发编程与 I/O": "Extensive experience with Java backend development, collections, concurrency and I/O.",
    "了解 Golang": "Familiar with Go.",
    "集合框架": "Collections",
    "并发编程": "Concurrency",
    "Java 运行时": "Java runtime",
    "熟悉 Java 内存模型（JMM）和 JVM 运行时数据区，熟悉类加载、垃圾回收机制及常见 JVM 问题排查思路": "Familiar with the Java Memory Model, JVM runtime data areas, class loading, garbage collection and diagnosing common JVM issues.",
    "JVM 运行时数据区": "JVM runtime data areas",
    "类加载": "Class loading",
    "垃圾回收": "Garbage collection",
    "JVM 问题排查": "JVM troubleshooting",
    "Spring 生态": "Spring ecosystem",
    "服务端框架": "Backend frameworks",
    "熟悉 Spring Boot、Spring Cloud、Spring Cloud Alibaba、MyBatis、MyBatis-Plus 等主流框架": "Experienced with Spring Boot, Spring Cloud, Spring Cloud Alibaba, MyBatis and MyBatis-Plus.",
    "熟悉常见微服务组件，如 Nacos、Eureka、Gateway、OpenFeign、Hystrix、Resilience4J 等": "Familiar with Nacos, Eureka, Gateway, OpenFeign, Hystrix and Resilience4J for microservices.",
    "数据与建模": "Data and modeling",
    "关系型数据库": "Relational databases",
    "熟悉 MySQL、PostgreSQL、KingBase 等关系型数据库，熟悉 MySQL 索引、事务、锁、复杂查询、SQL 优化和库表建模": "Experienced with MySQL, PostgreSQL and Kingbase, including indexing, transactions, locking, complex queries, SQL tuning and schema design.",
    "事务 / 索引 / 锁": "Transactions / Indexes / Locks",
    "复杂查询": "Complex queries",
    "SQL 优化": "SQL tuning",
    "库表建模": "Schema design",
    "缓存与搜索": "Caching and search",
    "非关系型数据库": "NoSQL databases",
    "熟悉 Redis、分布式缓存、Redisson 分布式锁，了解持久化机制和内存淘汰策略": "Experienced with Redis, distributed caching and Redisson distributed locks. Familiar with persistence and eviction policies.",
    "了解 Elasticsearch 与 ELK/EFK 日志体系": "Familiar with Elasticsearch and the ELK/EFK logging stacks.",
    "持久化": "Persistence",
    "内存淘汰": "Cache eviction",
    "异步与可靠性": "Asynchronous systems and reliability",
    "分布式中间件": "Distributed middleware",
    "熟悉 RabbitMQ 核心机制及可靠消息处理，了解 Kafka 存储、分区与负载均衡原理，了解 RocketMQ 等主流消息队列": "Experienced with RabbitMQ and reliable message handling. Familiar with Kafka storage, partitioning and load balancing, as well as RocketMQ.",
    "可靠消息处理": "Reliable messaging",
    "软件设计": "Software design",
    "设计模式": "Design patterns",
    "了解 23 种经典设计模式，熟悉单例、策略、工厂、建造者、责任链、插件等常用设计模式，能够结合业务场景合理应用": "Familiar with the 23 classic design patterns. I apply singletons, strategies, factories, builders, chains of responsibility and plugin patterns where they fit the business requirements.",
    "单例": "Singleton",
    "策略": "Strategy",
    "工厂": "Factory",
    "建造者": "Builder",
    "责任链": "Chain of responsibility",
    "插件": "Plugins",
    "安全与协议": "Security and protocols",
    "网络安全": "Network security",
    "熟悉数字签名、数字证书、HMAC 和防重放机制": "Experienced with digital signatures, digital certificates, HMAC and replay protection.",
    "了解 MD5、SHA-256、SM3 等摘要算法，AES、SM4 等对称加密算法及 RSA 非对称加密算法": "Familiar with MD5, SHA-256 and SM3 hashing, AES and SM4 symmetric encryption, and RSA asymmetric encryption.",
    "熟悉 TCP/IP 协议栈及 UDP、HTTP、HTTPS 等网络协议": "Familiar with TCP/IP, UDP, HTTP and HTTPS.",
    "数字签名": "Digital signatures",
    "数字证书": "Digital certificates",
    "防重放": "Replay protection",
    "代码质量": "Code quality",
    "自动化测试": "Automated testing",
    "熟悉基于 AI Agent 自动化测试实践，覆盖单元测试、集成测试及 Playwright E2E 测试": "Experienced with AI-assisted unit and integration testing and Playwright end-to-end tests.",
    "熟悉 Testcontainers，能够构建隔离、可重复的容器化集成测试环境，保障代码质量。": "I use Testcontainers to build isolated, repeatable integration test environments.",
    "单元测试": "Unit testing",
    "集成测试": "Integration testing",
    "工程交付、运维与可观测性": "Delivery, operations and observability",
    "熟悉 Git、Maven、Gradle，熟悉 Jenkins、Docker、Harbor、Kubernetes、Rancher，具备微服务 CI/CD、镜像管理、容器化部署、日志分析及故障排查经验": "Experienced with Git, Maven, Gradle, Jenkins, Docker, Harbor, Kubernetes and Rancher for microservice CI/CD, image management, container deployments, log analysis and troubleshooting.",
    "了解基于 Grafana 的指标监控、日志可视化与可观测性体系。": "Familiar with Grafana for monitoring metrics, visualizing logs and observing system behavior.",
    "AI Agent 研发工程化": "Engineering with AI agents",
    "熟练使用 Claude Code、Codex、OpenCode 等 AI 编程工具，结合 MCP、Skill、Obsidian 及 BMad Method、Superpowers、Trellis 等 Agentic 工作流，构建覆盖需求分析、方案设计、编码、Code Review、测试与联调的“AI+”研发闭环": "I use Claude Code, Codex and OpenCode alongside MCP, skills, Obsidian and agent workflows such as BMad Method, Superpowers and Trellis. My workflow spans requirements, design, implementation, code review, testing and integration.",
    "具备多 Agent 协作、任务拆分、Git Worktree 并行开发、上下文隔离、规范固化及质量门禁实践，并可结合 Figma 完成前后端协同交付。个人 AI 插件市场：": "I coordinate multiple agents through task decomposition, parallel Git worktrees, isolated context, shared conventions and quality checks. I also use Figma for frontend and backend collaboration. My AI plugin collection is on ",
    "AI 不只是写代码，": "Building software",
    "而是工程协作": "with AI agents",
    "通过 MCP、Skill、工程规范与 Git Worktree 将 Agent 纳入可控的研发流程：从需求分析与任务拆分开始，到编码、Code Review、自动化测试和联调交付": "I use MCP, skills, engineering standards and Git worktrees to guide agents from requirements and task planning through coding, review, automated testing, integration and delivery.",
    "需求分析": "Requirements",
    "澄清业务目标与验收标准": "Define business goals and acceptance criteria",
    "方案设计": "Design",
    "领域、架构与接口契约": "Model domains, architecture and API contracts",
    "开发审查": "Development and review",
    "任务拆分、Agent 协作与 Review": "Split tasks, coordinate agents and review code",
    "验证交付": "Verification and delivery",
    "分层测试及真实场景验收": "Test at each layer and validate real scenarios",
    "开源实践 · SEN Claude Hub": "Open source · SEN Claude Hub",
    "个人 AI 插件市场，沉淀可复用的 Agent 工作流、Skills 与工程工具。": "My AI plugin marketplace for reusable agent workflows, skills and engineering tools.",
    "查看 SEN Claude Hub": "Explore SEN Claude Hub",
    "扎实的计算机与网络技术基础": "A foundation in computing and network engineering",
    "河南理工大学校徽": "Henan Polytechnic University emblem",
    "河南理工大学": "Henan Polytechnic University",
    "网络工程 ·": "Network Engineering ·",
    "全日制本科": "Full-time bachelor’s degree",
    "就读时间": "Attendance dates",
    "入学，2018年9月": "Enrolled in September 2018",
    "毕业，2022年6月": "Graduated in June 2022",
    "院校特色": "University distinctions",
    "省部共建高校": "Jointly supported by provincial and national authorities",
    "省“双一流”创建工程高校": "Provincial Double First-Class development initiative",
    "無限進步": "Keep improving",
    "我的 GitHub 仓库": "My GitHub repositories",
    "返回顶部": "Back to top",
    "关闭导航": "Close navigation",
    "切换至深色模式": "Switch to dark mode",
    "已接收模拟申请": "Demo application received",
    "动态问答已完成，正在适配机构字段": "Questions complete. Mapping lender fields.",
    "机构 A 已返回，等待机构 B": "Lender A has responded. Waiting for lender B.",
    "两家机构已返回，正在汇总报价": "Both lenders have responded. Collecting quotes.",
    "演示完成 · 两家机构的模拟报价已汇总": "Demo complete. Quotes from both lenders are ready.",
    "合作申请已提交": "Partnership request submitted",
    "审核申请资料": "Reviewing application details",
    "申请已退回，等待补充资料": "Request returned. More information needed.",
    "资料已补齐，重新提交申请": "Details added. Resubmitting the request.",
    "重新审核申请资料": "Reviewing the updated request",
    "审批通过，进入合作执行": "Request approved. The partnership can begin."
  };

  const preferenceKey = "sen-portfolio-language";
  const root = document.documentElement;
  const languagePicker = document.querySelector(".language-picker");
  const languageFace = languagePicker.querySelector(".language-face");

  function text(original) {
    return root.lang === "en" && Object.hasOwn(english, original) ? english[original] : original;
  }

  // Keep the original text nodes, including those next to links, icons and bold labels.
  const traditionalChinese = document.querySelectorAll('[lang="zh-Hant"]');
  const copy = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.data;
    const key = original.trim();
    const englishText = node.parentElement?.dataset.english ?? (Object.hasOwn(english, key) ? english[key] : null);
    if (englishText === null) continue;
    const translation = original.replace(key, () => englishText);
    copy.push({ node, original, translation });
  }

  const attributes = [];
  for (const name of ["aria-label", "alt", "title", "content"]) {
    for (const element of document.querySelectorAll(`[${name}]`)) {
      const original = element.getAttribute(name);
      if (Object.hasOwn(english, original)) attributes.push({ element, name, original });
    }
  }

  function applyLanguage(language) {
    root.lang = language === "en" ? "en" : "zh-CN";
    for (const item of copy) item.node.data = root.lang === "en" ? item.translation : item.original;
    for (const { element, name, original } of attributes) element.setAttribute(name, text(original));
    for (const element of traditionalChinese) element.lang = root.lang === "en" ? "en" : "zh-Hant";
    document.dispatchEvent(new Event("portfolio:languagechange"));
  }

  function savedLanguage() {
    try { return localStorage.getItem(preferenceKey); }
    catch { return null; }
  }
  function saveLanguage(language) {
    try { localStorage.setItem(preferenceKey, language); }
    catch { return; } // The selection still applies when browser storage is unavailable.
  }

  applyLanguage(savedLanguage());
  let requestedLanguage = root.lang;
  languagePicker.setAttribute("aria-pressed", String(requestedLanguage === "en"));
  const header = document.querySelector(".site-header");
  const readingBlocks = document.querySelectorAll("main :is(h1, h2, h3, h4, p, li, summary), .site-footer");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const headingSelector = "main :is(h1, h2, h3)";
  const translatedHeadings = [...new Set(copy.map(({ node }) => node.parentElement.closest(headingSelector)).filter(Boolean))];
  const sectionHeadings = translatedHeadings.filter(heading => heading.tagName !== "H3");
  let activeTransition;
  let languagePress;
  let stopSweep;

  function playLanguagePress() {
    if (reduceMotion.matches || !languageFace.animate) return;
    return languageFace.animate([{ scale: ".95" }, { scale: "1" }], {
      id: "header-press",
      duration: 230,
      easing: "cubic-bezier(.2,1.75,.45,1)"
    });
  }

  function captureHeading(heading) {
    const range = document.createRange();
    range.selectNodeContents(heading);
    const textBounds = range.getBoundingClientRect();
    const box = heading.getBoundingClientRect();
    const style = getComputedStyle(heading);
    const label = document.createElement("div");
    label.className = "language-sweep-label";
    label.lang = root.lang;
    label.append(...Array.from(heading.childNodes, node => node.cloneNode(true)));
    for (const property of ["color", "fontFamily", "fontSize", "fontWeight", "fontStyle",
      "lineHeight", "letterSpacing", "textAlign", "textTransform", "overflowWrap", "wordBreak", "whiteSpace"]) {
      label.style[property] = style[property];
    }
    label.style.width = box.width + "px";
    return { label, box, textBounds };
  }

  function sweepHeading(heading, previous, current, headerBottom) {
    if (previous.label.textContent === current.label.textContent) return;

    const start = Math.max(0, Math.min(previous.textBounds.left + current.box.left - previous.box.left,
      current.textBounds.left) - 4);
    const end = Math.min(root.clientWidth, Math.max(previous.textBounds.right + current.box.left - previous.box.left,
      current.textBounds.right) + 5);
    const top = Math.max(headerBottom, current.textBounds.top);
    const bottom = Math.min(root.clientHeight, current.textBounds.bottom);
    if (end <= start || bottom - top < 12) return;

    const overlay = document.createElement("div");
    overlay.className = "language-sweep";
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.clipPath = `inset(${headerBottom}px 0 0)`;

    const layers = [previous, current].map(({ label }) => {
      const layer = document.createElement("div");
      layer.className = "language-sweep-layer";
      label.style.left = current.box.left + "px";
      label.style.top = current.box.top + "px";
      layer.append(label);
      return layer;
    });
    const cursor = document.createElement("div");
    cursor.className = "language-sweep-cursor";
    Object.assign(cursor.style, { left: start + "px", top: top + "px", height: bottom - top + "px" });
    overlay.append(...layers, cursor);
    document.body.append(overlay);
    heading.classList.add("language-sweep-target");

    const timing = { duration: 450, easing: "cubic-bezier(.3, .1, .3, 1)", fill: "both" };
    const viewportWidth = overlay.getBoundingClientRect().width;
    const oldText = layers[0].animate([
      { clipPath: `inset(0 0 0 ${start}px)` },
      { clipPath: `inset(0 0 0 ${end}px)` }
    ], timing);
    const newText = layers[1].animate([
      { clipPath: `inset(0 ${viewportWidth - start}px 0 0)` },
      { clipPath: `inset(0 ${viewportWidth - end}px 0 0)` }
    ], timing);
    const caret = cursor.animate([
      { transform: "translateX(0)", opacity: .85 },
      { transform: `translateX(${end - start}px)`, opacity: 0 }
    ], timing);

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    function clearOnScroll() {
      if (window.scrollX !== scrollX || window.scrollY !== scrollY) clear();
    }
    function clear() {
      if (stopSweep !== clear) return;
      stopSweep = undefined;
      window.removeEventListener("scroll", clearOnScroll);
      window.removeEventListener("resize", clear);
      reduceMotion.removeEventListener("change", clear);
      heading.classList.remove("language-sweep-target");
      overlay.remove();
      oldText.cancel();
      newText.cancel();
      caret.cancel();
    }
    stopSweep = clear;
    window.addEventListener("scroll", clearOnScroll, { passive: true });
    window.addEventListener("resize", clear);
    reduceMotion.addEventListener("change", clear);
    caret.finished.then(clear, clear);
  }

  function readPosition(animateHeading) {
    const initialScroll = window.scrollY;
    const atBottom = initialScroll > 0 && initialScroll + root.clientHeight >= root.scrollHeight - 1;
    const headerBottom = Math.max(0, header.getBoundingClientRect().bottom);
    function isVisibleHeading(element) {
      const rect = element.getBoundingClientRect();
      const visibleHeight = Math.min(root.clientHeight, rect.bottom) - Math.max(headerBottom, rect.top);
      return rect.height > 0 && visibleHeight >= Math.min(rect.height / 2, 16);
    }
    const sectionHeading = sectionHeadings.find(isVisibleHeading);
    const heading = animateHeading && (sectionHeading ?? translatedHeadings.find(isVisibleHeading));
    let anchor;
    let oldTop;
    if (initialScroll > 0 && !atBottom) {
      const readingLine = headerBottom + 16;
      for (const block of readingBlocks) {
        const rect = block.getBoundingClientRect();
        if (rect.height && rect.bottom > readingLine && rect.top < root.clientHeight) {
          anchor = block;
          oldTop = rect.top;
          break;
        }
      }
      // Keep a visible section title near the top aligned across language changes.
      const sectionTop = sectionHeading?.getBoundingClientRect().top;
      if (sectionTop >= headerBottom && sectionTop <= headerBottom + 160) {
        anchor = sectionHeading;
        oldTop = sectionTop;
      }
    }
    return { initialScroll, atBottom, anchor, oldTop, sectionHeading, heading };
  }

  function restoreReadingPosition({ initialScroll, atBottom, anchor, oldTop }) {
    const scrollY = window.scrollY;
    let top = initialScroll;
    if (atBottom) top = root.scrollHeight - root.clientHeight;
    else if (anchor) top = scrollY + anchor.getBoundingClientRect().top - oldTop;
    if (Math.abs(top - scrollY) >= 1) window.scrollTo({ top, behavior: "instant" });
  }

  function switchLanguage(language, position) {
    // Match the measured reading position without a second browser scroll adjustment.
    root.classList.add("language-switching");
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("language-switching")));
    const { heading } = position;
    const previousHeading = heading && captureHeading(heading);
    applyLanguage(language);
    restoreReadingPosition(position);
    if (heading) {
      sweepHeading(heading, previousHeading, captureHeading(heading), Math.max(0, header.getBoundingClientRect().bottom));
    }
  }

  function sweepViewport(language) {
    const position = readPosition(false);
    root.classList.add("language-view-sweep");
    const cursor = document.createElement("div");
    cursor.className = "language-view-caret";
    cursor.setAttribute("aria-hidden", "true");

    const transition = document.startViewTransition(() => {
      if (activeTransition !== transition || language === root.lang) return;

      switchLanguage(language, position);
      if (reduceMotion.matches) return;
      const reference = position.sectionHeading ?? position.anchor;
      const headerBottom = header.getBoundingClientRect().bottom;
      const referenceTop = reference?.getBoundingClientRect().top ?? headerBottom + 28;
      const top = Math.max(headerBottom + 8, Math.min(referenceTop, root.clientHeight - 37));
      cursor.style.top = top + "px";
      document.body.append(cursor);
    });
    activeTransition = transition;
    // A rapid toggle or tab visibility change can skip the snapshots.
    transition.ready.then(() => {
      if (activeTransition === transition) restoreReadingPosition(position);
    }, () => {});
    function finish() {
      cursor.remove();
      if (activeTransition !== transition) return;
      activeTransition = undefined;
      root.classList.remove("language-view-sweep");
    }
    transition.finished.then(finish, finish);
  }

  reduceMotion.addEventListener("change", () => {
    if (!reduceMotion.matches) return;
    activeTransition?.skipTransition();
    languagePress?.cancel();
  });
  languagePicker.addEventListener("click", async () => {
    stopSweep?.();
    languagePress?.cancel();
    activeTransition?.skipTransition();
    activeTransition = undefined;
    root.classList.remove("language-view-sweep");
    requestedLanguage = requestedLanguage === "en" ? "zh-CN" : "en";
    languagePicker.setAttribute("aria-pressed", String(requestedLanguage === "en"));
    saveLanguage(requestedLanguage);
    languagePress = playLanguagePress();
    if (requestedLanguage === root.lang) return;
    if (!reduceMotion.matches && document.startViewTransition) {
      // Let the thumb and press finish in place before capturing the outgoing header.
      const press = languagePress;
      if (press) {
        await press.finished.catch(() => {});
        if (languagePress !== press) return;
      }
      if (!reduceMotion.matches) {
        sweepViewport(requestedLanguage);
        return;
      }
    }
    const animateHeading = !reduceMotion.matches && !!Element.prototype.animate && CSS.supports("clip-path", "inset(0)");
    switchLanguage(requestedLanguage, readPosition(animateHeading));
  });
  languagePicker.hidden = false;
  return { text };
})();
