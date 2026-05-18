import { Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import AboutPage from '../pages/AboutPage.jsx'
import AdminPage from '../pages/AdminPage.jsx'
import AuthPage from '../pages/AuthPage.jsx'
import BookingPage from '../pages/BookingPage.jsx'
import ContactPage from '../pages/ContactPage.jsx'
import DestinationsPage from '../pages/DestinationsPage.jsx'
import GalleryPage from '../pages/GalleryPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import PackagesPage from '../pages/PackagesPage.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />} path="/">
        <Route index element={<HomePage />} />
        <Route element={<DestinationsPage />} path="destinations" />
        <Route element={<PackagesPage />} path="packages" />
        <Route element={<GalleryPage />} path="gallery" />
        <Route element={<AboutPage />} path="about" />
        <Route element={<ContactPage />} path="contact" />
        <Route element={<BookingPage />} path="booking" />
        <Route element={<AuthPage />} path="login" />
        <Route element={<AdminPage />} path="admin" />
      </Route>
    </Routes>
  )
}

export default AppRoutes
