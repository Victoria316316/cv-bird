# 鹊影手记 · The Magpie Papers

陈靖怡的个人交互动效简历。全片 1 分 18 秒，共十个镜头。交互版可查阅每段经历的完整条目，MP4 用于独立播放。两者共用同一份简历数据、剪影和镜头绘制代码。工程内的 `export/Magpie-Papers.mp4` 是已渲染的成片，可直接打开播放。

## 在 VS Code 打开

1. 完整解压压缩包，用 VS Code 打开 `鹊影手记.code-workspace`。也可以在 VS Code 中选择「文件 → 打开文件夹」，选中含有 `index.html` 的 **Magpie-Papers** 文件夹。
2. 按 **F5**，选「预览交互简历 · Edge」或 Chrome。也可直接用浏览器打开 `index.html`。预览无需联网、安装扩展或启动服务器。
3. 点「播放影片」连续观看，点扬声器开启配乐。进度条可以跳转。点击目录缩略图定格到指定镜头，「阅读本章履历」可展开原简历中的完整经历。播放器外按空格播放或暂停，左右方向键翻章。

## 从页面编辑

点右上「编辑简历」，在「编辑范围」中选择全片信息或某一章。全片信息包含姓名、片名、邮箱和电话。每章可编辑标题、摘要、具体经历、日期、机构、成果数字、时长、版式、剪影与配色。详细履历每行一条，镜头摘要建议一至两行。

「保存修改」可立即更新当前浏览器的预览。要让修改进入 VS Code 工程，请点击「下载内容文件」，用下载的 `resume.js` 替换 `src/resume.js`。之后刷新页面。向他人交付工程、在另一台电脑上打开或重新导出影片时，都会读取这份文件。

## 从源文件编辑

| 想修改的内容 | 文件 | 修改位置 |
| --- | --- | --- |
| 姓名、邮箱、电话、中英文片名 | `src/resume.js` | 文件开头的全片字段 |
| 各章履历、日期、数据和时长 | `src/resume.js` | `scenes` 数组，每项是一章；`details` 是完整履历 |
| 调整章节顺序、添加或删除经历 | `src/resume.js` | 移动、复制或删除完整的场景对象，保留至少一章；时间轴和目录会重新计算 |
| 修改鸟羽、书页、线轴等图形及其动作 | `src/illustrations.js` | 每个剪影有独立的绘制函数，使用可编辑的矢量路径 |
| 新增一幅剪影 | `src/illustrations.js`、`src/app.js` | 新增绘制函数并加入 `figures`；将其标识与中文名称加入 `artNames` |
| 改镜头推拉、字幕位置、字号、片尾与转场 | `src/film.js` | `render` 负责分镜，`art` 负责镜头中的视觉图层，`themes` 负责配色 |
| 改网页导航、播放器、表单和手机排版 | `index.html`、`src/style.css`、`src/app.js` | HTML 结构、CSS 外观以及交互事件 |
| 换配乐 | `assets/score.mp3` | 用自己的音频替换同名 MP3，预览和重新导出都会使用新配乐 |
| 改原创旋律、速度和音色 | `tools/score.py` | 编辑 BPM、和弦、旋律、合成包络；安装 Python、NumPy 和 FFmpeg 后运行 `python tools/score.py` |

## 重新导出成片

已交付的 MP4 可直接播放。修改工程后，先把页面编辑结果保存到 `src/resume.js`。首次在本机重新导出时，安装 Node.js、npm 和带 H.264 编码器的 FFmpeg，并确认在 VS Code 终端运行 `ffmpeg -version` 能看到版本信息。在工程根目录执行：

```sh
npm install
npm run render
```

输出为 `export/Magpie-Papers.mp4`，1920 × 1080、24 fps、H.264 视频及 AAC 立体声音轨。完成首次依赖安装后，也可按 **Ctrl + Shift + B** 运行「导出 1080p MP4」。自定义输出名可使用 `node tools/render.cjs my-film.mp4`。现有目标文件会在新影片成功生成后更新。

## 素材

片中履历据提供的英文 PDF 整理，图形为项目内可编辑的原创剪影。配乐由 `tools/score.py` 合成。中文标题使用 Noto Serif CJK 字体子集，授权见 `assets/FONT-LICENSE.txt`。新输入的字由本机中文字体补足。
