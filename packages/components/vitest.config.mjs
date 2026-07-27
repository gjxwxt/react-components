import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workspaceRoot = path.resolve(__dirname, '../..');

export default defineConfig({
  resolve: {
    alias: {
      '@cvicse/react-utils': path.resolve(workspaceRoot, 'packages/utils/dist/index.js'),
      '@cvicse/react-style-base': path.resolve(workspaceRoot, 'packages/style-base/index.css'),
    },
  },
  server: {
    fs: {
      allow: [workspaceRoot],
    },
  },
  test: {
    environment: 'jsdom',
    // 每个测试文件默认起独立 worker 线程并各自重新 import 整套 antd/antd-style，
    // 文件并行一多就会把 CPU/内存打满，worker 被系统/OOM 杀掉，表现为大量用例伪超时
    // （曾出现 15 个用例 timeout）。关闭文件级并行后，文件串行复用同一 worker 与已缓存的
    // 模块图，消除该资源耗尽问题。
    fileParallelism: false,
    // CI runner 比本地沙箱慢，重组件（ProTable/ProForm/SearchForm）用例在 jsdom 下
    // 渲染 + 异步 request 链路耗时明显更长，抬高全局超时避免伪超时。
    // 个别用例仍有显式超时，见各 *.test.tsx 中的 it(..., timeout) 参数。
    testTimeout: 30000,
    // onTaskUpdate RPC 超时是 Vitest 3.x 的已知 bug（issue #8164）：birpc 硬编码 60s
    // RPC 超时，worker 跑重组件被同步代码卡住时主进程 ACK 收不到，就抛
    // `[vitest-worker]: Timeout calling "onTaskUpdate"`，导致 test:coverage 即便全部用例
    // 通过也以 exit 1 失败。该 bug 在 Vitest 4 已从源头修复；3.x 下的官方 workaround 是
    // 在 coverage 脚本加 `--dangerouslyIgnoreUnhandledErrors`（所有用例其实已过，该 error
    // 是误报），见 packages/*/package.json 的 test:coverage。
    // 这里保留 forks + singleFork 只是为了减少常驻 worker 数、降低慢 runner 的资源竞争，
    // 它并不能消除上面的 RPC 超时——真正兜底靠脚本里的 flag。
    pool: 'forks',
    poolOptions: {
      forks: {
        singleFork: true,
      },
    },
  },
});
