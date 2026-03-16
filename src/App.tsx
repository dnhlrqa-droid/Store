
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Home from './home/Home'
import InfoProjuct from './info-pojuct/InfoProjuct'
import About from './about-project/AboutProject'
import ContactPage from './contact/Contact'
import Favorites from './favorites/Favorites'
import { GlobalDialogProvider } from './context/DialogContext'
import { GlobalDialog } from './global/GlobalDialog'
import ToastProvider from './context/ToastContext'
import GlobalToast from './global/GlobalToast'
import PaymentPage from './payment-page/PaymentPage'
import OrdersPage from './shopping/Shopping'
import Login from './log/Login'
import Signup from './log/Signup'
import UnauthorizedPage from './errors/ProtectedRoute'
import SearchProvider from './context/SearchContext'




function App() {
  
  return (
    <>
      <ToastProvider>
        <GlobalDialogProvider>
          <SearchProvider>
            <GlobalToast />
            <GlobalDialog />
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path='InfoProjuct/:id' element={<InfoProjuct />} />
                    <Route path='Favorites' element={<Favorites />} />
                    <Route path="OrdersPage" element={<OrdersPage />} />
                </Route>
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<ContactPage />} />
                    <Route path="PaymentPage" element={<PaymentPage />} />
                    <Route path="Login" element={<Login />} />
                    <Route path="Signup" element={<Signup />} />
                    <Route path="*" element={<UnauthorizedPage
                     title='حدث خطا ' 
                     message="عذراً هذه الصفحة غير متاحة" 
                     />} />
            </Routes>
          </SearchProvider>
        </GlobalDialogProvider>
      </ToastProvider>
    </>
  )
}

export default App
