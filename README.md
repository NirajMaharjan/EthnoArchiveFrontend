# InstrumentAI - Nepali Instrument Classification Frontend

A modern, bright, and intuitive React frontend for the Nepali Instrument Classification project. This application allows users to upload audio files and get AI-powered classification of traditional Nepali musical instruments.

## 🎵 Features

- **Modern UI/UX**: Clean, bright design with intuitive navigation
- **Audio Upload**: Drag-and-drop or click-to-browse file upload
- **User Authentication**: Login and signup functionality
- **Real-time Processing**: Upload and analyze audio files instantly
- **Results Display**: Beautiful visualization of classification results
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Backend API running on `http://localhost:8000`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd instrument-classifier-new
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── HomePage.tsx     # Main landing page with upload functionality
│   ├── LoginPage.tsx    # User login form
│   ├── SignupPage.tsx   # User registration form
│   ├── ResultsPage.tsx  # Results display page
│   ├── AboutPage.tsx    # About page with project information
│   └── Navigation.tsx   # Navigation component
├── contexts/            # React contexts
│   └── AuthContext.tsx  # Authentication context
├── services/            # API services
│   └── api.ts          # API communication functions
├── App.tsx             # Main app component with routing
├── App.css             # Main stylesheet
└── index.css           # Global styles
```

## 🎨 Design System

### Colors
- **Primary Gradient**: `#667eea` to `#764ba2`
- **Background**: Gradient background with purple-blue theme
- **Cards**: White with subtle shadows
- **Text**: Dark gray (`#333`) for headings, light gray (`#666`) for body text

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- **Buttons**: Gradient primary buttons with hover effects
- **Cards**: White cards with rounded corners and shadows
- **Forms**: Clean input fields with focus states
- **Upload Area**: Drag-and-drop zone with visual feedback

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📱 Supported Audio Formats

- MP3 (.mp3)
- WAV (.wav)
- FLAC (.flac)
- OGG (.ogg)
- M4A (.m4a)
- AAC (.aac)

**Maximum file size**: 100MB

## 🎯 Supported Instruments

The AI model can identify the following traditional Nepali instruments:

1. **Sarangi** 🎻 - Traditional string instrument
2. **Bansuri** 🎵 - Bamboo flute
3. **Madal** 🥁 - Traditional drum
4. **Dhimey** 🪘 - Percussion instrument

## 🔌 API Integration

The frontend communicates with the Django backend API at `http://localhost:8000/api/`:

- `POST /auth/login/` - User authentication
- `POST /auth/register/` - User registration
- `POST /upload-and-process/` - Upload and analyze audio files
- `GET /results/{id}/` - Get processing results

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **CSS3** - Styling with modern features
- **Fetch API** - HTTP requests

## 🎨 Customization

### Changing Colors
Update the CSS variables in `src/App.css`:

```css
/* Primary gradient */
.btn-primary {
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}

/* Background gradient */
body {
  background: linear-gradient(135deg, #your-bg-1 0%, #your-bg-2 100%);
}
```

### Adding New Instruments
Update the `getInstrumentEmoji` function in `ResultsPage.tsx`:

```typescript
const getInstrumentEmoji = (instrumentName: string): string => {
  const name = instrumentName.toLowerCase();
  
  if (name.includes('your-instrument')) return '🎵';
  // ... existing instruments
  return '🎵';
};
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Traditional Nepali musicians and instrument makers
- The open-source community
- React and TypeScript teams

---

**Made with ❤️ for preserving Nepali musical heritage**
