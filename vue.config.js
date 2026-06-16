module.exports = {
  // GitHub Pages 部署 - 仓库名: web2
  publicPath: process.env.NODE_ENV === 'production' ? '/web2/' : '/',
  outputDir: 'dist',
  assetsDir: 'static',
}
