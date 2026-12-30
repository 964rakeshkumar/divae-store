import { Outlet } from 'react-router-dom'
import BagDrawer from './BagDrawer'
import Footer from './Footer'
import Header from './Header'
import SearchOverlay from './SearchOverlay'

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
      <BagDrawer />
      <SearchOverlay />
    </>
  )
}
