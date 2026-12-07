// 城池战争入口伪装页 Service Worker
// 仅为满足 PWA 安装条件，不做任何缓存——游戏内容全部来自 iframe 内的 HF Space
self.addEventListener('install', (e) => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
    // 直接放行，不缓存（伪装页本体很小，iframe 内容跨域不在管辖范围）
});
