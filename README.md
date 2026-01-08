# 🤖 AI Website Summariser

A modern web application that uses AI to automatically generate concise summaries of any public website. Simply enter a URL and get an instant AI-powered summary!

## ✨ Features

- **URL Input**: Simple input field to enter any public website URL
- **Web Scraping**: Automatically fetches and extracts visible text from webpages
- **AI Summarization**: Uses Google Gemini AI to generate intelligent summaries
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Loading Indicator**: Visual feedback while processing
- **Error Handling**: Graceful error messages for invalid URLs or failed requests

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **Cheerio** for web scraping
- **Axios** for HTTP requests
- **Google Gemini AI** for text summarization
- **CORS** enabled for frontend communication

### Frontend
- **HTML5** for structure
- **CSS3** with modern animations and gradient backgrounds
- **Vanilla JavaScript** for interactivity

## 📋 Prerequisites

- Node.js (v14 or higher)
- Google Gemini API key

## 🚀 Setup Instructions

### 1. Clone the Repository
```bash
cd AI-Website-Summariser
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the `backend` folder:
```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
```

**To get a Gemini API key:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

### 4. Start the Backend Server
```bash
npm start
```

The server will run on `http://localhost:5001`

### 5. Open the Frontend
Open `frontend/index.html` in your web browser, or use a local server:

**Option A: Direct File**
- Simply double-click `frontend/index.html`

**Option B: Using Live Server (VS Code)**
- Install "Live Server" extension
- Right-click `frontend/index.html` → "Open with Live Server"

**Option C: Using Python**
```bash
cd frontend
python -m http.server 8000
```
Then visit `http://localhost:8000`

## 📖 How to Use

1. **Enter URL**: Type or paste any public website URL into the input field
   - Example: `https://en.wikipedia.org/wiki/Artificial_intelligence`

2. **Click Summarize**: Press the "Summarize" button or hit Enter

3. **View Summary**: Wait for the AI to analyze the page (usually 2-5 seconds)

4. **Read Results**: The summary will appear below with the website name and AI-generated summary

## 🎨 Features Showcase

### Modern UI Design
- Gradient background (purple theme)
- Smooth animations and transitions
- Responsive design for all screen sizes
- Loading spinner with status text

### Smart Error Handling
- URL validation
- Server connection checks
- Graceful error messages

### User Experience
- Enter key support for quick submission
- Disabled button state during processing
- Clear visual feedback for all states

## 📁 Project Structure

```
AI-Website-Summariser/
├── backend/
│   ├── server.js          # Express server with AI integration
│   ├── package.json       # Node.js dependencies
│   ├── .env              # Environment variables (create this)
│   └── .env.example      # Example environment file
├── frontend/
│   ├── index.html        # Main HTML structure
│   ├── script.js         # JavaScript logic
│   └── style.css         # Styling and animations
└── README.md            # This file
```

## 🔧 API Endpoints

### `GET /`
- **Description**: Test endpoint to verify server is running
- **Response**: "Gemini Website Summariser Backend Running"

### `POST /summarize`
- **Description**: Summarizes a website
- **Request Body**: 
  ```json
  {
    "url": "https://example.com"
  }
  ```
- **Response**: 
  ```json
  {
    "summary": "AI-generated summary text..."
  }
  ```

## ⚙️ Configuration

### Change Server Port
Edit `backend/server.js`:
```javascript
const PORT = 5001; // Change to your preferred port
```

### Adjust Summary Length
Edit `backend/server.js`:
```javascript
const prompt = `Summarize the following webpage content in 3-4 simple sentences:\n\n${text}`;
// Change "3-4 simple sentences" to your preference
```

### Change Text Extraction Limit
Edit `backend/server.js`:
```javascript
if (text.length < 4000) // Change 4000 to extract more/less text
```

## 🐛 Troubleshooting

### "Failed to connect to server"
- Make sure the backend server is running on port 5001
- Check console for any error messages

### "No text found on page"
- The webpage might not have `<p>` tags with content
- Some websites block scraping
- Try a different URL

### "API Error"
- Verify your Gemini API key is correct in `.env`
- Check if you have API quota remaining
- Ensure your API key has the correct permissions

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📧 Support

If you encounter any issues or have questions, please create an issue in the repository.

---

**Made with ❤️ using Google Gemini AI**
