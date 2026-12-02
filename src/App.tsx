import { BrowserRouter, Route, Routes } from 'react-router'
import { CartProvider } from './context/CartContext'
import StorefrontLayout from './layouts/StorefrontLayout'
import AboutPage from './pages/AboutPage'
import BookDetailsPage from './pages/book-details/BookDetailsPage'
import CartPage from './pages/cart/CartPage'
import CataloguePage from './pages/catalogue/CataloguePage'
import CategoriesPage from './pages/CategoriesPage'
import CheckoutPage from './pages/checkout/CheckoutPage'
import ComingSoonPage from './pages/ComingSoonPage'
import HomePage from './pages/home/HomePage'
import OrderConfirmationPage from './pages/checkout/OrderConfirmationPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
      <Routes>
        {/* Every child route renders inside the layout's <Outlet />. */}
        <Route element={<StorefrontLayout />}>
          <Route index element={<HomePage />} />
          <Route path="books" element={<CataloguePage />} />
          <Route path="books/:bookId" element={<BookDetailsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="account" element={<ComingSoonPage title="Your account" />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}
