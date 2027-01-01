# xiaofandelta.github.io

XiaofanDelta 的个人主页, 一个手写的纯静态网站: 只使用原生 HTML、CSS 和 JavaScript, 没有框架、没有第三方运行时依赖, 也不需要构建. 

页面采用深色暖调配色和像素风元素, 提供中英文两种语言, 用于展示个人项目、记录学习进度和折腾成果. 

## 功能

- **自动入口**: 访问 `/` 时会优先读取 `localStorage` 中上次手动选择的语言, 否则根据浏览器语言跳到 `/zh/menu` 或 `/en/menu`; 禁用 JavaScript 时显示语言选择链接. 
- **项目菜单**: 以卡片形式展示 DTale、Create: More Chunks (CMC)、LearningProject、OreUI Patcher、Void Things, 包含封面、简介和技术标签. 
- **项目详情**: 每个项目都有中英文详情页, 记录项目介绍、进度、构建方式、链接等信息. 
- **关于页面**: 包含个人简介、正在做的项目、网站说明和联系方式. 
- **中英文切换**: 导航栏的语言按钮会记住选择, 下次访问根路径时继续使用. 
- **响应式布局**: 针对窄屏调整卡片、角标和导航栏. 

## 页面结构

| 路径 | 页面 |
| :--- | :--- |
| `/` | 语言检测与重定向页 |
| `/404.html` | 自定义 404 页面（GitHub Pages 对未知路径自动使用） |
| `/zh/menu`、`/en/menu` | 中文 / 英文主菜单 |
| `/zh/about`、`/en/about` | 中文 / 英文关于页 |
| `/zh/projects/dtale`、`/en/projects/dtale` | DTale 项目详情 |
| `/zh/projects/cmc`、`/en/projects/cmc` | Create: More Chunks 项目详情 |
| `/zh/projects/learning-project`、`/en/projects/learning-project` | LearningProject 项目详情 |
| `/zh/projects/oreui-patcher`、`/en/projects/oreui-patcher` | OreUI Patcher 项目详情 |
| `/zh/projects/void-things`、`/en/projects/void-things` | Void Things 项目详情 |

## 目录结构

```text
.
├── index.html                  # 入口与语言重定向页
├── 404.html                    # 自定义 404 页面
├── assets/
│   ├── css/main.css            # 全站样式 (主题变量与各区块样式) 
│   ├── js/
│   │   ├── lang-redirect.js    # 根路径的语言检测与跳转
│   │   └── lang-set.js         # 记录手动选择的语言
│   └── images/                 # 封面、角标、图标与 favicon
├── zh/                         # 中文页面
│   ├── menu/index.html
│   ├── about/index.html
│   └── projects/<project>/index.html
├── en/                         # 英文页面, 结构与 zh/ 对应
├── docs/TODO.md                # 待办与已知问题
├── .vscode/                    # VS Code 本地预览配置
├── LICENSE                     # GNU AGPL v3.0
└── README.md
```

## 本地预览

页面使用根路径引用资源 (如 `/assets/...`、`/zh/menu`) , 请从仓库根目录启动本地 HTTP 服务, 不要直接双击 HTML 文件打开. 

使用 Python 自带静态服务器: 

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

然后访问 <http://127.0.0.1:8000/>. 

使用 VS Code 时, 仓库已提供 `.vscode` 配置: 

- 按 `F5`: 启动服务器并自动打开集成浏览器中的网站首页. 
- 按 `Ctrl + Shift + B`: 只启动服务器, 不自动打开网页. 

## 修改指南

- **内容双语同步**: 修改文案时请同时更新 `zh/` 和 `en/` 下的对应页面; 关于页里的项目简介也应与各项目详情页保持一致. 
- **新增项目页**: 准备封面放入 `assets/images/card-covers/`, 在中英文菜单页各加一张卡片, 并在 `zh/projects/`、`en/projects/` 下补对应详情页. 
- **样式**: 颜色、阴影集中在 `assets/css/main.css` 的 `:root` 变量中; 调整主题时优先改变量, 区块按主题、基础、布局、导航、卡片、响应式组织. 
- **语言标记**: 语言切换链接通过 `data-set-lang` 标记目标语言 (`zh` / `en`), 新增切换链接时沿用该属性. 
- **待办**: 尚未处理的事项和已知问题记录在 [docs/TODO.md](docs/TODO.md). 

## 部署

本仓库对应 GitHub Pages 用户站点 `xiaofandelta.github.io`, 直接发布仓库根目录的静态文件即可, 无需额外构建步骤. 

## 许可证

本项目采用 GNU Affero General Public License v3.0 (GNU AGPL v3.0), 详见 [LICENSE](LICENSE). 
