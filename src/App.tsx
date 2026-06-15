import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ProductListingPage from './pages/ProductListingPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import OrderFormPage from './pages/OrderFormPage'
import AdminOrdersPage from './pages/AdminOrdersPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/kategorii/:categoryId" element={<ProductListingPage />} />
        <Route path="/kategorii/:categoryId/:productId" element={<ProductDetailsPage />} />
        <Route path="/porachka" element={<OrderFormPage />} />
        <Route path="/admin/orders" element={<AdminOrdersPage />} />
      </Route>
    </Routes>
  )
}

export default App
