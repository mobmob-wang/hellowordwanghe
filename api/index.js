// ============================================================
// api/index.js —— Vercel Serverless Function 入口（零依赖）
// 路由：
//   GET /        -> 返回 public/index.html
//   GET /api/time-> 返回服务器当前时间 JSON
// ============================================================
const http = require('http');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

function renderTime() {
  const now = new Date();
  return {
    time: now.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }),
    timestamp: now.getTime()
  };
}

function handler(req, res) {
  const url = (req.url || '/').split('?')[0];

  if (url === '/api/time') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(renderTime()));
    return;
  }

  // 其余路径一律返回首页
  const htmlPath = path.join(PUBLIC_DIR, 'index.html');
  fs.readFile(htmlPath, 'utf-8', (err, html) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('页面读取失败：' + err.message);
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
}

// 兼容两种调用方式：Vercel 直接调用导出的默认函数；本地可直接 node 启动
module.exports = handler;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  http.createServer(handler).listen(PORT, () => {
    console.log(`✅ Hello World 服务器已启动：http://localhost:${PORT}`);
  });
}
