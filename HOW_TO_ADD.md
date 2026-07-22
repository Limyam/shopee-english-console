# 📝 如何添加新的句子 & 单词

> 你每天工作中遇到的英语句子都可以加进来。  
> 只需要改一个文件：**`data/phrases.js`**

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

> ✅ 改完刷新页面就生效，不需要重启任何东西。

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
- 单词查询会自动处理：`increased` → 查 `increase`，`trending` → 查 `trend`
- 如果查不到，页面会显示"暂未收录"，提示你需要去 dictionary.js 里加

---

## 三、想看效果？

直接用浏览器打开根目录的 `index.html`，所有修改立即可见。

---

## 常见问题

**Q: 加完不生效？**  
→ 检查文件编码是不是 UTF-8，逗号有没有漏掉。

**Q: 句子太多会卡吗？**  
→ 不会。纯前端页面，全部在浏览器本地运行。

**Q: 单词查不到怎么办？**  
→ 在 data/dictionary.js 里添加即可。
