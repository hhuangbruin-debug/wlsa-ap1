# WLSA AP Physics 1 更新日志

按开发完成时间倒序排列，使用北京时间（UTC+8）。上线状态请查阅 [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions)。

## 2026-12-15 14:26 · 移除导航下方的提示框

- 移除中英文题库使用提示和对应样式，保留 WLSA 校徽及首页链接。题库未改动。
- 构建、双语学习中心、物理题、JS 语法及 ZIP 校验通过。已检查网页和离线包中均无该提示且保留校徽引用。

## 2026-12-15 14:23 · 校徽与题库使用声明

- 左上角使用 WLSA Shanghai Academy 校徽，保留返回首页功能。导航下方显示中英文版权提示。受限 AP Classroom 材料留在原平台，不得提交到公开仓库或离线包。
- 构建、JS 语法、双语 Dashboard、物理题测试、离线 ZIP 和校徽嵌入检查通过。本地缺少浏览器，布局待线上核验。

## 2026-12-15 13:32 · 例题条件与转动惯量修订

- 改写 25 道 Medium 题干，明确运动方向、作用力、模型假设和所求物理量。5.4、6.1、6.5 给出转轴与惯量公式。同步修订细杆与圆盘数值变式、相关竞赛追问、选择题和 FRQ。
- 24 个模型的中英文题干补充条件。圆环与圆盘竞速图改用等高并排斜面。
- 新增 `node tests/physics.cjs`，核对 43 道 Medium 数值答案、22 个转动变式的条件和结果。双语构建、学习中心测试、JS 语法与离线 ZIP 测试通过。

## 2026-12-15 11:49 · Mock Exam 入口

- 中英文导航新增 [Mock Exam](https://hhuangbruin-debug.github.io/wlsa-ap1/#mock)，页面仅显示 `incoming`。
- 后续计划参考 Bluebook 混合机考。选择题在电脑上作答，FRQ 在屏幕上读题、纸笔作答。待教师提供试卷后再开发和导入，本次未加入试题或考试逻辑。
- 双语构建、JavaScript 语法、离线包完整性和学习中心回归测试通过。

## 2026-12-15 11:30 · Student Dashboard 与针对性练习

- [学习中心](https://hhuangbruin-debug.github.io/wlsa-ap1/?lang=zh#dashboard) 展示 8 单元自评雷达图、43 考点正确率、35 天日历、活跃时间估算、最近成绩趋势、练习历史和 CSV 导出。前台页面静置约 90 秒暂停计时。
- MCQ、Medium 和数值变式纳入自动判分，重试也计入。Easy、Hard Extension 和 FRQ 仅计自查。历史 MCQ 按原先保留的最近一次答案导入，不推算日期或用时。
- 根据最近表现推荐同考点练习，优先未答题。43 套本地英文模板各有 11 个参数取值，按物理关系计算参考答案，允许 1% 相对误差。不调用外部 AI，不上传学习数据。答错后进入复习队列，订正后按 1、3、7 天复习。
- 记录保存在本浏览器 localStorage（wlsa-study-v1）。公用同一浏览器配置会共享记录，清除站点数据会删除记录。导出为报告，不支持导入恢复。
- 已验证中英文各 829 个渲染组合、旧答案导入、自动判分与自评隔离、订正排期、JS 语法、离线包完整性。构建后运行 `node tests/dashboard.cjs` 可复测学习中心。

## 2026-12-15 11:17 · AI 协作提示

在 README 顶部增加中英文协作提示和可复制给 ChatGPT 的开工说明，链接到仓库协作规则和更新日志。核对了 main 版本与两份文档，未修改网站代码或访问权限。

## 2026-12-15 11:16 · 协作开发约定

- 在 [AGENTS.md](AGENTS.md) 记录先同步 main、检查学生改动、非强制提交、冲突整合后复测及记录更新的约定。保留直接协作权限。
- [分层练习版本](https://github.com/hhuangbruin-debug/wlsa-ap1/commit/f438e5d2d59665848b4a604daa8985b651eb7465) 已成功发布。线上抽查 1.2 的 Medium 数值判分及 Hard Extension 的 BPhO 2024 Q1(a) 题源、原卷与解答入口。

## 2026-12-15 11:14 · 分层练习和模型可视化

- [分层练习](https://hhuangbruin-debug.github.io/wlsa-ap1/?lang=zh#levels/t1/0) 从首页、题型训练和考点页进入。可选 43 个考点，切换下一考点时保留难度。
- Easy 有 43 道概念自查，Medium 有 43 道原创 AP 风格计算题，输入数值后按 1% 相对容差核对。沿用英文出题。分层训练独立于原有 116 道题，不计入原错题本和进度。
- Hard Extension 有 43 组。每组标注 AAPT PhysicsBowl 或 BPhO 的年份、卷别、题号，提供官方原卷及解答链接，另有原创追问与解析。原卷需要联网，部分题目超出 AP Physics 1 范围。
- 为 16 个模型补充 SVG 示意图，保留 8 个互动演示。43 个考点各有参数倍率探究，可从 Models 集中查看。
- 本地验证覆盖中英文各 354 种页面组合、8 个演示的参数边界、24 个模型的图示或交互入口。
- 维护时在 `materials/levels.json` 按考点顺序修改题目及出处，在 `materials/levels.js` 维护交互。

## 2026-12-15 10:53 · [中英文版本](https://github.com/hhuangbruin-debug/wlsa-ap1/commit/f616d139066f4a592203e74d63ae4c8adb760ed2)

新增 EN / 中文切换、英文课程内容与互动说明。两种语言共享浏览器内的答题和收藏记录。验证了网站切换语言后仍显示同一道题和答题结果。

## 2026-12-15 08:41 · [协作版导入](https://github.com/hhuangbruin-debug/wlsa-ap1/commit/3a1a6b8ec8ea692dcddf5af826c90203ffdec7f1)

导入课程资料、题库、图像及字体，配置 GitHub Actions 构建、离线包和 GitHub Pages 发布。



