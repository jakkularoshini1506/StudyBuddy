
import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Alert,
  Box,
  LinearProgress
} from '@mui/material';

function Quiz() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem('studybuddy-notes') || '[]'
    );
    setNotes(saved);
  }, []);

  const startQuiz = () => {
    if (!selectedNote) return;

    const sentences = selectedNote.content
      .split(/[.!?]+/)
      .map(s => s.trim())
      .filter(s => s.length > 10);

    const generated = sentences.map((sentence, index) => {
      const wrongOptions = sentences.filter((_, i) => i !== index);

      const options = [
        sentence,
        ...wrongOptions.slice(0, 3)
      ].sort(() => Math.random() - 0.5);

      return {
        id: index,
        question: 'Which statement appears in your notes?',
        correctAnswer: sentence,
        options
      };
    });

    setQuestions(generated);
    setCurrent(0);
    setScore(0);
    setAnswer('');
    setFeedback('');
    setFinished(false);
  };

  const checkAnswer = () => {
    if (!answer) return;

    const correct = answer === questions[current].correctAnswer;

    if (correct) {
      setScore(score + 1);
      setFeedback('Correct! Well done 🎉');
    } else {
      setFeedback('Not quite! The correct answer is: ' +
        questions[current].correctAnswer);

      const mistakes = JSON.parse(
        localStorage.getItem('studybuddy-mistakes') || '[]'
      );

      mistakes.push({
        question: questions[current].question,
        correctAnswer: questions[current].correctAnswer,
        selectedAnswer: answer,
        subject: selectedNote.subject,
        date: new Date().toISOString()
      });

      localStorage.setItem(
        'studybuddy-mistakes',
        JSON.stringify(mistakes)
      );
    }
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setAnswer('');
      setFeedback('');
    } else {
      setFinished(true);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Quiz 📝
      </Typography>

      {!questions.length && !finished && (
        <>
          <Typography sx={{ mb: 2 }}>
            Choose a saved note to begin.
          </Typography>

          {notes.map(note => (
            <Card
              key={note.id}
              onClick={() => setSelectedNote(note)}
              sx={{
                mb: 2,
                cursor: 'pointer',
                border: selectedNote?.id === note.id
                  ? '2px solid #6554C0'
                  : '1px solid #ddd'
              }}
            >
              <CardContent>
                <Typography fontWeight="bold">
                  {note.subject}
                </Typography>
                <Typography color="text.secondary">
                  {note.content.slice(0, 100)}...
                </Typography>
              </CardContent>
            </Card>
          ))}

          {selectedNote && (
            <Button variant="contained" onClick={startQuiz}>
              Start Quiz
            </Button>
          )}
        </>
      )}

      {questions.length > 0 && !finished && (
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography color="text.secondary">
              Question {current + 1} of {questions.length}
            </Typography>

            <LinearProgress
              variant="determinate"
              value={(current / questions.length) * 100}
              sx={{ my: 2 }}
            />

            <Typography variant="h6" sx={{ mb: 2 }}>
              {questions[current].question}
            </Typography>

            <RadioGroup
              value={answer}
              onChange={e => setAnswer(e.target.value)}
            >
              {questions[current].options.map((option, index) => (
                <FormControlLabel
                  key={index}
                  value={option}
                  control={<Radio />}
                  label={option}
                />
              ))}
            </RadioGroup>

            {feedback && (
              <Alert severity={
                feedback.startsWith('Correct') ? 'success' : 'error'
              } sx={{ my: 2 }}>
                {feedback}
              </Alert>
            )}

            {!feedback ? (
              <Button
                variant="contained"
                disabled={!answer}
                onClick={checkAnswer}
              >
                Check Answer
              </Button>
            ) : (
              <Button variant="contained" onClick={nextQuestion}>
                {current + 1 === questions.length
                  ? 'Finish Quiz'
                  : 'Next Question'}
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {finished && (
        <Box sx={{ mt: 4 }}>
          <Alert severity="success">
            Quiz completed! Your score: {score} / {questions.length}
          </Alert>
          <Button sx={{ mt: 2 }} variant="contained" onClick={startQuiz}>
            Try Again
          </Button>
        </Box>
      )}

      {notes.length === 0 && (
        <Alert severity="info">
          Save some notes before starting a quiz.
        </Alert>
      )}
    </Container>
  );
}

export default Quiz;
