import { BrowserRouter, Routes, Route } from 'react-router'

import NavBar from './components/NavBar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import EventFeedBack from './pages/EventFeedBack'
import BookRequest from './pages/BookRequest'

import './App.css'

export default function App() {

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/eventFeedback" element={<EventFeedBack />} />
          <Route path="/bookRequest" element={<BookRequest />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}