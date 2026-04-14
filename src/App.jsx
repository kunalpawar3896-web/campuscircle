import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './components/AppContext'
import Navbar from './components/Navbar'
import Toast from './components/Toast'
import Landing from './pages/Landing'
import Feed from './pages/Feed'
import RequestDetail from './pages/RequestDetail'
import OfferHelp from './pages/OfferHelp'
import Profile from './pages/Profile'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/*" element={
            <>
              <Navbar />
              <Routes>
                <Route path="/feed" element={<Feed />} />
                <Route path="/request/:id" element={<RequestDetail />} />
                <Route path="/offer" element={<OfferHelp />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/feed" />} />
              </Routes>
              <Toast />
            </>
          } />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
