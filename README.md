# Shopee 运营英语跟读控制台

> **点击单词查中文意思 · 播放整句跟读 · 支持安装到手机桌面**  
> 专为 Shopee 运营同学设计的英语口语辅助工具，纯前端，无需服务器。

---

## 🚀 立即使用

### 方式一：手机打开（推荐）

https://limyam.github.io/shopee-english-console/

**Android Chrome / Edge 打开** → 菜单 **「添加到主屏幕」** → 以后从桌面图标打开，像原生 App 一样全屏使用、离线可用。

### 方式二：本地打开

直接用浏览器打开项目根目录的 `index.html`。

---

## 功能

| 功能 | 操作 |
|------|------|
| 🔊 **整句朗读** | 点击卡片右侧的 ▶ 按钮 |
| 📖 **查单词** | 点击句子中的任意 **单词**，弹出中文释义 |
| 🔁 **连续朗读** | 点击频道右上角的「连续朗读本节」 |
| 🐢 **语速切换** | 顶部「慢速 / 正常」切换 |
| 📱 **PWA 安装** | 添加到主屏幕，全屏无地址栏、离线可用 |

---

## 项目结构

```
├── index.html              ← 主程序（每天打开这个）
├── manifest.json           ← PWA 配置（应用名、图标、全屏模式）
├── sw.js                   ← Service Worker（离线缓存）
├── icons/
│   ├── icon-192.png        ← 桌面图标（小）
│   └── icon-512.png        ← 桌面图标（大）
├── data/
│   ├── phrases.js           ← 跟读句子数据（日常主要改这个）
│   └── dictionary.js        ← 单词查询词典（查不到的单词加这里）
├── HOW_TO_ADD.md            ← 添加内容的详细教程（必看）
└── README.md
```

---

## 如何添加新句子

看 **[HOW_TO_ADD.md](HOW_TO_ADD.md)**，三步搞定：

1. 打开 `data/phrases.js` → 加一行 `["英文", "中文"]`
2. `git push`
3. 手机刷新页面，新句子就出现了

---

## 技术栈

- 🧱 纯 HTML + CSS + JavaScript
- 🔊 Web Speech API（浏览器原生 TTS，无需第三方）
- 📦 PWA + Service Worker（离线可用，可安装到桌面）
- 🌐 GitHub Pages 托管（免费 HTTPS）
- ⚡️ SPA-like 交互，零依赖

---

*Made with ❤️ by [Limyam](https://github.com/Limyam)*
