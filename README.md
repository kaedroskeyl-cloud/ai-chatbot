# AI Chatbot

A full-featured AI chatbot with chat history, voice input, and image generation - built with React and free APIs.

## ✨ Features

✅ **Text-based chat** with AI  
✅ **Chat history persistence** (localStorage)  
✅ **Voice-to-text input** (Web Speech API)  
✅ **Text-to-image generation**  
✅ **Modern UI** with gradient design  
✅ **Fully free to use**  
✅ **No backend required** (frontend only)

## 🚀 Quick Start

### 1. Get a Free Hugging Face API Key

- Visit: https://huggingface.co/settings/tokens
- Click **"New token"**
- Name: `ai-chatbot`
- Role: **Read**
- Create & copy the token

### 2. Clone & Setup

```bash
git clone https://github.com/kaedroskeyl-cloud/ai-chatbot.git
cd ai-chatbot
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure API Key

```bash
cp .env.example .env.local
# Edit .env.local and paste your Hugging Face API key
```

Your `.env.local` should look like:
```
VITE_HF_API_KEY=hf_xxxxxxxxxxxxxxxxxxx
```

### 5. Run Development Server

```bash
npm run dev
```

Open http://localhost:5173 🎉

### 6. Build for Production

```bash
npm run build
```

The `dist/` folder is ready to deploy!

## 📁 Project Structure

```
src/
├── components/
│   ├── ChatWindow.tsx      # Main chat interface
│   ├── MessageList.tsx     # Display messages
│   ├── InputArea.tsx       # Message input
│   └── VoiceButton.tsx     # Voice recognition
├── services/
│   ├── chatbot.ts          # AI chat logic
│   ├── imageGeneration.ts  # Image generation
│   ├── speechRecognition.ts# Voice-to-text
│   └── storage.ts          # LocalStorage management
├── styles/
│   ├── App.css
│   ├── ChatWindow.css
│   ├── MessageList.css
│   ├── InputArea.css
│   └── VoiceButton.css
├── types/
│   └── index.ts            # TypeScript types
└── App.tsx
```

## 💬 How to Use

1. **Type a message** and press Enter or click Send
2. **Click the microphone 🎤** to use voice input
3. **For image generation**, try:
   - "Generate image of a cat"
   - "Create a picture of a sunset"
   - "Draw a dog"
4. Chat history **automatically saves** to your browser
5. Click **+ New Chat** to start fresh

## 🔧 APIs Used

| Feature | API | Free Tier |
|---------|-----|----------|
| Chat | Hugging Face (Mistral-7B) | Yes ✅ |
| Image Generation | Hugging Face (Stable Diffusion) | Yes ✅ |
| Voice Input | Web Speech API (Browser) | Yes ✅ |
| Storage | LocalStorage (Browser) | Yes ✅ |

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts and add your `VITE_HF_API_KEY` in Vercel dashboard.

### Deploy to Netlify

1. Build: `npm run build`
2. Upload `dist/` folder to Netlify
3. Add environment variables in Netlify settings

### Deploy to GitHub Pages

```bash
npm run build
# Manually upload dist/ folder to GitHub Pages
```

## 🎯 Future Upgrades

- [ ] Switch to **Gemini Pro API** (when you have budget)
- [ ] User authentication & cloud sync
- [ ] Text-to-speech (voice response)
- [ ] Better image models (DALL-E 3, etc.)
- [ ] Mobile app (React Native)
- [ ] Export chat as PDF
- [ ] Dark mode
- [ ] Multiple language support

## ⚠️ Troubleshooting

### Voice Recognition Not Working?

- Use **Chrome**, **Edge**, or **Safari** (Firefox limited support)
- Allow microphone permission when prompted
- Check browser console for errors (F12)

### Images Not Generating?

- Verify API key is correct in `.env.local`
- Check rate limits (Hugging Face free tier has limits)
- Wait a few seconds, model may be loading
- Try a simpler prompt

### Chat Not Responding?

- Check internet connection
- Verify `VITE_HF_API_KEY` is set
- Open browser console (F12) and check for errors
- Check API status: https://huggingface.co/

## 📝 Environment Variables

```env
# .env.local
VITE_HF_API_KEY=your_hugging_face_api_key_here
```

Never commit `.env.local` to Git! It's in `.gitignore` by default.

## 📜 License

MIT License - Feel free to use this project for personal or commercial use.

## 🤝 Contributing

Want to improve this? Fork and submit a pull request!

## 💡 Tips

- Keep your API key safe - never share it publicly
- Be mindful of API rate limits on free tier
- Test locally before deploying
- Check [Hugging Face documentation](https://huggingface.co/docs/api-inference) for latest models

---

**Made with ❤️ for AI enthusiasts**
