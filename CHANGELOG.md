# WLSA AP Physics 1 更新日志

按开发完成时间倒序排列，使用北京时间（UTC+8）。上线状态请查阅 [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions)。

## 2026-12-31 14:43 · mirror 四组导航原型（未发布）

- 保留首页与课程切换器，桌面和移动菜单改为学、练、考、我的。知识点顶部提供模型、公式和教材笔记，模考顶部提供指南，学习进度顶部提供收藏。沿用练习页错题本，侧栏以本地已掌握考点数展示累计进度。补充 #classic 到旧版练习的双语跳转，保留 #ai 和原存档。
- 新增 tests/nav-groups.cjs，更新课程切换浏览器测试的指南路径。普通版及 AP1_DEMO=1 均通过 python3 build.py、全部 15 个 tests/*.cjs、中英文模拟 DOM、关键 JS 语法及离线 ZIP 完整性检查。沿用临时 Node 预加载脚本通过文件描述符向 Pandoc 3.6.4 传入原输入，避免管道阻塞。git diff --check 通过。
- Chromium 缺少启动所需域策略，未实测浏览器布局、触控与离线交互。仅本地修改，未推送或发布。

## 2026-12-27 22:57 · mirror 首页小游戏原型（未发布）

- 在 edition/materials/v3/original-parity.js 和 original-parity.css 增加双语游戏切换、五发抛体打靶与卫星入轨。保留投篮工具栏，分开保存游戏进度，仅用 wlsa-home-game-v1 及其前缀键记忆选择与两项最佳成绩。新增 tests/home-games.cjs。
- 默认及 AP1_DEMO=1 的 python3 build.py 均通过。Node 到 Pandoc 3.6.4 的输入管道阻塞，使用仓库外临时预加载脚本将原输入经文件描述符传入。两版 dist JavaScript 语法、离线 ZIP 完整性与分片重组逐字节比对通过。默认版全部 14 个 tests/*.cjs 通过，DEMO 版另跑 demo.cjs 通过。恢复原 dist，git diff --check 通过。
- 中英文模拟 DOM 验证了切换、五发结算、重玩、入轨和重置。Chromium 缺少启动所需域策略，未验证真实浏览器手感、窄屏布局及真机触控。仅改本地 mirror。

## 2026-12-27 12:59 · mirror 期末复习重点模型（未发布）

- 依照桌面 10 份课件（555 页）整理第 1–6 单元。新增 m29–m88 共 60 个模型和 120 幅作图，补充 m1–m18、m25–m28 共 22 个原模型。保留 m19–m24、原有 9 个互动演示、收藏与学习记录。共 88 个模型，沿用中英文题设、双图、关键方程、分步解答及变式自测。详见[课件页码与模型对照](docs/final-review-models.md)。
- 补全考点与模型的双向关联，支持跨语言标题与常用别名搜索。构建从实际条目数生成模型总数，校验连续编号、主考点、图示及重复关联。保留原课件，仅提交重新编写的讲解和作图代码。
- 核对原有 28 个模型的编号、题设、图示和关联，并按课件条件复算。矢量课件第 24 页使用复算结果 2.98 m/s、西偏北 79.1°，差异记入页码对照表。
- 本地及仅含暂存文件的临时副本均通过 python3 build.py，默认构建标识为 3be8495876cae6e4。13 个 tests/*.cjs 和成绩服务测试通过。dist 下 19 份 JavaScript 语法、13 份压缩副本、离线 ZIP 与 7 个分片重组校验通过。另以 AP1_DEMO=1 构建，师生演示与中英文页面测试通过。
- 修正窄屏公式溢出后，Chrome、WebKit 在中英文、网页与解压后断网环境、5 种宽度下逐一检查 88 个模型，共 3,520 次，未发现溢出或配图加载失败。16 组交互测试覆盖检索、筛选、互动演示、收藏、切换语言、放大图示、变式自测及考点与练习跳转。阅读位置、启动和课程切换测试通过。移动布局使用浏览器模拟，未测实体手机。
- 提交前复查远端 main 95fb2a3 与 mirror e74c80a。仅更新 mirror，保留 main 与正式站原状。

## 2026-12-27 10:20 · mirror 师生 DEMO v2（未发布）

- 新增 AP1-A 24 人、8 考点及多周虚构记录。学生端增加排序待办、考点地图、错题变式、趋势与考前清单，K2 退回可定位到指定反思问题。教师端增加热力图、帮扶队列、多卷对比、快捷键、派题与提醒日志、CSV 导出和个人报告。
- 沿用 wlsa-demo-v1，首次读取无版本的 v1 演示数据时重置为 v2 种子。保留 S07 的 queue 接口，新增 reviewQueue 返回班级复核队列。默认关闭演示。
- 在仓库外临时副本运行默认及 AP1_DEMO=1 的 python3 build.py，使用临时 Node 预加载脚本将 Pandoc 3.6.4 输入经文件重定向。两版构建、dist JavaScript 语法、离线分片重组与 ZIP 完整性检查通过。默认 runtime.js 演示键出现 0 次。全部 13 个 tests/*.cjs 通过，含中英文 VM 彩排、权限、分组派题、快捷键、CSV 内容及反思高亮。
- Chromium 启动缺少 Hatch WebGL 域策略，未验证浏览器实际下载、焦点、窄屏布局、真机触控及读屏。Muse 独立复验（两版构建、默认构建演示键 0 次、13 项测试全绿、dist 语法、diff --check）后仅推 mirror，未合并 main、未发布。

## 2026-12-27 09:50 · mirror 本地账号与师生后台 DEMO（未发布）

- 仅 AP1_DEMO=1 启用。新增双语学生任务、四问反思与修订时间线、复测占位、上海周目标、教师复核及错因下钻。虚构会话与模拟接口独立使用 wlsa-demo-v1。原互动实验判断函数改名以避免冲突。
- 默认和开启版均运行 python3 build.py。沙箱中 Node 直接向 Pandoc 写入标准输入时阻塞，使用仓库外临时脚本将同一输入经文件重定向交给 Pandoc 3.6.4。默认版核对无演示模块及三条路由回退，开启版检查 dist JavaScript 语法、离线分片重组及 ZIP 完整性。
- public、dashboard、physics、g10、demo 五组 Node 测试通过。中英文 VM 覆盖答错、草稿、提交、退回、修订、确认、班级隔离及重置，接口测试覆盖幂等、冲突与限流。未做真机触控、浏览器视觉及读屏验证。无推送、部署或线上验证。

## 2026-12-26 17:11 · mirror 本地 UX 与无障碍优化

- 移动端和粗指针导航、书签及按钮设置 44px 最小触控尺寸，调整紧邻间距。加深辅助文字及搜索、练习、阅读等浅灰文字。#657286 在 #f6f8fc 和白底上的对比度分别为 4.59:1 和 4.88:1。
- 增加白色主题栏、左右及底部安全区、双语跳至主内容控件和搜索、FRQ 草稿焦点环。减少动态效果时关闭动画、过渡和平滑滚动，保留固定标签页指南的静态步骤。
- 原有单元图片模板按实际比例预留空间，延迟加载并异步解码。当前课程总览不使用该图片模板。页脚显示“学习助手”或“AI Study”，未连接时提供知识点、专项练习和错题本链接。保留题库、答案、学生记录与存储键。
- 本地验证通过。python3 build.py 使用 Pandoc 3.6.4，Node 直接管道调用 Pandoc 卡住后通过临时 NODE_OPTIONS 将同一输入改用文件描述符传入，仓库构建脚本未改。tests/*.cjs 全部 12 项、dist JavaScript 语法、离线 ZIP 完整性和分片逐字节比对均通过。Node 模拟 DOM 验证中英文跳转聚焦、不改 hash、页脚文字及助手空状态三个链接。
- 沙箱禁止本地监听，Chromium 缺少启动所需 WebGL 域策略，未完成浏览器交互、实际触控间距、焦点外观、安全区与 CLS 实测。Muse 独立复验后仅推 mirror，未合入 main 或发布正式站。

## 2026-12-26 09:47 · mirror 课程切换与分班考练习整合

- 工作前和提交前复核远端 main（95fb2a3）及 mirror（094da92）。保留协作者的分语言启动包、压缩文件、公式缓存与六模块题库。本次只更新 mirror，不合并或部署正式站。
- 左上角「切换课程」可选 AP Physics 1、AP Physics 2、AP Physics C 力学、AP Physics C 电磁学和新十年级分班考准备。新增三门 AP 课共 20 道双语单元入门题，进度与 AP1 分开。完整 AP 题库仍限原课程。
- 8 题快速自测复用 24 题中的同一批题号，模块地图、学习卡、自测回顾、即时解析和错题重做共享原有进度。旧记录按题号恢复，损坏记录暂停写入。统一小屏成绩页的题号、状态和触控区域。
- 本地 `python3 build.py` 生成 `aa20d2482c770cfe`。12 组 `tests/*.cjs`、成绩服务、dist 全部 19 个 JS 语法、13 个 gzip 副本、7 个离线分包重组和 ZIP 完整性校验通过。
- Chrome 与 WebKit 在本机站点和离线版验证中英文切课、键盘、移动布局、20 道入门题与分班考。另验证错题队列恢复、共用进度、损坏记录保护。启动测试改为等待动态脚本的实际失败提示，双引擎慢加载、失败、重试通过。原站置顶、日历、投篮、阅读位置、练习、教材和公式共九组浏览器回归通过。
- 独立学生版在本机模拟 /wlsa-ap1/ 子路径，WebKit 验证分班考开启和关闭时的中英文切换及作答。手机测试为模拟视口。

## 2026-12-25 20:53 · mirror 入学准备扩充

- 新增数学与向量、动量入门，六模块各含双语学习卡、例题、图示和四道递进题，共 24 题。支持地图选题、即时解析、回看、按模块比较得分和只重做错题及不确定题。
- 沿用 `wlsa-g10-prep-v1`，按题号保留旧答案，忽略旧版数字 step。新记录保存页面与重做进度，关闭保存后仅在内存中练习。
- 只读核对远端 main（95fb2a3）。沙箱内 Node 同步管道阻塞，通过仓库外临时 NODE_OPTIONS 将相同输入以文件描述符传给 Pandoc 3.6.4，`python3 build.py` 通过。g10、public、dashboard、physics、revision 五组 Node 测试通过，覆盖中英文 VM 交互与旧记录。dist 全部 JS 语法、离线 ZIP 完整性、分片逐字节比对和 `git diff --check` 通过。
- Muse 独立复验：重跑构建与五组测试通过，16 道新题与 6 个例题逐题核算无误。未做真实浏览器、手机布局及离线打开验证；仅推 mirror，未合入 main 或发布到正式站。

## 2026-12-25 20:38 · mirror 性能优化（gzip 预压缩、分语言启动包、KaTeX 缓存）

- 构建时为 dist 下 64KB 以上的 JS/HTML 生成 `.gz` 预压缩副本（共 13 个），支持预压缩的静态托管可直接下发压缩版：startup.js 4.23MB → 736KB，startup-en.js 4.23MB → 725KB，data.js 3.48MB → 486KB。GitHub Pages 本身会对文本资源做传输压缩，`.gz` 副本主要面向其他托管与离线分发。
- 在线启动包按语言拆分：中文加载 startup.js、英文加载 startup-en.js，各只带本语言题库与界面文案，加载页按链接参数、个人选择与浏览器语言选包；离线包仍保留双语。构建版本哈希纳入 edition/build.py 本身，避免构建逻辑变化时旧缓存不失效。
- FRQ 编辑器 KaTeX 渲染加有界缓存（最多 128 条、单条 32KB 上限，只缓存成功结果），重复公式不再重复渲染。
- Muse 独立复验：`python3 build.py` 构建通过，dist 关键 JS 语法检查通过，13 个 `.gz` 逐一解压与原文件一致，public/dashboard/physics/g10/revision 测试通过，`git diff --check` 通过。真实浏览器里的加载失败重试点击未在本机验证（沙箱无法监听本地端口），逻辑经 Node 模拟验证语言选择、慢加载提示与失败提示。仅推 mirror，未合入 main 或发布到正式站。

## 2026-12-25 15:08 · 课程切换入口与分班考自测体验（仅本地）

- 开发前、完成时均已同步检查远端 `mirror`（`7bf6c6a`）和 `main`（`95fb2a3`）。本地分支 `local/physics-course-switcher`，未向远端推送、合并或部署。
- 桌面左上和移动顶栏常显「切换课程 / Switch course」。五个入口使用不同器材图、课程名称和当前选择标记。支持方向键、Esc、点空白和显式关闭。侧栏中课程索引可单独滚动。首页首次置顶提示不阻挡导航和 ⌘K / Ctrl+K 搜索，主动重播保留居中弹窗。
- 新十年级自测保留原 8 题和进度键。补齐题图、题号跳转、上一题、漏题补答和单题重做。回顾页默认展开错题，16 个错误选项分别配中英文解释，「不确定」直接看解法。旧记录损坏时先保留原值，提示用户确认后再替换或清除。
- 对照 College Board 的 [AP Physics 2](https://apstudents.collegeboard.org/courses/ap-physics-2-algebra-based)、[C 力学](https://apstudents.collegeboard.org/courses/ap-physics-c-mechanics)、[C 电磁学](https://apstudents.collegeboard.org/courses/ap-physics-c-electricity-and-magnetism) 课程页复核单元序号及名称。20 道原创单元入门题各有独立提示和解析。总览根据本机答题情况提供续做、错题回顾或解法回顾，新增课程和分班考练习均与 AP1 记录隔离。
- 本地 `python3 build.py` 生成 `7b7c2a467e073e2b`。12 个 `tests/*.cjs`、成绩服务测试、dist 全部 18 个 JS 语法、离线分包重组及 ZIP 完整性通过。Chrome 和 WebKit 分别验证本机服务和解压后的离线 HTML，覆盖中英文、切课、20 题逐题作答、续做、重做、损坏记录保护和存储隔离。另验启动失败重试、置顶教程、日历、篮球、阅读位置、练习、教材复习、例题及公式编辑。
- 在隔离目录用 `AP1_STUDENT_SITE=1 AP1_STUDENT_FINAL=1` 构建，WebKit 在本地模拟 `/wlsa-ap1/` 子路径验证开启和关闭 G10，Chrome 验证学生离线包。WebKit 检查双语 7 个页面、26 种视口尺寸（宽 320–1920 像素）。本机 Safari 确认从 AP1 切到新十年级，重新加载最终版本并核对 5 项菜单。尚未做学生可用性实测、实体手机验证或生产负载测试。新增 AP 练习仍为入门范围，正式发布前需教师审校。

## 2026-12-25 14:26 · 左上角课程切换与新十年级分班考准备（仅本地）

- 开发前同步并在结束前复核远端 `mirror`（`7bf6c6a`）与 `main`（`95fb2a3`）。以最新 mirror 为基线，在本地 `local/physics-course-switcher` 分支开发，未推送、合并或部署。
- 桌面侧栏和手机顶栏的课程名可切换 AP Physics 1、AP Physics 2、AP Physics C 力学、AP Physics C 电磁学与新十年级分班考准备。各课程有独立导航、搜索和页面标题，保留原 AP1 链接、进度和学习日历。其他模式的练习及时长单独处理。
- 保留 `#g10` 现有 8 题及浏览器记录，增加备考总览、四个专题的例题、分组练习、回顾和续做。关闭本地保存时可在本次访问内切换中英文。分班考准备仅供练习，不参与分班。新增三门 AP 课程按各自单元提供共 20 道原创双语入门题，含提示、解析及重做，完整题库尚未建立。
- 本地运行 `python3 build.py`，通过 12 个 `tests/*.cjs`、成绩服务测试、dist 全部 18 个 JS 语法、离线分包重组和 ZIP 完整性校验。Chrome 与 WebKit 在本机服务及解压后的离线页验证中英文课程切换、键盘与移动端菜单、分班考续做、关闭保存后切换语言、课程内搜索、20 题逐题作答及 AP1 记录隔离。另验启动重试、置顶教程、日历、篮球交互和阅读位置。
- 独立目录用 `AP1_STUDENT_SITE=1 AP1_STUDENT_FINAL=1` 构建学生版，通过 G10、JS 语法、分包及 ZIP 校验，Chrome 验证学生离线版中英文切换和作答。桌面 Safari 实际打开 `http://127.0.0.1:8818/#g10/overview` 并核对五个选项。移动端为模拟视口，未进行学生实测。

## 2026-12-25 13:08 · mirror 学生端预览核验

- 以 `7214894` 为预览基线。打开 `?lang=zh#g10` 可试做新生四专题短测，`?lang=zh#dashboard` 可查看近 16 周学习记录，`?lang=en#home` 可检查英文总览和置顶提示。
- 常规 `python3 build.py`、12 个 `tests/*.cjs` 测试文件、dist 下的 JS 语法、离线分包重组及 ZIP 完整性检查通过。
- 单独用 `AP1_STUDENT_SITE=1 AP1_STUDENT_FINAL=1 python3 build.py` 构建预览，保留期末练习，不带常规模考题库、成绩提交服务或教师后台。学生版通过中英文 G10 和学习记录测试、JS 语法及离线包校验。桌面 Chrome 本地检查了首页、分班考中英文切换、首题、学习热力图和模拟考试入口。
- 仅记录分支预览结果，不改应用代码，未合入 main 或发布到正式站。

## 2026-12-25 12:51 · mirror 学习记录热力图

- 当前版本学习日历以周一为首日，显示本周及前 15 周，按本地日期统计有效作答中的不同题号。0、1、2–4、5–9、10 题以上分五档。悬停显示日期和题量，点击、触屏或方向键选择查看时长。仅浏览不着色，不改历史记录和经典版。
- python3 build.py、静态测试、dist JS 语法及离线包重组和 ZIP 校验通过。Chrome 隔离记录测试覆盖跨年、夏令时、重复作答、时长、五档色阶和键鼠触屏操作；WebKit 与 Chrome 检查中英文及 320–1440 像素布局，WebKit 验证中英文离线日历。手机使用模拟视口。

## 2026-12-25 12:43 · mirror Safari 工具栏与置顶引导深色模式

- 参照 Mac Safari 截图模拟独立地址栏、收藏夹、标签栏和固定图标，调整拖动轨迹。Edge、Firefox 使用各自的示意菜单。弹窗、桌面和移动端演示跟随系统深浅外观。
- python3 build.py、静态测试、dist JS 语法、离线分包重组与 ZIP 校验通过。WebKit 和 Chrome 检查中英文及离线练习，核对深浅截图、拖动终点、菜单落点和循环提示。本机 Safari 已打开本地预览。Edge、Firefox 和手机通过模拟验证，未核对原生菜单版本差异。

## 2026-12-25 12:32 · mirror 浏览器语言与 Chrome 置顶菜单

- 加载页及网站首次进入按浏览器首选语言选择中文或英文，保留链接指定语言及个人选择。演示中的浏览器菜单独立跟随浏览器语言。
- 桌面 Chrome 参照 macOS 单标签截图模拟 14 项菜单、分组、禁用项、深浅外观和 Pin 落点。实际菜单随浏览器版本、平台、标签数量和配置变化，网页无法直接读取原生菜单。
- python3 build.py、静态测试、dist JS 语法及离线包重组与 ZIP 校验通过。Chrome 验证 en-US、zh-CN 默认语言、手动覆盖、菜单顺序、指针位置、加载重试、考试抑制。WebKit 与 Chrome 中英文首页、模拟移动视口和离线练习通过。未在中文原生 Chrome 菜单及实体手机上核对。

## 2026-12-25 12:23 · mirror 置顶操作提示

- 演示下方居中显示当前一步，按拖动、右键、长按的时间切换中英文提示，开启减少动态效果时静态显示两步。
- python3 build.py、静态测试、dist JS 语法、离线包重组与完整性通过。Chrome 测试验证步骤切换、循环、确认和考试抑制。WebKit 与 Chrome 本地中英文、模拟移动视口及离线练习通过。未在实体手机验证。

## 2026-12-25 11:56 · mirror 精简置顶弹窗

- 标题居中「置顶你的网站」。去掉副标题、浏览器下拉框、暂停、重播、关闭图标和可见的步骤小字。保留自动识别、循环演示、读屏说明和两个操作按钮。改用浅灰背景、简洁圆角和蓝色主按钮。
- python3 build.py、静态测试、dist JS 语法、离线包重组与完整性通过。WebKit 和 Chrome 本地中英文、移动视口、离线首页与练习通过。模拟测试验证标题、浏览器识别、循环、减少动态效果、延后、确认和考试抑制。未在实体手机验证。

## 2026-12-25 11:53 · mirror 置顶网站引导

- 首页改为「置顶网站」，提示下次从哪里返回。桌面演示包含地址栏、标签栏和站点窗口，Safari 拖动、Chrome 等右键选择，移动端演示标签页总览长按。每 7.6 秒循环，可暂停或重播，减少动态效果时仅显示静态步骤。
- 新版首次进入首页显示。「我已置顶」仅记录本浏览器确认，不代替浏览器操作。「稍后再说」或关闭后七天内不自动提醒。保留手动入口、考试和离线限制。
- python3 build.py、静态测试、dist JS 语法、离线包重组与 ZIP 完整性通过。WebKit 和 Chrome 本地中英文首页、移动视口、离线练习通过。浏览器模拟测试覆盖切换、暂停、循环、延后、确认及考试抑制。Edge、Firefox 和手机使用模拟环境，未验证原生浏览器菜单操作。仅向 mirror 提交，与此前本地慢加载修复一起测试。

## 2026-12-25 11:46 · mirror 慢网络下的首页启动修复（仅本地）

- 首页先显示中英文加载提示，等待超过 8 秒或加载失败可重试。合并启动脚本，内联页面样式，按需加载公式编辑器。
- 已运行 python3 build.py，通过静态测试、dist 脚本语法检查、离线分包重组及完整性检查。Chromium 和 WebKit 本地中英文测试通过，覆盖慢加载、失败重试、首页和第一课。另已验证固定标签页引导与公式编辑器。未发布，尚未在真机 Safari 验证修复。

## 2026-12-25 10:33 · mirror 五个分身画像模拟可用性测试驱动的入口修复（仅本地）

- 只读核对远端 main 95fb2a3。针对 5/5 画像找不到弱项的问题，首页增加“我的弱项”，学习记录将薄弱点推荐置于统计卡和雷达图之前，无判分记录时可直达 5 题诊断。
- 中英文首页到期错题改为醒目按钮，侧栏错题本同步显示去重后的到期数，零道隐藏。桌面语言按钮双标 EN / 中文，移动顶栏保持原样。
- 临时文件转接 Node 给 Pandoc 3.6.4 的输入后，python3 build.py、public/dashboard/physics/g10、dist 17 个 JS 语法、两个离线 ZIP 及分片逐字节比对均通过。中英文 VM 补测弱项入口、推荐顺序、诊断首题（1/5）、到期去重与零值隐藏、语言双标通过。未实测浏览器布局，未提交或发布。

## 2026-12-25 10:05 · mirror 首页和练习入口优化（仅本地）

- 只读核对远端 main eed8337。中英文首页说明错题复习、免注册和本机存储。继续复习卡下方按现有间隔队列统计截至当前已到期的不同题目，含逾期，零道隐藏，点击切至全部题库错题本。
- 移动顶栏直达专项练习。练习目录 Source 移入筛选，首次默认 All practice，保留已有选择，重置可清除题库限制。新版与经典版统一用“学习记录 / Study record”，保留练习阅读区既有英文约定。
- 临时副本以文件转接 Node 给 Pandoc 3.6.4 的输入后，python3 build.py、public/dashboard/physics/g10/rounds、dist 17 个 JS 语法、两个离线 ZIP 及分片逐字节比对通过。双语 VM 补测首页、导航、筛选默认状态、模拟到期去重及跨题库跳转通过。未实测浏览器移动布局，未发布。

## 2026-12-24 13:19 · 核验固定标签页引导上线与考试避让

- [GitHub Actions 51505468088](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/51505468088) 已成功将 `76af8b0` 发布到 Henry 的 GitHub Pages，版本 `30c644bc12c84e0c`。线上引导样式与脚本和本地源文件一致，离线包清单版本匹配。两个 Vercel 部署未改动。
- Pages 仅启用期末模拟考。将引导测试里的普通模考记录改为在独立浏览器里实际开启期末模拟考，拦截成绩上传。网络恢复后，Chrome 对本地版和 Pages 的中英文桌面、移动模拟、减少动态效果、首次弹出与重播、直接进入考试和考试期间返回首页均通过。WebKit 线上验证中英文引导、搜索和模型交互，Pages 中英文成绩流程通过拦截测试。此次仅更新测试与日志，网站代码不变。

## 2026-12-24 12:00 · 按浏览器演示如何固定复习站标签页

- 在线版首次直接进入复习总览时显示中英文引导，首页标题旁保留图钉入口。Mac Safari 演示拖动，桌面 Chrome、Edge 和 Firefox 演示右键菜单，移动版 Safari 和 Chrome 演示长按。可手动切换浏览器、重播、关闭，开启减少动态效果时显示静态步骤。网页不代替用户固定标签页，单独保存引导展示标记，不改动学习记录。使用 `?pin=1` 可以再次查看，打开后清除该参数。
- 基于远端 main `3d6bb1d` 增量修改。普通 `python3 build.py`、11 组 CJS 测试、成绩服务测试、dist 全部 JS 语法、离线 ZIP 完整性和分片重组通过。Chrome 和 WebKit 中英文验证首次显示、关闭、重播、再次打开、搜索、模型滑块与重置、离线首页与练习。Mac Safari 本地窗口实测识别、重播、关闭与刷新，手机使用模拟设备。Chrome 通过首页投篮、阅读位置、模考与计时、成绩报告以及拦截网络写入的 Pages 成绩流程。新增 `tests/pin-guide-browser.js` 覆盖动画、减少动态效果、演示链接、模拟考避让和路由切换。
- 发布目标仅为 Henry 的 GitHub Pages，线上状态见 GitHub Actions。保留两个 Vercel 站点与既有存储标识。

## 2026-12-23 13:46 · 期末模拟考 FRQ 4 浏览器复核与命令词格式修复

- 核查已合并的 PR #12，修复 Part A、B、D 命令词的重复 Markdown 加粗标记；保留四部分题目、15 分评分细则与原有试卷版本兼容性。新增编译后题干不能出现字面 `**` 的回归断言。
- 基于远端 main 合并前相同代码树进行隔离测试：普通 `python3 build.py`、全部 CJS 测试、JS 语法检查及离线 ZIP/分片重组通过；修复后重新构建并通过 FRQ 4 中英文及历史评分回归、JS 语法与离线包检查。实际 Chrome 页面使用虚构 QA 作答，核实 A–D 题干、3+4+4+4 评分、15/15、取消一个评分点得 14/15、四题自评后开放 PDF 下载、语言切换/重载保留成绩，修复后确认所有命令词准确加粗无残留标记；实际 PDF 下载、单页渲染与分数核对通过。自动化 Chrome 独立进程受环境限制，历史版本兼容性由 CJS 测试验证；未部署线上。

## 2026-12-23 11:53 · 期末模拟考 FRQ 4 改为定性与定量转换（QQT）

- 保留双鼓轮提升装置及匀速拉绳条件，将第四题扩展为四个部分：受力图、定性预测、速度推导、拉力推导及一致性检验（3+4+4+4=15 分）。同步更新逐分评分标准、成绩报告的技能分类与题目来源说明。旧试卷版本和历史复习成绩沿用原题及原评分标准，保留存储标识。
- 基于远端 main ff6615d 审查并修改题库、编译器、考试逻辑及回归测试。GitHub Actions PR #12（run 51242060864）通过普通 `python3 build.py`、全部 CJS 回归测试（含新旧试卷的中英文逻辑与评分兼容性）、生成 JS 语法检查、离线分片重组与 ZIP 完整性检查。本地工作区仍为旧版本且 Git 读取受阻；此次 CI 跳过 Chrome 浏览器流程，实际中英文页面交互、PDF 下载与线上发布尚未验证。未发布。
## 2026-12-24 23:12 · 新生入学准备静态版

- 在课程菜单分组加入 #g10，按方案 V1.1 第 10 页制作双语八题、速度图、核对解析和复习建议。默认启用，构建时 AP1_G10=0 可关闭。
- 仅用 wlsa-g10-prep-v1 保存题号和选择，支持暂停、续练、清除及不保存模式，无新增网络请求。关闭保存时切换语言仅更新短测内容。
- 镜像分支 mirror 基于远端 main bb7c5a9 整合本改动；未发布到线上站。
- 本环境 Node 管道调用 Pandoc 3.6.4 阻塞，临时通过 NODE_OPTIONS 将该调用的输入改为文件后 python3 build.py 成功。public、dashboard、physics、g10 四组 Node 测试、dist 下 JS 语法、离线 ZIP 完整性与分片重组通过，离线主页面含短测，未发现服务端文件或常见密钥。浏览器因缺少 Hatch WebGL 域策略无法启动，手机布局未实测。

## 2026-12-21 21:59 · 上传期末成绩报告至 GitHub

- 将期末模拟考报告和完成 FRQ 自评后才能下载的改动提交至 GitHub；未触发网站发布，也未更改 Vercel 线上站点。
- 已核对远端 main，普通版和学生版构建、脚本语法、离线包及中英文浏览器测试见下方记录；GitHub Actions 状态待本次提交后核验。

## 2026-12-21 21:52 · 准备 Vercel 期末报告发布

- 按用户授权为 wlsa-ap1.vercel.app 准备学生站构建，保留现有浏览器存储和本地成绩配置。当前 Vercel 登录账号 ujones582-3895 无法找到该域名所属部署，尚未发布；需拥有该项目访问权限的账号。
- 在最新远端 main f519042 基础上运行学生站构建；生成 JS 语法、离线 ZIP 完整性及分片重组通过。Chrome 中英文通过报告自评门禁、当前和历史试卷、完整考试流程、计时到期与旧草稿恢复；离线包中英文页面可打开。线上新报告与部署状态未验证。

## 2026-12-21 21:41 · 实装期末模拟考成绩报告

- 按确认的单页黑白版式生成本地 PDF，显示 MCQ、四道 FRQ 自评分数、总分、主要单元与按相关评分部分推导的技能表现条；保留考试开始、提交和用时信息，并兼容旧版试卷及旧自评分。下载按钮改为高对比度样式，须完成全部四题自评才可下载。中英文界面均可使用；不更改现有存储标识。
- 基于远端 main f519042 构建，普通 python3 build.py、全部 CJS 测试、生成 JS 语法、离线包完整性和分片重组通过；离线包中英文页面打开通过。Chrome 中英文桌面/移动测试通过完整考试流程、当前及历史试卷自评解锁、下载校验、技能表现条和 PDF 页面渲染。测试均使用虚构数据；未发布或验证线上部署。

## 2026-12-21 14:04 · Prepare teacher dashboard for review

- Prepared the dashboard candidate for a draft pull request; no production deployment or real student data transfer was performed. Test identities use reserved example domains.
- Rebuilt the ordinary site and ran all Node `.cjs` suites plus teacher API tests. Rebuilt the student-final candidate with a synthetic backend origin, checked generated JavaScript and offline ZIP reassembly, and reran bilingual sharing, attachment, isolated end-to-end and desktop/mobile dashboard browser tests. Real teacher sign-in, hosting and production data remain unverified.

## 2026-12-21 13:56 · Production-site teacher dashboard candidate

- Prepared the requested `wlsa-ap1.vercel.app` integration with the teacher interface at `/teacher/` and a separately configured private backend. An enabled build offers explicit post-submission sharing while retaining existing student storage identifiers and the local-only default when unconfigured. No production deployment was made: the current Vercel account cannot access the domain's project, and the backend and Henry's sign-in are not yet configured.
- Built the student-final candidate with a synthetic backend origin. Chrome passed English and Chinese final-exam regressions and synthetic opt-in, opt-out, attachment and score-update flows on the production origin. Teacher API authorization tests, student-applicable Node suites, generated JavaScript syntax, offline ZIP integrity and split-file reassembly passed. `tests/mock-guides.cjs` is not applicable to this student build because its regular mock bank is intentionally excluded. Actual hosting, teacher authentication and production student data remain unverified.

## 2026-12-21 13:30 · Teacher submission dashboard prototype

- Added a separate teacher dashboard and private backend prototype for the final practice. It refreshes submitted results and shows shared MCQ choices, typed FRQs and photos; the legacy score store can optionally be read as score-only records. Student sharing is explicit and begins after submission. Existing attempts remain local unless their student chooses to share. The original and Olive deployments and existing storage identifiers remain untouched.
- Added provisional Google teacher sign-in, a class sharing code, per-attempt write credentials, private Blob storage, revision checks and retry handling. The student sharing controls are disabled unless a separate HTTPS backend is configured at build time. Teacher authentication, domain, production storage, retention and platform rate limiting must be settled before release.
- Ran ordinary and sharing-configured `python3 build.py`, all Node `.cjs` suites, generated JavaScript syntax checks, offline ZIP integrity and split-file reassembly. Chrome passed English and Chinese exam regression, opt-in/opt-out and attachment sharing, synthetic student-to-teacher end-to-end checks, and desktop/mobile dashboard interactions. API tests used fake Google and Blob services; real teacher authentication, production data transfer and deployment have not been tested. Not published.

## 2026-12-21 13:07 · 扩大篮球场并统一学生署名

- 首页篮球场物理宽度从 6.70 米增至 11 米，顶边界提高到 10.50 米。篮筐中心到球心的最大水平距离为 8.53 米。复位时球位于 6.75 米三分线，地面显示距离。扩大拖动热区，保留真实出手、自由落体、重力加速度 9.8 m/s²、空气阻力、摩擦、篮网反馈和实时矢量。
- 新版、经典版、打印页、评分指南及离线版学生署名都按 Victor Dong、Kenneth Yao、Silas Hao 排列。保留原作者署名。
- 在 main `bf6747d` 基础上合入复习滚动修复和可选的学生站构建配置。普通构建保留原有模考与教师端配置。学生站仅开放期末专项，详见 [构建说明](docs/student-vercel.md)。
- 本地两种构建通过脚本语法、CJS、ZIP 及分片检查。物理测试验证 6.75、7.25、8.30 米自由出手进球与篮网受力。Chrome 在桌面网页和触摸视口验证拖放、暂停、步进、缩放、垂直释放及进球，水平漂移均为零。英文与中文测试通过成绩 PDF、重考与常规模考关闭检查，已核对两版离线 HTML 署名。学生版 `7d81f1c1f61f05ec` 的 1,653 个发布文件通过本机构建校验。

## 2026-12-21 13:04 · 学生站单独开放期末专项

- 已同步 main 的 `bf6747d`。学生站采用 `AP1_STUDENT_SITE=1 AP1_STUDENT_FINAL=1`，只显示 WLSA AP Physics 1 Final Exam Tailored Practice。常规模考及其题库保持关闭。原有复习、专项练习、存储键与访问统计保留。学生站作答和成绩仅存本机，交卷后可下载包含姓名、选择题成绩与用时的 PDF。未修改 Olive 成绩服务。
- Chrome 中英文测试覆盖 90 分钟计时、到时交卷、答题恢复、双标签页、FRQ 评分、旧试卷兼容、报告下载、取消及确认重考。构建、学生版 CJS、生成脚本、离线包和分片验证通过。常规模考旧链接、题库和成绩接口不可用。
- 正式站版本 `fa7ae418c4c83bb6` 已上线，线上中英文实测了期末入口、查看成绩、报告下载和重考。全部 1,653 个文件通过部署备份还原校验。保留此前 `f4133dae8a6795d8` 的源码和部署备份。

## 2026-12-21 12:12 · 期末模拟考报告第二版

- 交卷后在模考卡片显示姓名，PDF 突出姓名、MCQ 得分与计时总时长，列出北京时间起止时间及自动交卷状态。离开页面的时间计入总时长，旧版无计时草稿按恢复计时起点计算。无需新上传。
- 已模拟中英文手动与超时交卷，渲染核对单页样张和 90 分钟自动提交。构建与离线验证见 Actions。

## 2026-12-21 12:07 · 期末模拟考完成证明

- 具名交卷后可在完成页、模考卡片及成绩页下载单页 PDF，按对应试卷版本计算 MCQ 分数（满分 40）。仅含姓名与 MCQ 成绩，无需 FRQ 自评。本地生成，不新增上传。重置前提示先保存。
- Node 语法、中英文模拟状态、未交卷与无姓名限制、手动和超时提交、两版试卷计分与单页 PDF 渲染检查通过。构建和离线包检查见 Actions。

## 2026-12-21 11:26 · 修复教材复习和单元目录的滚动跳转

- [第 5 章复习](https://wlsa-ap1.vercel.app/?lang=en#revision/5/Review)及其他章节的题卡在原位展开、收起和选答。切换小节、上一题和下一题时按内容定位，避开手机顶栏，遵循系统的减少动态效果设置。已选答案、解析、目录和搜索结果在同一标签页内保留，支持刷新当前复习页和切换语言。
- 浏览器前进或后退时恢复阅读位置。概念和模型列表恢复筛选及滚动位置，重复选择单元可清除搜索，专项练习重定向保留历史记录标识。新增 `tests/reading-position.js`。
- 基于 GitHub main `128be60`，发布前后远端提交一致，该提交的 GitHub Actions 检查通过。以 `AP1_STUDENT_SITE=1` 构建并验证生成脚本、学生版 CJS、离线 ZIP 及七个分片。Chrome 网页版和离线版通过中英文复习导航、刷新、切换语言和筛选测试。回归检查覆盖 10 个章节复习、56 个小节的 158 道题及专项练习的作答和评分。
- [Vercel 学生站](https://wlsa-ap1.vercel.app/)已更新至 `f4133dae8a6795d8`，部署 `dpl_Dv6PQH6DrNcGDzRUPcfhDegN9nmc`。正式域名通过 1440 像素英文和 390 像素中文的 Chrome 测试。在线脚本、题库和下载文件与构建一致。模考仍为 Coming Soon，旧题库、期末试卷及成绩接口抽查均返回 404。已保留上一版源码与部署包，并从新版部署备份还原校验 1,622 个文件。未推送共享仓库。

## 2026-12-21 10:58 · 更新 Vercel 学生站

- 已将 GitHub main [128be60](https://github.com/hhuangbruin-debug/wlsa-ap1/commit/128be6054eb3b4084d0979c75d21eb46a126ae64) 的学习内容发布到 [学生站](https://wlsa-ap1.vercel.app/)。版本 02e21c2caf1b530d，部署 dpl_25Qs7wBp2cD1VbXEBCCSk43WnqPr。发布前后远端提交一致，GitHub Actions 检查通过。
- 学生版使用 `AP1_STUDENT_SITE=1` 构建。常规模考和期末专项保留 Coming Soon，考试题库、期末试卷和成绩接口均未发布。保留专项练习的批注工具、原站存储键和访问统计。未推送共享仓库，未修改其他站点。
- 本机验证原版及学生版构建、生成脚本、离线 ZIP 和分片。原版完整 CJS 与成绩服务测试通过。学生版验证了 376 页复习讲义、432 处插图引用、10 组章节复习、公式编辑和练习复盘批注。Chrome 通过中英文导航、离线版和篮球交互测试。
- 云端逐文件校验全部 1,622 个文件。正式域名验证 28 个模型按编号排序、复习题默认展开、已保存的收藏、模考旧链接和专项练习。旧题库索引、抽查图卡、期末试卷和成绩接口均返回 404。在线离线包和七个分片的 ETag 与本机构建一致。已备份上一版 88147c91b61e4118 和本次部署。

## 2026-12-21 09:40 · 模型按考点编号排序

- 中英文模型目录和单元模型按编号升序，取消指定模型置顶，搜索和互动筛选保持顺序。不改变模型 ID、收藏及题目关联。
- Node 语法及顺序测试通过（含重复编号与 1.10）。构建与离线检查见 Actions。

## 2026-12-21 09:39 · 期末专项允许交卷后重考

- 模考卡片新增“完全重置并重考”，覆盖进行中、手动和超时交卷。确认后清除该次本地作答与评分，保留已上传成绩，未确认同步时另行提示。重新开始才计时。移除一次作答限制文案。
- Node 语法及中英文三种状态共六组模拟测试通过，含取消、清除与其他存储保留。构建、离线包及部署见 Actions。

## 2026-12-21 09:30 · Open chapter review questions by default

- Open every Chapter Review and Practice question on entry, with independent close and reopen controls. Answer checks, solutions and question navigation remain available.
- Integrated the latest revision-unit typography change, ran `python3 build.py`, all Node `.cjs` suites, generated JavaScript syntax checks and offline ZIP integrity. Chrome checked all ten chapter reviews in English and Chinese locally and in the extracted offline edition, including independent toggles and MCQ grading. The broader revision browser suite passed the English review checks but timed out at a later saved-response navigation step; the rest of that suite was not verified in this run. Pages deployment pending.

## 2026-12-21 09:27 · Upright units in revision notes

- Standardized recognizable italicized units in the archived revision-note prose, including rad/s, m/s and compound units, while retaining italic physical variables. Restored the superscript in plain-text rad/s² and m/s² where OCR lost it.
- Ran `python3 build.py`, all Node test suites, score-service tests, generated JavaScript syntax checks, offline ZIP integrity and split-file reassembly. Chrome verified the pictured angular-speed definition and the bilingual reader, review questions, navigation and saved attempts locally and in the extracted offline package. Pages publication follows verification on the latest main.

## 2026-12-21 09:16 · 期末专项重新考试（取代仅重置计时）

- 点击重新考试并确认后，仅清除本浏览器未交卷的期末专项作答、标记、姓名与进度。返回考前页，重新开始才计时。交卷后不开放重考，沿用跨标签页写入锁和到时交卷规则。
- Node 语法及中英文模拟测试通过（取消、清空、刷新、已交卷和跨标签旧操作）。正式发布不操作真实学生答案。构建及离线包检查见 Actions。

## 2026-12-21 09:13 · 期末专项重置计时

- 进行中可在模考首页确认重置，保留已保存的答案、标记与位置，继续考试才重新计时 90 分钟。未重置时退出仍继续计时。已交卷不可重置。保留上一版常规模考隐藏设置。
- Node 语法、中英文模拟取消、重置、刷新、恢复、已交卷入口检查通过。构建与离线包由 Actions 检查，发布状态见 Actions。

## 2026-12-21 08:55 · GitHub Pages 临时仅开放期末专项

- 在 Henry 的 Pages 隐藏常规模考及其预览、历史、复盘入口，旧链接仅显示专项卡片。保留考试指南和期末专项，不改原存储或其他站点。恢复时移除 original-parity.js 中的 finalOnly 分支。仅限制界面，不提供试卷保密保护。
- Node 中英文模拟路由检查通过，完整构建、语法及离线包由 GitHub Actions 验证。

## 2026-12-21 07:48 · Open textbook questions by default

- Open question cards by default in textbook sections outside Chapter Review and Practice. Each card can be closed and reopened independently; chapter reviews keep their existing one-at-a-time behavior.
- Ran `python3 build.py`, all Node `.cjs` suites, built JavaScript syntax checks and offline ZIP integrity. Chrome verified 158 questions across 56 sections in English and Chinese, both online locally and in the extracted offline edition, including closing and reopening cards. The bilingual chapter-review, answer, navigation and saved-attempt regression checks also passed locally and offline. Not yet published.

## 2026-12-20 21:36 · Revision note boxes scroll with the text

- Kept all revision-note asides in the document flow, including the four mathematical prerequisite tips, so they no longer cover text when scrolling. The contents navigation remains sticky.
- Ran `python3 build.py`, all Node `.cjs` suites, generated JavaScript syntax checks, ZIP integrity and split-file reassembly. Chrome verified all four tips move on scroll in English and Chinese, online and in the extracted offline package, alongside reader navigation, review questions and saved attempts. Checked all 93 sections at 1440 px and 390 px for sticky or fixed elements in the note body. Pages deployment pending.

## 2026-12-20 21:30 · Five-step working limited to calculations and derivations

- Reviewed each part of the numbered examples. The reader now shows 64 sets of working across 54 examples. Purely qualitative questions and MCQs retain their full explanations. Mixed examples keep their original part letters. Example 9.1 uses the five steps only to derive density from the graph slope.
- Integrated the speedometer credit change. Verified release 33e2fa1162a5f0ca with python3 build.py, all Node suites, built JavaScript syntax, ZIP integrity and byte-for-byte reassembly. Chrome passed the English and Chinese reader and offline checks, 158 exercise interactions and the lab check. Verified the displayed letters on all five mixed examples at 1440 and 390 px.

## 2026-12-20 21:28 · Speedometer image credit

- Moved the speedometer caption and its existing image credit beside the photo instead of leaving them on the following page. Preserved the existing fix that keeps examiner tips scrolling with the notes.
- Ran `python3 build.py`, all Node `.cjs` suites, generated JavaScript syntax checks, ZIP integrity and split-file reassembly. Chrome verified tip scrolling and image credit in English at 1440 px and Chinese at 390 px, on the built site and in the extracted offline package. Pages deployment pending.

## 2026-12-20 21:19 · Five-step working for written examples only

- Kept the full explanations and removed the extra five-step display from all 41 multiple-choice examples, including 4.13. Written examples retain 91 sets of working, including all four parts of 4.5.
- Verified release 29cc7609a1fb62a7 with python3 build.py, all Node tests, built JavaScript syntax checks, ZIP integrity and byte-for-byte reassembly. Chrome passed 158 exercises across 56 sections in English and Chinese, including MCQ answer checks, hiding and reopening explanations, and a separate lab check. Verified 4.5 and 4.13 locally and offline at 320, 390 and 1440 px.

## 2026-12-20 21:13 · Revised momentum examples 4.5 and 4.13

- Updated the prompts, full explanations, search text and five-step working for both examples. Example 4.5 now uses A. through D. for its four written parts and specifies the stopping distances, deceleration and passenger assumptions. Example 4.13 retains its diagram and tests impact versus swing with four selectable intervals and answer A.
- The build reads these examples from the formal notes. The edition-10 archive and the other 374 revision pages are unchanged. Examiner tips now scroll with the text so they do not obscure the dart diagram.
- Verified release 8645a20f4a17c8c8 with python3 build.py, all Node tests, syntax checks on all built JavaScript, ZIP testing and byte-for-byte reassembly. Chrome passed the English and Chinese reader checks, 158 exercise interactions and the lab drill. Checked both prompts, answer reveals, wrong and correct interval feedback, and equation fit at 320, 390 and 1440 px locally and offline.

## 2026-12-20 21:05 · Corrected the full solutions for Examples 5.13 and 6.2

- Restored TR = Iα and a = mg/(m + M/2) in the pulley solution. The wheel solution now uses elapsed time t and final angular speed ωf consistently and distinguishes negative power on the wheel from positive dissipation. Updated the formal notes, reader and search text while preserving the edition-10 archive.
- Compared every revision page with the prior build. Only the two requested pages changed. Verified release e749439e3c6d1734 with python3 build.py, all Node tests, built JavaScript syntax checks, ZIP integrity and reassembly, and Chrome checks of the English and Chinese readers locally and offline. Verified both full solutions at 320, 390 and 1440 px, plus all 158 chapter exercises and the lab drill.

## 2026-12-20 20:59 · Five-step working for all numbered revision examples

- Added 132 compact solutions for 103 examples, including 15 multipart problems, 41 choice questions and the experimental design drill. Each full explanation stays first. Each part has five rows under “5-step working:” and a final answer. Text and equations share the existing answer reveal and stay out of search results.
- Preserved the source pages, diagrams, choices and keys. The new solutions clarify assumptions and give the correct acceleration in 5.13 and the signed power distinction in 6.2. The original source expressions remain for author review.
- Verified release 15ac76d649ebb50d with python3 build.py, the Node suite, strict KaTeX compilation, syntax checks on all generated JavaScript, ZIP testing and byte-for-byte reassembly. English and Chinese reader checks passed locally and offline. Chrome opened all 103 examples at 1440 and 320 px locally and 390 px offline, with 132 working blocks, no early reveals and no oversized equations. Verified the original chapter review formulas independently of the new lab solution.

## 2026-12-20 20:42 · Example 1.7 heading and final answer

- Added the requested “5-line Working:” heading above the five calculation rows. The final sentence gives the jet’s speed and direction together, including the horizontal reference.
- Verified release b9bba42ec6a0a3e3 with python3 build.py, all Node tests, built JavaScript syntax checks, ZIP integrity and reassembly. Chrome passed English and Chinese reader checks locally and offline, all 158 exercises, and layout checks at six widths from 320 to 1440 px.

## 2026-12-20 20:40 · Left-aligned working in Example 1.7

- Aligned each row of the compact solution with the explanation above it. Paired equations now follow one another with a comma and wrap together with their punctuation on narrow screens.
- Verified release 3e214fe43185b385 with python3 build.py, all Node tests, built JavaScript syntax checks, offline ZIP integrity and reassembly. Chrome checks passed for the English and Chinese readers on the local site and offline, all 158 revision exercises, and Example 1.7 at six widths from 320 to 1440 px.

## 2026-12-20 20:36 · Example 1.7 compact solution pilot

- Kept the full carrier-jet explanation and added five rows of equations below it in the same answer panel. The calculation shows both component substitutions and boxes the resulting speed and angle. Paired equations stack on narrow screens. All other examples retain their original presentation.
- Verified release 0004f8407104cb54 with python3 build.py, the Node test suite, syntax checks on all built JavaScript, ZIP integrity and byte-for-byte offline reassembly. Chrome passed English and Chinese reader checks online locally and from the extracted offline package, all 158 revision exercises, and the pilot at six widths from 320 to 1440 px.

## 2026-12-20 20:11 · Highlights and notes in answer review

- Added the shared annotation toolbar to submitted MCQs and FRQs in practice, standard mocks and the final. It works on selectable question text, responses, written explanations, scoring criteria and examples. The Ask AI selection shortcut stays out of the review panes. The separate AI grading action in practice is unchanged.
- Review starts with a copy of the question’s saved highlights. Changes are stored by attempt and question, separately from the submitted answers and scores. Leaving review removes the toolbar listeners.
- Ran python3 build.py, all Node suites, syntax checks on dist JavaScript, ZIP integrity and offline reassembly. Chrome tests passed for regular practice including offline, timed exams, AI lock, full submission and review. Verified one toolbar in English at 1440 px and Chinese at 390 px, saved marks after submission, note changes after reload, unchanged submissions and rubric text selection without changing scores.
- GitHub Pages release `be870394382a9213`.

## 2026-12-20 20:03 · Checked the shared selection toolbar across practice and mock exams

- Expanded the Chrome regression test to drag across question text in regular practice MCQs and FRQs, the final mock and a standard mock. It checks for one toolbar with the three swatches, underline, delete and note controls. It also checks that notes remain attached to the correct question and that highlighting leaves answers and practice drafts intact.
- Passed locally and on GitHub Pages in English at 1440 px and Chinese at 390 px, including all four FRQs in the final and the four in Form A. A separate live check passed when moving from MCQ to FRQ in a mixed practice round. Used disposable profiles with score delivery intercepted.
- Ran python3 build.py, Node suites, dist JavaScript syntax checks, ZIP validation and offline reassembly. Only tests and this log changed. The live release remains `710e4f3a8bb7a786`.

## 2026-12-20 19:55 · One selection toolbar in mock exams

- Removed the duplicate droplet toolbar. The timed final and regular mocks now use the practice reader’s color, underline, delete and note controls. An unfinished practice round no longer responds to selections in an exam. Each reader retains its own saved annotations, including earlier solid underlines.
- Reproduced both toolbars on the plank question before the fix. Added a regression test with an unfinished practice round. Verified one toolbar, keyboard navigation, saved highlights, underlines, note editing, reload and deletion in English at 1440 px and Chinese at 390 px. Confirmed the practice draft stayed unchanged.
- Ran python3 build.py, the Node suites, syntax checks for all dist JavaScript, offline ZIP integrity and reassembly checks, and Chrome tests for practice (including offline), both mock modes, AI lock and the complete final. GitHub Pages release `710e4f3a8bb7a786`.

## 2026-12-20 16:37 · Physics reasoning and visual choices in the semester final

- Reworked the 20 MCQs for new sittings after reviewing the structure of the supplied question bank. The new items emphasize physical predictions, evidence, comparison, proportional reasoning and quantitative analysis. Thirteen presentations include monochrome diagrams or graphs, two use data tables and five use text alone. Two questions offer graphical alternatives. The original reference PDFs are excluded from the repository.
- New sittings use paper version 5. Earlier attempts keep their original questions, choices, review and score key. Preserved the FRQs and the existing time and score limits. Embedded the Latin Modern Math italic omega in the graph choices and checked that its outline matches the original font. Added a build check for duplicate figure names.
- Ran `python3 build.py`, Node suites, JavaScript syntax checks, ZIP integrity and reassembly, offline reading, bilingual full-exam, AI lock, timer, previous-version scoring and intercepted Pages submission tests. Compared the compiled FRQs and archived MCQs with the previous build. Inspected all 20 question layouts at 1280 × 800 and 390 × 844, the diagram set and enlarged graph choices.
- Release `d5cb793150883766` for [GitHub Pages](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/workflows/check.yml). Vercel deployments unchanged.

## 2026-12-20 16:19 · Check Your Work question spacing on GitHub Pages

- Matched the reference’s horizontal spacing on the final mock. Each 40 px square has a 32 px gap to its neighbor on desktop, up from 10 px. Both sections share columns and preserve the 24 px row gap. Narrower screens reduce the horizontal gap before wrapping. The selector only applies to the final exam’s Check Your Work screen.
- Measured the original Pages layout, inspected the updated desktop and mobile screenshots and tested alignment, fit and FRQ navigation at 13 widths from 280 to 1440 px in both languages. Verified that the compact navigator retained its spacing. Added a regression test covering all 24 buttons.
- Ran `python3 build.py`, Node suites, syntax checks for generated JavaScript, ZIP integrity and reassembly checks, offline reader and bilingual browser tests for timing, marking, submission, grading and the AI lock. The final paper matched the previous release byte for byte. [GitHub Pages deployment](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/workflows/check.yml) for release `fab9ac40ae168013`.

## 2026-12-20 16:15 · Exam panel and candidate instructions on GitHub Pages

- Removed the unit range and emphasis from the mock exam panel in both languages. Retained the duration and question counts. Used a restrained navy heading, one-attempt notice, scoring table and four numbered instructions. The first step now says “Continue” and the name form identifies “Begin exam” as the timed start. The exam paper, scoring and attempt logic are unchanged.
- Ran `python3 build.py`, Node suites, generated JavaScript syntax checks, ZIP integrity and reassembly checks and offline reader tests. Compared the final paper byte for byte with the prior release. Checked both languages at widths of 320, 390, 820 and 1366 pixels, including the panel, instructions and canceling name entry. Verified simulated Pages submissions, the full sitting, timer, AI lock and scoring in isolated profiles. Added regression checks for topic hints and table values.
- GitHub Pages release `cd7580c8b478ee72`. [Deployment runs](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/workflows/check.yml) include validation before publishing. Both Vercel sites remain unchanged.

## 2026-12-20 16:08 · Formal bilingual instructions for the final exam on GitHub Pages

- Replaced the introductory topic breakdown and individual FRQ descriptions with section totals. Clarified the 90-minute limit, automatic submission at 00:00, single attempt, independent work without AI, preparations and attaching images of handwritten responses. Recorded Henry’s GitHub Pages site as the sole default website release target. Both Vercel deployments remain unchanged.
- Ran `python3 build.py`, Node suites, syntax checks across dist, ZIP integrity and offline archive reassembly checks. Compared the generated CSS and final paper byte for byte with the previous build. Inspected English desktop and Chinese mobile screens. Verified navigation, full sittings, grading, AI lock, timer, offline reader and simulated Pages submissions in both languages. Browser tests intercepted score writes.
- Release `99f177725de7e769`. Deployment and verification runs are available in [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/workflows/check.yml).

## 2026-12-20 16:01 · Verified GitHub Pages and Olive release `c4b821a59d080139`

- Merged `34e8c61` into Henry’s main branch by fast-forward. [Push checks](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50599145217) and [manual Pages deployment](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50599156775) succeeded. Confirmed [the live final](https://hhuangbruin-debug.github.io/wlsa-ap1/?lang=en#mock/final) and Olive preview alias `dpl_HFxUaXFZ4SMvgay1LqGwc7cT5mBM` serve the expected release. Victor’s domain was untouched.
- Tested the live Pages and Olive exams in isolated English desktop and Chinese mobile profiles. Verified all 24 questions, grading out of 100, locked results, the five-minute warning, expiry, completion screens, AI lock and review. Checked Pages practice, revision and a library image in each language. Compared the live runtime, paper and CSS to the local build. Verified the downloaded Pages ZIP and all 1,570 entries against the local archive after normalizing embedded image order in two HTML files.
- Intercepted synthetic score submissions in browser tests. Verified the live service accepted Pages preflight, rejected invalid payloads from both allowed origins and denied a different origin. Tested successful writes and revisions with a simulated private store to avoid adding test records.

## 2026-12-20 15:58 · Henry’s GitHub Pages release of the Olive mock exam

- Integrated the combined Olive edition from `d109973` with Henry’s latest `main` at `d10fbf9`. The timed final runs at the Pages project path with a fresh browser-local sitting. Library scans use Olive’s public image route. The private write-only score service accepts requests from Olive and Henry’s Pages origin. FRQ text, attachments and MCQ choices stay on the student’s device.
- Enabled a manual Pages release for an explicitly selected main SHA. Ordinary pushes and pull requests only validate the build. The Pages artifact excludes server code and Vercel configuration. Victor’s deployment remains separate.
- Ran `python3 build.py`, all Node suites, score service tests with simulated storage, syntax checks for every generated JavaScript file, ZIP integrity checks and byte comparison of the reassembled archive. English desktop and Chinese mobile browser tests passed for the full exam, timer, grading, AI lock, notes and offline reader. A simulated Pages origin passed the entry and submission checks in both languages with intercepted score delivery. Publication checks follow separately.

## 2026-12-20 15:49 · Compact final mock answer review on Olive

- Matched APStudy’s answer review navigator and the status beside the MCQ number. The review strip shows a green check with Correct or a red cross with Incorrect or Unanswered on light gray. The dashed rule applies only to that strip. The navigator uses the reference title, section labels, color legend, current pin and underline. It retains all four FRQs and displays pending grades when applicable. The active exam, answer choices, explanations, scoring guide and saved work are unchanged.
- Ran `python3 build.py`, Node suites, JavaScript syntax checks in dist, offline reader tests and ZIP integrity checks. Compared the preview download with the built archive. Checked English desktop and Chinese mobile locally, in preview and on Olive. Verified all three status labels, 24 tiles, the pending legend, question navigation, timed submission, saved answers and grading in isolated profiles. Compared the live assets to the build. Inspected a sample with Question 12 incorrect and four partial-credit FRQs.
- Olive only, release `cb53dd63b4d7dff6`, deployment `dpl_3qWCbyQpy71GwsT4Ah8svma4PSog`. Remote main remained at `d10fbf9`. The [latest existing GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) concluded with success. No push or production promotion.

## 2026-12-20 15:39 · Clear MCQ results in Olive’s final mock

- Added a full-width review strip with a check and “You got this right”, a cross and “You got this wrong”, or a dash and “You skipped this question”. The score appears on the right. A filled letter and heavier border identify the selected option. Active questions and scoring are unchanged.
- Ran `python3 build.py`, Node tests, JavaScript syntax checks in dist, offline reader tests, ZIP integrity checks and a byte comparison of the assembled preview download. Checked right, wrong and skipped results in English desktop and Chinese mobile sessions locally, on the preview and on Olive. Verified the active question hides the result and reviewed screenshots, including Question 12. Rechecked the five-minute warning, saved work, submission, scoring and AI lock using isolated browser profiles. Compared live assets with the build.
- Olive only, release `153d0d02d1ddb1a4`, deployment `dpl_GQeNzLQruQFosrayKsiy7VMTXfU8`. Remote main remained at `d10fbf9`. The [latest existing GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) concluded with success. No push or production promotion.

## 2026-12-20 15:31 · Five-minute warning and practice-style answer review on Olive

- At 05:00 the final mock shows the red timer and an APStudy-style “5 Minutes Left in the Exam” notice with a close button and an automatic submission reminder. Closing it persists across navigation and reloads in the same tab. The notice does not pause the clock or take focus from the editor.
- Answer review shows white digits on red no-credit tiles, including unanswered questions. Added a results legend and kept hidden score-delivery notices out of the layout. FRQ review uses the practice response and guide panes, green preview row, criterion checkboxes and example responses. Checkboxes save one point each. Finishing the self-check assigns zero to unscored parts. Earlier aggregate scores remain intact until edits. No questions, deadlines, student identifiers or exam weights changed.
- Ran `python3 build.py`, Node suites, score-service checks, full JavaScript syntax checks in dist, offline reader tests and ZIP integrity checks. Verified the assembled preview download against the local archive. Tested English desktop and Chinese mobile locally, on preview and on Olive. Covered 05:01, 05:00, 04:59, dismissal, reload, expiry, result tile contrast, guide preview, scores from zero to full credit, older saved marks, AI lock and results. Checked the regular practice interface locally. Synthetic score requests were intercepted. Compared live assets with the build.
- Olive only, release `aafca86a48fbdbbc`, deployment `dpl_8rhJreitEJ3zkSeoRq8xQNymTHkE`. Remote main stayed at `d10fbf9`. The [latest existing GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) concluded with success. No push or production promotion.

## 2026-12-20 15:19 · Restored Olive’s prior FRQ 4 layout

- Reverted the brief right-pane change and restored Olive release `7433e0f2a2945f97`. Both setup paragraphs are back with the diagram on the left. The original production site was unchanged.
- Verified the live release and compared the live and rebuilt exam files byte for byte with the previous deployment. The rebuild, JavaScript syntax checks and offline ZIP checks passed.

## 2026-12-20 15:09 · Combined question navigator and continuous lab layout on Olive

- Compared the final with the native Bluebook exam preview. Both sections share one navigator with all 24 questions, solid outlines, current question pin and review flags. Students can jump directly between MCQs and FRQs. The page borders and question strip use solid rules. Physics graphs retain their measurement guides.
- FRQ 2 introduces the new bumper immediately before the Part D comparison. FRQ 3 keeps both experiments in one scrolling column with a solid divider after Part B, the table and equation before Part C and the grid with Part C(ii). The new sentence begins “The students correctly determine that the relationship between D and N”. No exam-day booklet messages appear. The paper version, saved responses, time limit and scoring remain unchanged.
- Ran `python3 build.py`, the Node test suites, score-service checks, JavaScript syntax checks throughout dist, offline reader tests and a ZIP integrity check. Compared the assembled preview download byte for byte with the build. Tested English desktop and Chinese mobile locally, on the preview and on Olive. Verified direct navigation, response persistence, marking, AI lock, countdown, automatic submission, completion screens and earlier lab responses. Synthetic scores were isolated. Inspected screenshots and compared the live assets with the build.
- Olive only, release `7433e0f2a2945f97`, deployment `dpl_9rGC6uxqoW4ccFUMG1xhPk3rAY7i`. Remote main remained at `d10fbf9`. [Latest existing GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) concluded with success. No push or production promotion.

## 2026-12-20 14:51 · Shorter rotation problem and split-pane FRQ layout on Olive

- FRQ 4 now uses a single open-ended question adapted from [BPhO Round 1, November 2012, Section 1, Q1(b)](https://physicswithstefan.com/wp-content/uploads/2025/07/BPhO_R1_2013_Q1.pdf#page=3) and the [published solution](https://physicswithstefan.com/wp-content/uploads/2025/07/BPhO_R1_2013_S.pdf#page=1). The monochrome diagram shows a separate pull cord. Students determine the velocity of the load and the required pull, with no prescribed steps. The post-submit guide accepts equivalent methods and allocates 8 and 7 raw marks. Existing responses to the five-part problem retain that question and rubric.
- Final FRQ prompts and the response editor appear on the right. Context, apparatus, data, the given equation and graph grid appear on the left. FRQ 3 separates Part B from Part C with a horizontal rule and labels the corresponding experiments in the context pane. Phones stack the context before the questions. The superseded all-left preview was never assigned to Olive.
- Ran `python3 build.py`, Node suites, score-service checks, JavaScript syntax checks in dist, offline navigation, ZIP tests and a byte comparison of the preview download. Verified desktop English and mobile Chinese locally, on the preview and on Olive. Checks covered the divider, question placement, the complete pulley diagram, old and new marking, saved answers, names, AI lock, timer and submission. Inspected screenshots. The first live run timed out opening a second tab. Repeated both complete sessions with HTTP caching enabled, a longer navigation timeout and isolated score submissions. No student pacing trial was conducted.
- Olive only, release `c0f400881b33d911`, deployment `dpl_FaMtpPVhJwdhif53XhKCsEW5WXhe`. Remote main remained at `d10fbf9`. The [latest prior GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) passed. No push or production promotion.

## 2026-12-20 14:35 · Named scores for the Olive semester final

- [Olive’s final](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) asks for an English nickname and surname before starting. The bottom-left corner displays the name throughout both sections and review. Removed the browser-save label. Existing active attempts keep their original deadlines and responses when adding a name. Anonymous completed attempts stay local.
- A write-only API records each named submission in private Vercel Blob storage on Olive. It updates self-assessed FRQ scores and leaves totals pending until all four are scored. Only the name, score data and submission metadata sync. Work, notes and attachments remain local. The local teacher export is in `score-service/Export-Olive-Scores.command`. Names and marks are supplied by the browser and the one-attempt limit is browser-based.
- Verified the combined `python3 build.py` build, all JavaScript syntax in dist, Node regression suites, API validation and score ordering, local offline navigation, ZIP integrity and byte-identical preview download. Tested English desktop and Chinese mobile locally, on the preview and on Olive, including invalid names, reload, draft migration, both sections, deadlines, AI blocking, scoring, and submission. Verified live assets and a 360 px synthetic named submission with interrupted upload, reconnect, updated FRQ marks, private retrieval and CSV export. Removed the synthetic data. Live GET, missing origin and invalid payload returned 405, 403 and 400 respectively.
- Olive only, release `a1dc7d90e0712cae`, deployment `dpl_F14BkCPgWNJSVzzwxn76KUd9JKXZ`. Remote main remained at `d10fbf9`. The [latest prior GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) passed. No push, new Actions run or production promotion.

## 2026-12-20 14:25 · Sourced planning experiment for the Olive semester final

- [FRQ 3](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) now adapts the plastic ball and vertical spring investigation from [Cambridge AS & A Level Physics 9702/52, October/November 2019, Question 1](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_52.pdf#page=2) and its [mark scheme](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_52.pdf#page=4). Parts A and B use a known spring constant to determine mass from a linear graph. The original diagram distinguishes compression from the ball’s rise. Parts C and D retain a separate horizontal launch, simulated observations, graph and best-fit calculation. The guide identifies the source after submission.
- The four parts award 4, 3, 5 and 3 raw marks. Saved responses to either earlier lab keep the matching experiment, diagram and prior scores. The one-attempt storage key and deadline are unchanged.
- Ran `python3 build.py`, all seven Node suites, syntax checks for 16 scripts and ZIP checks. The preview download matched the ZIP byte for byte. English desktop and Chinese mobile sessions passed locally, on the preview and on Olive for all 24 questions, both older lab versions, the post-submit citation, grading, AI blocking, timed submission and completion screens. Local offline revision navigation passed. Live assets matched the build.
- Olive only, release `1956e13eaba60e23`, deployment `dpl_8aqV7m84MedZndFPxas9uxXXYu9R`. Remote main remained at `d10fbf9`. The [latest prior GitHub Actions run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) passed. No production promotion or new Actions run.

## 2026-12-20 14:21 · Olive mock exam AI controls and final exam lab

- Disabled Ask AI text selection, study and grading controls, and requests during active mock exams. The lock follows timed attempts across Olive tabs in the same browser. Existing AI drafts remain available after submission.
- The [WLSA semester final](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) now awards 15 raw marks per FRQ and 2 points per MCQ. Removed the scaling line and paper-completion checkbox, and used lowercase “justify” in FRQ 2. Prior submissions and existing lab responses keep the original lab data. Recorded marks are preserved until a student chooses to reassess the question.
- Reworked FRQ 3 using the supplied Unit 4 progress check and scoring guide as structural references. The spring-launcher experiment now covers data collection, linear graph design, a second experiment, axis selection, graphing and a best-fit slope calculation. The 4, 3, 5 and 3 marks for Parts A–D include scoring notes, example responses and a plotted solution.
- Ran `python3 build.py`, seven Node suites, syntax checks for 16 generated scripts, ZIP integrity and byte comparison. English and Chinese checks covered revision pages, offline navigation, mock forms, the 90-minute clock, automatic submission, raw scores, AI restrictions across tabs, draft restoration and historical lab work. Desktop and mobile checks passed locally, on the preview and on Olive. Verified the preview’s seven download parts against the local ZIP and compared the live runtime, stylesheet, exam data, SVGs and manifest with the build.
- Olive release `e62ead90d1bb377b`, deployment `dpl_5Dzna2M3Ws2VozVCNjhisLjc84ye`. Remote main remained at `d10fbf9`. The CLI deployment did not start GitHub Actions. The [latest prior run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) passed. Victor’s domain was unchanged.

## 2026-12-20 14:09 · Olive final exam practice layout and countdown

- The [WLSA semester final](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) uses the regular practice reader, CSS, math typesetting, answer choices, rich response editor, figure zoom and resizable panes. The seven monochrome diagrams use the practice drawing tools. Existing browser records, part-by-part responses, scores and deadlines are retained.
- One clock counts down from 90:00 across both sections. It becomes visible and red at 05:00 even if previously hidden. At 00:00 the browser locks saved answers and dismisses open editor dialogs before showing the completion screens. The normal practice stopwatch is unchanged.
- Ran `python3 build.py`, seven Node suites, syntax checks for all 16 generated scripts, ZIP integrity and byte comparison of the seven download parts. Chrome checks passed for regular practice and revision navigation, including offline revision pages. English desktop and Chinese mobile tests passed locally and on Olive for all 24 questions, the 100-point result, zoom, elimination, calculator controls, saved drafts, two tabs, submission, countdown and confetti. The isolated browser clock covered 89:59, 05:01, 05:00 and expiry with the equation editor open. Saved equations survived reload and switching to normal practice in local testing.
- Olive only, release `43a3af7202495202`, deployment `dpl_7PiGv4mgXcC2fpb3ppsqS1hRjMeR`. The hosted preview ZIP matched the local build. Olive runtime, exam data, all seven SVG figures and download manifest matched. Remote main remained at `d10fbf9`. The CLI deployment did not trigger GitHub Actions. The [last prior run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) passed. Victor’s production domain is unchanged.

## 2026-12-20 13:41 · Olive final exam timing, scoring and completion

- [Specialty Limited final](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) now awards 2 points for each correct MCQ and scales each written question to 15 points, for 100 points total. Raw rubric entries and answers are preserved. FRQ 4 retains the two-drum rotational dynamics problem.
- One 90-minute deadline persists across navigation and reloads. The sticky countdown turns red at 5:00. Expiry submits saved work, including on return from a suspended browser. Unfinished untimed drafts receive 90 minutes on first resume. Manual submission and expiry show the module-over message, then a completion card with falling confetti, score access and home links. Reduced motion is supported.
- Built with `python3 build.py`. Seven Node suites, syntax checks for 16 generated scripts, ZIP integrity and seven-part byte comparison passed. Chrome checked local and offline navigation and prior work in both languages. English desktop and Chinese mobile checks passed locally and on Olive for manual submission, two tabs, scoring including partial credit, the red threshold, expiry, draft recovery and both end screens. Deadline tests used an isolated browser clock. The live mobile test passed after extending its navigation timeout following a slow page load. All seven Vercel preview download parts reassembled to the local ZIP.
- Verified release `e7ea78e223aaf066` on Olive only, deployment `dpl_BDmSeMJbYpab3rHFCLKSCkZAJHyh`. Live runtime, exam data and download manifest matched the build. Remote main stayed at `d10fbf9`. The CLI release did not trigger GitHub Actions. The [last prior run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) passed. No change to Victor’s production domain.

## 2026-12-20 12:01 · WLSA AP Physics 1 semester final on Olive

- Added a separate [Specialty Limited final](https://wlsa-ap1-olive.vercel.app/?lang=en#mock/final) on local branch `codex/olive-final-exam`. The release integrates the eight-form review branch, current main `d10fbf9` and the latest textbook label and image changes. Original production and GitHub Pages were untouched.
- 20 original MCQs (6 each on Units 3, 4 and 5 plus 1 each on Units 1 and 2). Four original written questions carry 15, 12, 13 and 20 practice marks. Students can type or work on paper. The untimed sitting autosaves under `wlsa-physics.final.units1-5.v1`. Submission locks answers and opens worked solutions and manual FRQ scoring. One attempt applies to the current browser profile with its saved data, without cross-device identity enforcement. The offline edition links to Olive for this paper.
- Built with `python3 build.py`. All seven Node suites, syntax checks on 16 generated scripts, offline ZIP integrity and seven-part comparison passed. Chrome checked both languages, desktop and mobile across the local build, Vercel preview and live Olive, including navigation, reload, two tabs, submission lock and a full 80/80 scoring run. Local and offline reader regressions passed. The offline mock hub retained its two core forms and linked to the online final in both languages.
- Verified Olive release `46550ca53a43c637`, deployment `dpl_6utuMs9SotGXUBhdJNohLbiNoNro`. All seven hosted parts matched the build on the preview, including three retried downloads. The live script, exam data and manifest matched locally. This CLI deployment did not trigger GitHub Actions. The latest [previous branch run](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820) was successful.

## 2026-12-20 11:42 · 移除教材笔记图片放大功能

- 移除教材笔记图片点击放大弹窗、放大鼠标样式及弹窗样式。原始教材的放大链接继续在阅读时解包，图片保持原有响应式尺寸。
- `python3 build.py` 成功，12 个生成的 JavaScript 文件语法检查及离线 ZIP 完整性检查通过。Chrome 在中英文页面验证图片点击不会打开弹窗，且无放大鼠标样式或原始放大链接。
- Olive 已指向部署 `dpl_84U3BazCKcwBKUC7CSA13ANk5RZM`，版本 `d8e82394704a5028`。Chrome 在 Olive 中英文页面复查通过。此次通过 Vercel CLI 发布，未触发 GitHub Actions。原生产域名未更新。

## 2026-12-20 11:39 · 统一教材选择题字母粗细

- 第 6 章飞轮题的 A–C 使用粗体 TeX 标签，D 使用常规字体。阅读器现在统一显示独立的选择题字母为粗体，保留公式及原始教材数据。
- `python3 build.py` 使用临时安装的 Pandoc 成功完成；12 个生成的 JavaScript 文件语法检查及离线 ZIP 完整性检查通过。已检查标签匹配；中英文浏览器交互和 Olive 线上尚未验证。

## 2026-12-20 11:34 · Verified focused question layout on Olive

- Olive serves release `26d8f0b9e4b989e9`, deployment `dpl_2g69hhgMzZLc8Niaoo3EaiuZ92D1`, from `f9fe462` on `codex/review-question-layout`. This includes the concurrent practice and mock notation corrections. Only the Olive alias was updated.
- [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50576049820), the ordinary build, all seven Node suites, generated JavaScript checks and offline integrity checks passed. Seven preview download parts reproduced the 55,813,220-byte ZIP. The live runtime, stylesheet, release and download manifest match the build.
- Chrome verified all ten chapter reviews in English and Chinese on the local build, extracted ZIP, preview and live Olive. The local 390 px scan passed all 158 in-text questions. Live checks at 320, 390 and 1440 px passed switching from MCQ 8 to FRQ 1, revealing the solution, returning to the graded answer and jumping to Chapter 2. Existing attempts, drafts, photos, search, zoom, vector accents and square-root clearance passed the regression checks.

## 2026-12-20 11:31 · Match practice and mock velocity notation to the revision notes

- Lowercased the velocity symbols in the WK-14 compass graphic, accessible description, question and mock explanation, the WE-5 softball stem and four formulas, and WFP-1 and WFP-7 momentum guides. No choice values, ordering, answer keys, rubrics or storage identifiers changed. Volume retains uppercase `V`.
- Rebuilt with `python3 build.py`. Seven Node suites passed, along with JavaScript syntax, offline ZIP integrity and part comparison. Chrome verified both instances of `ω = v/r` in Chapter 6, the new graphic and all four softball choices locally and offline in English and Chinese.

## 2026-12-20 11:30 · Independent question panels across textbook review

- Applied the selected A+C layout across Chapter P and Chapters 1–9. One question opens at a time. Headers retain answer status when moving between questions. Chapter changes from Review stay in Review. Navy MCQs have individual answer checking and explanations. Teal FRQs separate the prompt, lettered tasks, available hints and solutions. The two released questions retain their official question and scoring links.
- Kept all 36 chapter MCQs, 19 written or released tasks and 10 readiness checks. Adapted 158 additional examples and understanding checks in 56 sections, including 41 worked MCQs. Kept the original diagrams, formula markup, saved work identifiers, revised velocity notation, aligned contents and mock guides.
- Built release `b41072d0a61968a6` with `python3 build.py`. All seven Node suites, generated script syntax, ZIP integrity and seven-part byte comparison passed. Chrome checked every chapter review in English and Chinese, including prior attempts and offline pages, and exercised all 158 in-text items at mobile width during development. The integrated release is undergoing browser and deployment checks.

## 2026-12-20 11:28 · Lowercase velocity and component notation in revision notes

- Normalized 242 formulas across 63 mechanics pages in the reader and search index. Both jet results use plain `v`. Equations and definitions share `v_x`, `v_{x0}` and `a_x`, with one subscript level. Uppercase volume, named objects, archived source data and assessment choices are unchanged.
- Corrected the tangential relations to `v_t = rω` and `a_t = rα` and restored the second factor of radius in the angular momentum derivation.
- Integrated the aligned chapter contents. The ordinary `python3 build.py` pipeline, all seven Node suites, generated JavaScript syntax checks, ZIP integrity and seven-part comparison passed. Verified all 3,365 formulas and 432 image placements. Chrome checked both examples and formula search on English desktop and Chinese mobile. The full revision tests passed in both languages on the local site and extracted offline copy, including saved work and answer review.

## 2026-12-20 11:26 · Verified aligned revision contents on Olive

- Olive now serves release `a76e3830b1085e90` from `9bc422f`, deployment `dpl_D8BZ1ajHnL7t31UunaHyAa3dYtn6`. The original production release remains `3a66c114aa4e5096`. Integrated the newer mock-exam scoring guide release before publishing.
- The standard `python3 build.py`, all Node suites (including forms A–H and random mock guides), generated JavaScript syntax checks, offline ZIP integrity and seven-part byte comparison passed. English and Chinese offline revision checks covered quiz feedback, folding, navigation, search and preserved work. Chrome verified aligned contents and folding at 390, 900, 1201 and 1440 px on the preview, and at phone and desktop widths on live Olive. All seven hosted offline parts returned HTTP 200. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50575269947) passed.

## 2026-12-20 11:20 · Align revision chapter contents

- Stretched chapter links across the contents panel to override the site's generic centered navigation rule. Aligned section keys and titles in consistent columns, including wrapped titles, and use the wider two-column contents layout at tablet widths. The fold control and section routes remain the same.
- Validation before integrating concurrent OLIVE work: `python3 build.py` produced release `7fc2ff485fd9d6fa`; all Node suites, generated JavaScript syntax, offline ZIP integrity and seven-part byte comparison passed. The extracted offline edition passed English and Chinese revision navigation, quiz, saved-work and search checks. Chrome confirmed aligned link and title positions, working folding, and no horizontal overflow at 390, 900, 1201 and 1440 px in both languages. The combined live release is recorded above.

## 2026-12-20 11:20 · Verified mock guides on Olive

- Olive serves `4a62f2a0d5f97806` from `bebd00f`. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50574948445) passed. The original production site was unchanged.
- On the preview and Olive, Chrome checked representative saved reviews from Forms A–H and random mode in English and Chinese. Remote question images loaded, ordinary and enlarged guides agreed, and self-assessed points survived reload. The seven hosted offline parts produced a 55,810,695-byte ZIP with the same SHA-256 as the tested local build.

## 2026-12-20 11:19 · Mock exam answer and scoring guide audit

- Reviewed the 336 multiple-choice and 32 free-response placements in Forms A through H. No answer letters needed changing. Checked all 1,111 random-bank keys against the original marked answers and all 46 eligible written-response point allocations against the source guides. The question banks, choices, order, saved answers and score weights are unchanged.
- Updated five workbook-based mock reviews and replaced ten unit-bank MCQ explanations and eight written-response guides. Fixes include the half-period in D6, launch speed in C’s third FRQ, signed velocity changes in E’s third FRQ, and the scale of the cylinder inertia in random mode. Corrected guides follow each question in both ordinary and enlarged review.
- Built with `python3 build.py`. All seven Node suites, generated JavaScript syntax, archive integrity and the seven-part comparison passed. New regression checks grade both correct and incorrect answers across all fixed forms. Chrome checked English desktop and Chinese mobile review, enlargement and saved self-scores locally, using stand-in images for the remote library. Extracted offline Forms A and B passed in both languages. The full mock implementation is on the Olive branch.

## 2026-12-20 11:13 · Verified multiline equations on Olive

- Olive now serves release `b7ba938728afb4b4` from `7bf45ef` on `codex/olive-original-parity`, deployment `dpl_AMVp9tUsb8wbXPSLxQYqFRht4a5k`. The original production release remains `3a66c114aa4e5096`. Integrated the concurrent workbook scoring and revision Concept Review updates before deployment.
- The standard `python3 build.py`, all Node suites, generated JavaScript syntax checks and offline ZIP integrity passed. The seven offline parts match the 55,801,765-byte ZIP byte for byte. Chrome passed multiline equation entry, reopening, submission and AI handoff in English and Chinese on the preview and live Olive. English and Chinese practice and revision browser checks passed on the preview; extracted offline checks passed. All seven hosted download parts returned HTTP 200. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50574312686) passed.

## 2026-12-20 11:06 · Verified Concept Review on Olive

- Olive serves release `0080632cdffb6101` from `d9dbf1a` on `codex/revision-answer-feedback`. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50573629665) passed. The original domain was untouched.
- Live Chrome checks passed for all eight questions in both locales, including answer reveal, grading and retry. The feedback fit 320, 390 and 1440 px layouts. The live runtime and download manifest match the build, and all seven preview download parts reproduced the tested offline ZIP.

## 2026-12-20 11:04 · Restore revision quiz answers and feedback

- The textbook reader removed quiz controls along with the source site's demo and upload controls. Restored all eight Chapter 1 Concept Review questions with separate A–D rows, independent radio groups, Check answer and Show answer. Each question displays the key and original explanation. Changing the choice clears stale feedback. No change to practice scores or storage.
- Integrated the latest workbook guide release. The standard build, all six Node suites, generated JavaScript syntax checks, ZIP integrity and seven-part archive comparison passed. Chrome verified all eight questions in English and Chinese locally and from the extracted offline edition, including empty selection, reveal, hide, incorrect and correct answers, keyboard retry and typeset explanations. Reader navigation, saved responses and reload checks passed.

## 2026-12-20 11:03 · Verified workbook audit on Olive

- Olive serves release `f52c3adb66c763f2` from `5d127cc`. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50573362779) passed. The original production domain was untouched.
- Chrome checked both corrected and formerly accepted answers, WP-34, review and print content, and all four revised FRQ guides in English and Chinese on the preview and Olive. The seven files downloaded from Olive reassembled into the same 55,798,739-byte ZIP as the tested build, verified by SHA-256.

## 2026-12-20 11:01 · Write multiple equation lines in free responses

- Pressing Enter in the formula editor now starts another math line. An Add line control does the same on touch devices. The editor scrolls long derivations while keeping the formula palette and save controls accessible.
- Multiple lines save as one standard LaTeX array in the existing `['math', source]` draft format. Saved work renders as legible aligned steps, reopens for further editing, survives reload and submission, and reaches AI review as LaTeX. Existing single-line formulas and browser storage identifiers remain compatible. Formula presets selected after a line break fill the current line without deleting earlier steps.
- Validation: the standard `python3 build.py` produced release `a0b85b85052beb35` before integration with concurrent OLIVE work. All 15 generated JavaScript files passed syntax checking; the offline ZIP passed integrity checking and its seven pieces matched byte for byte. All Node suites passed. Chrome passed the English and Chinese equation editor, including Enter, the Add line button, presets on later lines, reload, continued editing, submission and AI handoff. English and Chinese practice, prior saved work and revision browser checks passed from the offline edition. A long derivation remained scrollable at 390 px. The combined release and live verification are recorded above.

## 2026-12-20 11:01 · Workbook answer and scoring guide audit

- Reviewed all 282 workbook MCQs and 44 FRQs. Corrected WK-23 from C to A and WK-70 from B to D under the workbook’s constant-deceleration assumption. Recalculate saved verdicts while retaining the response and original grade. A direct comparison with the prior label release confirmed identical prompts, choice text and order. Only those two keys changed in the workbook records.
- Replaced 45 faulty, incomplete or unclear MCQ explanations in review and print. Updated WFD-1, WFC-3, WFC-4 and WFP-14 for rail forces, tangential acceleration, rounding and variable thrust. Verified that every part retains its point total.
- The standard build, all Node suites, generated JavaScript syntax and ZIP integrity passed. The seven Olive offline parts matched the archive byte for byte. English and Chinese tests checked every response on both corrected keys, saved grades after reload, and all 45 review and print guides. Chrome verified WK-23, WK-70 and WP-34 locally and offline on desktop and mobile. The Olive build retains the latest revision equation rendering.

## 2026-12-20 11:00 · Verified formula rendering on Olive

- Olive serves release `89095f6e851601f7` from `7c9cfc6` on `codex/revision-vector-accents`. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50573135857) passed. The original domain was untouched.
- Chrome verified vector placement and exponent clearance, exercise WG-23, revision navigation, saved responses and the formula editor on the shared address in English and Chinese. The downloaded revision data and stylesheet matched the build. The seven hosted parts reproduced the tested offline ZIP byte for byte.

## 2026-12-20 10:59 · Continuous square roots in practice, mock exams, lessons and reference material

- Replaced the visible native radical glyph and separate browser rule with KaTeX's SVG path for each root expression. Preserved the original MathML and highlight offsets, including in the timed exam. The reference sheet, scoring guides, formula lookup and classic edition use the same rendering online and offline.
- Verified all 267 square roots in the combined data, 112 in classic and 138 in revision have matching typeset radicals. Chrome screenshots at 8× showed a continuous join in WG-23 B and D. Pixel checks confirmed space over the 2 at 2×. Old and new highlights survived a same-origin upgrade and reload in English and Chinese.
- The standard build, six Node suites, generated JS syntax, offline integrity and seven-part comparison passed. Local Chrome passed the practice, equation editor and revision tests including extracted offline use. The lesson, formula and timed mock checks passed at 320, 390 and 1440 px.

## 2026-12-20 10:54 · Rebuild revision formulas with the shared KaTeX version

- Re-typeset all 3,365 archived equations from their embedded LaTeX in the ordinary build. The old textbook markup used different classes for accents, sizing and spacing from the editor stylesheet. The web and offline readers now use the same renderer as the editor. Preserved all source LaTeX, display modes, surrounding HTML, search text and 432 image placements across 376 pages. The existing torque correction still applies.
- Added regression checks for stale markup, stylesheet parity, arrow alignment, exponent clearance and horizontal access to long equations. The build, all six Node suites, generated JavaScript syntax, ZIP integrity, extracted reader data and seven-part comparison passed.
- Chrome checked 93 revision sections at 320, 390 and 1440 px, including 451 vector arrows and 138 radicals. No formula clipping or page overflow was detected. The formula reference, 43 topics, 28 models and a timed mock with radicals passed the layout checks at the same widths. English and Chinese reader, practice, formula editor and offline checks passed locally. No student storage changes.

## 2026-12-20 10:49 · Verified corrected answer labels on Olive

- Olive serves release `d18ee9e019e7823f` from `21d96a5`. [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50572173618) passed. The original production domain was untouched.
- On the shared Olive address, Chrome verified all three corrected guides and the five-choice question in English and Chinese, including keyboard input, elimination, reload, grading, print content and a resumed timed exam. The seven hosted offline parts returned HTTP 200.

## 2026-12-20 10:47 · Consecutive answer labels and matching workbook guides

- Compared the workbook scans with the answer keys. WK-5, WK-26 and WD-8 now show A–D with keys C, B and C respectively. WK-51 retains all five choices A–E. The choice text, order and correct answers are unchanged. Review and print use matching typeset scoring guides for the three affected items.
- Map earlier responses, saved keys and eliminations by position once, retaining scores, notes and storage identifiers. The build checks for gaps and invalid keys.
- The standard build, all generated JavaScript syntax checks, six Node suites, offline ZIP integrity and the Olive seven-part comparison passed. Tests covered all 322 practice MCQs and every old letter for the three changed items. The separate Olive unit bank has 1,111 MCQs with A–D. Chrome passed English desktop and Chinese mobile checks for submission, reload, explanations, five-choice keyboard selection and resumed timed exams, including the extracted offline edition.

## 2026-12-20 10:33 · Confirm vector symbols on the shared OLIVE release

- Fast-forwarded this branch to the collaborator's workbook release, which already includes the vector-arrow and ∵/∴ keys from `5fe5231`. The live OLIVE alias serves the matching release `70129cade4807209`; no further alias reassignment was needed. The original production site remains unchanged.
- Validation: `python3 build.py` reproduced the live release ID. Chrome passed the live English and Chinese equation-editor checks, including vector arrows above letters, symbol-only ∵/∴ keys, formula saving, and AI handoff. All Node suites, generated JavaScript syntax, offline ZIP integrity, and seven-part byte comparison passed after integrating the collaborator's update.

## 2026-12-20 10:32 · Verified the workbook update on Olive

- Olive serves release `70129cade4807209` from `c0c9ae8` on `codex/remove-workbook-callouts`. This branch includes the latest Olive exam library, timed exams and formula editor. The original production site was untouched.
- [GitHub Actions](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50570639778) passed. Chrome confirmed all six affected questions on the shared address in English and Chinese, including WK-26 grading and a resumed timed exam. All seven hosted download parts responded successfully.

## 2026-12-20 10:29 · Remove blue workbook clarifications

- Removed the blue notes about missing letters, corrected option order and missing figures from practice, review, enlarged scans and print. The Olive build also removes the notes from timed exams and includes the formula editor changes from `5fe5231`. WK-7 and WD-31 now state the necessary physics conditions in the question itself. Answer labels, scoring keys, archived work and storage identifiers are unchanged.
- The standard build, generated JavaScript syntax checks, six Node suites and offline ZIP integrity check passed. A new regression check covers all 366 practice and print views in both languages. Chrome verified the six affected questions offline in English and Chinese, including elimination, submission and correct grading of C on WK-26. Chrome also verified a resumed mock exam in both languages. All seven offline parts reproduce the tested ZIP byte for byte.

## 2026-12-20 10:28 · Correct vector arrows and add reasoning symbols

- Aligned the bundled KaTeX stylesheet and fonts with the KaTeX JavaScript used by the formula editor. This restores vector arrows above letters in formula cards, the vector key, and saved equations. Versioned the linked stylesheet with the release to avoid stale browser CSS.
- Added symbol-only ∵ (because/since) and ∴ (therefore) keys to the formula builder. Their inserted source remains readable as LaTeX for saved answers and future review tools. Added browser checks for both keys and vector arrow placement.
- Validation: the standard `python3 build.py` passed and generated release `af2bc17f1810141a`. All 15 generated JavaScript files passed syntax checking. The offline ZIP passed integrity checking and its seven pieces matched byte for byte. All Node suites passed. Chrome verified the formula editor, vector placement, both new keys, practice, saved work, and revision notes from the offline package in English and Chinese. GitHub Actions and OLIVE deployment are pending. The original production site remains unchanged.

## 2026-12-20 10:19 · Visual formula editor verified on OLIVE

- Assigned preview deployment `dpl_Ey8wSyrkiYdP8AyV4ZWYWEQQqFD9` from source commit `314c1fc` to `wlsa-ap1-olive.vercel.app`. The alias serves release `befa5b57841d72cf`; the original production domain still serves `3a66c114aa4e5096`.
- GitHub Actions [50569207421](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50569207421) passed for the merged source and [50569590324](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50569590324) passed after the browser-test adjustment. Chrome verified the live OLIVE equation builder, all 65 formula cards, saved edits, submitted display and AI handoff in English and Chinese. The online candidate passed the full English/Chinese practice and revision browser checks before alias assignment; all seven hosted offline archive parts returned HTTP 200 after assignment.
- The previous OLIVE deployment remains available for rollback. The discontinued preview and GitHub Pages were not used.

## 2026-12-20 10:13 · Integrate the visual formula editor with the current OLIVE release

- Merged the collaborator's 09:50 OLIVE release into the visual equation builder branch. Preserved its revision equation emphasis and steady MCQ answer controls while adding the editable formula palette. Added a browser assertion that fraction previews have enough vertical space inside their cards.
- Validation: the standard `python3 build.py` pipeline produced release `befa5b57841d72cf`; all 15 generated JavaScript files passed syntax checking. The offline ZIP passed integrity checking and its seven parts matched the complete archive byte for byte. All Node suites passed; Chrome passed the English and Chinese equation builder, practice, saved work, and revision browser checks from the rebuilt offline edition. The same checks passed on the online candidate preview. The revision browser test now compares saved attempts and events separately from daily study time, which can finish recording after leaving practice. GitHub Actions [50569207421](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50569207421) passed. OLIVE promotion is pending. The original production site remains unchanged.

## 2026-12-20 10:02 · Visual AP Physics 1 equation builder

- Replaced the raw LaTeX input popup with a visual math field, symbol and layout tiles, and a searchable set of 65 editable formulas organized by topic. Removed number tiles and gave the toolbar an explicit `f(x)` icon. The formula list follows the current College Board AP Physics 1 reference information and adds common classroom relations.
- Matched the practice interface with a plain white panel, thin borders, neutral tiles, and no blurred backdrop. Enlarged math layout in the formula list and saved responses, separated initial velocity subscripts for readability, and included local MathLive fonts and scripts in the standard site and offline build.
- Validation: `npm ci` and the ordinary `python3 build.py` passed. All generated JavaScript passed `node --check`; the offline ZIP passed integrity checking and its seven download pieces matched byte for byte. All Node suites passed. Chrome checked the visual builder, empty-layout validation, formula bank rendering, edit/reload/submit/AI flow, mobile fit, and the optional keyboard in English and Chinese from the offline package. The full practice browser regression and saved-attempt/revision regression passed in both languages before the final keyboard-toggle adjustment; the equation flow passed again after it. GitHub Actions and OLIVE deployment are pending. The original production site remains untouched.

## 2026-12-20 09:50 · Formula and MCQ feedback release verified on OLIVE

- Assigned deployment `dpl_66vQ9oeh2WngPH2BwWsvSncLcNDf`, release `0b4dd04ae4ca3bc4`, from source commit `9477372` to `wlsa-ap1-olive.vercel.app`. The olive alias now serves that release; the original `wlsa-ap1.vercel.app` still serves `3a66c114aa4e5096`.
- GitHub Actions [50566793498](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50566793498) passed for the source commit. Chrome verified the live alias in English and Chinese: highlighted equations stay readable on hover, the arithmetic example is plain, and MCQ selection keeps a steady blue border without remounting its button. The concurrent equation editor passed English and Chinese candidate checks.
- The candidate's seven hosted offline pieces assembled byte for byte to the locally tested 54,414,754-byte ZIP (SHA-256 `f7845c6c5800d19a8aeda048e9fd7f757e6b43cb5beb6dd7f6bfc5eae39842a7`). The previous olive deployment remains available for rollback.

## 2026-12-20 09:46 · Make textbook equations readable and MCQ selection steady

- Scoped the shared blue hover styling to buttons. The revision reader now emphasizes the source's 45 reference equations and 56 selected reusable AP Physics 1 relationships; 247 arithmetic, intermediate, and out-of-scope formula cards display as ordinary math. The archived textbook text, equations, and figures are unchanged.
- Matched the selected MCQ answer to Bluebook's steady blue border and letter marker. Answer and elimination updates keep their existing buttons mounted, avoiding the focus pop-in; the broad button press scaling was removed. Saved answer formats and scoring remain unchanged.
- Based the equation emphasis on the College Board AP Physics 1 course framework and exam reference sheet. Integrated these changes on top of the newest olive parity branch, including its concurrent equation-editor release.
- Validation: `python3 build.py` with Pandoc 3.9, generated JavaScript syntax, all six Node suites, offline ZIP integrity, the full English desktop/Chinese mobile practice browser checks, and the English/Chinese online plus English offline equation-editor checks passed. Chrome checked formula hover contrast, the numeric example's plain styling, stable MCQ button identity and blue border in both languages online and at 390 px in the extracted offline edition. Olive deployment and post-release checks remain pending.

## 2026-12-20 09:39 · Equation editor verified on OLIVE

- Promoted deployment `dpl_6AEvGsU7zA3nEPFYPJCTtrR55MrG` from source commit `e3000df` to `wlsa-ap1-olive.vercel.app`, release `e4b7f44029f1b5d3`.
- GitHub Actions [50565933681](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50565933681) passed. On the live OLIVE alias, Chrome verified LaTeX insertion, editing, persistence after reload, submitted display, and AI review text in English and Chinese. The release JSON and offline download piece respond successfully.
- The original `wlsa-ap1.vercel.app` still serves release `3a66c114aa4e5096`. The discontinued preview was not used.

## 2026-12-20 09:35 · Free response LaTeX equation editor

- Added a separate Equation (LaTeX) toolbar button with a live preview, input validation, and the ability to reopen an inserted formula for editing. Formulas render with locally bundled KaTeX in both the website and offline edition.
- Saved responses keep the original LaTeX in their compact draft structure. Submitted formulas expose that source in `data-latex` and MathML annotations; AI review receives the response as text with `$...$` formulas. Existing draft and image storage identifiers are unchanged.
- Validation: `python3 build.py` passed; every generated JavaScript file passed `node --check`; the offline ZIP passed integrity checking and its seven download pieces matched byte for byte. All Node suites passed. Chrome passed equation insert, invalid-input rejection, reload, editing, submission, and AI handoff in English and Chinese and in the extracted offline edition. The full practice browser suite passed in English desktop, Chinese mobile, and Chinese offline; revision and saved-attempt regression checks passed in both languages. OLIVE deployment is pending.

## 2026-12-20 04:01 · Full-topic review verified on OLIVE

- Promoted deployment `dpl_2kNDtkNaL3RBR2rRa9JroadM2Vwh`, release `296a9e6f5eaa8022`, from branch commit `254ece2` to `wlsa-ap1-olive.vercel.app`. GitHub Actions [50532575734](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50532575734) passed.
- Chrome verified the OLIVE alias opens topic 3.4 as Question 1 of 28. On the candidate deployment it downloaded the assembled offline ZIP; its SHA-256 matched the local build and archive integrity passed. The online manifest and all seven static pieces are present, and the unit-bank card rewrite still responds successfully.
- The original `wlsa-ap1.vercel.app` still serves release `3a66c114aa4e5096`. The discontinued preview was not used. Existing saved attempts and unfinished drafts were left intact.

## 2026-12-20 03:54 · Deliver the updated offline archive in smaller files

- Split the built 52 MB offline ZIP into seven static download pieces for OLIVE. The site assembles the same ZIP after a student clicks Download offline edition; the build retains and checks the complete ZIP locally. The deploy folder excludes that complete copy to avoid a stalled single-file Vercel upload.
- Validation: `python3 build.py`, all Node suites, generated JavaScript syntax, and ZIP integrity passed. The seven pieces match the complete ZIP byte for byte. Chrome downloaded the assembled ZIP from the local site; its SHA-256 matched the built archive and its compressed entries passed integrity checking. Online deployment and download verification remain pending.

## 2026-12-20 03:16 · Review every question in a selected topic

- Topic buttons now build a review containing every matching question, including previously attempted items. With All selected, topic 3.4 includes its 15 MCQs and 13 FRQs; MCQ, FRQ, source and difficulty filters still narrow the set. Direct topic links use the same full selection.
- Labeled each topic action “Review all” with its actual question count and updated the directory instructions. The separate five-question diagnostic remains available as a distinct action. Existing saved attempts and unfinished drafts retain their stored question lists.
- Validation: `python3 build.py`, all Node suites, syntax checks for every generated JavaScript file, and offline ZIP integrity passed. Both-language selector regression checks confirmed all 28 unique questions for 3.4, previously answered inclusion, and all 13 FRQs under the FRQ filter. Local Chrome showed “Question 1 of 28”, a navigator with 15 Section I and 13 Section II questions, Chinese navigation, and a mobile navigator that fits at 390 pixels. The extracted offline archive also opened topic 3.4 with 28 questions. Online promotion and alias verification remain pending.

## 2026-12-20 00:07 · Original-interface parity released on OLIVE

- Promoted tested deployment `dpl_94DvMczCKaY2QpDXASvEqDSpKK4Z`, release `bd53a491bad21754`, to `wlsa-ap1-olive.vercel.app` from branch `codex/olive-original-parity`. GitHub Actions [50508415898](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50508415898) passed for source commit `a41ab1d`.
- Verified the live OLIVE alias in Chrome: English practice has the original sidebar and 366-question selector; the reader shows section 6.5 with three highlighted examiner tips and all six diagrams loading; Chinese home and sidebar render. The unit-bank mock started with its question-card images loading. The offline archive opened its two core mock forms and all six section 6.5 diagrams loaded after eager decoding.
- Confirmed the original site still serves release `3a66c114aa4e5096`. The discontinued preview was not used. Cross-domain progress synchronization is still unavailable because the original site has no shared storage endpoint; this release preserves each domain's local records.

## 2026-12-19 23:59 · Bring the original course interface to OLIVE

- Integrated the original public release's course sidebar, home interaction, timed mock exam, exam tools and six library forms into the current OLIVE source. Kept the current 366-question practice data, FRQ criteria workflow, and built-in revision notes, with their words and diagrams served from OLIVE.
- Added the 1,286-item original unit-bank index to the OLIVE build. Vercel rewrites its card-image requests to the original public asset host; the offline ZIP retains the two self-contained core mock forms. The original production deployment is unchanged.
- Local validation: `python3 build.py`, syntax checks for every generated JavaScript file, all Node regression suites, and offline ZIP integrity passed. Chrome checked English practice, a timed mock preview, FRQ response and guide, section 6.5 notes with three examiner boxes and six images, Chinese navigation, mobile menu and 390-pixel horizontal fit. Online promotion and GitHub Actions remain to be verified.
- Original and OLIVE both save work locally on separate browser domains. The original build has no cross-domain sync service, so shared live progress needs an approved change to the original site; existing records on either site were not cleared or migrated.

## 2026-12-19 23:34 · Combined FRQ and revision-notes release verified on olive

- Promoted deployment `dpl_2q9HBTqnpKnqySdW1LWYBAJqEXo4`, release `b963bc4a02815ce7`, from source commit `3b81bae` to the shared olive address. Chrome verified the live alias, ten-chapter reader, textbook search and 366-question practice directory with its 44-FRQ entry.
- GitHub Actions [50503101506](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/50503101506) passed for the integrated source. The English/Chinese, offline, storage-upgrade and responsive checks are recorded in the preceding entry. Vercel accepted the complete tested file manifest and offline download.
- Chrome confirmed Victor's original domain still serves release `3a66c114aa4e5096`. No original-domain promotion, storage migration or GitHub Pages publication occurred.
- Updated the deployment record and remembered the combined edition as the default olive build. Continue using the ordinary repository build pipeline. The prior FRQ-only and separate notes deployments remain available for rollback.

## 2026-12-19 23:09 · Combine textbook revision notes with the FRQ edition on olive

- Integrated the revision reader and assets from `codex/vercel-revision-notes` into the current FRQ source. Retained chapter/section navigation, search, collapsible contents, examiner tips, diagram zoom and offline reading without restoring the old site snapshot.
- Preserved the current 366 practice IDs, scoring-guide checkboxes, light-green highlights, automatic FRQ marks, separate MCQ/FRQ totals, editor and storage implementations. The existing practice data and scoring/storage/editor files match the tested FRQ baseline byte for byte. No storage migration or clearing was added.
- Fixed header overflow caused by the extra navigation link. All existing destinations and search remain accessible through the compact header or menu. Notes contents no longer inherit mobile header navigation positioning.
- Validation: `python3 build.py`, generated JavaScript syntax, all Node regression suites and offline ZIP integrity passed. All 376 textbook pages and 432 image placements are retained; every hosted note asset matches its ZIP copy. Chrome checks passed in both locales for prior-release scored attempts, drafts, IndexedDB photo data, unknown storage records, green scoring, reload, reader/search/zoom, and offline reading. Header/menu/search fit 10 widths from 320 to 1920 pixels. The existing full practice Chrome suite also passed in both locales on desktop, tablet, mobile and offline.
- Deployment target remains olive only. Victor's original domain and its data remain unchanged; original-site integration still requires fresh approval. Online promotion and GitHub Actions will be recorded after release.

## 2026-12-19 22:55 · Approved FRQ presentation build on the shared olive address

- Following the user's explicit choice, promoted the tested FRQ candidate to the shared olive address over the concurrent revision-notes release. The revision-notes deployment remains separate.
- Vercel reported the promotion complete. Chrome confirmed the shared address serves release b708129d88cc3d0d with the updated practice page and its 44-FRQ directory entry.
- The original site, its extra exam library and student records remain unchanged. Original-site integration remains deferred pending a later decision.

## 2026-12-19 22:45 · Olive presentation release and deferred production merge

- Updated the saved deployment preference and integration documentation following the user's clarification. Deploy this presentation to olive only. The user and Victor will decide on the original-site merge later, with fresh approval required.
- Prepared the current main implementation for olive, including the interactive FRQ scoring features and collaborators' latest practice feedback and diagram corrections. The candidate passed the full build, JavaScript syntax, Node suites and offline ZIP checks. Vercel's upload manifest matches the tested distribution.
- The original production site and its student records remain unchanged. Its additional library and timed exam implementation are documented for the later integration.

## 2026-12-19 22:43 · Olive staging policy and production compatibility audit

- Recorded olive as the default deployment target in persistent local memory and repository agent instructions. Future original-domain releases require the user's approval. The current requested integration is already authorized.
- Removed GitHub Pages deployment and artifact-publication steps while retaining build, syntax, ZIP and regression validation in the renamed check workflow.
- Audited the original public build and documented its 1,286-item unit library, six forms, full timed mock-exam engine and storage identifiers in docs/deployment.md. All 366 core practice question IDs also exist in the current source.
- Verified the full build, JavaScript syntax, Node suites and offline ZIP. No production site was replaced. The feature-preserving production merge remains pending access to Victor's owning Vercel project and the source/assets needed to retain its exam implementation.

## 2026-12-19 22:35 · Practice answer feedback and time spent

- Matched the practice review options to the APStudy reference: the selected wrong option is pale red, each correct option is pale green, and short labels identify the student's choice and the correct answer. Kept the existing inline “Your answer · Correct answer” summary and “View explanation” button, adding “Time spent” beside the answers.
- Store each question's time in seconds and show whole seconds in review and the dashboard history. Time on the submission check page is excluded from the current question. Older saved millisecond values convert to seconds when read; records without timing show “Not recorded.”
- Verified on main `f434f99` with Pandoc 3.1.11.1: the full build, all Node suites, generated JavaScript syntax and offline ZIP integrity passed. Chrome checks covered incorrect English mobile, correct Chinese desktop and incorrect English offline reviews, including a 12-second answer followed by 7 seconds on the check page, saved event seconds, reload persistence and the dashboard history. Added Node checks for review labels, saved seconds and legacy timing conversion.

## 2026-12-19 22:11 · Diagram time and velocity subscripts

- Replaced font-dependent Unicode subscripts with positioned, upright SVG digits in the three-car time diagram (WK-44–46) and the time/velocity compass diagram (WK-14). Raised the three-car labels to clear the arrows and explicitly kept the existing WK-11/12 velocity zero upright.
- Verified on the latest main `a720859`: `python3 build.py` passed with Pandoc 3.1.11.1, generated JavaScript passed `node --check`, the public-route and physics Node suites passed, and the offline ZIP passed integrity checks (1,032 entries). In Chrome, English and Chinese online pages and the English offline page loaded WK-44, WK-14 and WK-11; all expected numeric subscripts were present, lowered and upright, and the three-car zoom control worked at 125%. Visually checked the rendered diagrams.

## 2026-12-19 22:04 · Browse individual practice questions

- Added an expandable list of every matching question in the selected unit, source and format. Students can open MCQs and FRQs individually while the existing short topic rounds remain available. The page now explains the five-MCQ diagnostic and two-FRQ rounds.
- Added a direct workbook FRQ shortcut. It switches from any other source to Practice Book, selects FRQ and opens the individual question list.
- Verified against main `9730030`: the full build with local Pandoc 2.19.2, all Node suites, generated JavaScript syntax and offline ZIP integrity passed. Checked English and Chinese entry routes, source switching, the FRQ list and response editor, a two-FRQ round and the mobile layout in the local browser. CI's Pandoc 3.1.11.1 was unavailable locally. The offline archive extracted and passed integrity checks; browser policy blocked opening its `file:` page, so that page was not visually checked.

## 2026-12-19 21:57 · Revert the page-wide FRQ monochrome theme

- Reverted the 21:51 page-wide theme at the user's request and restored the preceding release. Retained the monochrome FRQ score summary, light-green scoring highlights, side-by-side review and automatic points.
- Built and verified the revert in an isolated worktree to preserve unrelated local question-browser edits. The restored application source and release identifier match the edition before the page-wide theme. Passed the full build, JavaScript syntax checks, Node suites, offline ZIP and English desktop, Chinese mobile and Chinese offline checks for the restored theme and saved 5/8 scores.
- Rolled Vercel production back to the preceding ready deployment.

## 2026-12-19 21:51 · Monochrome FRQ self-check workspace

- Extended the document style across the FRQ self-check header, footer, response, buttons, part controls and question navigator. The page uses serif text, white surfaces, thin rules and square black-and-gray controls, including hover, focus and disabled states.
- Preserved the light-green scoring cells and marking checkboxes, automatic points, saved selections, adjustable desktop split and mobile panes. The theme is scoped to FRQ self-checking.
- Verified the full build, generated JavaScript syntax, Node suites and offline ZIP. Chrome checks passed in English desktop, Chinese mobile and Chinese offline, including color checks, navigator states, disabled controls, divider keyboard controls and saved 5/8 scores after reload. Confirmed all four light-green cells in the sample printed guide and checked that the submitted response is excluded.

## 2026-12-19 21:41 · Monochrome FRQ score summary

- Restyled the FRQ self-check score as a white, square-edged summary with thin black and gray rules, serif typography and a smaller points total. Removed the tinted background and colored progress bar from this panel.
- Verified the full build, generated JavaScript syntax, Node suites and offline ZIP. Checked the monochrome 5/8 self-checked state, criterion selection and saved scores after reload in English desktop, Chinese mobile and Chinese offline Chrome.

## 2026-12-19 21:35 · Direct FRQ response and scoring guide comparison

- Self-check FRQs and individual FRQ review now open the submitted response beside the scoring guide immediately. The original question is available in an expandable section below the response.
- Desktop panes scroll independently and keep the existing adjustable divider. On phones, a vertical split keeps both panes on screen. Checking marking criteria updates and saves the score without leaving the comparison.
- Verified the full build, generated JavaScript syntax, Node suites, offline ZIP and English desktop, Chinese mobile and Chinese offline Chrome flows. Checked all 44 submitted FRQ layouts, direct entry, live 2/8 scoring, independent scroll positions, question expansion and saved selections after reload. Printed a clean guide and confirmed that the student's response is excluded.

## 2026-12-19 21:28 · Separate MCQ and FRQ results with automatic self-assessment points

- Replaced the completion card with separate MCQ and FRQ earned/maximum scores, progress summaries and a response list. Each FRQ shows its own full mark, grading state and link to the submitted work. Empty sections, pending self-checks, retired questions and revoked attempts are distinguished.
- Students earn FRQ marks by checking the criteria they achieved. The score updates and saves automatically in the response and scoring guide, then appears in results, attempt history, dashboard history and CSV exports. Numbered score cells preview the reference guide without awarding points.
- Finish self-check confirms that unchecked criteria earn zero. Completed self-checks remain editable, including zero-credit responses. Each completed FRQ has one assessment event per attempt, and FRQ marks remain separate from MCQ accuracy.
- Verified the full build, generated JavaScript syntax, Node suites, offline ZIP and English desktop, Chinese mobile and Chinese offline Chrome flows. Added checks for all 44 maximum scores, 6/7 partial credit, invalid selections, saved edits, zero credit, separate attempts and revocation. Reviewed desktop/mobile results and a mixed five-question attempt. Both print options retain clean reference guides.

## 2026-12-19 21:12 · Scoring guide layout and FRQ review spacing

- All 44 guides now open with the full-credit cell in light green, a centered check above it and empty criterion boxes. The preview leaves the student's score untouched. Selecting or clearing a score updates the highlight and criteria description.
- Matched the sample's spacing, scoring instructions, indented criteria and notes. Added AND and OR bullets for compound criteria, repeating print headers and a choice of printing the guide alone or with the question. Both printouts show a clean practice rubric.
- Gave the four response review buttons a consistent 16 px gap and a minimum height of 46 px, including after self-assessment.
- Verified the full build, JavaScript syntax, Node suites and offline ZIP. Chrome checks passed in English on desktop, Chinese on mobile and Chinese offline. Printed both versions of all 44 guides and checked 243 pages for text bounds, headers, footers, green cells, checkmarks and split rows. Reviewed the WFP-5 layouts against the supplied PDF.

## 2026-12-19 20:58 · Individual FRQ scoring guides

- Added unofficial, workbook-based practice rubrics for all 44 FRQs. The 155 parts include 282 one-point criteria, worked examples, scoring notes, a momentum table and 23 vector diagrams. The original solution remains available below each guide. WFP-5 now explains the correct velocity components in the collision.
- After submission, students can jump to any part, select points or check criteria, and print the individual guide. Selections stay with the local attempt. The existing self-check verdict and accuracy calculations are unchanged.
- Verified with Pandoc 3.1.11.1, the full build, JavaScript syntax checks, all Node suites, ZIP integrity, English desktop, Chinese mobile and extracted offline Chrome tests. Opened and printed all 44 guides in Chrome and checked coverage, narrow layouts and printed text bounds. Reviewed the worked diagrams and sample print layouts.

## 2026-12-18 21:43 · Formal Style Revision Notes

- Add the APStudy-derived revision text as eight unit Markdown files and a README index in [Formal Style Revision Notes](./Formal%20Style%20Revision%20Notes/README.md). Equations use LaTeX; figures are represented by descriptions and captions.
- Verified the nine files, 101 note headings, index links and paired display-math delimiters. This documentation-only update does not change the website, question bank or offline build.

## 2026-12-18 13:43 · 日活与回访统计（独立开发版）

- 新增 analytics/ 自愿参与客户端、Worker、D1 表、教师报表及模拟预览生成器。未接入网站或离线包，未上线采集。
- Node 24 + SQLite 模拟测试通过（北京时间跨天、去重、回访、D1/7/30、小样本、访问校验、删除）。尚未在 Cloudflare 或真实浏览器验证。未修改网站构建。

## 2026-12-18 07:40 · Equation compatibility

- Pandoc rejected the legacy font command in the rotational kinetic energy solution. Switched the two descriptive subscripts in APB-06 and APB-12 to upright text. The physics and answer keys are unchanged.

## 2026-12-18 07:39 · Diagram font dependencies

- The first branch build exposed a missing SVG label helper. Included it and the three font subsets used by the new diagrams. Verified that the local build embeds the labels and that all referenced figures are in the offline archive.

## 2026-12-18 07:37 · Graph practice and answer choices

- Added 40 practice MCQs with worked solutions. Choose Graph practice to try eight original questions, one per unit. Three ask you to pick the correct graph. The other sets include 16 original AP Physics B–style questions, eight PhysicsBowl-style originals, and eight credited adaptations of earlier British Physics Olympiad problems. The 326 workbook questions and mock exam are unchanged.
- Click a diagram in an answer choice to select it. Zoom is still available on the main figure. Answer elimination starts on for each MCQ. The reader loads upcoming diagrams two at a time unless Data Saver is active. Scoring guides wait until submission.
- Checked the complete graph set and all 20 new graph images in Chrome. Local checks covered both site languages, delayed scoring, saved rounds, all 40 explanations, the preload queue and the offline ZIP. The local build used KaTeX in place of Pandoc. The branch workflow runs the production build and desktop, mobile and offline browser checks.

## 2026-12-17 20:50 · AI study and grading preparation

- Added an AI study interface for questions, optional screenshots, editable handwriting transcription, explicit confirmation and post-submission FRQ feedback. Available workbook guide images can accompany grading; a provided guide is not presumed to be an official rubric. AI is disabled pending a protected service endpoint and key. Optional personalization uses recent mistake identifiers from this browser.
- Added a separate Worker with bounded input, origin checks, Turnstile verification and rate limiting. It is not deployed or connected; no key is included. Build, JavaScript syntax, offline ZIP, both language route and dashboard tests, physics checks and mocked Worker checks passed. Browser checks could not run because Chromium was unavailable; live AI and deployment tests remain pending.

## 2026-12-17 19:16 · Contact feedback prototype

- Added a standalone Contact us prototype for review. It does not send or store feedback and is not linked from the live site.
- Checked the prototype JavaScript syntax. The full site build could not finish because the KaTeX dependency was unavailable locally; bilingual, offline and browser checks were not run for this prototype.

## 2026-12-17 14:53 · Square roots in practice

- In WG-23, the bar of the square root touched the 2 in choices B and D. Short radicals now have extra clearance, including in denominators and the reference sheet. The expressions and answer keys are unchanged.
- Compared the two choices with APStudy in Chrome at 2× resolution. The new check measured six clear pixels above the 2 in B and four in D. All 53 roots across 24 questions passed desktop, mobile and offline layout checks. The build, both language routes and the offline ZIP also passed.

## 2026-12-17 14:28 · Two-car speed graph

- The speed label v₀ now has a fixed left margin and an upright, lowered zero in WK-11 and WK-12. Both lines, the time scale and the intersection at 20 s are unchanged.
- Chrome checks passed for both questions on desktop, phone and in the offline guide. A new browser test checks the rendered label for a visible subscript and space on both sides. The full build, both language routes and offline archive check also passed.

## 2026-12-17 14:08 · Check Your Work spacing

- The review page uses the Physics practice footer and leaves the area beneath the question card clear. An incomplete round shows a warning only when you try to submit it. You still have to answer every question before scoring.
- Chrome checks passed for desktop, phone and the offline guide. Compared the complete review area for the three questions in topic 1.4 with the APStudy Physics component. The title, instructions, grid and surrounding space matched at both tested viewport widths (1470 and 390 pixels).

## 2026-12-17 13:25 · Practice navigation, annotations and test tools

- The question menu now opens above the footer. It shows where you are, which questions still need an answer and what you flagged. You can revisit answers before confirming submission.
- Select words to highlight them, add an underline or save a note. The notes panel stays next to the question on large screens. Existing drafts, diagram marks and student responses stay in this browser.
- Added a movable line reader, a break screen, keyboard controls and the two calculator tabs. Opening the online calculator loads Desmos without sending the page URL. The offline copy uses its built-in calculators.
- Centered vector arrows in the equation sheet, practice content and shared lesson formulas. Added clearance between each arrow and the variable below it.
- The results grid keeps retired responses separate from questions awaiting self-check. The selected answer outline, mobile single-column width and toolbar icon heights follow the mock exam.
- Verified the Pandoc build, offline archive and English practice in both language settings. Chrome tests covered mixed rounds, the navigator, notes and answer selection on desktop, mobile and offline. Grading tests included saved scores and all nine select-two questions.

## 2026-12-17 13:10 · Corrected three Practice Book questions

- WP-15 now asks which statement is false (B). The question specifies a massless spring and a frictionless track. Choice D refers to the less massive car while the spring pushes. The original prompt asked for two true statements even though A, C and D could all hold.
- Corrected WE-35 from D to C and WS-19 from D to A. WS-19 specifies the static extension of the same spring. English review and print now use the corrected derivations. The original scans remain available for comparison after submission.
- Earlier WP-15 responses remain in history without affecting scores, proficiency or review queues. Incomplete drafts require a fresh choice on this item. For WE-35 and WS-19, the site recomputes prior scores from saved choices and keeps the original verdicts.
- Verified the standard build, all Node tests, JavaScript syntax and offline ZIP integrity. Tested all four choices on each item, all nine select-two questions, saved drafts, regrading, reload and revocation. Chromium checks passed on the local site and extracted offline copy in both site languages at desktop and mobile sizes, including feedback, formulas, source images and print view.

## 2026-12-17 11:07 · Practice reference panel and answer choices (branch preview)

- Hovering over an answer leaves its border and background alone. Selection and keyboard focus remain visible.
- Reference opens alongside the question on a wide screen. It includes eight expandable sections, equations, two geometry diagrams, and tables. Students can enlarge it, return to the question, and keep their place as they navigate.
- The local checks passed for English practice in both site languages and the offline build using the KaTeX fallback. Added checks for pointer hover, reference layout, and submission in Chrome on the preview branch.

## 2026-12-17 10:42 · English practice and end-of-round review (local preview)

- Practice now stays in English under either site language. Students can move through the set, save drafts, flag items, and change answers until they submit. Each item needs a response.
- Multiple-choice scores, explanations, and free-response scoring guides appear after submission. Students can self-check written work, revisit attempts, and exclude a submitted round from their progress.
- The reader uses the existing 326 typed questions and original keys. Build-time KaTeX and mhchem keep quantities together in MathML. The test interface includes a resizable reading panel, rich-text responses, highlights, notes, and an English reference sheet.
- Local checks passed for the question and review views in both locales, mixed rounds, resume, answer locking, progress history, JavaScript syntax, and the offline archive. Local testing used KaTeX in place of unavailable Pandoc for other formulas. Browser layout and the normal Pandoc build still need verification.

## 2026-12-17 09:50 · 卡车、滑冰题图和小问版式（分支预览）

- 卡车图用两条细线分别标出牵引车和挂车，补上连接处和水平路面。滑冰图调整了母子的身高比例、视线、屈肘姿势和双手接触的位置，四只冰刀落在同一条冰面线上。题目、数据和答案不变。
- Part 标题、图号和题目中的任务动词改用与正文同版本的 Noto Serif 粗体。调整大屏上的 FRQ 行距、小问和题图之间的留白，以及放大、缩小和复位按钮的间距。手机上缩短图前后的间隔。
- 离线页面已内嵌粗体字库。[标准构建和 Chrome 检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49953867411)通过。桌面和手机上检查了全部 326 题的题图加载、缩放按钮、100% 下的显示范围、选项顺序和小问定位。确认粗体已加载，抽查了 300% 放大及复位、原图对照、答题框、草稿恢复、高亮、自评和中英文页面。JavaScript 语法和离线包检查通过。临时测试工作流已移除，尚未合并或上线。

## 2026-12-17 09:36 · 练习题图和 FRQ 小问排版（分支预览）

- 重新绘制练习页中的图和图形选项。331 处原图引用中有两张跨页图，拼合后共显示 329 处。坐标、曲线、力和尺寸标注使用矢量图；没有给出方程的曲线按原图关键点重画。卡车和滑冰场景参考生成的草图重绘成矢量线稿，保留驾驶室、车身连接、冰刀和双手接触位置。放大按钮直接查看新图，原始扫描件保留在「更多」里。
- 桌面端将 FRQ 共用题干与小问分栏，手机端上下排列。去掉旧页眉、年份和固定题号，按原题层级显示 Part A、Part B 及小写罗马数字，突出任务动词，图号居中。原有答题框、评分参考、答案和自评方式保留。
- 新图按内容去重，离线包内共 301 张 SVG。[标准构建和 Chrome 检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49951821202)通过。桌面和手机上检查了全部 326 题的题图加载、100% 下的显示范围、选项顺序和小问定位。抽查了 300% 放大及复位、原图对照、答题框、草稿恢复、高亮、自评和中英文页面。JavaScript 语法和离线包检查通过。临时测试工作流已移除，尚未合并或上线。

## 2026-12-17 09:04 · 自由回答题作答区和时间量排版（分支预览）

- 44 道 FRQ 改成单栏阅读，题目下方可直接作答。工具栏支持格式、希腊字母、上下标、撤销重做和插入本机图片。旧版文字草稿仍能打开。作答和图片只保存在当前浏览器，计时和说明移到「更多」。
- 55 处共用题干去掉原书固定题号，练习序号以当前轮次为准。时间等式里的变量、数字和单位统一用数学排版。原图和判分规则不变。
- 查看答题框示例（[电脑](.github/previews/frq-desktop.png) / [手机](.github/previews/frq-mobile.png)）。[构建和 Chrome 检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49947112109)通过。桌面和手机宽度下检查了全部 326 题。另检查 320、390 和 1470 像素宽的 FRQ 答题区、中文界面、上下标、希腊字母、粗体、撤销与重做、长答案滚动、本机图片、刷新恢复及自评。离线包解压、文字与公式显示、草稿恢复及 JavaScript 语法检查通过。临时工作流已移除，尚未合并或上线。

## 2026-12-17 00:14 · 专项练习改为文字排版（分支预览）

- 282 道选择题和 44 道自由作答题改用可选取、可换行的文字。题干、选项和小问支持复制，公式随页面生成 MathML，打印和回顾也使用文字版。图形保留原图，点「更多」可以对照原题。评分参考仍用原页。
- 保留题号、选项次序、站内勘误和判分数据。对照图示和原解析补回 WD-4 的力符号和 WFK-1 的起跑距离。原题中个别题干与答案疑有出入，留待核对。
- [标准构建和 Chrome 检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49842409926)通过。在 1470 × 686 和 390 × 844 两种尺寸下逐题检查正文、选项顺序、小问定位及横向溢出。抽查公式、图表、文字和图形高亮、撤销、笔记、作答及自评。解压离线包后也核对了文字、题图和公式。另用模拟 DOM 验证 326 道题的中英文作答及回顾流程。686 张原图哈希、JS 语法和 ZIP 完整性检查通过。
- WP-15 的题面要求双选，题库仅设了单选。WE-35 和 WS-19 的答案标注也建议复核。这里保留原判分数据，详见 [#1](https://github.com/hhuangbruin-debug/wlsa-ap1/issues/1)。已移除临时检查工作流，等待预览确认，尚未合并或上线。

## 2026-12-16 23:29 · 专项练习答题页更新

做带图的题时，电脑上可以一边看图一边选答案，拖动中间的分隔线就能给图腾出更多空间。手机上题图排在上面，往下滑就能作答。想对照整页原题，点右上角的「更多」就能找到。

这次只改了单题和自适应练习的答题界面。原来的 282 道选择题和 44 道自由作答题都保留，答案、抽题和评分规则不变。桌面和手机预览已经确认，[构建和浏览器检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49831002730)通过。上线情况和使用反馈见 [#1](https://github.com/hhuangbruin-debug/wlsa-ap1/issues/1)。

## 2026-12-16 23:22 · 专项练习答题界面细节修订（分支预览）

- 对照 APStudy 的答题页面调整桌面和手机布局、计时器、工具栏、待复习标记、分隔条、选项行和底部导航。题目编号、出处和跳题等操作可在“更多”中查看。
- 在原有题图上定位 279 道选择题的选项，另 3 道沿用站内勘误。263 道题的题干可按词组换行，保留表头、图形和公式。放大和打印仍使用整张题图。没有引入其他题库，没有更改题目、答案、判分或抽题规则。
- [标准构建和 Chrome 检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49831002730)通过。中英文页面、学习中心、物理题、JS 语法、686 张原图哈希和离线 ZIP 完整性检查通过。桌面和手机宽度逐题检查 282 道选择题的选项内容、顺序及横向溢出，抽查双选、FRQ 草稿与自评、原题放大、高亮及撤销、笔记、计算器和分栏。另用模拟 DOM 检查全部 326 道题的双语作答流程。
- 对照 1470 × 686 和 390 × 844 截图核对工具栏、分栏、待复习区和选项尺寸。原扫描件的字体和换行仍随原题变化。已移除分支临时预览工作流，原发布流程未变。[问题 #1](https://github.com/hhuangbruin-debug/wlsa-ap1/issues/1) 待复核，未合并或上线。

## 2026-12-16 22:35 · 专项练习答题界面（第一阶段，分支预览）

- 单题练习和自适应练习使用统一的双语答题界面。桌面端可调整分栏宽度，窄屏上下排列。保留原题图、放大、选项顺序、交卷判分、FRQ 自评、历史记录和离线入口。
- 新增本机笔记和题图高亮、可撤销的排除选项、科学计算器及回顾导航。标记待复习沿用收藏，计时仅显示本次练习用时。公式表使用站内双语手册。未导入或改写题目，未调整首页、模型、原版或模拟考试。
- GitHub Actions 使用 Pandoc 3.1.11.1 完成[标准构建和预览检查](https://github.com/hhuangbruin-debug/wlsa-ap1/actions/runs/49821108097)。中英文路由、学习中心、物理、JS 语法、686 张题图及解析图哈希和离线 ZIP 完整性检查通过。Chrome 检查桌面端和手机宽度下的作答、自评、放大、笔记、高亮及计算器，并核对桌面分栏键盘操作。另用模拟 DOM 验证两种语言下 326 道题的作答流程。移除分支专用的临时预览工作流，保留原发布流程。[问题 #1](https://github.com/hhuangbruin-debug/wlsa-ap1/issues/1) 记录了复核范围，尚未合并或上线。

## 2026-12-16 16:52 · V3.0 正式站整合

- 整合 Kenneth Yao、Silas Hao、Victor Dong 的 codex/v3.0（b3acc9e）。上线双语 43 个概念、自测、变量实验、28 个模型、动态受力图和新版学习中心。
- 专项练习仅含 Practice Book 282 道 MCQ、44 道 FRQ。按来源筛选，排除 1,507 道课堂题与 18 道 Progress Check 及对应图片、答案与解析。构建按清单核验 686 张题图及答案图。未改变原分支和主分支既有 PDF 存档。
- 保留原创练习、分层与竞赛题、历史记录入口、Mock Exam 和双语手册。新旧练习记录分开。达标分母按各单元具备足够 MCQ 的考点计算，未收录的考点引导到原创分层练习。
- 本地以样图检查打包流程，双语路由测试覆盖 71 个教学页面及 326 个题目入口。原学习中心、物理题、语法与 ZIP 检查通过。实际图片哈希与完整包由 Pages 工作流核验。

## 2026-12-15 16:27 · 学生协作者署名

- 在 Henry Huang 与学校署名下增加 Student Collaborators，按英文名排序为 Kenneth Yao、Silas Hao、Victor Dong。同步页脚、打印和离线版，窄屏允许换行。
- 已通过双语构建、JS 语法、学习中心、物理题、离线包完整性及署名顺序检查。

## 2026-12-15 15:11 · 双语公式与 FRQ 手册

- 首页主图下方和公式速查页顶部加入 8 页复习手册，提供全文与第 2、6、7、8 页的入口。保留官方公式表链接。
- 离线 ZIP 随附同一 PDF，解压后与 HTML 保持同一目录。双语入口、构建、JS 语法、学习中心、物理题和 ZIP 测试通过，PDF 与上传文件哈希一致。

## 2026-12-15 14:33 · Hard Extension 官方原卷阅读

- 43 个考点增加双语定位标题、题号、PDF 页码与官方原卷内嵌阅读，保留独立打开和官方解答链接。本站追问收进选做区。
- 原卷从 AAPT 和 BPhO 官网联网加载，不随仓库及离线 ZIP 分发。浏览器限制嵌入或忽略页码时请单独打开原卷。
- 核对 11 份原卷题号与页码。双语 43 项渲染与链接检查、构建、学习中心、物理测试、JS 语法与 ZIP 校验通过。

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



