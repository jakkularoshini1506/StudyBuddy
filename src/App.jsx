
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import Notes from './pages/Notes';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import ReviewMistakes from './pages/ReviewMistakes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="notes" element={<Notes />} />
          <Route path="flashcards" element={<Flashcards />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="review" element={<ReviewMistakes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
