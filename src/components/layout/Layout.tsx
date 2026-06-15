import { Outlet } from 'react-router-dom'
import { useScrollToHash } from '../../hooks/useScrollToHash'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  useScrollToHash()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
