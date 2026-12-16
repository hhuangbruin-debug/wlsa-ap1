# AP Physics 1 V3.0 · 本机版

## 从概念到解题

- 从[核心概念](http://127.0.0.1:8127/#concepts)输入考点编号或关键词。读图后先试着解例题，再对照步骤。自测会针对所选答案解释原因，允许重试，答题结果不影响专项练习的选题。拖动滑块可以检验改变一个条件会发生什么。
- 例如先在 [5.3 力矩与力臂](http://127.0.0.1:8127/#t26)辨认垂直距离，再打开[铰接横梁与斜拉绳](http://127.0.0.1:8127/#m25)。先想好绕哪里取矩，把情境图和受力图对照着看，按方程组逐步求解。试把重物移近铰链，先预测绳子张力的变化，再拖动滑块验证。
- [重点模型](http://127.0.0.1:8127/#models)可按单元、名称或相关考点查找。点击图示可放大。页末「回顾考点」能返回对应概念，练习按钮进入该模型的主要考点。打印时会带上自测解析或变式答案。

## 打开及对照版本

在 Finder 双击 [打开 AP Physics 1.command](./打开%20AP%20Physics%201.command)，或在预览服务运行时打开 [专项练习](http://127.0.0.1:8127/#practice)。启动文件只在本机回环地址提供 `dist`，会复用相同版本的服务。启动新服务时请保留终端窗口，按 Control+C 可以停止它。若 8127 被其他程序占用，启动文件会选一个临时端口并提示。

想离线用，可解压 [AP_Physics_1_2027.zip](./dist/AP_Physics_1_2027.zip)，打开 `AP_Physics_1_Henry_Huang.html`。保留整个解压目录，题图在旁边的 `local-practice/slices` 目录里。原始 Workbook、整份 AP Classroom 题册和学生记录均不在 ZIP 中。题图和评分页随 V3.0 分支提供，离线 ZIP 由构建生成。

V3.0 保留原目录和 8127 端口。改版前的 V2.0 在同级目录 `../WLSA AP physics V2.0`，保留原代码、题源、缓存及离线包，省略 Git 元数据、虚拟环境和测试临时文件。要并排对照，在 V3.0 根目录另开一个终端，运行下列命令后打开 [V2.0 重点模型](http://127.0.0.1:8126/#models)。两个端口的浏览器记录相互独立。

```sh
python3 "../WLSA AP physics V2.0/打开 AP Physics 1.command" --port 8126 --no-open
```

## 怎么练

- 在「专项练习」顶部切换 [全部题库](http://127.0.0.1:8127/#practice/bank/all)、[AP Classroom](http://127.0.0.1:8127/#practice/bank/cb) 或 [Practice Book](http://127.0.0.1:8127/#practice/bank/wb)。AP Classroom 包含 Progress Check。Practice Book 对应 `workbook1.pdf`，覆盖 31 个考点。没有匹配题时可切回全部题库，系统不会自动混入另一套的题目。
- 题库选择适用于诊断、考点练习、错题复习和题目收藏。三种选择各自保存一轮进度，按同一题号和考点共用作答记录。题库按钮在专项练习显示全库题数，在单元、错题本和收藏中显示相应范围内的去重题数。
- 题面和放大视图只显示题库标签。学习中心的历史记录保留题目出处，导出报告可查原题和评分文件名及页码。对多处收录的题目，筛选以当前显示的版本为准。
- 不确定薄弱点时，点「开始诊断」。首次最多做 5 道选择题。答对时尽量换单元，答错时优先换一道同考点的题巩固。5 题只做初筛，后续继续采集各考点的首答结果。
- 有明确目标时，搜考点名称、编号或常见说法，如 [2.7 摩擦力](http://127.0.0.1:8127/#practice/find/t12)、牛二、projectile。点考点即可练，只有想限定范围时才需要切换 MCQ、FRQ，或在「筛选」中指定难度和 FRQ 训练重点。单独选 FRQ 时每轮最多 2 题。
- MCQ 输入题面上的选项字母，按 Enter 提交，再按 Enter 进入下一题。多选题要选满两项，顺序不限。提交后才显示解析。
- FRQ 可以在纸上作答或用右侧草稿框。点小问按钮查看题面中的对应位置，再点「查看评分参考」对照评分。以 [8.2 压强与静水压](http://127.0.0.1:8127/#practice/item/F8-6/t41) 为例，这道综合题会指定 (C) 问。自评「需复习」会进入错题本，自评结果不计入选择题正确率。
- 「已会此考点」用于自动练习中尚未提交、没有待复习或薄弱记录的考点。可以撤销。手动标记和「练习达标」单独显示。
- 同一浏览器、同一地址下切换中英文，收藏、进度与本轮作答共用。可以暂时回顾概念再回到本轮。更换浏览器、端口、主机名或打开离线文件时，记录各自独立。旧版答题结果不参与本版推荐。学习中心可导出本机 CSV。

## 难度与选题

难度是按整道题的推理任务给出的初始估计，由本站维护。没有使用 College Board 官方难度分或全校作答统计。语言、题面长度、年份、来源和是否为 FRQ 都不单独决定难度。

| 难度 | 主要要求 | MCQ | FRQ |
| --- | --- | ---: | ---: |
| 基础 | 直接读数、辨认概念或代入一个关系式 | 241 | 0 |
| 标准 | 选用一个主要模型、转换表征或衔接两步推理 | 1,158 | 33 |
| 综合 | 联立多个约束、跨过程推导、论证或设计实验 | 232 | 187 |

这些标签由 `tools/practice/tags.txt` 维护，末位 1、2、3 代表难度，前两位代表考点。例如 `272` 是 2.7 的标准题。FRQ 的主要训练任务按 MR（数学推导）、TBR（表征转换）、ED（实验设计与分析）、QQT（定性与定量分析）归类。旧题使用本站归类，整题可能同时涉及多种能力。

自动练习优先处理到期错题，兼顾薄弱和未测考点，避开已会或已达标的考点。有待订正的错误时会重新安排。没有到期复习任务且同一考点最近 3 道不同 MCQ 的首次作答都正确，其中至少 2 道为标准或综合，才算练习达标。只重做一道题无法达标。无题型、难度限制的考点练习可以在达标后提前结束。想继续挑战时仍可手选该考点或切换 FRQ。

错题订正成功后，依次间隔 1、3、7 天复习。提前答对不会跳过下一次复习，答错会回到待订正。跨考点 FRQ 按所选考点分别复习，每轮同一整题只出一次。自动选题也会降低刚练过的同一情境变式的优先级。

## 题源与核对

本机原有 154 份课堂题册及评分文件。按 PDF 课程页眉筛出 130 份 AP Physics 1 文件，排除 24 份 Physics C 文件。Workbook 取自 `.local-physics/source/workbook1.pdf`，只纳入与项目八个单元相符、能配对解答的部分，包括往年 Physics B 和改编题。未纳入标有 Physics C 的转动章节、M 编号大题、旧纲波与声、静电、电路等内容。

| 采用的完整版本 | MCQ | FRQ | 合计 |
| --- | ---: | ---: | ---: |
| AP Classroom 单元题册 | 1,331 | 176 | 1,507 |
| AP Classroom Progress Check | 18 | 0 | 18 |
| Workbook 1 | 282 | 44 | 326 |
| 合计 | 1,631 | 220 | 1,851 |

- 从 2,138 条候选题目合并 287 条重复或近同版本。题面、选项顺序和答案取自同一版本。相同题干下的不同问法可保留为变式。上表按最终采用的版本计数。各考点可重复引用同一道 FRQ 的不同小问，各行考点数量不宜相加。
- 导出记录中的页码按 PDF 第一页为 1 计算。`.local-physics/catalog.csv` 记录题号、来源文件、答题页、答案页、难度、别名和小问映射，**含答案**。`dist/local-practice/bank.json` 也是含答案的公开数据，前端自动判分适合自主练习。
- 253 道评分页只给出答案的 MCQ 附有本站双语解析，另有 3 道的原评分页公式被切断，已补充推导。原英文题面、图表与评分页以图片保留，可放大题面。教学性补充与原页分开标识。
- Workbook 的动力学选择题从 45 跳到 47，未凭解答虚构第 46 题。3 题保留跳号字母，3 题按原顺序重排重复选项字母，2 题的原图缺失，页面明确给出本版采用的条件。两道课堂斜面题的表格导出异常，页面根据原文恢复条件。
- 旧题型训练、分层练习、竞赛拓展和旧题号均已退出运行中的题库。原始素材和初始代码备份仍留在本地，供回溯。构建不会读取旧题库、`questions` 贡献模板或旧站 ZIP。

## 本机构建与核验

V3.0 的中英文讲义在 `materials/v3/concepts*.json` 和 `materials/v3/models.json`。概念图在 `materials/v3/figures/`，模型图的绘制参数在 `tools/study/models.py`。`tools/study/book.py` 校验并编译讲义和图。`materials/relationships.json` 维护考点关联与变量范围，`materials/relationships.js` 负责计算。页面和打印样式在 `materials/v3/lessons.js` 及 `materials/v3/lessons.css`，动态演示在 `dist/lab.js`。

以下命令在项目根目录运行。仓库已包含 `dist/local-practice` 中的题目索引和配图。常规构建无需原始 Workbook 或提取缓存，只需要 Python 3.11 或以上和 Pandoc。若已经运行本地服务，只需构建并刷新页面。

```sh
python3 build.py
python3 -m http.server 8127 --bind 127.0.0.1 --directory dist
```

原始课堂文件在 `AP physics 1 CB官方题目/` 的子目录里。Workbook 副本须放在 `.local-physics/source/workbook1.pdf`。仅重新生成页面时不用重跑提取。仅在需要从原 PDF 重新提取题库时，可依次运行下列命令。已有 `.local-physics/env` 时略过前两行。

```sh
uv venv --python 3.13 .local-physics/env
uv pip install --python .local-physics/env/bin/python -r tools/practice/requirements.txt
.local-physics/env/bin/python tools/practice/extract.py
.local-physics/env/bin/python tools/practice/render.py cb wb
python3 build.py
```

提取器针对本套 PDF 的题号和版面。换版后要核对页码、题号、答案、跨页图和小问位置，原 PDF 的 SHA-256 发生变化时普通构建会中止。`equivalents.txt` 维护同题版本，`variants.txt` 维护相似情境，`parts.txt` 维护跨考点小问，`frq_focus.txt` 维护主要 FRQ 任务。页面、推荐和学习中心逻辑分别在 `materials/practice.js`、`materials/selection.js` 和 `materials/dashboard.js`。只改源文件，`dist/data.js`、`dist/runtime.js` 和 `dist/index.html` 会重新生成。

验证用到 Node.js、Chrome 及上述 Python 环境。运行浏览器交互测试前先启动 8127 端口的预览。`tests/study.py` 需要 Playwright 的 WebKit，也可通过 `WEBKIT_PATH` 指定本机的 `pw_run.sh`。

```sh
for file in dist/*.js materials/*.js materials/v3/*.js
do
  node --check "$file" || exit 1
done
node tests/physics.cjs
node tests/dashboard.cjs
node tests/study_math.cjs
python3 -m zipfile -t dist/AP_Physics_1_2027.zip
.local-physics/env/bin/python tests/source_regions.py
.local-physics/env/bin/python tests/local_practice.py
.local-physics/env/bin/python tests/practice_routes.py
.local-physics/env/bin/python tests/study.py
```

全量检查覆盖来源与题号关联、题图可解码、页面跳转、评分控件及双语路由。抽查的版面包括共用题干、跨页题图、重复选项字母和多小问定位。自动检查无法逐题证明原答案或难度标注在教学上完全准确。
