# Deployment Guide

This guide covers deploying the portfolio to various platforms.

## Pre-Deployment Checklist

- [ ] Update personal information in components
- [ ] Add real projects and links
- [ ] Update social media links
- [ ] Test all links and forms work correctly
- [ ] Verify build completes without errors: `npm run build`
- [ ] Test responsive design on mobile, tablet, desktop
- [ ] Check Lighthouse scores (target: 90+)
- [ ] Update favicon and metadata in `index.html`
- [ ] Remove console logs and debug code
- [ ] Test in production build: `npm run preview`

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Production Build Size

Target metrics:
- Bundle size: <200KB gzipped
- HTML: <2KB
- CSS: <10KB gzipped
- JavaScript: <100KB gzipped

## Vercel (Recommended)

Vercel is the official recommended platform for Vite projects.

### Setup

1. Push your repository to GitHub/GitLab
2. Sign up at [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Framework: Vite
6. Root Directory: ./
7. Deploy

### Configuration (Optional)

Create `vercel.json` in project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "env": {
    "NODE_ENV": "production"
  }
}
```

### Environment Variables

If your portfolio needs environment variables:
1. Go to Project Settings → Environment Variables
2. Add variables (e.g., API keys)
3. Redeploy project

### Preview URLs

- Production: `https://your-portfolio.vercel.app`
- Preview: `https://your-portfolio-[branch].vercel.app`
- Pull Requests: Automatic preview deployments

## Netlify

### Setup

1. Push to GitHub/GitLab
2. Sign up at [netlify.com](https://app.netlify.com)
3. Click "New site from Git"
4. Select repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy

### netlify.toml

Create `netlify.toml` in project root:

```toml
[build]
command = "npm run build"
publish = "dist"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

### Deploy Using CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## GitHub Pages

### Setup

1. Push to GitHub
2. Go to Repository Settings → Pages
3. Source: Deploy from branch
4. Branch: main, folder: /(root)
5. Enforce HTTPS

### Configure for Subdirectory

If deploying to `username.github.io/portfolio`:

Update `vite.config.js`:
```js
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
})
```

Build and deploy:
```bash
npm run build
git add dist
git commit -m "Deploy"
git push
```

## AWS Amplify

### Setup

1. Push to GitHub
2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
3. Connect repository
4. Build settings:
   - Build command: `npm run build`
   - Base directory: `dist`
5. Deploy

## Traditional Static Hosting

### Build First

```bash
npm run build
```

### Upload `dist/` Folder

For any static hosting:
- cPanel/Cpanel
- FTP
- File Manager
- Cloud Storage

### Configure Server

If using a subdirectory, update routing to serve `index.html` for client-side routing.

### Example nginx Configuration

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    root /var/www/portfolio;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Docker Deployment

### Dockerfile

```dockerfile
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and Run

```bash
docker build -t portfolio:latest .
docker run -p 80:80 portfolio:latest
```

## Custom Domain

### For Vercel

1. Go to Project Settings → Domains
2. Add custom domain
3. Update DNS records as shown
4. Automatic SSL certificate

### For Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS records
4. Automatic SSL with Let's Encrypt

### For GitHub Pages

1. Add `CNAME` file to `dist/` with domain
2. Update DNS records to GitHub Pages IPs
3. Enable HTTPS in repository settings

## SSL/TLS Certificate

Most platforms provide free SSL:
- ✅ Vercel - Automatic
- ✅ Netlify - Automatic (Let's Encrypt)
- ✅ GitHub Pages - Automatic
- ⚠️ Traditional Hosting - Use Let's Encrypt (free)

For traditional hosting with Let's Encrypt:
```bash
sudo certbot certonly --webroot -w /var/www/portfolio -d yourdomain.com
```

## Monitoring & Analytics

### Add Google Analytics

Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Performance Monitoring

Use:
- [Vercel Analytics](https://vercel.com/docs/concepts/analytics)
- [Netlify Analytics](https://www.netlify.com/products/analytics/)
- [Google Search Console](https://search.google.com/search-console)
- [PageSpeed Insights](https://pagespeed.web.dev)

## Continuous Deployment

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - run: npm install
      - run: npm run build
      - run: npm run lint
```

## Troubleshooting

### 404 Errors on Refresh

Make sure server redirects all routes to `index.html` (SPA routing).

### Slow Initial Load

- Run Lighthouse audit
- Check bundle size with `npm run build`
- Consider code splitting if needed

### Build Fails on Platform

- Clear cache and rebuild
- Check Node version (16+ required, 20+ recommended)
- Verify all dependencies are in `package.json`

## Maintenance

### Regular Updates

```bash
npm update
npm audit fix
npm run build
```

### Monitoring

- Check platform dashboard regularly
- Monitor site performance metrics
- Review user feedback
- Test on different devices

## Rollback

### Vercel
- Deployments tab → Select previous version → Redeploy

### Netlify
- Deploys → Select previous → Publish Deploy

### Manual
- Keep backup of previous `dist/` folder
- Rollback via platform dashboard
- Or re-push previous version to Git

---

For more information:
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
