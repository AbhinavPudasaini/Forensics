import { useState } from 'react'
import Initial from './initial_page'
import Image from './Image'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Initial />} />
          <Route path='/img' element={<Image />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
