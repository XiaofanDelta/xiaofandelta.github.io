# TODO

## 内容

- [ ] 补充 OreUIPatcher 等项目的 projects 页（中英文）。OreUIPatcher、VoidThings 目前只有 GitHub 外链，需要补项目详情页、封面、菜单卡片和站内入口，并把 About 中的外链改为站内详情页。
- [ ] 核对 About 页“每个项目都能看到介绍、构建方法和更新日志”的描述与各详情页的实际情况（如 LearningProject 目前没有构建步骤，更新日志为仓库外链）。

## 样式与交互

- [ ] 修复固定角标 `.corner-img` 在窄屏下遮挡正文、卡片甚至影响链接点击的问题：视口小于约 1200px 时会与正文区域重叠，可考虑窄屏隐藏、改为普通文档流或预留底部空间。
- [ ] 修复 `assets/js/lang-set.js` 只监听 `click` 导致中键/右键在新标签页打开语言链接时不记住语言的问题：在 `auxclick`、`contextmenu`（或 `pointerdown`）时也记录目标语言。只影响之后访问根路径时的默认语言，不影响本次在新标签页打开的页面。

## 可访问性（低优先级）

- [ ] 根重定向页 `<html lang="en">` 写死，但页面含中英文提示且可能跳转到中文菜单；可在重定向脚本中同步 `document.documentElement.lang`，或分别标注中英文文本的语言。影响很小。
