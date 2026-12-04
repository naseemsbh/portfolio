'use strict';

const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { portfolioData } = require('./data/portfolio');

const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const RESUME_FALLBACK_PATH = path.join(ROOT_DIR, 'Naseem_DevOps.pdf');
const APP_VERSION = process.env.APP_VERSION || '1.0.0';
const APP_ENV = process.env.NODE_ENV || 'production';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-XSS-Protection': '0',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function sendText(res, statusCode, contentType, body) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': contentType,
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function resolveStaticPath(requestPath) {
  const cleanPath = requestPath === '/' ? '/index.html' : requestPath;
  const decoded = decodeURIComponent(cleanPath);
  const normalized = path.normalize(decoded).replace(/^(\.\.[/\\])+/, '');
  const candidate = path.resolve(PUBLIC_DIR, `.${path.sep}${normalized}`);

  if (!candidate.startsWith(PUBLIC_DIR)) {
    return null;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }

  if (decoded === '/Naseem_DevOps.pdf' && fs.existsSync(RESUME_FALLBACK_PATH)) {
    return RESUME_FALLBACK_PATH;
  }

  return null;
}

function createAppServer() {
  const startedAt = Date.now();
  const metrics = {
    totalRequests: 0,
    routes: new Map(),
  };

  function recordRequest(routeKey) {
    metrics.totalRequests += 1;
    metrics.routes.set(routeKey, (metrics.routes.get(routeKey) || 0) + 1);
  }

  const server = http.createServer((req, res) => {
    const method = (req.method || 'GET').toUpperCase();
    const parsedUrl = new URL(req.url || '/', 'http://localhost');
    const pathname = parsedUrl.pathname;

    if (method !== 'GET' && method !== 'HEAD') {
      recordRequest('method_not_allowed');
      sendJson(res, 405, { error: 'Method Not Allowed' });
      return;
    }

    if (pathname === '/health' || pathname === '/healthz') {
      recordRequest('/health');
      sendJson(res, 200, {
        status: 'healthy',
        service: 'naseem-devops-portfolio',
        version: APP_VERSION,
        environment: APP_ENV,
        hostname: os.hostname(),
        uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
        timestamp: new Date().toISOString(),
      });
      return;
    }

    if (pathname === '/ready' || pathname === '/readyz') {
      const indexExists = fs.existsSync(path.join(PUBLIC_DIR, 'index.html'));
      recordRequest('/ready');
      if (!indexExists) {
        sendJson(res, 503, { status: 'not_ready', reason: 'Missing static bundle' });
        return;
      }
      sendJson(res, 200, {
        status: 'ready',
        checks: {
          staticBundle: true,
          portfolioData: Boolean(portfolioData.profile && portfolioData.featuredProject),
        },
      });
      return;
    }

    if (pathname === '/metrics') {
      recordRequest('/metrics');
      const uptimeSeconds = ((Date.now() - startedAt) / 1000).toFixed(3);
      const memory = process.memoryUsage();
      const lines = [
        '# HELP portfolio_app_info Static metadata about the running portfolio application.',
        '# TYPE portfolio_app_info gauge',
        `portfolio_app_info{version="${APP_VERSION}",env="${APP_ENV}"} 1`,
        '# HELP portfolio_process_uptime_seconds Process uptime in seconds.',
        '# TYPE portfolio_process_uptime_seconds gauge',
        `portfolio_process_uptime_seconds ${uptimeSeconds}`,
        '# HELP portfolio_process_resident_memory_bytes Resident memory size in bytes.',
        '# TYPE portfolio_process_resident_memory_bytes gauge',
        `portfolio_process_resident_memory_bytes ${memory.rss}`,
        '# HELP portfolio_http_requests_total Total HTTP requests handled by route.',
        '# TYPE portfolio_http_requests_total counter',
      ];
      for (const [route, count] of metrics.routes.entries()) {
        lines.push(`portfolio_http_requests_total{route="${route}"} ${count}`);
      }
      lines.push(`portfolio_http_requests_all_total ${metrics.totalRequests}`);
      sendText(res, 200, 'text/plain; version=0.0.4; charset=utf-8', `${lines.join('\n')}\n`);
      return;
    }

    if (pathname === '/api/portfolio') {
      recordRequest('/api/portfolio');
      sendJson(res, 200, {
        ...portfolioData,
        runtime: {
          version: APP_VERSION,
          environment: APP_ENV,
          hostname: os.hostname(),
          uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
          requestsServed: metrics.totalRequests,
        },
      });
      return;
    }

    try {
      const filePath = resolveStaticPath(pathname);
      if (!filePath) {
        recordRequest('not_found');
        sendJson(res, 404, { error: 'Not Found', path: pathname });
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const data = fs.readFileSync(filePath);
      recordRequest(pathname === '/' ? '/' : 'static');

      const isMutableAsset = ext === '.html' || ext === '.css' || ext === '.js';
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': contentType,
        'Content-Length': data.length,
        'Cache-Control': isMutableAsset ? 'no-cache' : 'public, max-age=3600',
      });
      if (method === 'HEAD') {
        res.end();
      } else {
        res.end(data);
      }
    } catch (err) {
      recordRequest('error');
      sendJson(res, 500, { error: 'Internal Server Error' });
    }
  });

  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || '0.0.0.0';
  const server = createAppServer();

  server.listen(port, host, () => {
    console.log(
      `[portfolio] listening on http://${host}:${port} (env=${APP_ENV}, version=${APP_VERSION})`
    );
  });

  const shutdown = (signal) => {
    console.log(`[portfolio] received ${signal}, shutting down gracefully...`);
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5000).unref();
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

module.exports = { createAppServer };
