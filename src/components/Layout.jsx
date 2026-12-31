import { Outlet, useLocation, useSearchParams } from 'react-router-dom'
import BagDrawer from './BagDrawer'
import BottomNav from './BottomNav'
import ChatPanel from './ChatPanel'
import Footer from './Footer'
import Header from './Header'
import SearchOverlay from './SearchOverlay'
import SubcategoryChips from './SubcategoryChips'

export default function Layout() {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const showShopNav = pathname === '/shop' && Boolean(params.get('category'))

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      {showShopNav && (
        <div className="shop-nav">
          <div className="wrap">
            <SubcategoryChips />
          </div>
        </div>
      )}
      <main id="content">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <BagDrawer />
      <SearchOverlay />
      <ChatPanel />
    </>
  )
}
