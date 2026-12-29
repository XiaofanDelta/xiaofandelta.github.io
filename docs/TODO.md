# TODO

## 内容

- [ ] 补充 OreUIPatcher 等项目的 projects 页（中英文）。OreUIPatcher、VoidThings 目前只有 GitHub 外链，需要补项目详情页、封面、菜单卡片和站内入口，并把 About 中的外链改为站内详情页。
- [ ] 核对 About 页“每个项目都能看到介绍、构建方法和更新日志”的描述与各详情页的实际情况（如 LearningProject 目前没有构建步骤，更新日志为仓库外链）。

## 样式与交互

- [ ] 修复固定角标 `.corner-img` 在窄屏下遮挡正文、卡片甚至影响链接点击的问题：视口小于约 1200px 时会与正文区域重叠，可考虑窄屏隐藏、改为普通文档流或预留底部空间。
- [ ] 修复 320px 宽时项目详情页导航按钮文字竖排的问题：给 `.navbar .nav-btn` 加上 `white-space: nowrap`，并调整窄屏间距/内边距或允许导航换行。
- [ ] 将封面缩放的 `transition` 从 `.project-card:hover .card-cover` 移到 `.card-cover` 基础规则，避免鼠标移出时缩放瞬间回弹。

## 清理

- [ ] 删除 `index.html` 的 `<noscript>` 中多余的空 `<p></p>`。
- [ ] 给 `zh/about/index.html` 补回文件末尾换行。
