import './App.css'
import NotFoundPage from './pages/NotFoundPage.tsx'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
// import store from "./store/store";

import HomePage from "./pages/HomePage/HomePage.tsx"
import ToastCustom from './components/Toast/ToastCustom.tsx'
import HeaderMenu from './components/Header/HeaderMenu.tsx'
import { LoginPage } from './pages/LoginPage.tsx'
import { RegisterPage } from './pages/RegisterPage.tsx'

function App() {
  return (
    
  <div className='App'>
      <BrowserRouter>
      <ToastCustom/>
      <HeaderMenu/>
       <Routes>
       <Route path="/" element={<HomePage />} />
       <Route path="/Login" element={<LoginPage />} />
       <Route path="/Register" element={<RegisterPage />} />
       <Route path="*" element={<NotFoundPage />} />
       </Routes>
       
      </BrowserRouter>
  </div>
  )
}

export default App
