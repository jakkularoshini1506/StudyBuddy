import { useState } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Box
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';

function Notes() {
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState('');
const [summary, setSummary] = useState('');
const [loading, setLoading] = useState(false);
const [apiError, setApiError] = useState('');

  const handleSave = () => {
    if (!subject.trim() || !content.trim()) {
      alert('Please enter a subject and your notes.');
      return;
    }

    const savedNotes = JSON.parse(
      localStorage.getItem('studybuddy-notes') || '[]'
    );

    savedNotes.push({
      id: Date.now(),
      subject,
      content
    });

    localStorage.setItem(
      'studybuddy-notes',
      JSON.stringify(savedNotes)
    );

    alert('Your notes have been saved!');

    setSubject('');
    setContent('');
  };

  
const searchTopic = async () => {
  if (!topic.trim()) {
    setApiError('Please enter a topic.');
    setSummary('');
    return;
  }

  setLoading(true);
  setApiError('');
  setSummary('');

  try {
    const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(topic.trim())}&format=json&origin=*`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Unable to connect. Please try again.');
    }

    const data = await response.json();
    const results = data.query.search;

    if (results.length === 0) {
      setApiError('No results found. Try another topic.');
    } else {
      setSummary(results[0].snippet.replace(/<[^>]*>/g, ''));
    }
  } catch (error) {
    setApiError(error.message);
  } finally {
    setLoading(false);
  }
};



  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Notes 📝
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Paste your class notes and save them for studying.
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Subject"
            placeholder="Example: Biology"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
          />

          <TextField
            label="Paste your notes"
            placeholder="Enter your class notes here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline
            rows={8}
            fullWidth
          />

          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSave}
          >
            Save Notes
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 3, borderRadius: 3, mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          Explore a Topic 🌍
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Search Wikipedia to learn more about a subject.
        </Typography>

        <TextField
          fullWidth
          label="Enter a topic"
          placeholder="Example: Photosynthesis"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button variant="contained" onClick={searchTopic}>
          Search Topic
        </Button>

        {loading && (
          <Typography sx={{ mt: 2 }}>Loading...</Typography>
        )}

        {apiError && (
          <Typography color="error" sx={{ mt: 2 }}>
            {apiError}
          </Typography>
        )}

        {summary && (
          <Typography sx={{ mt: 2 }}>
            {summary}
          </Typography>
        )}
      </Paper>

    </Container>
  );
}

export default Notes;
