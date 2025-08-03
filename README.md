# Web 3D Scaffold

一个基于 React Three Fiber 的 Web 3D 项目脚手架，提供了完整的 3D 开发环境和交互控制界面。

## 🚀 特性

- **React Three Fiber**: React 的声明式 Three.js 库
- **React Three Drei**: 有用的 Three.js 组件和辅助工具
- **Leva**: 实时调试控制面板
- **Vite**: 快速的构建工具和热重载

## 🛠️ 技术栈

- React 19
- Three.js
- React Three Fiber
- React Three Drei
- Leva (调试控制)
- Vite

## 📦 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 🔧 开发指南

### 项目结构

```
src/
├── App.jsx          # 主应用组件和3D场景
├── App.css          # 全局样式
└── main.jsx         # 应用入口点
```

### 扩展建议

1. **组件化**: 将 3D 对象拆分为独立的组件文件
2. **类型安全**: 考虑迁移到 TypeScript
3. **状态管理**: 对于复杂应用，集成 Zustand 或 Redux
4. **性能优化**: 使用 `useMemo`、`useCallback` 和 Three.js 的 instancing
5. **更多控制**: 集成更多 Drei 组件（Text3D、Environment 等）

## 📚 相关资源

- [React Three Fiber 文档](https://docs.pmnd.rs/react-three-fiber)
- [React Three Drei 文档](https://github.com/pmndrs/drei)
- [Three.js 文档](https://threejs.org/docs/)
- [Leva 文档](https://github.com/pmndrs/leva)
