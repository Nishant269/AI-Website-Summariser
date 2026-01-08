# 🔧 OpenAI Setup Guide

## ⚠️ Important: API Key Required

Your app has been updated to use **OpenAI GPT-3.5-turbo** instead of Google Gemini.

## 🔑 Get Your OpenAI API Key

1. **Visit**: https://platform.openai.com/api-keys
2. **Sign up/Login** with your account
3. **Create API Key**: Click "Create new secret key"
4. **Copy the key** (you won't be able to see it again!)

## 📝 Add API Key to Your App

1. Open the file: `backend/.env`
2. Find the line that says: `OPENAI_API_KEY=your_openai_api_key_here`
3. Replace `your_openai_api_key_here` with your actual API key
4. Save the file

**Example:**
```
OPENAI_API_KEY=sk-proj-abc123xyz456...
```

## 🔄 Restart the Server

After adding your API key:

1. Stop the current server (if running)
2. Run: `npm start` in the `backend` folder

## ✅ Test the App

1. Open `frontend/index.html` in your browser
2. Enter a URL (e.g., `https://en.wikipedia.org/wiki/Artificial_intelligence`)
3. Click "Summarize"
4. Wait 2-5 seconds for the AI summary!

## 💰 Pricing Note

OpenAI charges per API call:
- GPT-3.5-turbo is very affordable (~$0.002 per 1000 tokens)
- You'll get free credits when you sign up
- Monitor usage at: https://platform.openai.com/usage

## 🐛 Troubleshooting

### "Failed to summarize website"
- Check if your API key is correct in `.env`
- Make sure you have API credits available
- Check the backend terminal for detailed error messages

### "Failed to connect to server"
- Make sure the backend is running on port 5001
- Run `npm start` in the backend folder

## 🎯 Why OpenAI?

The Google Gemini API models were having compatibility issues. OpenAI provides:
- ✅ More reliable API
- ✅ Better documentation
- ✅ Consistent model names
- ✅ Great summarization quality

---

**Need help?** Check the backend terminal logs for detailed error messages!
