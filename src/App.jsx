import { HashRouter, Routes, Route } from 'react-router';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { PlannerProvider } from './contexts/PlannerContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import RecipeDetails from './pages/RecipeDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Favorites from './pages/Favorites';
import Planner from './pages/Planner';
import ShoppingList from './pages/ShoppingList';
import NotFound from './pages/NotFound';
import useUpdateCheck from './hooks/useUpdateCheck';

// We use HashRouter (URLs look like /#/search) instead of BrowserRouter
// because GitHub Pages cannot serve React routes on page refresh.
// It works exactly the same way as BrowserRouter.
function App() {
  // Reload automatically when a new version is deployed
  useUpdateCheck();

  return (
    <HashRouter>
      <LanguageProvider>
        <AuthProvider>
          <PlannerProvider>
            <Navbar />
            <main className="container main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/recipe/:id" element={<RecipeDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route
                  path="/favorites"
                  element={
                    <ProtectedRoute>
                      <Favorites />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/planner"
                  element={
                    <ProtectedRoute>
                      <Planner />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/shopping-list"
                  element={
                    <ProtectedRoute>
                      <ShoppingList />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </PlannerProvider>
        </AuthProvider>
      </LanguageProvider>
    </HashRouter>
  );
}

export default App;
