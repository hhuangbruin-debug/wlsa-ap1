# AP Physics 1 复习指南

Henry Huang · WLSA Shanghai Academy

## 师生直接协作

1. 接受仓库协作者邀请。开始前查看 questions 文件夹，选择未使用的题号。选择题从 q101 开始，FRQ 从 f17 开始。
2. 打开 main 分支。在 questions 中复制 example.json.txt 或 frq-example.json.txt，另存为题号加 .json，例如 q101.json。把 id 改为对应题号。FRQ 模板来自原题，只演示格式，请改写全部题目和解析。
3. 写原创英文题干和中文提示、解析。ref 对应 materials/topics.txt 的考点编号。选择题 type 可用概念辨析、图像分析、比例推理、数值计算。四个选项须不同，key 为 A 到 D 的一个字母。FRQ 的 type 可用 MR、ED、TBR、QQT，rubric 以斜线分隔。数学公式用美元符号包围，JSON 里的反斜线要写两次。不要写 HTML 标签。
4. 在 GitHub 网页选择 Commit changes → Commit directly to the main branch。每位协作者可直接提交，无需老师审核。启用自动发布后，请检查 Actions 的发布结果。
5. 已有题号不能改动或复用。请勿提交学生名单、成绩、真实考试材料、密钥或未经许可的内容。公开仓库会显示贡献者的 GitHub 用户名。

## 邀请同学

仓库所有者打开 Settings → Collaborators → Add people，逐个添加 GitHub 用户名。接受邀请后可直接编辑。使用 GitHub 网页创建新题时，直接把模板内容复制到新文件，保留原模板。

## 完整项目部署

导入所有源文件后，在 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。运行 Check and publish AP Physics 1 工作流。网站使用独立的 GitHub Pages 地址，答题记录保存在浏览器中。

## 本地运行

需要 Python 3、Pandoc 3.1.11.1 和现代浏览器。完整项目应包含 materials、dist 和 build.py。在项目根目录执行下面的命令，打开 http://localhost:8000/ 。

```bash
python3 build.py
python3 -m http.server 8000 --directory dist
```

materials 存放原始文本和页面模板。dist 中的 app.js、styles.css、lab.js 负责页面、样式和互动模型。构建会生成 data.js、首页和离线包。请编辑源文件，不要改生成文件。
