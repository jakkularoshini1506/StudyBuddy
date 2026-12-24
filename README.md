# StudyBuddy 📚

StudyBuddy is a student study app built with React, Vite, and Material UI. It helps students organize notes, create flashcards, practise quizzes, and review mistakes.

## Features

- **Dashboard:** View saved notes and quiz mistakes.
- **My Notes:** Write and save notes by subject.
- **Flashcards:** Turn saved notes into simple flashcards.
- **Quiz:** Practise questions generated from saved notes.
- **Review Mistakes:** Revisit incorrect answers.
- **Local Storage:** Keep saved notes and mistakes in the browser.
- **Progressive Web App (PWA):** Install StudyBuddy as an app using a supported browser.

## Technologies Used

- React
- Vite
- Material UI (MUI)
- React Router
- JavaScript
- Wikipedia Search API
- Local Storage
- Service Worker and Web App Manifest

## Getting Started

To run StudyBuddy locally:

1. Clone this repository.
2. Open the project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

To create a production build:

```bash
npm run build
```

## API Used

StudyBuddy uses the Wikipedia MediaWiki Search API:

`https://en.wikipedia.org/w/api.php`

The app uses `fetch()` to search for topics and displays a search excerpt. It handles loading, errors, empty input, and no search results.

## Data Storage

Notes and quiz mistakes are saved in the browser using Local Storage. This means the saved data belongs to the browser and device being used.

## Deployment

The app is deployed using Netlify and its source code is hosted on GitHub.

## Author

Created as a React final project.