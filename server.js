// ============================================================
// server.js —— 本地运行入口（node server.js）
// 线上 Vercel 使用 api/index.js 作为无服务器函数入口
// ============================================================
const handler = require('./api/index.js');
const http = require('http');

const PORT = process.env.PORT || 3000;

http.createServer(handler).listen(PORT, () => {
  console.log(`✅ Hello World 服务器已启动：http://localhost:${PORT}`);
});
