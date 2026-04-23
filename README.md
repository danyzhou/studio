# 🌸 shibel 香水店 - 部署与上传指南

恭喜您！您的专业香水电商网站已经准备就绪。作为一个完全不懂代码的小白，请按照以下步骤将您的网站上线。

---

## ⚠️ 关键提示：为什么你只看到了 2 个文件夹？

如果你在 GitHub 上只看到了 2 个文件夹，那是因为你漏掉了**根目录下的所有文件**。
**一个完整的项目必须包含以下内容：**
- `src/` (文件夹：存放网页代码)
- `public/` (文件夹：存放图标和静态资源)
- `package.json` (文件：网站的“大脑”，没它网站转不起来)
- `next.config.ts` (文件：网站配置)
- `netlify.toml` (文件：部署到 Netlify 的说明书)
- `tailwind.config.ts` 等其他文件...

---

## 🛠 第一步：如何正确上传到 GitHub

### 方法 A：使用 GitHub Desktop（强烈推荐，小白首选）
1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)。
2. 打开软件，点击 **"File" -> "Add Local Repository"**。
3. **关键点：** 选择您解压出来的那个“主文件夹”。
4. 软件会列出很多文件（通常有几十个），在左下角输入 `Initial commit`，点击蓝色按钮 **"Commit to main"**。
5. 点击顶部的 **"Publish repository"**。这样它会把文件夹和所有散装文件**一并**传上去。

### 方法 B：网页手动上传（容易漏文件）
1. 如果你非要用网页上传，请确保你进入仓库后，点击 **"Add file" -> "Upload files"**。
2. **不要只拖文件夹！** 请先全选（Ctrl+A）解压出来的所有东西，然后再一起拖进去。

---

## 🚀 第二步：如何部署到 Netlify

1. 登录 [Netlify](https://www.netlify.com/)，点击 **"Add new site" -> "Import an existing project"**。
2. 连接您的 GitHub 账号，选择刚才创建的仓库。
3. **设置环境变量（关键）：**
   在部署配置页面，找到 **"Site configuration" -> "Environment variables"**。
   按照您项目 `.env` 文件里的内容，逐一添加以下变量：
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - （以及其他 .env 中的所有项，值请从 Firebase 控制台获取）
4. 点击 **"Deploy"**，等待 2 分钟，您的网站就上线了！

---

## 📝 第三步：日常运营

- **管理后台**：访问 `您的网址/admin888`。
- **默认账号**：`admin`
- **默认密码**：`admin888`
- **修改内容**：在后台“网站内容设置”里可以直接修改店名、电话、WhatsApp 客服等。

---

*如有任何问题，请随时咨询您的 AI 助手！*
