# 📝 如何添加新的句子 & 单词

> 你每天工作中遇到的英语句子都可以加进来。  
> 改完后 `git push`，手机上刷新就能看到。

---

## 一、添加新句子

打开 `data/phrases.js`，你会看到类似这样的结构：

```js
const PHRASES = [
  {
    tag: "CH.1",
    title: "数据汇报",
    sub: "Data Reporting · 开场与趋势",
    items: [
      ["Let me walk you through this week's performance.", "我来给大家过一遍这周的数据表现。"],
      ["Here's a quick overview of our key metrics.", "这是我们核心指标的简要概览。"],
    ],
  },
  // ... 更多 section
];
```

### 往已有频道里加句子

在对应 section 的 `items` 数组里加一行：

```js
items: [
  ["原来的句子1", "原来的翻译1"],
  ["原来的句子2", "原来的翻译2"],
  // 👇 加在这里
  ["Could you share the latest data with me?", "你能把最新数据分享给我吗？"],
],
```

### 新建一个频道

在 `PHRASES` 数组最后加一个 section：

```js
{
  tag: "CH.6",        // 频道编号，按顺序
  title: "你的分类名",   // 比如 "客服场景"
  sub: "English Subtitle Here",
  items: [
    ["English sentence 1.", "中文翻译1。"],
    ["English sentence 2.", "中文翻译2。"],
  ],
},
```

> ✅ 改完推送后手机刷新即可生效。

---

## 二、添加单词释义

打开 `data/dictionary.js`，在 `DICT` 对象里加一行：

```js
const DICT = {
  // ... 已有单词

  // 加在这里
  "你想要的单词": ["中文释义", "词性（可选）"],
};
```

### 示例

```js
"restock": ["补货", "v."],
"underperforming": ["表现不佳的", "adj."],
```

### 词性标注（可选）

| 标注 | 含义 |
|------|------|
| `v.` | 动词 |
| `n.` | 名词 |
| `adj.` | 形容词 |
| `adv.` | 副词 |
| `prep.` | 介词 |

### 注意

- key 一律 **小写**
- 单词查询会自动处理变形：`increased` → 查 `increase`，`trending` → 查 `trend`，`categories` → 查 `category`
- 也支持缩写：`don't` → `do`，`week's` → `week`，`I'll` → `will`
- 如果查不到，页面会提示"暂未收录"，去 dictionary.js 里加即可

---

## 三、推送到手机

```bash
# 在电脑上改完之后
git add data/phrases.js data/dictionary.js
git commit -m "添加新的句子"
git push
```

然后打开手机上的 https://limyam.github.io/shopee-english-console/ 刷新，新内容就有了。

> 💡 如果手机添加到桌面的 PWA 图标打开没变化，关闭页面重新打开即可（PWA 会自动检测更新）。

---

## 常见问题

**Q: 加完不生效？**  
→ 检查文件编码是不是 UTF-8，逗号有没有漏掉。

**Q: 句子太多会卡吗？**  
→ 不会。纯前端页面，全部在浏览器本地运行。

**Q: 单词查不到怎么办？**  
→ 在 data/dictionary.js 里添加即可。

**Q: 手机读音很奇怪 / 像机器人？**  
→ Android 建议安装「Google 文字转语音」（Google Play 搜索 Text-to-Speech），下载 US English 语音包。页面会自动选用。

**Q: 如何在手机上安装成 App？**  
→ 浏览器打开 https://limyam.github.io/shopee-english-console/ → Chrome 菜单 **「添加到主屏幕」** → 以后从桌面图标打开，全屏无地址栏，离线也能用。

**Q: 我想直接修改线上内容，不想用命令行？**  
→ 直接在 GitHub 仓库页面打开 `data/phrases.js`，点 ✏️ 编辑按钮，改完点 **Commit changes**，几分钟后手机刷新即可。
