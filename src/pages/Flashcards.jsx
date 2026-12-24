
import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Alert,
  Divider
} from '@mui/material';

import StyleIcon from '@mui/icons-material/Style';

function Flashcards() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [cards, setCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Load saved notes when the page opens
  useEffect(() => {
    const savedNotes = JSON.parse(
      localStorage.getItem('studybuddy-notes') || '[]'
    );

    setNotes(savedNotes);
  }, []);

  // Generate flashcards from the selected note
  const generateCards = () => {
    if (!selectedNote) return;

    const sentences = selectedNote.content
      .split(/[.!?]+/)
      .map(sentence => sentence.trim())
      .filter(sentence => sentence.length > 10);

    const generated = sentences.map((sentence, index) => ({
      id: index,
      question: `What is one important point from your ${selectedNote.subject} notes?`,
      answer: sentence
    }));

    setCards(generated);
    setCurrent(0);
    setShowAnswer(false);
  };

  const nextCard = () => {
    setCurrent((previous) => (previous + 1) % cards.length);
    setShowAnswer(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Flashcards 📚
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Choose your saved notes to create study cards.
      </Typography>

      <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
        Your saved notes
      </Typography>

      {notes.length === 0 ? (
        <Alert severity="warning">
          No saved notes found. Please add notes in My Notes first.
        </Alert>
      ) : (
        notes.map((note) => (
          <Card
            key={note.id}
            onClick={() => {
              setSelectedNote(note);
              setCards([]);
            }}
            sx={{
              mb: 2,
              cursor: 'pointer',
              border: selectedNote?.id === note.id
                ? '2px solid #6554C0'
                : '1px solid #ddd',
              borderRadius: 3
            }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight="bold">
                {note.subject}
              </Typography>

              <Typography color="text.secondary">
                {note.content.slice(0, 150)}
                {note.content.length > 150 ? '...' : ''}
              </Typography>

              <Button size="small" sx={{ mt: 1 }}>
                {selectedNote?.id === note.id
                  ? 'Selected'
                  : 'Select these notes'}
              </Button>
            </CardContent>
          </Card>
        ))
      )}

      {selectedNote && (
        <Box sx={{ mt: 3 }}>
          <Divider sx={{ mb: 2 }} />

          <Button
            variant="contained"
            startIcon={<StyleIcon />}
            onClick={generateCards}
          >
            Generate Flashcards
          </Button>
        </Box>
      )}

      {cards.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Your study cards
          </Typography>

          <Card
            onClick={() => setShowAnswer(!showAnswer)}
            sx={{
              minHeight: 230,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#eeeaff',
              cursor: 'pointer',
              borderRadius: 4
            }}
          >
            <CardContent sx={{ textAlign: 'center' }}>
              <StyleIcon color="primary" fontSize="large" />

              <Typography color="text.secondary" sx={{ mt: 2 }}>
                {showAnswer ? 'ANSWER' : 'QUESTION'}
              </Typography>

              <Typography variant="h5" fontWeight="bold" sx={{ mt: 2 }}>
                {showAnswer
                  ? cards[current].answer
                  : cards[current].question}
              </Typography>

              <Typography color="text.secondary" sx={{ mt: 3 }}>
                Click the card to reveal the answer.
              </Typography>
            </CardContent>
          </Card>

          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mt: 2
          }}>
            <Typography color="text.secondary">
              Card {current + 1} of {cards.length}
            </Typography>

            <Button variant="outlined" onClick={nextCard}>
              Next Card
            </Button>
          </Box>
        </Box>
      )}

    </Container>
  );
}

export default Flashcards;
