每次开发、优化或修复时，同步更新仓库根目录 CHANGELOG.md，按北京时间（UTC+8）记录更新时间、更新内容及实际验证情况。

## 师生协作

- 每次开始前先读取远端 main 最新提交与相关文件，检查协作者的改动和现有架构。基于最新实现做增量修改，保留 Henry 与 Victor 等协作者已有功能，不从旧 ZIP 直接还原项目。
- 发布前再次比对远端 main。若有新提交，先审查差异并在最新代码上整合，再重新运行相关测试。不要强制推送或重写共享历史。无法判断的功能冲突需先说明具体差异。
- 涉及网站的改动需运行 python3 build.py，检查 dist 下的 JavaScript 语法及离线包，验证中英文相关页面和受影响的交互。发布后检查 GitHub Actions 与线上结果。如测试受阻，记录尚未验证的范围。
- 记录更新时保留之前的日志条目。上述约定不改变学生的直接写入权限。

## Deployment preference

- Publish future website releases only to Henry Huang’s GitHub Pages site at https://hhuangbruin-debug.github.io/wlsa-ap1/. After verifying main, run `gh workflow run check.yml --ref main -f pages_commit=<full-main-SHA>` and verify the deployment. Routine pushes remain checks only.
- Leave Olive at https://wlsa-ap1-olive.vercel.app/ unchanged unless explicitly requested. Pages uses its existing private score endpoint and library images.
- Victor-dwh1220 owns the original production site. The original-site merge remains deferred.
- Publishing or promoting a release to https://wlsa-ap1.vercel.app/ requires the user's explicit approval for that release. Do not configure automatic original-domain releases.
- Preserve the original site's features and students' existing saved attempts when integrating approved updates. Keep the original origin and existing storage identifiers.

- Build the combined FRQ and revision-notes edition with the repository's ordinary `python3 build.py` pipeline. Keep the snapshot-based historical preview separate from Pages releases.

## Mirror 分支：新功能测试开发

- 测试开发新功能（尚未验收、可能影响线上站的改动）一律在 `mirror` 分支上进行，不要直接改 `main`。开始前先把本地更新到远端 `mirror` 分支最新提交（`git fetch origin mirror && git checkout mirror && git pull`），在其基础上增量开发。
- `mirror` 是与 `main` 平行的镜像测试分支：推送到 `mirror` 不会触发发布，不影响主网站。功能在 `mirror` 上验收通过后，再由 Henry 决定是否合并回 `main` 并发布。
- 修复线上站的紧急问题、文档与日志更新，仍按原流程走 `main`。
- For student agents: if you are testing or developing a new feature, switch to the `mirror` branch first and work there. Do not commit experimental features directly to `main`.
- 开发前先读 `mirror` 分支的 `AGENT-SKILLS.md`：推荐 skill、触发场景与安全规矩（只收集汇报、装什么由 Henry 决定、来源不明不装）。
