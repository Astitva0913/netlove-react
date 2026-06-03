# NetLove - Love Story Creator (React.js Version) 💕

A beautiful, interactive React web application to create personalized love stories with photos, editable messages, and creative photo editing features.

## Features

### 📄 Page 1: Love Theme Home
- **Editable Title**: Customize the title according to your mood
- **Photo Gallery**: Add 2-3 photos of your love story
- **Animated Hearts**: Beautiful floating hearts animation
- **Love Theme Background**: Stunning gradient design

### 💬 Page 2: Love Message & Font Editing
- **Editable Message**: Write your love message
- **Font Customization**:
  - Adjustable font size (12px - 48px)
  - Multiple font families (Arial, Georgia, Cursive, Times New Roman, Comic Sans, Trebuchet)
  - Custom text color picker
  - Bold and Italic options
- **Love Theme Background**: Beautiful love-themed wallpaper
- **Photo Gallery**: Add photos alongside your message
- **Real-time Preview**: See your message styling instantly

### 🎨 Page 3: Photo & GIF Editing
- **Photo Filters**:
  - Brightness adjustment
  - Contrast control
  - Saturation control
  - Grayscale effect
  - Sepia tone effect
  - Reset filters button
- **Animated GIF Creator**:
  - Add multiple photos
  - Customize animation speed
  - Preview the animation

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: CSS3 with gradients and animations
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: Browser Local Storage API
- **Image Processing**: HTML5 Canvas API
- **Build Tool**: Vite (Fast and modern)

## Installation & Running

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Start Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser. The app is now running!

### Build for Production

```bash
npm run build
```

## Quick Start Guide

1. **Page 1 - Love Theme Home**:
   - Edit the title by clicking on it
   - Click photo slots to add images
   - Click "Next" to continue

2. **Page 2 - Message & Fonts**:
   - Write your love message
   - Customize font size, family, color, bold, italic
   - Add accompanying photos
   - Preview styling in real-time

3. **Page 3 - Photo Filters & GIF**:
   - Upload photos and apply filters
   - Create animated GIFs from multiple photos
   - Adjust animation speed and preview

## Browser Storage

All your changes are automatically saved to localStorage, so your love story persists between sessions!

## File Structure

```
netlove-react/
├── src/
│   ├── pages/
│   │   ├── Page1.jsx
│   │   ├── Page2.jsx
│   │   └── Page3.jsx
│   ├── styles/
│   │   ├── Page1.css
│   │   ├── Page2.css
│   │   └── Page3.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

Enjoy creating your love story! 💕✨
