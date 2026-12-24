
import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Alert,
  Chip
} from '@mui/material';

function ReviewMistakes() {
  const [mistakes, setMistakes] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem('studybuddy-mistakes') || '[]'
    );

    // Group mistakes by subject and correct answer
    const grouped = saved.reduce((result, mistake) => {
      const key = `${mistake.subject}-${mistake.correctAnswer}`;

      if (!result[key]) {
        result[key] = {
          subject: mistake.subject,
          question: mistake.question,
          correctAnswer: mistake.correctAnswer,
          count: 0
        };
      }

      result[key].count += 1;
      return result;
    }, {});

    const sorted = Object.values(grouped).sort(
      (a, b) => b.count - a.count
    );

    setMistakes(sorted);
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Review Mistakes 📚
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Questions you have missed most often appear first.
      </Typography>

      {mistakes.length === 0 ? (
        <Alert severity="success">
          No mistakes recorded yet. Complete a quiz and try again!
        </Alert>
      ) : (
        mistakes.map((mistake, index) => (
          <Card key={index} sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6">
                {mistake.subject}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                {mistake.question}
              </Typography>

              <Typography sx={{ mt: 2 }}>
                <strong>Correct answer:</strong>
              </Typography>

              <Typography color="success.main">
                {mistake.correctAnswer}
              </Typography>

              <Chip
                label={`Missed ${mistake.count} time(s)`}
                color={mistake.count >= 3 ? 'error' : 'warning'}
                sx={{ mt: 2 }}
              />
            </CardContent>
          </Card>
        ))
      )}
    </Container>
  );
}

export default ReviewMistakes;
