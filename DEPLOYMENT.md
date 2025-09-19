# Deployment Guide

This guide covers deploying the Sweet Shop Management System to various platforms.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Git repository

## Environment Setup

### Backend Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL="postgresql://username:password@host:port/database"
JWT_SECRET="your-super-secret-jwt-key-minimum-32-characters"
PORT=3000
NODE_ENV=production
```

### Frontend Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=https://your-backend-domain.com/api
```

## Local Development

### Backend
```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
npm run seed
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run build
npm run preview
```

## Production Deployment

### Option 1: Heroku

#### Backend Deployment
1. Create a new Heroku app
2. Add PostgreSQL addon: `heroku addons:create heroku-postgresql:mini`
3. Set environment variables:
   ```bash
   heroku config:set JWT_SECRET="your-secret-key"
   heroku config:set NODE_ENV=production
   ```
4. Deploy:
   ```bash
   git subtree push --prefix backend heroku main
   ```

#### Frontend Deployment (Netlify/Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to Netlify or Vercel
3. Set environment variable: `VITE_API_BASE_URL=https://your-heroku-app.herokuapp.com/api`

### Option 2: AWS

#### Backend (AWS Elastic Beanstalk)
1. Install EB CLI
2. Initialize: `eb init`
3. Create environment: `eb create production`
4. Set environment variables in EB console
5. Deploy: `eb deploy`

#### Frontend (AWS S3 + CloudFront)
1. Build: `npm run build`
2. Upload `dist` folder to S3 bucket
3. Configure CloudFront distribution
4. Set custom domain (optional)

### Option 3: DigitalOcean

#### Backend (App Platform)
1. Connect GitHub repository
2. Configure build and run commands
3. Set environment variables
4. Deploy

#### Frontend (Static Site)
1. Build: `npm run build`
2. Deploy `dist` folder to DigitalOcean Spaces or App Platform

## Database Migration

For production deployments:

```bash
# Run migrations
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate

# Seed database (optional)
npm run seed
```

## Health Checks

The backend includes a health check endpoint:
- `GET /health` - Returns server status

## Monitoring

Consider adding:
- Application monitoring (New Relic, DataDog)
- Error tracking (Sentry)
- Uptime monitoring (Pingdom, UptimeRobot)

## Security Considerations

1. Use strong JWT secrets (minimum 32 characters)
2. Enable HTTPS in production
3. Set up CORS properly
4. Use environment variables for sensitive data
5. Regular security updates
6. Database connection pooling
7. Rate limiting (consider adding express-rate-limit)

## Performance Optimization

1. Enable gzip compression
2. Use CDN for static assets
3. Database indexing
4. Caching strategies
5. Image optimization
6. Bundle size optimization

## Backup Strategy

1. Regular database backups
2. Code repository backups
3. Environment configuration backups
4. Disaster recovery plan