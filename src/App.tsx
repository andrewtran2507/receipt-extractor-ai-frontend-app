import '@mantine/core/styles.css';
import { createTheme, MantineProvider } from '@mantine/core';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ExtractReceiptDetailsPage from './pages/ExtractReceiptDetailsPage';
const theme = createTheme({});

function App() {
  return (
    <MantineProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/extract-receipt-details" element={<ExtractReceiptDetailsPage />} />
        </Routes>
      </Router>
    </MantineProvider>
  );
}

export default App;