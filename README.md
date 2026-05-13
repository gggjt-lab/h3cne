# 🎓 H3CNE-GB0-191 在线答题系统

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://yourusername.github.io/h3cne-quiz)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![H3CNE](https://img.shields.io/badge/H3CNE-GB0--191-orange)](https://www.h3c.com/)

> 基于 **玄甲H3CNE复习资料** 整理的在线刷题系统，支持自动导入PDF题库，纯前端实现，可直接部署到GitHub Pages。

## ✨ 功能特性

- 📚 **海量题库** - 覆盖H3CNE全部7大章节知识点
- 🎯 **多种模式** - 顺序练习、随机抽题、模拟考试、错题重做
- 📊 **实时统计** - 答题进度、正确率、成绩分析一目了然
- 🔍 **智能搜索** - 支持按关键词、分类、题型筛选题目
- 📱 **响应式设计** - 手机、平板、电脑都能完美使用
- 📁 **PDF自动解析** - 支持上传PDF复习资料自动提取题目（需配合Python脚本）
- 💾 **本地存储** - 错题自动保存，刷新页面不丢失
- ⌨️ **快捷键支持** - A-G选择答案，方向键切换题目

## 🚀 快速开始

### 方法一：直接使用（推荐）

访问在线演示：[https://yourusername.github.io/h3cne-quiz](https://yourusername.github.io/h3cne-quiz)

### 方法二：本地运行

```bash
# 1. 克隆仓库
git clone https://github.com/yourusername/h3cne-quiz.git
cd h3cne-quiz

# 2. 直接用浏览器打开
open index.html

# 或者启动本地服务器
python -m http.server 8000
# 访问 http://localhost:8000
```

### 方法三：部署到GitHub Pages

1. **Fork本仓库** 到你的GitHub账号
2. 进入仓库 **Settings** → **Pages**
3. Source选择 **Deploy from a branch**，分支选 `main` / `master`，文件夹选 `/ (root)`
4. 点击 **Save**，等待1-2分钟即可访问

## 📖 使用指南

### 1. 开始练习

点击 **"使用内置题库开始练习"** 即可加载70道精选题目。

### 2. 导入自定义题库

#### 方式A：导入JSON题库
```bash
# 使用Python解析器将PDF转换为JSON
python pdf_parser.py 玄甲H3CNE-复习资料.pdf

# 生成的 quiz_data.json 直接拖入网页上传区域
```

#### 方式B：手动编辑JSON
```json
{
  "exam_info": {
    "title": "H3CNE-GB0-191",
    "duration": 60,
    "pass_score": 600,
    "full_score": 1000
  },
  "categories": [
    { "id": "basic", "name": "计算机网络基础", "icon": "🌐" }
  ],
  "questions": [
    {
      "id": 1,
      "category": "basic",
      "question": "题目内容",
      "options": ["A. 选项1", "B. 选项2"],
      "answer": ["A"],
      "explanation": "解析内容",
      "type": "single"
    }
  ]
}
```

### 3. 答题模式

| 模式 | 说明 |
|------|------|
| 📋 全部题目 | 按顺序练习所有题目 |
| 🎲 随机练习 | 随机打乱题目顺序 |
| 📝 模拟考试 | 随机抽取50题，模拟真实考试环境 |
| ❌ 错题重做 | 只练习之前做错的题目 |

### 4. 快捷键

| 按键 | 功能 |
|------|------|
| `A` - `G` | 选择对应选项 |
| `←` | 上一题 |
| `→` | 下一题 |

## 📂 项目结构

```
h3cne-quiz/
├── index.html          # 主页面（单文件应用，包含HTML+CSS+JS）
├── pdf_parser.py       # PDF自动解析脚本（可选）
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Actions自动部署
├── quiz_data.json      # 题库数据（可选，可上传导入）
└── README.md           # 项目说明
```

## 🧪 PDF解析器使用

### 安装依赖

```bash
pip install PyMuPDF
```

### 解析PDF

```bash
python pdf_parser.py /path/to/玄甲H3CNE-复习资料.pdf
```

### 输出

- 生成 `quiz_data.json` 文件
- 自动识别题目、选项、答案、解析
- 按关键词自动分类到7大章节

## 📚 题目分类

| 分类 | 图标 | 章节 | 题数 |
|------|------|------|------|
| 🌐 basic | 计算机网络基础 | 10题 |
| ⚙️ device | H3C网络设备操作入门 | 10题 |
| 🔀 switch | 配置局域网交换 | 10题 |
| 📡 tcpip | 高级TCP/IP知识 | 10题 |
| 🛣️ route | 配置IP路由 | 10题 |
| 🔒 security | 配置安全的分支网络 | 10题 |
| 🔗 wan | 广域网接入和互连 | 10题 |

## 🛠️ 技术栈

- **前端**: 原生HTML5 + CSS3 + JavaScript（无框架依赖）
- **样式**: CSS Variables + Flexbox + Grid
- **存储**: LocalStorage（本地保存错题）
- **部署**: GitHub Pages（免费静态托管）
- **解析**: Python + PyMuPDF（PDF解析）

## 🤝 贡献指南

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目采用 [MIT](LICENSE) 许可证开源。

## 🙏 致谢

- 题目来源：[玄甲信息科技H3CNE复习资料](https://www.ictsvr.com/)
- H3C官方认证：[H3C认证培训](https://www.h3c.com/cn/Training/Training_Institution/Certification/)

---

> 💡 **提示**: 本项目仅供学习交流使用，建议结合官方教材和实验环境备考。

⭐ 如果这个项目帮到了你，请给个Star支持一下！
