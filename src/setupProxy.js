const { createProxyMiddleware } = require('http-proxy-middleware');

// `npm start` forwards /api to the server started with `npm run server`
module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      // The /api prefix is stripped from the request, so it belongs here
      target: `http://localhost:${process.env.API_PORT || 5001}/api`,
      changeOrigin: true,
    })
  );
};
