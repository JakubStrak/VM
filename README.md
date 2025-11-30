# Vital Metrics - Fitness Calculator PWA

A Progressive Web App for calculating BMR, BMI, Body Fat %, and Macros.

## Features
- 📊 BMR & Calorie Calculator
- 🎯 Activity-based Macro Distribution
- 💧 Daily Water Intake Recommendations
- 📏 BMI Calculator
- 🏋️ Body Fat % (Navy Method)
- 📱 Works offline as a mobile app

## Konfiguracja Firebase

### 1. Utwórz projekt Firebase
1. Wejdź na https://console.firebase.google.com/
2. Kliknij "Add project" / "Dodaj projekt"
3. Podaj nazwę projektu (np. "vital-metrics")
4. Wyłącz Google Analytics (opcjonalnie)
5. Kliknij "Create project"

### 2. Włącz Authentication
1. W menu po lewej wybierz "Authentication"
2. Kliknij "Get started"
3. Wybierz "Email/Password"
4. Włącz pierwszą opcję (Email/Password)
5. Kliknij "Save"

### 3. Włącz Realtime Database
1. W menu po lewej wybierz "Realtime Database"
2. Kliknij "Create Database"
3. Wybierz lokalizację (np. europe-west1)
4. Zacznij w trybie testowym (test mode)
5. Kliknij "Enable"

### 4. Pobierz konfigurację
1. Kliknij ikonę koła zębatego → "Project settings"
2. Przewiń w dół do sekcji "Your apps"
3. Kliknij ikonę web "</>"
4. Podaj nazwę aplikacji (np. "vital-metrics-web")
5. Skopiuj obiekt `firebaseConfig`

### 5. Wklej konfigurację do kodu
Otwórz plik `index.html` i znajdź linię:
```javascript
const firebaseConfig = {
```
Zamień wartości `YOUR_API_KEY`, `YOUR_PROJECT_ID` itd. na swoje dane z Firebase.

## Deploy na GitHub Pages

1. **Utwórz repozytorium GitHub**
2. **Prześlij wszystkie pliki** (możesz pominąć `create-icons.html`)
3. **Włącz GitHub Pages**:
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: main → / (root)
   - Save
4. **Zaktualizuj Firebase konfigurację**:
   - W `index.html` wklej swoją konfigurację Firebase
5. **Twoja aplikacja będzie dostępna pod**: `https://twojnazwa.github.io/nazwa-repo/`

### Ważne dla Firebase:
W Firebase Console → Authentication → Settings → Authorized domains:
- Dodaj swoją domenę GitHub Pages: `twojnazwa.github.io`

## Install on Mobile

### Android:
1. Open the app URL in Chrome
2. Tap the "Install" button when prompted
3. Or tap menu (⋮) → "Add to Home screen"

### iOS:
1. Open the app URL in Safari
2. Tap the Share button (□↑)
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

## Files
- `index.html` - Main app interface
- `style.css` - Styling
- `script.js` - Calculator logic
- `manifest.json` - PWA configuration
- `service-worker.js` - Offline functionality
- `icon-192.png` & `icon-512.png` - App icons (generate these)

## Local Development
Simply open `index.html` in your browser. No build process needed!
