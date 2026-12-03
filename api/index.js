// ============================================================
// api/index.js —— Vercel Serverless Function 入口（Express 应用）
// 功能：1) 托管静态页面 public/index.html
//       2) 提供 /api/time 接口返回服务器当前时间
// 说明：Vercel 自动把 api/ 目录下的文件识别为 Node 无服务器函数
// ============================================================
const express = require('express');
const path = require('path');

const app = express();

// 静态文件托管：public 目录（相对仓库根目录）
app.use(express.static(path.join(__dirname, '..', 'public')));

// API 接口：返回服务器当前时间（北京时间）
app.get('/api/time', (req, res) => {
  const now = new Date();
  res.json({
    time: now.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }),
    timestamp: now.getTime()
  });
});

// 根路径兜底：访问 / 时返回 index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

module.exports = app;
