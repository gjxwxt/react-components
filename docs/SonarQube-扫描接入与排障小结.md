# SonarQube 扫描接入与排障小结

更新时间：2026-07-22

## 1. 目标与范围

本次目标是让组件库在 GitLab CI 中可稳定执行 SonarQube 扫描，并对质量门禁结果可追踪。

- SonarQube 服务：`http://192.168.55.250:32650`
- SonarQube 版本：`9.7.1.62043`
- 项目：`cvicse-react-components_AZ5tsfD6p3GKq5xKOP8X`

## 2. 已完成配置

1. CI 新增 `sonar` job，支持在流水线手动触发。
2. Scanner 使用 runner 绝对路径变量（`SONAR_SCANNER_BIN`），避免 shell 环境差异导致 `command not found`。
3. Sonar 参数通过 CI 变量传入（`SONAR_HOST_URL`、`SONAR_PROJECT_KEY`、`SONAR_TOKEN`）。
4. `sonar-project.properties` 扫描范围覆盖 `packages`，并排除 `dist`、`dist-cjs` 等无效目录。
5. 覆盖率报告接入 `packages/components/coverage/lcov.info` 与 `packages/utils/coverage/lcov.info`。
   - `react-components` 内部采用分批 coverage，Sonar 只消费最终合并后的根 `lcov.info`。
6. `sonar` job 不再在自身阶段重跑 Vitest，而是显式消费 `verify_test_coverage` 产出的 coverage artifact。

## 3. 关键兼容点（必须注意）

1. SonarQube `9.7.x` 建议继续使用 `-Dsonar.login=<token>`，不要改成 `sonar.token`。
2. `sonar.qualitygate.wait=true` 时，扫描后会继续调用服务端 API 查询 CE/质量门禁状态。

## 4. 典型问题与结论

### 4.1 报错：`sonar-scanner: command not found`

原因：runner 执行环境与手工登录环境不同，`PATH` 不一致。

处理：CI 使用绝对路径执行 scanner，并在 job 前打印/校验可执行文件。

### 4.2 报错：`You're not authorized to run analysis`

原因：token 所属用户缺少项目分析权限。

处理：给该用户（或所属组）添加项目 `Execute Analysis`（`scan`）权限。

### 4.3 报错：上传成功后 401（等待 CE / Quality Gate / PDF 阶段）

现象：`QUALITY GATE STATUS: PASSED` 后，`PDF Report` 后置任务报 401。

原因：PDF 插件单独调用 API，使用的是插件配置的账号密码，不是 scanner token。

处理（二选一）：

1. 在 PDF 插件配置填 `sonar.pdf.username` / `sonar.pdf.password`（账号需有项目可读权限）。
2. 不需要 PDF 时，设置 `sonar.pdf.skip=true`（推荐，减少不稳定插件影响）。

## 5. 当前建议

1. 将 `SONAR_TOKEN` 从仓库明文变量迁移到受保护 CI 变量，并定期轮换。
2. 若团队不依赖 PDF，建议关闭或卸载 PDF 插件，避免扫描后置失败噪音。
3. 保持 `develop` 手动扫描、`default branch` 自动扫描策略，兼顾成本与门禁。
4. 如 `verify_test_coverage` 未产出 `lcov.info`，应直接在 verify 阶段修复，而不是在 `sonar` job 中补跑测试。

## 6. 快速自检命令

```bash
# token 有效性
curl -u "$SONAR_TOKEN:" "$SONAR_HOST_URL/api/authentication/validate"

# 项目可见性（用于排查 Browse 权限）
curl -u "$SONAR_TOKEN:" "$SONAR_HOST_URL/api/projects/search?projects=$SONAR_PROJECT_KEY"
```

## 7. Runner 机器安装 SonarScanner（内网无制品库场景）

当内网暂时没有统一制品库时，可采用“外网下载 -> 内网传输 -> runner 本地安装”方式：

1. 在可联网机器下载 `sonar-scanner-cli`（zip/tgz 均可），传到 runner。
2. 在 runner 解压到固定目录（示例：`/home/mquser/tools/sonar-scanner`）。
3. 确保可执行权限：
   `chmod +x /home/mquser/tools/sonar-scanner/bin/sonar-scanner`
4. 验证安装：
   `sonar-scanner -v`
5. 验证 Java：
   `java -version`

说明：CI 中不要依赖登录 shell 的 `PATH`，优先使用绝对路径变量（`SONAR_SCANNER_BIN`）。

## 8. Runner / CI 配置清单（本项目）

### 8.1 GitLab CI 变量

1. `SONAR_HOST_URL`：SonarQube 地址
2. `SONAR_PROJECT_KEY`：项目 Key
3. `SONAR_TOKEN`：分析 token
4. `SONAR_SCANNER_BIN`：scanner 绝对路径（示例：`/home/mquser/tools/sonar-scanner/bin/sonar-scanner`）

### 8.2 sonar job 关键参数

1. SonarQube `9.7.x` 使用 `-Dsonar.login="${SONAR_TOKEN}"`
2. 设置 `-Dsonar.qualitygate.wait=true` 以在流水线内等待质量门禁结果
3. job 通过 `needs: verify_test_coverage` 读取 coverage artifact
4. job 开头做前置校验：
   - 必填变量非空
   - `SONAR_SCANNER_BIN` 可执行
   - `packages/components/coverage/lcov.info` 与 `packages/utils/coverage/lcov.info` 存在
   - `curl ${SONAR_HOST_URL}/api/server/version` 可连通

### 8.3 runner 环境前置

1. runner 用户需安装并可使用目标 Node 版本（本项目为 `22.22.0`）。
2. runner 用户需可执行 `corepack` / `pnpm`。
3. runner 用户需能访问内网 npm 安装源与 SonarQube 地址。
