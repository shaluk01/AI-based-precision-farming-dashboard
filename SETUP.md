# 🚀 Setup Instructions

## Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

## Backend Setup (Express API)

1. **Install server dependencies:**
   ```bash
   npm install express multer axios cors
   ```

2. **Start the Express server:**
   ```bash
   node server.js
   ```
   
   The API will be available at `http://localhost:5000`

## Frontend Setup (React App)

1. **Install React dependencies:**
   ```bash
   npm install
   ```

2. **Start the React development server:**
   ```bash
   npm start
   ```
   
   The app will be available at `http://localhost:3000`

## 🧪 Testing the Disease Detection

1. Make sure both servers are running:
   - Express API: `http://localhost:5000`
   - React App: `http://localhost:3000`

2. Navigate to the Disease Detection page
3. Upload a leaf image
4. Click "Analyze Disease" to get AI-powered results

## 🔧 Troubleshooting

### API Connection Error
- Ensure the Express server is running on port 5000
- Check that CORS is properly configured
- Verify the API endpoint is accessible

### File Upload Issues
- Make sure the `uploads/` directory exists
- Check file permissions
- Verify image file format is supported

## 📁 Project Structure
```
├── server.js              # Express API server
├── src/
│   ├── pages/
│   │   ├── Login.js       # AI Login page
│   │   ├── DiseaseDetection.js  # Disease detection page
│   │   └── Profile.js     # AI Profile page
│   ├── components/
│   │   └── Navbar.js      # Navigation component
│   └── App.js             # Main app with routing
└── public/
    └── manifest.json      # App manifest
```
