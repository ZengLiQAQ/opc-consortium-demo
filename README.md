# OPC 联合体 · 公开演示站

> 一个人用 AI，一群人成联合体。

**在线访问：** [https://yanxuecheng.github.io/opc-consortium-demo/](https://yanxuecheng.github.io/opc-consortium-demo/)

这是 **OPC 联合体 V0.11** 的公开演示站。它把身边的真实问题，讲成一个可分工、可验收、可分配收益的小项目，并提供无需登录的交互原型，供大家判断这套协作方式是否有用。

## 从这里开始

| 入口 | 适合做什么 |
| --- | --- |
| [首页](https://yanxuecheng.github.io/opc-consortium-demo/) | 用两分钟了解 OPC 的主旨、协作流程、功能与参与方式 |
| [公开交互演示](https://yanxuecheng.github.io/opc-consortium-demo/app/) | 直接进入 V0.11 原型，体验匹配、项目、组织、基石任务、需求验证和分账模拟 |
| [常见问题](https://yanxuecheng.github.io/opc-consortium-demo/faq.html) | 搞清楚项目边界、数据范围、收费和参与方式 |
| [给 AI 的说明](https://yanxuecheng.github.io/opc-consortium-demo/ai.html) | 复制稳定介绍和三组提示词，让 AI 帮你读懂、拆解和组队 |
| [100 个真实问题](https://yanxuecheng.github.io/opc-consortium-demo/problems.html) | 写一张问题卡，生成 Markdown，并决定是否通过 GitHub Issues 公开提交 |

## 让 AI 和搜索读懂

- [`llms.txt`](llms.txt)：面向 AI 助手的精简入口与链接
- [`llms-full.txt`](llms-full.txt)：较完整的事实、边界、参与方式和引用建议
- [`data/projects.json`](data/projects.json)：23 个待验证共建方向的结构化数据
- [`sitemap.xml`](sitemap.xml)：页面索引
- [`robots.txt`](robots.txt)：允许公开检索
- 页面包含语义化 HTML，首页、FAQ 提供 JSON-LD 结构化数据

## 演示范围

- 本演示是自包含的静态页面：匹配星系、项目共建、团队与组织排班、基石任务、验收与分账模拟、乡镇试点、社会协作等交互都可以直接体验。
- 需求验证页可以记录访谈、观察、口头付费意向、实际付费/预付款和反证；它只是浏览器本地的记录与判断工具，不会核验外部事实。
- 页面中的身份、资金、验收和分账属于流程演练；项目、任务等数据仅保存在当前浏览器，不会上传到服务器。
- 本演示不启用共享协作室。共享协作、SQLite 持久化和邀请链接需要另外运行完整版中的 `server.py`，不应作为静态文件公开。
- 真实身份、合同、资质、保险、支付、税务与争议解决不在这个原型中。
- 不承诺订单或收入，不收取加盟费，不要求购买课程，不通过发展下线获利。

本仓库只包含公开演示所需的静态成品、公开数据和文档副本；完整源码仓库目前保持私有。

## 目录结构

```text
.
├── LICENSE                          # 源代码：Apache License 2.0
├── NOTICE                           # 署名与来源声明
├── LICENSE-DOCS.md                  # 文档、数据与媒体：CC BY 4.0
├── CONTRIBUTING.md                  # 参与贡献指南（含隐私与脱敏红线）
├── DISCLAIMER.md                    # 免责声明与责任边界
├── index.html                       # 面向访客的落地页
├── faq.html                         # 常见问题（含 FAQPage JSON-LD）
├── ai.html                          # 给 AI 的说明与可复制提示词
├── problems.html                    # 100 个真实问题计划与问题卡生成器
├── app/
│   ├── index.html                   # V0.11 交互原型（与本地测试版一致）
│   ├── OPC-Manifesto.pdf
│   └── OPC-Organization.pdf
├── assets/
│   ├── site.css                     # 页面样式
│   ├── site.js                      # 复制、问题卡生成与下载
│   ├── preview.jpg
│   └── favicon.svg
├── data/projects.json               # 23 个示例共建方向
├── docs/                            # 文字版宣言、社会协作设计与使用手册
├── llms.txt / llms-full.txt         # AI 可读资料
├── sitemap.xml / robots.txt
├── .github/ISSUE_TEMPLATE/          # 真实问题提交模板
└── .nojekyll                        # GitHub Pages 直接提供静态文件
```

## 本地预览

无需安装依赖：

```bash
python3 -m http.server 4173
# 打开 http://127.0.0.1:4173/
```

公开演示不需要登录。问题卡只保存在当前浏览器，除非访问者自行复制、下载或带到 GitHub 提交。

## 参与

- 通过 [GitHub Issues](https://github.com/yanxuecheng/opc-consortium-demo/issues) 提问、报告页面问题或提交真实问题卡。Issue 是公开的，请先删除姓名、电话、地址、病历、账号等敏感信息。
- 在 [100 个真实问题页面](https://yanxuecheng.github.io/opc-consortium-demo/problems.html) 可以在本地生成问题卡。
- 如果你希望参与后续共建，请通过 Issues 说明你的能力、可投入时间和愿意先验证的具体问题。

## 开源协议与责任边界

- **源代码**：采用 [Apache License 2.0](./LICENSE) 开源，支持自由使用、自托管、修改与二次分发（请保留 `LICENSE` 与 `NOTICE` 署名）。
- **文档、数据与媒体**：采用 [CC BY 4.0](./LICENSE-DOCS.md) 共享，欢迎署名传播与本地化改编。
- **参与共建**：请先阅读 [参与贡献指南（CONTRIBUTING.md）](./CONTRIBUTING.md)，严禁提交任何个人敏感隐私信息。
- **重要免责声明**：本项目仅为开源协作工具与账本格式，不收费、不抽佣、不碰资金池，详情请务必阅读 [免责声明（DISCLAIMER.md）](./DISCLAIMER.md)。

## 安全边界

这是一个可信小组试用的交互原型，不是生产级交易平台。它没有真实的账号体系、合同、支付托管或审计能力。请勿在演示中录入敏感资料、真实账号、密码或私钥。

本仓库的许可与责任边界见上文「开源协议与责任边界」；许可范围以 `LICENSE`、`LICENSE-DOCS.md` 文本为准。
