# Jelajah Nusantara - Travel Assistant (Gemini Chatbot API)

Welcome to **Jelajah Nusantara**, a beautifully designed AI-powered travel assistant chatbot. This project integrates Google's Gemini AI to provide conversational interactions focused on exploring the rich culture, destinations, and wonders of the Indonesian archipelago (Nusantara).

## 🚀 Features

- **Conversational AI:** Integrated with Google's latest `@google/genai` SDK for intelligent and contextual responses.
- **Modern UI/UX:** A stunning interface featuring glassmorphism effects, dynamic background images, and a clean layout.
- **Theme Toggling:** Seamless transition between Light and Dark modes.
- **Responsive Design:** Works beautifully across desktop and mobile devices.
- **RESTful API:** Clean backend architecture using Express.js to securely communicate with the Gemini API.

## 🛠️ Tech Stack

### Frontend
- **HTML5:** Semantic structure.
- **CSS3:** Custom styling, glassmorphism design, CSS variables for theme management, and animations.
- **Vanilla JavaScript:** DOM manipulation, theme toggling, and asynchronous API calls to the backend.
- **Typography:** Google Fonts (Outfit).

### Backend
- **Node.js:** JavaScript runtime for the server.
- **Express.js:** Fast, unopinionated, minimalist web framework for routing and API handling.
- **@google/genai:** Official Google GenAI SDK for interacting with Gemini models.
- **CORS:** Middleware for enabling Cross-Origin Resource Sharing.
- **Dotenv:** Managing environment variables securely.

## 📁 Project Structure

```text
.
├── controllers/
│   └── chatController.js    # Handles the chat API logic and response generation
├── public/
│   ├── images/              # Background images for the dynamic UI
│   ├── index.html           # Main frontend layout
│   ├── script.js            # Frontend logic (chat handling, theme toggle)
│   └── style.css            # UI styling and animations
├── routes/
│   └── chatRoutes.js        # Express routes for the API endpoints
├── services/
│   └── geminiService.js     # Service layer interacting with the Gemini API
├── .env.example             # Example environment variables file
├── package.json             # Project metadata and dependencies
└── server.js                # Entry point for the Express backend
```

## ⚙️ Setup and Installation

Follow these steps to run the project locally:

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd gemini-chatbot-api-practice
   ```

2. **Install dependencies:**
   Make sure you have [Node.js](https://nodejs.org/) installed, then run:
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root of the project and add your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

4. **Run the application:**
   You can start the server in development mode (using nodemon) or standard mode:
   ```bash
   # Development mode (auto-reloads on file changes)
   npm run dev

   # Standard start
   npm start
   ```

5. **Open in Browser:**
   Navigate to `http://localhost:3000` in your web browser to start chatting with Jelajah Nusantara!

## 📜 License

This project is licensed under the ISC License.
