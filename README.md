# TruthLens / RealOrAi

TruthLens (RealOrAi) is a premium, AI-powered application designed to detect whether images and videos are real or AI-generated. Built with a scalable architecture featuring a React Native (Expo) frontend and a Node.js (MERN) backend.

## Features
- **AI Content Detection**: Analyze media to determine authenticity.
- **Cyber UI**: A premium, dark-themed user interface with glassmorphism and gradient effects.
- **Secure Authentication**: JWT-based login and signup.
- **Media Uploads**: Seamless integration with Cloudinary for handling user media.

## Project Structure
- `client/`: The React Native Expo frontend.
- `server/`: The Node.js / Express backend.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB
- Expo CLI

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd RealOrAi
   ```

2. **Setup Server:**
   ```bash
   cd server
   npm install
   # Create a .env file based on environment requirements (MONGODB_URI, JWT_SECRET, CLOUDINARY details)
   npm start
   ```

3. **Setup Client:**
   ```bash
   cd client
   npm install
   # Start Expo
   npm start
   ```

## Building the APK
To build the Android APK, you can use Expo EAS CLI:
```bash
cd client
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## License
MIT
