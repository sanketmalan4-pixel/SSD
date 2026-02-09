# Deployment Guide for LogiSir

This guide will help you deploy your logistics website to the internet so anyone can access it.
We will use **Render** (free/easy hosting) for the website and **MongoDB Atlas** (free cloud database) for the data.

## Prerequisites

- A GitHub account.
- A functional email address.

---

## Step 1: Set up the Cloud Database (MongoDB Atlas)

Since your local website uses a local database, we need a cloud one for the live site.

1.  **Register/Login**: Go to [MongoDB Atlas](https://w ww.mongodb.com/cloud/atlas/register) and sign up (free).
2.  **Create a Cluster**:
    - Select **HashiCorp** or **AWS** (Free Tier).
    - Choose a region (e.g., Mumbai or Singapore).
    - Click **Create Deployment**.
3.  **Create a Database User**:
    - Create a username (e.g., `admin`) and a secure password. **Save this password!**
    - Click **Create Database User**.
4.  **Network Access**:
    - Go to **Network Access** in the sidebar.
    - Click **Add IP Address**.
    - Select **Allow Access from Anywhere** (`0.0.0.0/0`).
    - Click **Confirm**.
5.  **Get Connection String**:
    - Go back to **Database** (sidebar).
    - Click **Connect**.
    - Select **Drivers**.
    - Copy the connection string. It looks like:
      `mongodb+srv://admin:<db_password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`
    - **Replace `<db_password>`** with the password you created in step 3.

---

## Step 2: Upload Code to GitHub

(Skip if already uploaded)

1.  Open your project folder in VS Code.
2.  Open the Terminal (`Ctrl + ~`).
3.  Run these commands:
    ```bash
    git add .
    git commit -m "Prepared for deployment"
    git push origin main
    ```
    _Note: If you haven't linked GitHub yet, ask me for help._

---

## Step 3: Deploy to Render

1.  **Sign Up**: Go to [dashboard.render.com](https://dashboard.render.com/register) and sign up with GitHub.
2.  **New Web Service**:
    - Click **New +** -> **Web Service**.
    - Select **Build and deploy from a Git repository**.
    - Connect your `L-ship-main` repository.
3.  **Configure Settings**:
    - **Name**: `logisir-app` (or similar).
    - **Region**: Singapore (or closest to you).
    - **Branch**: `main`.
    - **Root Directory**: Leave empty (defaults to root).
    - **Runtime**: **Node**.
    - **Build Command**: `npm install`.
    - **Start Command**: `npm start`.
4.  **Environment Variables**:
    - Scroll down to **Environment Variables**.
    - Click **Add Environment Variable**.
    - Add the following:
      - **Key**: `MONGODB_URI`
      - **Value**: (Paste the connection string from Step 1)
      - **Key**: `JWT_SECRET`
      - **Value**: (Enter a random secret text, e.g., `mySuperSecretKey123`)
      - **Key**: `PORT`
      - **Value**: `5000`
5.  **Deploy**:
    - Click **Create Web Service**.
    - Wait for the deployment to finish. It will take a few minutes.
    - Once done, you will see a URL (e.g., `https://logisir-app.onrender.com`).
    - Click it to view your live website!

---

## Troubleshooting

- **"Application Error"**: Check the **Logs** tab in Render. It often says "MongoParseError" if the password or connection string is wrong.
- **Whitelisting**: Ensure you did "Allow Access from Anywhere" in MongoDB Atlas.

**Done! Your website is now live.**
