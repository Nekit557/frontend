import { useState } from 'react'
import './App.css'
import MainPage from './pages/MainPage.jsx'
import { Route, Router, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import HistoryPage from './pages/HistoryPage.jsx'
import AddPage from './pages/AddPage.jsx'
import BudgetPage from './pages/BudgetPage.jsx'
import SettingsPage from './pages/SetingsPage.jsx'

function App() {

  return <>

  <div className="h-screen w-full bg-[#F3F4F8]">
    <Routes>
      <Route path='/' element={<MainPage/>}></Route>
      <Route path='/history' element={<HistoryPage/>}></Route>
      <Route path='/add' element={<AddPage/>}></Route>
      <Route path='/budget' element={<BudgetPage/>}></Route>2
      <Route path='/settings' element={<SettingsPage/>}></Route>
    </Routes>

  </div>
  </>
  
}

export default App
