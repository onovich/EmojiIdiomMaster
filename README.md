# Emoji Idiom Master
Emoji Idiom Master is a mobile-first emoji-to-idiom reaction game rebuilt from a single-file Gemini-style prototype into a runnable Vite + React project.<br/>**Emoji Idiom Master 是一个移动端优先的 Emoji 猜成语反应游戏，现已从 Gemini 风格的单文件原型整理为可运行的 Vite + React 工程。**

## Overview
- Match four emoji clues to a four-character idiom before the 30-second timer expires.<br/>**在 30 秒倒计时内，根据四个 Emoji 线索拼出对应的四字成语。**
- Keep the original high-impact feedback loop: Web Audio synth effects, screen shake, flash hit-stop, and particle bursts.<br/>**保留了原型的强反馈循环：Web Audio 合成音效、屏幕震动、白闪顿帧和粒子爆发。**
- Preserve the original prototype source in origin/App.jsx while moving the runnable app into a maintainable src/ structure.<br/>**保留 origin/App.jsx 作为原始原型，同时把可运行版本迁入更易维护的 src/ 结构。**

## Architecture
- Current status: a migration-ready foundation is in place, not a full deep refactor of every gameplay concern.<br/>**当前状态：已建立面向后续迁移的工程基础，但还不是对全部玩法逻辑的深度彻底重构。**
- Game data and constants live in src/data/questionBank.js.<br/>**题库数据和常量位于 src/data/questionBank.js。**
- Pure game helpers such as question selection, keyboard generation, and hint resolution live in src/logic/engine/gameEngine.js.<br/>**选题、字盘生成、提示定位等纯计算逻辑位于 src/logic/engine/gameEngine.js。**
- The countdown lifecycle is isolated in src/logic/hooks/useGameTimer.js, and the Web Audio wrapper lives in src/logic/audio/audioEngine.js.<br/>**倒计时生命周期被抽到 src/logic/hooks/useGameTimer.js，Web Audio 封装位于 src/logic/audio/audioEngine.js。**
- Presentation is split into view components and screens under src/view/ for start, play, end, and particles rendering.<br/>**表现层已拆到 src/view/ 下的组件与页面，用于开始、游戏中、结算和粒子渲染。**
- This boundary makes the rule engine easier to port to Unity later because the React layer now mainly handles UI composition and input bridging.<br/>**这层边界让后续移植到 Unity 更直接，因为 React 层现在主要承担 UI 组装和输入桥接。**

## Development
- Install dependencies with npm install.<br/>**使用 npm install 安装依赖。**
- Start the local dev server with npm run dev.<br/>**使用 npm run dev 启动本地开发服务器。**
- Build the production bundle with npm run build.<br/>**使用 npm run build 构建生产版本。**
- Preview the production bundle locally with npm run preview.<br/>**使用 npm run preview 本地预览生产构建。**

## Deployment
- GitHub Pages is configured through .github/workflows/deploy.yml with the Vite base path set to /EmojiIdiomMaster/.<br/>**GitHub Pages 已通过 .github/workflows/deploy.yml 配置，且 Vite 的 base 路径已设置为 /EmojiIdiomMaster/。**
- Expected Pages URL: https://onovich.github.io/EmojiIdiomMaster/<br/>**预期的 Pages 地址为：https://onovich.github.io/EmojiIdiomMaster/**
- On the current GitHub account, that URL may resolve through the account-level custom domain while keeping the repository subpath.<br/>**在当前 GitHub 账号下，这个地址可能会通过账号级自定义域名解析，但仍保持仓库子路径不变。**
- Repository settings must use GitHub Actions as the Pages source.<br/>**仓库设置中的 Pages Source 需要切换为 GitHub Actions。**

## Source Material
- The original single-file prototype and design notes are preserved under origin/ for comparison and future refactor passes.<br/>**原始单文件原型和设计说明保留在 origin/ 目录下，便于后续继续比对和迭代重构。**