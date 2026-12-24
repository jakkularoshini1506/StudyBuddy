
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent
} from '@mui/material';

import { useEffect, useState } from 'react';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import StyleIcon from '@mui/icons-material/Style';
import QuizIcon from '@mui/icons-material/Quiz';

function Dashboard() {

  const [noteCount, setNoteCount] = useState(0);
  const [mistakeCount, setMistakeCount] = useState(0);

  useEffect(() => {
    const notes = JSON.parse(
      localStorage.getItem('studybuddy-notes') || '[]'
    );

    const mistakes = JSON.parse(
      localStorage.getItem('studybuddy-mistakes') || '[]'
    );

    setNoteCount(notes.length);
    setMistakeCount(mistakes.length);
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Welcome to StudyBuddy! 👋
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Your personal space to learn, practise and improve.
      </Typography>
       
       <Grid container spacing={2} sx={{ mb: 3 }}>
  <Grid size={{ xs: 12, sm: 6 }}>
    <Card>
      <CardContent>
        <Typography variant="h6">Saved Notes</Typography>
        <Typography variant="h4" color="primary">
          {noteCount}
        </Typography>
      </CardContent>
    </Card>
  </Grid>

  <Grid size={{ xs: 12, sm: 6 }}>
    <Card>
      <CardContent>
        <Typography variant="h6">Quiz Mistakes</Typography>
        <Typography variant="h4" color="error">
          {mistakeCount}
        </Typography>
      </CardContent>
    </Card>
  </Grid>
</Grid>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <MenuBookIcon color="primary" />
              <Typography variant="h6">My Notes</Typography>
              <Typography color="text.secondary">
                Save your class notes.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <StyleIcon color="success" />
              <Typography variant="h6">Flashcards</Typography>
              <Typography color="text.secondary">
                Practise what you learn.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent>
              <QuizIcon color="secondary" />
              <Typography variant="h6">Quizzes</Typography>
              <Typography color="text.secondary">
                Test your knowledge.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Dashboard;
