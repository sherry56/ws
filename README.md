# Der Wang Shan Birthday Website

一个可直接部署到 GitHub Pages 的静态生日祝福网页，包含透明背景卡通角色、生日蛋糕动画、花瓣效果、《Happy Birthday to You》旋律，以及电脑端和手机端自适应布局。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个空仓库，例如 `der-wang-shan-birthday`。
2. 解压本项目，把全部文件上传到仓库根目录并提交到 `main` 分支。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
5. 打开仓库的 **Actions** 页面，等待 `Deploy to GitHub Pages` 完成。
6. 部署地址通常为 `https://你的用户名.github.io/仓库名/`。

## 本地预览

直接双击 `index.html` 即可预览；也可运行任意静态文件服务器。

## 文件说明

- `index.html`：网页结构与祝福文字
- `styles.css`：页面样式、动画和响应式布局
- `script.js`：开启祝福、音乐播放与花瓣效果
- `assets/`：三个透明背景卡通角色素材
- `.github/workflows/deploy-pages.yml`：GitHub Pages 自动部署配置

## 修改名字或祝福文字

在 `index.html` 中搜索 `Der Wang Shan` 或中文祝福语并替换即可。蛋糕铭牌使用大写 `DER WANG SHAN`。

> 音乐必须由访问者点击“开启祝福”后播放，这是手机和桌面浏览器的自动播放安全规则。
