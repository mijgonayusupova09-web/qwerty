import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout'
import Home from "./pages/home"
import Sync from './pages/acync'
import  Acync  from './pages/acync'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout/>}>
            <Route index element={<Home/>} />
            <Route path='/home' element={<Home/>} />
            <Route path='/acync' element={<Acync/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
