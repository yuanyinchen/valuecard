# Markdown Frontmatter YAML 高亮（本地扩展）

让 `.md` 里 `---` 之间的 YAML 有 key/字符串/数字 分色。

## 安装（必须做一次）

1. **Cmd+Shift+P**（Mac）或 **Ctrl+Shift+P**（Windows）
2. 输入：**Developer: Install Extension from Location...**
3. 在弹窗里：
   - 先选你的项目 **valuecard**（项目根），回车进去；
   - 会看到 **src**、**docs**、**md-frontmatter-yaml**、node_modules 等；
   - **点选「md-frontmatter-yaml」这个文件夹**（就是你现在看的这个 README 所在的文件夹），然后确认。
4. 安装后点 **Reload Window** 重载。

**说明**：没有叫「md-frontmatter-yaml」的单独文件。你要选的是**文件夹** md-frontmatter-yaml，它里面会有 package.json、syntaxes、README.md。

## 依赖

需已安装 **YAML** 扩展（Red Hat），否则 frontmatter 仍可能同色。
