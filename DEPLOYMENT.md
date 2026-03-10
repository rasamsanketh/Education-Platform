# 🚀 Deployment Guide

## Deployment Checklist

- [ ] All bugs fixed
- [ ] Tests passing
- [ ] Environment variables configured
- [ ] MongoDB ready
- [ ] Security review done

## Pre-Deployment Steps

### 1. Security Configuration

**Update server/.env:**
```
PORT=5000
MONGO_URI=your_production_mongodb_connection_string
JWT_SECRET=generate_a_strong_random_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=production
```

**Generate Strong JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Production Build

**Build Client:**
```bash
cd server/client
npm install --production
npm run build
```

**Output:** `dist/` folder with optimized build

## Deployment Options

### Option 1: Deploy to Heroku

**Server:**
```bash
cd server
heroku create your-app-name-api
git push heroku main
heroku config:set MONGO_URI="your_mongodb_uri"
heroku config:set JWT_SECRET="your_secret"
```

**Client:**
```bash
cd server/client
npm run build
# Deploy dist/ folder to Netlify or Vercel
```

### Option 2: Deploy to AWS

**Server (EC2):**
```bash
# SSH into EC2 instance
ssh -i key.pem ec2-user@instance-ip

# Install Node.js
sudo yum install nodejs npm

# Clone repo and start
git clone your-repo
cd edtech-task-manager/server
npm install
PM2_START_OR_RESTART # Use PM2 for process management
```

**Client (S3 + CloudFront):**
```bash
cd server/client
npm run build
# Upload dist/ to S3
# Configure CloudFront
```

### Option 3: Deploy to Digital Ocean

**Server:**
```bash
# Create Droplet (Ubuntu)
ssh root@droplet-ip

# Install dependencies
apt update && apt install -y nodejs npm mongodb

# Clone and run
git clone your-repo
cd edtech-task-manager/server
npm install && npm start
```

### Option 4: Deploy with Docker

**Dockerfile for Server:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY server/package*.json ./
RUN npm install --production

COPY server/src ./src

ENV NODE_ENV=production

EXPOSE 5000

CMD ["npm", "start"]
```

**Dockerfile for Client:**
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY server/client/package*.json ./
RUN npm install
COPY server/client .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist"]
```

**Docker Compose:**
```yaml
version: '3.8'
services:
  server:
    build:
      context: .
      dockerfile: Dockerfile.server
    ports:
      - "5000:5000"
    environment:
      MONGO_URI: mongodb://mongo:27017/edtech
      JWT_SECRET: your_secret
    depends_on:
      - mongo

  client:
    build:
      context: .
      dockerfile: Dockerfile.client
    ports:
      - "3000:3000"

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## Environment Variables - Production

### Server (.env)
```
# Server
PORT=5000
NODE_ENV=production

# Database
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/edtech?retryWrites=true&w=majority

# Authentication
JWT_SECRET=<strong-random-key-generated-above>
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=https://yourdomain.com
```

### Client (.env)
```
VITE_API_URL=https://api.yourdomain.com
VITE_NODE_ENV=production
```

## Performance Optimization

### Backend
```bash
# Enable gzip compression
npm install compression

# Add to server/src/app.js:
const compression = require('compression');
app.use(compression());
```

### Frontend
```bash
# Build for production
npm run build

# Analyze bundle size
npm install -D rollup-plugin-visualizer
```

## Monitoring & Logging

### Server Monitoring
```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start src/index.js --name "edtech-api"
pm2 save
pm2 startup
```

### Client Monitoring
- Use Sentry for error tracking
- Google Analytics for user tracking
- CloudFlare for performance

### Database Monitoring
- MongoDB Atlas includes built-in monitoring
- Set up alerts for slow queries
- Monitor connection pool

## Backup Strategy

### MongoDB Backup
```bash
# Regular backups (Atlas handles automatically)
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/edtech"

# Restore
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net" dump/
```

## SSL/TLS Certificate

```bash
# Using Let's Encrypt with Nginx
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly -d yourdomain.com
```

## Health Check Endpoints

Add to server:
```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});
```

Test with:
```bash
curl https://api.yourdomain.com/health
```

## Rollback Plan

1. Keep previous version deployed
2. Use blue-green deployment
3. Have database backups ready
4. Document version numbers

## Post-Deployment Testing

- [ ] Test signup/login
- [ ] Create/edit/delete tasks
- [ ] Check all routes work
- [ ] Verify error handling
- [ ] Test with real database
- [ ] Performance test
- [ ] Security test

## Scaling Considerations

For future scaling:
- [ ] Load balancing
- [ ] Caching layer (Redis)
- [ ] CDN for static assets
- [ ] Database replication
- [ ] Microservices architecture

## Maintenance Schedule

- Weekly: Monitor logs
- Monthly: Review performance
- Quarterly: Security audit
- Annually: Scale assessment

## Support Contacts

- Database Support: MongoDB Support
- Hosting Support: Your provider
- Domain Support: Your registrar

---

**Ready to deploy? Start with your chosen option above!**
