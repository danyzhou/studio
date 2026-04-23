# 🌸 shibel 香水店 - 部署与上传指南

恭喜您！您的专业香水电商网站已经准备就绪。作为一个完全不懂代码的小白，请按照以下步骤将您的网站上线。

---

## 🛠 第一步：如何把文件上传到 GitHub

GitHub 是您存放网站代码的“云端仓库”。

### 方法 A：使用 GitHub 网页端（最简单，无需安装软件）
1. 登录 [GitHub](https://github.com/) 并创建一个新仓库（New Repository）。
2. 给仓库起个名字（例如：`my-perfume-shop`），设为 **Public** 或 **Private** 均可。
3. 在新仓库页面，点击 **"uploading an existing file"**（上传现有文件）。
4. **重要：** 将您下载的文件夹里**除了 `node_modules` 以外**的所有文件拖拽进去。
5. 点击页面底部的 **"Commit changes"**。

### 方法 B：使用 GitHub Desktop（最推荐，操作直观）
1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)。
2. 打开软件，选择 **"Add" -> "Add Existing Repository"**。
3. 选择您在本地下载并解压好的文件夹。
4. 软件会提示这不是一个仓库，点击 **"create a repository"**。
5. 点击 **"Publish repository"** 上传到 GitHub。

---

## 🚀 第二步：如何部署到 Netlify

Netlify 会自动读取 GitHub 里的代码并把网站运行起来。

1. 登录 [Netlify](https://www.netlify.com/)，点击 **"Add new site" -> "Import an existing project"**。
2. 连接您的 GitHub 账号，选择刚才创建的仓库。
3. **设置环境变量（关键步骤）：**
   在部署配置页面，找到 **"Site configuration" -> "Environment variables"**。
   按照您本地 `.env` 文件里的内容，逐一添加以下变量：
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - （以及其他 .env 中的所有项）
4. 点击 **"Deploy"**，等待 2 分钟，您的网站就上线了！

---

## 📝 第三步：日常运营

- **管理后台**：访问 `您的网址/admin/dashboard`。
- **默认账号**：`admin`
- **默认密码**：`admin888`
- **修改内容**：在后台“网站内容设置”里可以直接修改店名、电话、WhatsApp 客服等。

---

*如有任何问题，请随时咨询您的 AI 助手！*