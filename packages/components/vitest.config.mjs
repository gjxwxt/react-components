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
    // 文件并行一多就会把 CPU/内存打满，worker 被饿死并抛
    // `[vitest-worker]: Timeout calling "onTaskUpdate"`，表现为大量用例伪超时。
    // 关闭文件级并行后，文件串行复用同一 worker 与已缓存的模块图，消除该问题。
    fileParallelism: false,
    // CI runner 比本地沙箱慢，重组件（ProTable/ProForm/SearchForm）用例在 jsdom 下
    // 渲染 + 异步 request 链路耗时明显更长，抬高全局超时避免伪超时。
    // 个别用例仍有显式超时，见各 *.test.tsx 中的 it(..., timeout) 参数。
    testTimeout: 30000,
    // 覆盖率模式（test:coverage）下主进程要合并 v8 覆盖率 + 写 junit/cobertura 报告，
    // 事件循环被长时间占用，默认的 threads 池其 worker_threads RPC 会在 60s 内收不到
    // 主进程 ACK，抛 `[vitest-worker]: Timeout calling "onTaskUpdate"` 并导致整个
    // test:coverage 以 exit 1 失败（即便 466 条用例全过）。改用 forks 池 + singleFork，
    // 全程只起一个持久子进程，复用已加载的模块图（保留上面的内存收益），并用更稳健的
    // 进程 IPC 替代 worker_threads RPC，消除该死锁。
    pool: 'forks',
    poolOptions: {
      forks: {
        singleFork: true,
      },
    },
  },
});
