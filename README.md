# 🌸 shibel 香水店 - 小白专属上传指南

如果您在 GitHub 上只看到了 2 个文件夹，那是因为您漏掉了**根目录下的重要配置文件**。请按照以下步骤，使用 **GitHub Desktop** 完美上传。

---

## 🚀 第一步：准备工作
1. **下载软件**：去官网下载并安装 [GitHub Desktop](https://desktop.github.com/)。
2. **解压文件**：把您从我这里下载的压缩包解压到一个您找得到的文件夹（比如桌面）。

## 🛠 第二步：使用 GitHub Desktop 上传
1. **打开软件**：登录您的 GitHub 账号。
2. **添加项目**：点击菜单栏的 **File** -> **Add Local Repository** (添加本地仓库)。
3. **选择文件夹**：点击 **Choose...**，选择您刚才解压出来的那个“主文件夹”。
4. **初始化仓库**：
   - 软件会提示 "This directory does not appear to be a Git repository"。
   - 点击蓝色的文字 **"create a repository here"**。
   - 在弹出的窗口里直接点 **"Create Repository"**（名字不需要改）。
5. **提交文件**：
   - 现在您会看到左侧列表里出现了几十个文件（这才是正确的！）。
   - 在左下角的 **Summary** 框里输入：`我的香水店上线`。
   - 点击蓝色的 **"Commit to main"** 按钮。
6. **发布到网上**：
   - 点击顶部蓝色的 **"Publish repository"** 按钮。
   - 取消勾选 "Keep this code private" (如果您想让别人看到)，或者保持勾选 (如果您想私有)。
   - 点击 **"Publish Repository"**。

---

## ✅ 检查结果
上传完成后，打开您的 GitHub 网页。正确的结构应该是：
- `src/` (文件夹)
- `public/` (文件夹)
- `package.json` (文件 - **非常关键**)
- `next.config.ts` (文件 - **非常关键**)
- `netlify.toml` (文件 - **部署专用**)
- 以及其他几个以 `.` 或 `.json` 结尾的文件。

---

## 🌐 第三步：部署到 Netlify
1. 登录 Netlify，点击 **"Import from GitHub"**。
2. 选择您刚才上传的这个仓库。
3. **重要：** 记得在 Netlify 的设置里填入您的 **Firebase 数据库密钥**（就是您 .env 文件里的那些内容）。

祝您的香水店顺利开张！如有报错，请随时把错误信息复制给我就好。