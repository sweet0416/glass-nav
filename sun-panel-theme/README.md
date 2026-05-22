# Sun-Panel iOS 磨砂玻璃主题

给 **Sun-Panel** 用的自定义样式，实现深色磨砂玻璃 + 控制中心式圆角卡片 + 动态光影。

## 安装步骤

1. 找到你 Sun-Panel 的配置目录（Docker 常见挂载）：
   - `./conf/custom/` → 容器内 `/app/conf/custom/`

2. 复制本目录两个文件：
   - `index.css` → `conf/custom/index.css`
   - `index.js` → `conf/custom/index.js`

3. 重启 Sun-Panel 或浏览器 **Ctrl+F5** 强刷。

4. 在 Sun-Panel **后台 → 外观** 建议：
   - 主题选 **深色**
   - 背景图选一张深色渐变或壁纸（磨砂效果更明显）

## 与 glass-nav 的关系

| 方案 | 适合场景 |
|------|----------|
| **Sun-Panel**（你正在用） | 日常导航、可视化加链接、内外网切换、系统状态 |
| **glass-nav**（项目根目录） | 纯静态备用页、不依赖 Sun-Panel 时 |

你已有 Sun-Panel，**不必再单独部署 glass-nav**，除非想要一个极简静态页。

## 进阶美化

- [Sun-Panel-Helper](https://github.com/madrays/sun-panel-helper)：可视化主题编辑器，美化库一键部署
- 官方文档：[自定义 CSS 和 JS](https://doc.sun-panel.top/zh_cn/advanced/custom_js_css.html)
- 单卡片精调：v1.6+ 使用 `item-card-name-xx` 类名（`xx` 为卡片唯一标识）

## Docker Compose 示例

```yaml
services:
  sun-panel:
    image: hslr/sun-panel:latest
    ports:
      - "3002:3002"
    volumes:
      - ./conf:/app/conf
      - /var/run/docker.sock:/var/run/docker.sock
    restart: always
```

把主题文件放在 `./conf/custom/` 即可。
