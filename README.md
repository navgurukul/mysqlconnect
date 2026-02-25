# MySQL Connection Test App

A simple full-stack React application to test MySQL database connections.

## Features

- Test MySQL database connection
- Display database information (name, version)
- List all tables in the database
- Beautiful modern UI with gradient design
- Real-time connection status feedback

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MySQL database access

## Installation

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   npm run install-client
   ```

## Configuration

### Local Development

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your MySQL database credentials:
   ```
   DB_HOST=your-database-host.com
   DB_USER=your-database-user
   DB_PORT=your-database-port
   DB_PASSWORD=your-database-password
   DB_NAME=your-database-name
   PORT=5000
   CA_CERT=ca.pem
   ALLOWED_ORIGINS=http://localhost:3000
   ```

3. Place your `ca.pem` SSL certificate file in the project root directory.

## Running the Application

### Option 1: Run both server and client separately

1. **Start the backend server:**
   ```bash
   npm start
   ```
   The server will run on http://localhost:5000

2. **In a new terminal, start the React client:**
   ```bash
   npm run client
   ```
   The React app will open at http://localhost:3000

### Option 2: Development mode with auto-restart

1. **Start the backend with nodemon:**
   ```bash
   npm run dev
   ```

2. **In a new terminal, start the React client:**
   ```bash
   npm run client
   ```

## Usage

Once both the server and client are running:

1. Open your browser to http://localhost:3000
2. Click "Test Connection" to verify the MySQL connection
3. Click "Get Database Info" to see database name and version
4. Click "List Tables" to view all tables in the database

## API Endpoints

- `GET /api/test-connection` - Test database connection
- `GET /api/database-info` - Get database name and version
- `GET /api/tables` - List all tables in the database

## Project Structure

```
mysqlconnect/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── vercel.json        # Vercel deployment config
│   └── package.json
├── server.js              # Express backend
├── package.json           # Backend dependencies
├── render.yaml            # Render deployment config
├── ca.pem                 # MySQL SSL certificate
├── .env                   # Environment variables (local)
├── .env.example           # Environment template
└── README.md
```

## Deployment

### Deploy Backend to Render

1. **Create a new Web Service on Render:**
   - Go to [render.com](https://render.com) and sign in
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure the service:**
   - **Name:** `mysql-connection-backend` (or your preferred name)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free or your preferred plan

3. **Add Environment Variables** in the Render dashboard:
   ```
   DB_HOST=your-database-host.com
   DB_USER=your-database-user
   DB_PORT=your-database-port
   DB_PASSWORD=your-database-password
   DB_NAME=your-database-name
   CA_CERT=ca.pem
   NODE_ENV=production
   ALLOWED_ORIGINS=https://your-app.vercel.app
   ```
   
   ⚠️ **Important:** Update `ALLOWED_ORIGINS` with your actual Vercel URL after frontend deployment.

4. **Deploy:** Render will automatically deploy your backend. Copy the backend URL (e.g., `https://your-app.onrender.com`)

5. **Test the backend:** Visit `https://your-app.onrender.com/health` to verify it's running.

### Deploy Frontend to Vercel

1. **Create a new project on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New" → "Project"
   - Import your GitHub repository

2. **Configure the project:**
   - **Framework Preset:** Create React App
   - **Root Directory:** `client`
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `build` (default)
   - **Install Command:** `npm install` (default)

3. **Add Environment Variable:**
   - Go to Project Settings → Environment Variables
   - Add: `REACT_APP_API_URL` = `https://your-app.onrender.com` (your Render backend URL)

4. **Deploy:** Click "Deploy" and wait for the build to complete.

5. **Update Backend CORS:**
   - Copy your Vercel app URL (e.g., `https://your-app.vercel.app`)
   - Go back to Render dashboard
   - Update the `ALLOWED_ORIGINS` environment variable to include your Vercel URL
   - Example: `https://your-app.vercel.app,https://custom-domain.com`
   - Render will automatically redeploy

6. **Test the full application:** Visit your Vercel URL and test all three buttons.

### Post-Deployment Checklist

- [ ] Backend health check responds at `/health`
- [ ] Backend API endpoints work directly
- [ ] Frontend loads successfully
- [ ] CORS is configured correctly (no CORS errors in browser console)
- [ ] All three buttons work (Test Connection, Get Database Info, List Tables)
- [ ] MySQL connection is successful
- [ ] SSL certificate is working properly

### Custom Domains (Optional)

**Render:**
- Go to your service → Settings → Custom Domain
- Add your domain and configure DNS

**Vercel:**
- Go to Project Settings → Domains
- Add your domain and configure DNS

Don't forget to update `ALLOWED_ORIGINS` on Render with any custom domains!

## Technologies Used

- **Frontend:** React 18
- **Backend:** Node.js, Express
- **Database:** MySQL (with mysql2 driver)
- **Styling:** CSS3 with gradients and animations

## Troubleshooting

### Local Development Issues

If you encounter connection issues:

1. Verify the database credentials in `.env`
2. Ensure the MySQL server is accessible
3. Check if SSL/TLS is properly configured
4. Verify network/firewall settings allow the connection
5. Ensure `ca.pem` file exists in the project root

### Deployment Issues

**CORS Errors:**
- Verify `ALLOWED_ORIGINS` includes your Vercel URL on Render
- Check browser console for specific CORS error messages
- Ensure no trailing slashes in URLs

**Backend Connection Fails:**
- Check Render logs for connection errors
- Verify all environment variables are set correctly
- Ensure `ca.pem` is committed to repository
- Check if MySQL database allows connections from Render's IP

**Frontend Not Connecting:**
- Verify `REACT_APP_API_URL` is set in Vercel
- Check that backend URL is correct (with https://)
- Test backend endpoints directly in browser
- Check for any build errors in Vercel logs

**SSL Certificate Issues:**
- Ensure `ca.pem` file exists in repository
- Check Render logs for certificate-related errors
- Verify `CA_CERT` environment variable is set to `ca.pem`

## License

ISC
