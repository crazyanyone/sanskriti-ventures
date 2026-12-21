import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CatalogProvider } from './data/CatalogContext'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Catalog } from './pages/Catalog'
import { CategoryPage } from './pages/CategoryPage'
import { Products } from './pages/Products'
import { ProductPage } from './pages/ProductPage'
import { CorporateSolutions } from './pages/CorporateSolutions'
import { Contact } from './pages/Contact'
import { Enquire } from './pages/Enquire'
import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminLogin } from './pages/admin/AdminLogin'
import { AdminDashboard } from './pages/admin/AdminDashboard'

export default function App() {
  return (
    <CatalogProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="catalog/:slug" element={<CategoryPage />} />
            <Route path="products" element={<Products />} />
            <Route path="products/:id" element={<ProductPage />} />
            <Route path="corporate-solutions" element={<CorporateSolutions />} />
            <Route path="contact" element={<Contact />} />
            <Route path="enquire" element={<Enquire />} />
          </Route>
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CatalogProvider>
  )
}
