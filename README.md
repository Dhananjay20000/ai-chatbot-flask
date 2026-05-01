# 🤖 AI Chatbot - Full-Stack Project

A beginner-friendly full-stack AI chatbot with Python Flask backend and HTML/CSS/JavaScript frontend.

![AI Chatbot](https://img.shields.io/badge/Version-1.0.0-blue)
![Python](https://img.shields.io/badge/Python-3.8+-green)
![Flask](https://img.shields.io/badge/Flask-2.0+-orange)

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Troubleshooting](#-troubleshooting)
- [Future Enhancements](#-future-enhancements)
- [License](#-license)

---

## 📖 Project Overview

This is a beginner-friendly full-stack AI chatbot project that demonstrates:
- REST API communication between frontend and backend
- Simple NLP-based response system
- Clean and responsive chat UI
- Error handling and retry logic

Perfect for learning web development basics!

---

## ✨ Features

### Frontend
- 📱 **Responsive Chat Interface** - Works on desktop and mobile
- 💬 **Real-time Messaging** - Send and receive messages instantly
- ⌨️ **Keyboard Support** - Press Enter to send messages
- 📊 **Connection Status** - Shows API connection state
- 🔄 **Retry Logic** - Automatic retry on connection failure
- ⚡ **Typing Indicator** - Visual feedback while waiting for response

### Backend
- 🔌 **REST API** - Clean API endpoints
- 🧠 **Basic NLP** - Pattern-based response matching
- ✅ **Error Handling** - Proper error responses
- 🏥 **Health Check** - API health monitoring
- 🔒 **CORS Enabled** - Cross-origin requests supported

---

## 🛠 Tech Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling (Flexbox, CSS Variables)
- **JavaScript** - Vanilla JS (ES6+)

### Backend
- **Python 3.8+** - Programming language
- **Flask** - Web framework
- **Flask-CORS** - Cross-origin resource sharing

---

## 📁 Project Structure

```
AI-Chatbot/
├── backend/
│   ├── app.py              # Main Flask application
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── index.html         # Chat interface
│   ├── styles.css         # Styling
│   └── script.js          # Frontend logic
├── README.md              # This file
└── LICENSE                # License file
```

---

## 🚀 Setup Instructions

### Prerequisites

1. **Python 3.8 or higher**
   - Download from: https://www.python.org/downloads/
   - Verify: `python --version`

2. **Web Browser**
   - Chrome, Firefox, Safari, or Edge (latest version)

### Step 1: Clone or Download

```bash
# If using git
git clone <repository-url>
cd AI-Chatbot

# Or download and extract the ZIP file
```

### Step 2: Set Up Virtual Environment (Recommended)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
# Make sure you're in the backend directory
cd backend

# Install required packages
pip install -r requirements.txt
```

### Step 4: Verify Installation

```bash
# Check Flask is installed
python -c "import flask; print(flask.__version__)"
```

---

## 🎯 Running the Application

### Step 1: Start the Backend Server

```bash
# Navigate to backend directory
cd backend

# Run the Flask app
python app.py
```

You should see:
```
==================================================
🤖 AI Chatbot Backend Starting...
==================================================
API available at: http://localhost:5000
Chat endpoint: POST /api/chat
Health check: GET /api/health
==================================================
```

### Step 2: Open the Frontend

1. Open your web browser
2. Navigate to the frontend folder
3. Click on `index.html`

Or using a simple HTTP server:

```bash
# Navigate to frontend directory
cd frontend

# Start a simple HTTP server
# On Windows:
python -m http.server 8000

# On Mac/Linux:
python3 -m http.server 8000
```

Then open: http://localhost:8000

### Step 3: Test the Chatbot

1. You should see the chat interface
2. Type a message and press Enter or click Send
3. Try these messages:
   - "Hello"
   - "What's your name?"
   - "Tell me a joke"
   - "Help"
   - "Bye"

---

## � API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Chat Endpoint
**POST** `/api/chat`

Send a message and get a response.

**Request:**
```json
{
  "message": "Hello"
}
```

**Response:**
```json
{
  "success": true,
  "user_message": "Hello",
  "bot_response": "Hello! How can I help you today?"
}
```

**Error Response:**
```json
{
  "error": "Missing 'message' field in request"
}
```

#### 2. Health Check
**GET** `/api/health`

Check if the API is running.

**Response:**
```json
{
  "status": "healthy",
  "service": "AI Chatbot API",
  "version": "1.0.0"
}
```

#### 3. Root Endpoint
**GET** `/`

Get basic API information.

**Response:**
```json
{
  "message": "Welcome to AI Chatbot API",
  "endpoints": {
    "chat": "/api/chat (POST)",
    "health": "/api/health (GET)"
  }
}
```

---

## 📸 Screenshots

### Chat Interface
```
┌─────────────────────────────────┐
│  🤖  AI Bot              Online  │
├─────────────────────────────────┤
│                                 │
│   ┌─────────────────────────┐   │
│   │ Hello! 👋 I'm your AI  │   │
│   │ chatbot assistant.     │   │
│   │ How can I help you?   │   │
│   └─────────────────────────┘   │
│                     10:30 AM    │
│                                 │
│              ┌───────────────┐   │
│              │ Hi! How are  │   │
│              │ you?        │   │
│              └───────────────┘   │
│                           10:31 │
│                                 │
│   ┌─────────────────────────┐   │
│   │ I'm doing great, thank   │   │
│   │ you for asking!         │   │
│   └─────────────────────────┘   │
│                     10:31 AM    │
│                                 │
├─────────────────────────────────┤
│ ┌─────────────────────────┐ ➤  │
│ │ Type your message...    │    │
└─────────────────────────────┘
```

### Connection Status
- 🟢 Green: Connected to server
- 🟡 Yellow: Connecting...
- 🔴 Red: Unable to connect

---

## 🔧 Troubleshooting

### Common Issues

#### 1. "ModuleNotFoundError: No module named 'flask'"
```bash
# Install Flask
pip install flask flask-cors
```

#### 2. "CORS error" in browser console
- This is handled by flask-cors in the backend
- Make sure backend is running on port 5000
- Check firewall settings

#### 3. "Connection refused"
```bash
# Make sure Flask is running
# You should see "Running on http://localhost:5000"
```

#### 4. Port already in use
```bash
# Find and kill the process using port 5000
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

#### 5. Browser won't open the HTML file
- Instead of opening file directly, use HTTP server
- Or use a code editor with live preview (VS Code Live Server)

### Getting Help

1. Check the browser console (F12) for errors
2. Verify backend is running in terminal
3. Try accessing http://localhost:5000/api/health in browser
4. Make sure no other app is using port 5000

---

## 🔮 Future Enhancements

Want to extend this project? Here are some ideas:

### Beginner Level
- [ ] Add more response patterns
- [ ] Add timestamps to messages
- [ ] Store chat history in localStorage
- [ ] Add message sound effects

### Intermediate Level
- [ ] Integrate with OpenAI GPT API
- [ ] Add user authentication
- [ ] Use a database for chat history
- [ ] Add file/image upload

### Advanced Level
- [ ] Voice input/output
- [ ] Multiple chatbot personalities
- [ ] Chat rooms
- [ ] Real-time WebSocket communication

---

## 📄 License

This project is available under the MIT License.

---

## 🙏 Acknowledgments

- Flask framework: https://flask.palletsprojects.com/
- Flask-CORS: https://flask-cors.readthedocs.io/

---

## 📞 Support

For questions or issues, please:
1. Check the Troubleshooting section
2. Open an issue on GitHub
3. Email: support@example.com

---

**Happy Coding! 🚀**
