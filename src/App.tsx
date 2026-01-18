import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { HomePage, AddAddressPage, EditAddressPage, UsersPage } from './pages';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddAddressPage />} />
            <Route path="/edit/:id" element={<EditAddressPage />} />
            <Route path="/users" element={<UsersPage />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
