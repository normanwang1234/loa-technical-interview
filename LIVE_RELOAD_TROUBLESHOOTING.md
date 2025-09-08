# Live Reloading Troubleshooting Guide

## 🚀 Quick Start (If Live Reloading Works)

```bash
docker-compose up app frontend
```

## 🔧 If Live Reloading Doesn't Work

### Step 1: Rebuild with New Configuration

```bash
# Stop containers
docker-compose down

# Rebuild with updated config
docker-compose build --no-cache

# Start containers
docker-compose up app frontend
```

### Step 2: Check if Nodemon is Running

```bash
# View backend logs
docker-compose logs -f app
```

You should see:

```
[nodemon] 3.0.1
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): src tests
[nodemon] starting `node src/index.js`
```

### Step 3: Test File Changes

1. Edit `src/index.js`
2. Save the file
3. Watch the logs for restart messages

### Step 4: Manual Restart (Fallback)

If automatic restart doesn't work:

```bash
# Option A: Restart container
docker-compose restart app

# Option B: Manual restart inside container
docker-compose exec app bash
# Inside container, type: rs
```

## 🐛 Common Issues & Solutions

### Issue: "No restart messages in logs"

**Solution**: Use manual restart workflow

```bash
# After making changes:
docker-compose restart app
```

### Issue: "Container won't start"

**Solution**: Check Docker resources

```bash
# Check if containers are running
docker ps

# View all logs
docker-compose logs
```

### Issue: "Files not updating"

**Solution**: Verify volume mounts

```bash
# Check if files are mounted
docker-compose exec app ls -la /app/src/
```

## 📋 Development Workflow

### If Live Reloading Works:

1. Edit files
2. Save
3. See automatic restart
4. Test endpoints

### If Live Reloading Doesn't Work:

1. Edit files
2. Save
3. Run: `docker-compose restart app`
4. Test endpoints

## 🧪 Testing Endpoints

```bash
# Health check
curl http://localhost:3001/health

# Your businesses endpoint
curl http://localhost:3001/businesses

# API status
curl http://localhost:3001/api/status
```

## 💡 Tips

- **Save files properly** - Make sure your editor actually saves files
- **Check logs** - Always check `docker-compose logs -f app` for errors
- **Use manual restart** - If in doubt, restart the container
- **Test frequently** - Test endpoints after each change

## 🆘 Emergency Commands

```bash
# Full reset
docker-compose down -v
docker-compose build --no-cache
docker-compose up app frontend

# Quick restart
docker-compose restart app

# Check status
docker ps
docker-compose logs app
```
