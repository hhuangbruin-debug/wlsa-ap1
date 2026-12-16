# AP Physics 1 复习指南

> **AP Physics 1 V3.0** 已包含 1,851 题及配套题图和评分页。安装 Python 3.11+ 和 Pandoc 后，在根目录运行 `python3 build.py`，再运行 `python3 -m http.server 8127 --bind 127.0.0.1 --directory dist`。启动后打开[核心概念](http://127.0.0.1:8127/#concepts)、[重点模型](http://127.0.0.1:8127/#models)或[专项练习](http://127.0.0.1:8127/#practice)，或双击 [打开 AP Physics 1.command](./打开%20AP%20Physics%201.command)。题库、选题规则与本机构建见 [本机使用说明](./LOCAL_PRACTICE.md)。以下保留协作版的历史说明，本机版无需执行发布或上传步骤。

> [!IMPORTANT]
> **师生与 AI 协作 · For ChatGPT, Codex and all contributors**
>
> 开始前先阅读 [AGENTS.md](./AGENTS.md) 和 [更新日志](./CHANGELOG.md)。可将下面这段话直接发给协助开发的 GPT。
>
> 请先连接 hhuangbruin-debug/wlsa-ap1，读取远端 main 的最新提交、AGENTS.md、CHANGELOG.md 和相关源码。在 Henry、Victor 及其他协作者现有实现上增量开发，保留既有功能，不用旧压缩包覆盖仓库。提交前再次核对 main。若出现新提交，先整合差异并复测，不强制推送。验证中英文页面、题库、模型交互及离线构建，按北京时间记录本次改动和验证结果到 CHANGELOG.md。发布后核对 Actions 和线上效果。如果无法访问最新版，请说明限制，不要假定本地副本是最新的。
>
> Before editing, read the latest main, AGENTS.md and CHANGELOG.md. Preserve collaborators’ work. Recheck main before pushing, integrate concurrent changes and retest. Never force-push. Record the changes and tests in CHANGELOG.md with a UTC+8 timestamp.


Henry Huang · WLSA Shanghai Academy

## 首次上线

在 GitHub 上创建空的公开仓库 wlsa-ap1。解压后用终端进入包含 build.py 的文件夹。用自己的 GitHub 账号登录 Git 后运行以下命令。

```bash
git init -b main
git add .
git commit -m "Publish AP Physics 1 study guide"
git remote add origin https://github.com/hhuangbruin-debug/wlsa-ap1.git
git push -u origin main
```

在仓库 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。打开 Actions → Check and publish AP Physics 1 → Run workflow，选择 main。首次推送早于启用 Pages 时，首次发布可能失败，启用后重新运行即可。绿色成功标记出现后从 Settings → Pages 打开正式网址。

也可用 GitHub Desktop 添加本地项目并发布为公开仓库。务必包含 .github/workflows/pages.yml。用网页上传时，若系统隐藏此文件夹，使用 Add file → Create new file，输入 .github/workflows/pages.yml 并复制同名文件的内容。仓库根目录应直接看到 materials、dist、questions 和 build.py。

## 师生直接协作

1. 接受仓库协作者邀请。开始前查看 questions 文件夹，选择未使用的题号。选择题从 q101 开始，FRQ 从 f17 开始。
2. 打开 main 分支。在 questions 中复制 example.json.txt 或 frq-example.json.txt，另存为题号加 .json，例如 q101.json。把 id 改为对应题号。FRQ 模板来自原题，只演示格式，请改写全部题目和解析。
3. 写原创英文题干和中文提示、解析。ref 对应 materials/topics.txt 的考点编号。选择题 type 可用概念辨析、图像分析、比例推理、数值计算。四个选项须不同，key 为 A 到 D 的一个字母。FRQ 的 type 可用 MR、ED、TBR、QQT，rubric 以斜线分隔。数学公式用美元符号包围，JSON 里的反斜线要写两次。不要写 HTML 标签。
4. 在 GitHub 网页选择 Commit changes → Commit directly to the main branch。每位协作者可直接提交，无需老师审核。检查 Actions 的发布结果。如果检查未通过，请根据日志修正，同学仍然能看到上一版网站。
5. 已有题号不能改动或复用。请勿提交学生名单、成绩、真实考试材料、密钥或未经许可的内容。公开仓库能显示贡献者的 GitHub 用户名。

## 邀请同学

仓库所有者打开 Settings → Collaborators → Add people，逐个添加 GitHub 用户名。接受邀请后可直接编辑。不要设置强制 Pull Request 审核。使用 GitHub 网页创建新题时，直接把模板内容复制到新文件，保留原模板。

## 本地运行

使用 Python 3、Pandoc 3.1.11.1 和现代浏览器。在项目根目录执行下面的命令，打开 http://localhost:8000/ 。

```bash
python3 build.py
python3 -m http.server 8000 --directory dist
```

materials 存放原始文本和页面模板。dist 中的 app.js、styles.css、lab.js 负责页面、样式和互动模型。构建会生成 data.js、首页和离线包。请编辑源文件，不要改生成文件。学生提交的答案保存在本机浏览器，跨网站不共享记录。GitHub Pages 发布独立于旧站。

## 中英文协作

右上角 EN / 中文 可切换语言。分享英文题目时可使用 `?lang=en#q33`。两种语言使用同一份答题和收藏记录。

新增题目时，在同一次提交中将中文字段对应的英文写入 `materials/en.json`，以题号为键。英文题干、选项、答案和公式可共用，中文题型会自动转换。选择题可参考 q33 的 name、hint、explain、pitfall，问答题可参考 f9 的 name、sa、sb、sc、rubric。保持评分项顺序和数量一致，使用 / 分隔。修改已有内容时同步核对英文。

界面和演示文案见 `materials/ui.en.json`。运行 `python3 build.py` 生成双语网页和离线包。缺失翻译会使构建失败，以免英文页面混入中文。请勿直接修改生成的 runtime.js 或 refresh.js。


