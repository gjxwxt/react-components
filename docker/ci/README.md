# CI Base Image

这个目录用于维护 GitLab CI 的基础镜像，目标是固定 Node / pnpm 版本，减少 shell runner 上 `nvm install` 带来的不确定性。

## 1. 当前镜像

1. `Dockerfile.node22-pnpm10`
   - Node: `22`
   - pnpm: `10.32.1`

## 2. 构建与推送（GitLab Container Registry）

```bash
docker login gitlab.cvicse.com:5050
docker build -f docker/ci/Dockerfile.node22-pnpm10 -t gitlab.cvicse.com:5050/fe/cvicse-react-components/ci-node22-pnpm10:1.0.0 .
docker push gitlab.cvicse.com:5050/fe/cvicse-react-components/ci-node22-pnpm10:1.0.0
```

## 3. 在 CI 中切换镜像

项目根目录 `.gitlab-ci.yml` 使用变量 `CI_NODE_IMAGE` 控制镜像：

1. 默认值：`node:22`（兼容 shell runner + nvm 方案）
2. 推荐在 GitLab 项目变量中覆盖为：
   `gitlab.cvicse.com:5050/fe/cvicse-react-components/ci-node22-pnpm10:1.0.0`

切换后，新 job 会直接使用固定的 Node / pnpm 环境，不再依赖 runner 宿主机的 Node 版本。
