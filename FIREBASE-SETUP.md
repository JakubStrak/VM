# Instrukcja konfiguracji Firebase krok po kroku

## Krok 1: Utwórz projekt Firebase

1. Otwórz https://console.firebase.google.com/
2. Zaloguj się kontem Google
3. Kliknij **"Dodaj projekt"** lub **"Add project"**
4. Wpisz nazwę projektu (np. `vital-metrics`)
5. Kliknij **"Kontynuuj"**
6. Wyłącz Google Analytics (możesz to zrobić później)
7. Kliknij **"Utwórz projekt"**
8. Poczekaj chwilę, aż projekt się utworzy

## Krok 2: Włącz Email/Password Authentication

1. W lewym menu kliknij **"Authentication"**
2. Kliknij przycisk **"Get started"** lub **"Rozpocznij"**
3. Zobaczysz listę metod logowania
4. Kliknij **"Email/Password"**
5. Włącz pierwszy przełącznik (**Email/Password**)
6. Kliknij **"Zapisz"** / **"Save"**

## Krok 3: Utwórz Realtime Database

1. W lewym menu kliknij **"Realtime Database"**
2. Kliknij **"Create Database"** / **"Utwórz bazę danych"**
3. Wybierz lokalizację:
   - Dla Europy: `europe-west1`
   - Dla USA: `us-central1`
4. Wybierz **"Start in test mode"** (tryb testowy)
5. Kliknij **"Enable"** / **"Włącz"**

⚠️ **Ważne**: Tryb testowy pozwala na dostęp przez 30 dni. Później musisz ustawić reguły bezpieczeństwa.

### Reguły bezpieczeństwa (ustaw po 30 dniach):

W zakładce **"Rules"** wklej:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

To pozwoli użytkownikom czytać i zapisywać tylko swoje dane.

## Krok 4: Pobierz konfigurację Firebase

1. Kliknij ikonę **koła zębatego** ⚙️ obok "Project Overview"
2. Wybierz **"Project settings"** / **"Ustawienia projektu"**
3. Przewiń w dół do sekcji **"Your apps"** / **"Twoje aplikacje"**
4. Kliknij ikonę **"</>"** (Web)
5. Wpisz nazwę aplikacji (np. `vital-metrics-web`)
6. **NIE** zaznaczaj "Firebase Hosting"
7. Kliknij **"Register app"** / **"Zarejestruj aplikację"**
8. Zobaczysz kod z konfiguracją - **skopiuj tylko obiekt `firebaseConfig`**

Przykład tego, co skopiujesz:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbc123...",
  authDomain: "vital-metrics-12345.firebaseapp.com",
  databaseURL: "https://vital-metrics-12345-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "vital-metrics-12345",
  storageBucket: "vital-metrics-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

## Krok 5: Wklej konfigurację do aplikacji

1. Otwórz plik **`index.html`**
2. Znajdź linię (około linii 200):

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    ...
```

3. **Zamień cały ten obiekt** na skopiowany z Firebase
4. Zapisz plik

## Krok 6: Deploy na GitHub Pages

1. Utwórz nowe repozytorium na GitHub
2. Prześlij wszystkie pliki (możesz pominąć `create-icons.html` i `FIREBASE-SETUP.md`)
3. Wejdź w **Settings** → **Pages**
4. W sekcji **"Source"** wybierz:
   - Branch: **main** (lub master)
   - Folder: **/ (root)**
5. Kliknij **Save**
6. Poczekaj 1-2 minuty
7. Twoja aplikacja będzie dostępna pod: `https://twojnazwa.github.io/nazwa-repo/`

## Krok 7: Dodaj domenę do Firebase

⚠️ **Bardzo ważne** - bez tego logowanie nie będzie działać!

1. Wróć do Firebase Console
2. Wejdź w **Authentication** → **Settings** (zakładka na górze)
3. Przewiń do **"Authorized domains"**
4. Kliknij **"Add domain"**
5. Wpisz: `twojnazwa.github.io` (zamień na swoją nazwę użytkownika GitHub)
6. Kliknij **"Add"**

## Testowanie

1. Otwórz swoją aplikację na GitHub Pages
2. Kliknij **"Login / Sign Up"**
3. Wpisz email i hasło
4. Kliknij **"Sign Up"** aby utworzyć konto
5. Wprowadź swoje dane (waga, wzrost, itp.)
6. Dane zapisują się automatycznie
7. Otwórz aplikację na innym urządzeniu
8. Zaloguj się tym samym emailem
9. Twoje dane powinny się załadować! 🎉

## Rozwiązywanie problemów

### "Firebase: Error (auth/unauthorized-domain)"
- Sprawdź czy dodałeś domenę GitHub Pages do Authorized domains w Firebase

### "Permission denied"
- Sprawdź czy włączyłeś Email/Password authentication
- Sprawdź reguły w Realtime Database

### Dane się nie zapisują
- Otwórz konsolę przeglądarki (F12)
- Sprawdź czy są błędy
- Sprawdź czy jesteś zalogowany (powinien być widoczny email w prawym górnym rogu)

### Nie mogę się zalogować
- Sprawdź czy hasło ma minimum 6 znaków
- Sprawdź czy email jest poprawny
- Sprawdź konsolę przeglądarki (F12) po szczegóły błędu

## Bezpieczeństwo

Po 30 dniach tryb testowy wygaśnie. Ustaw reguły bezpieczeństwa:

1. Firebase Console → Realtime Database → Rules
2. Wklej:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

3. Kliknij **"Publish"**

To zapewni, że każdy użytkownik widzi tylko swoje dane.

## Gotowe! 🎉

Teraz masz w pełni funkcjonalną aplikację PWA z synchronizacją danych między urządzeniami!
