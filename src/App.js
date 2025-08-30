
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Profile from './pages/Account';
import SearchResults from './pages/SearchResults';
import { AuthProvider, useAuth } from './components/authentication/AuthContext';
import { Navigate } from 'react-router-dom';
import LoginForm from './components/authentication/LoginForm';
import Register from './components/authentication/Register';

function App() {

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/" />;
};

  return (
    <AuthProvider>
      <Router>
      <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <div className="main">
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="search" element={<SearchResults />} />
                    <Route path="/account" element={<Profile />} />
                    <Route path="*" element={<Navigate to="/dashboard" />} />
                  </Routes>
                  </div>
                </>
              </ProtectedRoute>
            }
          />
          
        </Routes>
      </Router>
    </AuthProvider>
  );
}
export default App;
