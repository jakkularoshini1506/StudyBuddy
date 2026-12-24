
import { Outlet, Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from '@mui/material';

import StyleIcon from '@mui/icons-material/Style';
import HomeIcon from '@mui/icons-material/Home';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import QuizIcon from '@mui/icons-material/Quiz';
import RateReviewIcon from '@mui/icons-material/RateReview';


function Layout() {
  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: '#6554C0' }}>
        <Toolbar>
          <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
            📚 StudyBuddy
          </Typography>

          <Button color="inherit" component={Link} to="/">
            <HomeIcon sx={{ mr: 0.5 }} />
            Home
          </Button>

          <Button color="inherit" component={Link} to="/notes">
            <MenuBookIcon sx={{ mr: 0.5 }} />
            My Notes

            <Button color="inherit" component={Link} to="/flashcards">
                    <StyleIcon sx={{ mr: 0.5 }} />
             Flashcards
           </Button>
         <Button color="inherit" component={Link} to="/quiz">
          <QuizIcon sx={{ mr: 0.5 }} />
            Quiz
           </Button>
           <Button color="inherit" component={Link} to="/review">
             <RateReviewIcon sx={{ mr: 0.5 }} />
             Review Mistakes
              </Button>
          
          </Button>
        </Toolbar>
      </AppBar>

      <Box>
        <Outlet />
      </Box>
    </>
  );
}

export default Layout;
