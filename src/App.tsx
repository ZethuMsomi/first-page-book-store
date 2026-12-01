import { BrowserRouter, Route, Routes } from 'react-router'
import StorefrontLayout from './layouts/StorefrontLayout'
import AboutPage from './pages/AboutPage'
import BookDetailsPage from './pages/book-details/BookDetailsPage'
import CataloguePage from './pages/catalogue/CataloguePage'
import CategoriesPage from './pages/CategoriesPage'
import ComingSoonPage from './pages/ComingSoonPage'
import HomePage from './pages/home/HomePage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Every child route renders inside the layout's <Outlet />. */}
        <Route element={<StorefrontLayout />}>
          <Route index element={<HomePage />} />
          <Route path="books" element={<CataloguePage />} />
          <Route path="books/:bookId" element={<BookDetailsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="account" element={<ComingSoonPage title="Your account" />} />
          <Route path="cart" element={<ComingSoonPage title="Your cart" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
