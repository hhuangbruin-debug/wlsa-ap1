# 日活与回访 · 隔离开发版

在 analytics 目录运行 Node 24 的 `node test.mjs --demo`。打开生成的 WLSA_Analytics_Demo.html 即可离线预览虚构数据。不要把预览当成实际流量。代码未接入生产构建。

北京时间，以自愿参与且在前台点击、触摸或按键的浏览器为单位，每天一条。过去 30 个自然日内活跃过算回访，否则算新访（含久未回访者）。回访占比以当天 DAU 为分母。D1/D7/D30 以新访为分母，仅看指定自然日是否再来，不累计，也不显示未结束的观察日。历史窗口开始前的数据未知。只存散列编号和日期，仍可跨日关联。非零小组不足 10 时同时隐藏互补数。这不是差分隐私。计数会受共享设备、时钟偏差、清理缓存、删除、拒绝参与、机器人及断网影响。

## 未来接入（本次不执行）

1. 学校确认隐私告知、第三方网络日志、保存期限与删除流程。配置限流及费用上限，验证校园网可用。当前公开写入端的 Origin 校验无法防伪造，不能用于考勤。限制教师报表访问，建议额外启用 Access。先在测试环境验证。
2. 使用 Wrangler 登录，在本机执行 `npx wrangler d1 create wlsa-ap1-visits`，将返回的 ID 填入本地 wrangler.toml。执行 `npx wrangler d1 execute wlsa-ap1-visits --remote --file schema.sql` 和 `npx wrangler deploy`，默认关闭。用 `npx wrangler secret put ADMIN` 与 `npx wrangler secret put SALT` 各设置不同的随机 64 位十六进制字符串，禁止提交。通过 HTTPS 访问 /report，用户名 teacher，密码为 ADMIN。每日北京时间 00:05 清除超过 90 个自然日窗口的记录。监控清理任务。
3. 获准后设置 ENABLED 为 yes 再部署。仅在线版 index.html 末尾引入本目录 consent.js，通过 script 的 data-visit 指定 Worker 的 HTTPS /visit 地址。不得加入离线 ZIP。确认入口中英文、拒绝时零请求、退出删除和网络异常。站点同源其他页面可能访问 localStorage，避免在该域名托管不受信任的脚本。删除前勿清除本地标识。关闭服务前先处理删除请求与剩余数据。
