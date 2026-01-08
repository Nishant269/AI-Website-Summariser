# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### Step 1: Setup Backend (2 minutes)

1. Open terminal in the `backend` folder
2. Make sure you have Node.js installed
3. Create a `.env` file with your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
4. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
5. Start the server:
   ```bash
   npm start
   ```
   You should see: `Server running on port 5001`

### Step 2: Open Frontend (30 seconds)

1. Navigate to the `frontend` folder
2. Double-click `index.html` to open it in your browser
   - OR right-click and select "Open with" → your preferred browser

### Step 3: Test It Out! (30 seconds)

1. Enter a URL in the input field (e.g., `https://en.wikipedia.org/wiki/Artificial_intelligence`)
2. Click "Summarize" or press Enter
3. Wait 2-5 seconds for the AI to generate a summary
4. Read your AI-generated summary!

## 🔑 Getting Your Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy and paste into `backend/.env`

## ✅ Verification

**Backend is running if you see:**
```
Server running on port 5001
```

**Test the backend:**
- Visit http://localhost:5001 in your browser
- You should see: "Gemini Website Summariser Backend Running"

## 🐛 Common Issues

**Port already in use?**
- The server is already running! Just open the frontend

**Can't connect to server?**
- Make sure backend is running on port 5001
- Check if you're in the correct directory

**API error?**
- Verify your GEMINI_API_KEY in `.env`
- Make sure there are no extra spaces or quotes

## 💡 Tips

- Works best with text-heavy websites (blogs, news, Wikipedia)
- Some websites may block scraping
- The summary is usually 3-4 sentences
- You can press Enter instead of clicking the button

---

Enjoy your AI Website Summariser! 🎉
