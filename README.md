# Glass Nav — iOS 风格 Docker 导航

深色磨砂玻璃控制中心风格的首页，用于快速打开本地 Docker 服务。

> **你用的是 Sun-Panel？** 见 [`sun-panel-theme/`](sun-panel-theme/)：把 `index.css` / `index.js` 复制到 Sun-Panel 的 `conf/custom/` 即可，不必单独跑本静态页。

## 特性

- 深色磨砂玻璃（`backdrop-filter` + 高光边框）
- iOS 控制中心式圆角卡片网格
- 动态背景光斑 + 鼠标跟随光影
- 卡片悬停局部高光
- 通过 `services.json` 配置 Docker 服务入口
- 响应式布局（4 → 3 → 2 → 1 列）

## 快速开始

```bash
cd glass-nav
npx serve .
```

浏览器打开提示的地址（如 `http://localhost:3000`）。

> 直接双击 `index.html` 可能因浏览器限制无法加载 `services.json`，建议使用本地静态服务器。

## 自定义服务

编辑 `services.json`：

```json
{
  "title": "我的控制中心",
  "subtitle": "Homelab",
  "groups": [
    {
      "name": "容器",
      "services": [
        {
          "id": "myapp",
          "name": "My App",
          "description": "说明文字",
          "url": "http://localhost:8080",
          "icon": "cloud",
          "accent": "#0082c9"
        }
      ]
    }
  ],
  "shortcuts": [
    { "name": "Docker", "url": "docker-desktop://", "icon": "docker" }
  ]
}
```

### 可用图标

`portainer` `nginx` `grafana` `prometheus` `home` `cloud` `media` `lock` `docker` `terminal`（未知名称使用默认方块图标）

### 字段说明

| 字段 | 说明 |
|------|------|
| `id` | 唯一标识 |
| `name` | 显示名称 |
| `description` | 副标题 |
| `url` | 服务地址（新标签打开） |
| `icon` | 图标 key |
| `accent` | 主题色（十六进制） |

## Docker 部署（可选）

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
```

```bash
docker build -t glass-nav .
docker run -d -p 8888:80 -v ./services.json:/usr/share/nginx/html/services.json glass-nav
```

## 说明

浏览器对跨域请求的 `no-cors` 模式无法可靠判断服务是否在线，状态指示仅供参考；点击卡片即可打开对应 URL。
