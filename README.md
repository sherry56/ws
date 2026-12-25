# Der Wang Shan 的圣诞和生日贺卡

打开首页即可看到给 Wangshan 的英文圣诞祝福和雪夜圣诞树。点击「Sprinkle Candy」可反复撒糖，右上角的音符可以开关音乐。启用系统的「减少动态效果」后，糖果会短暂静止显示。

点击左上角的「Birthday」缩略图，进入原来的生日页。点击「开启祝福」即可看到蛋糕和花瓣动画并播放生日音乐。两页的音乐都需要用户主动开启。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个空仓库，例如 `der-wang-shan-birthday`。
2. 解压本项目，把全部文件上传到仓库根目录并提交到 `main` 分支。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
5. 打开仓库的 **Actions** 页面，等待 `Deploy to GitHub Pages` 完成。
6. 部署地址通常为 `https://你的用户名.github.io/仓库名/`。

## 本地预览

直接双击 `index.html` 即可预览，也可在仓库根目录运行 `python3 -m http.server 3000 --bind 127.0.0.1`。无需安装依赖或构建。

## 文件说明

- `index.html`、`christmas.css` 和 `christmas.js` 控制圣诞页布局、飘雪、树灯与音乐。
- `candy.js` 用 Canvas 绘制糖果和掉落动画。
- `birthday.html`、`styles.css` 和 `script.js` 控制生日贺卡及其动画和音乐。
- `assets/` 存放插画、标题、生日页缩略图和角色素材。
- `.github/workflows/deploy-pages.yml` 配置 GitHub Pages 自动部署。

## 修改名字或祝福文字

圣诞页的收件人和英文祝福在 `index.html` 中，分别对应 `.recipient` 和 `.wish`。改名时请一并更新页面标题和描述。

在 `birthday.html` 中搜索 `Der Wang Shan` 或中文祝福语并替换即可。蛋糕铭牌使用大写 `DER WANG SHAN`。改名后也请更新缩略图 `assets/birthday-cover.jpg`。
