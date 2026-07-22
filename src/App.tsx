import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Catalog } from './pages/Catalog'
import { CategoryPage } from './pages/CategoryPage'
import { Enquire } from './pages/Enquire'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="catalog/:slug" element={<CategoryPage />} />
          <Route path="enquire" element={<Enquire />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
