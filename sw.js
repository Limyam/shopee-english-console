/**
 * Shopee English Console — Service Worker
 * 缓存所有静态资源，支持离线使用
 */

const CACHE_NAME = 'shopee-english-v1';

// 安装时预缓存核心资源
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './data/phrases.js',
  './data/dictionary.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS);
    })
  );
  // 跳过等待，立即激活
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // 清理旧缓存
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names
          .filter((n) => n !== CACHE_NAME)
          .map((n) => caches.delete(n))
      );
    })
  );
  // 控制所有已经打开的页面
  self.clients.claim();
});

// 缓存优先策略：先走缓存，缓存没有再请求网络
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        // 只缓存成功的请求
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, clone);
        });

        return response;
      });
    }).catch(() => {
      // 网络离线 + 没有缓存 → 返回离线提示
      if (event.request.mode === 'navigate') {
        return caches.match('./');
      }
    })
  );
});
