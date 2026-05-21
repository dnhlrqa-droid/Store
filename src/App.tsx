
import { Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout'
import HomeProdects from './pages/Home.Prodects'
import InfoProjuct from './pages/InfoProjuct'
import About from './pages/AboutProject'
import ContactPage from './pages/Contact'
import Favorites from './pages/Favorites'
import { GlobalDialogProvider } from './context/DialogContext'
import { GlobalDialog } from './global/GlobalDialog'
import ToastProvider from './context/ToastContext'
import GlobalToast from './global/GlobalToast'
import PaymentPage from './pages/PaymentPage'
import OrdersPage from './pages/Shopping'
import Login from './pages/Login'
//import Signup from './pages/Signup'
import UnauthorizedPage from './errors/ProtectedRoute'
import SearchProvider from './context/SearchContext'
import Home from './home/Home'
import { ProviderCategoryContext } from './context/CategorysFilterProjects'




function App() {
  
  return (
    <>
    <ProviderCategoryContext>
        <ToastProvider>
          <GlobalDialogProvider>
            <SearchProvider>
              <GlobalToast />
              <GlobalDialog />
              <Routes>
                  <Route path='/' element={<Home />} />
                  <Route path="/HomeProdects" element={<Layout />}>
                      <Route index element={<HomeProdects />} />
                      <Route path='InfoProjuct/:id' element={<InfoProjuct />} />
                      <Route path='Favorites' element={<Favorites />} />
                      <Route path="OrdersPage" element={<OrdersPage />} />
                  </Route>
                      <Route path="about" element={<About />} />
                      <Route path="contact" element={<ContactPage />} />
                      <Route path="PaymentPage" element={<PaymentPage />} />
                      <Route path="Login" element={<Login />} />
                      {/* <Route path="Signup" element={<Signup />} /> */}
                      <Route path="*" element={<UnauthorizedPage
                      title='حدث خطا ' 
                      message="عذراً هذه الصفحة غير متاحة" 
                      />} />
              </Routes>
            </SearchProvider>
          </GlobalDialogProvider>
        </ToastProvider>
    </ProviderCategoryContext>
  
    </>
  )
}

export default App
