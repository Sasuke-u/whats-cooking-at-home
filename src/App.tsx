import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { FavouritesProvider } from './context/FavouritesContext';
import { FridgeProvider } from './context/FridgeContext';
import { FavouritesPage } from './pages/FavouritesPage';
import { FridgePage } from './pages/FridgePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RecipePage } from './pages/RecipePage';
import { ResultsPage } from './pages/ResultsPage';

export function App() {
  return (
    <FridgeProvider>
      <FavouritesProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/fridge" element={<FridgePage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/recipe/:id" element={<RecipePage />} />
              <Route path="/favourites" element={<FavouritesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavouritesProvider>
    </FridgeProvider>
  );
}
