# 开源趋势雷达｜Trend Radar

一个面向开发者和技术学习者的开源趋势发现工具。

用户手动触发 GitHub 公开数据抓取，快速查看不同技术方向下当前值得关注的仓库，并生成前端规则驱动的简报摘要。

## 截图

![首页 Hero 区与榜单](./public/images/screenshot-hero.png)

![趋势简报与总结](./public/images/screenshot-trend.png)

## 功能

- 手动抓取 GitHub 公开仓库数据
- 按 AI / 前端 / 后端 / 数据库 / 开发工具 / 自动化 / 基础设施等方向筛选
- 支持自定义关键词搜索，内置违禁词过滤
- 按综合评分、星标数、更新时间排序
- 前端规则驱动的仓库评分与简报摘要
- 趋势总结自动生成（活跃度分析、技术方向判断、学习建议）
- Top 10 星标分布图
- TXT 简报下载
- 订阅功能预留（当前不接后端）

## 技术栈

- Vue 3
- TypeScript
- Vite
- Vue Router
- Pinia
- ECharts
- 原生 `fetch`

## 本地启动

```powershell
cd trend-radar-vue
npm install
npm run dev
```

构建生产版本：

```powershell
npm run build
```

预览构建产物：

```powershell
npm run preview
```

## 当前限制

- 未登录访问 GitHub API，每小时限 60 次请求
- 不使用数据库，不做历史趋势持久化
- 不做登录、不做真实订阅、不做后端服务
- 订阅模块仅为前端占位

## 后续计划

- 接入后端代理，突破浏览器端 API 限流
- 支持历史趋势追踪与真实增长曲线
- 支持用户订阅与邮件/短信简报推送
- 支持更多数据源聚合
- AI 驱动的项目摘要生成

## License

[MIT](LICENSE)
