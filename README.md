# DongChu Cloudflare Pages 版本

这个文件夹是一套纯静态官网，可以直接用 GitHub + Cloudflare Pages 部署。

## 文件说明

- `index.html`：首页
- `products.html`：产品选择页
- `use-cases.html`：按使用场景选择产品的页面
- `safety.html`：安全说明页
- `support.html`：保修、售后、联系、批发咨询统一页面
- `warranty.html`、`contact.html`：旧链接保留，会自动跳到 `support.html`
- `404.html`：找不到页面时显示
- `styles.css`：全站样式
- `assets/`：图片素材
- `_headers`：Cloudflare Pages 用的安全头和图片缓存设置
- `robots.txt`、`sitemap.xml`：给搜索引擎看的基础文件

## Cloudflare Pages 部署设置

如果你把整个大文件夹上传到 GitHub，并且站点在 `dongchu-cloudflare-pages` 这个子文件夹里：

- Framework preset：`None`
- Build command：留空
- Build output directory：`dongchu-cloudflare-pages`

如果你只把 `dongchu-cloudflare-pages` 里面的文件作为一个新 GitHub 仓库上传：

- Framework preset：`None`
- Build command：留空
- Build output directory：`/`

## 上线前建议确认

- Amazon 链接是否要换成 Amazon Attribution 跟踪链接
- `sitemap.xml` 里的域名是否就是最终域名
- 邮箱 `DongChuContact@Gmail.com` 是否继续使用
- 产品认证、ASTM、Class、测试报告等安全声明是否和最终文件一致
