

import { Container } from 'react-bootstrap'
import './App.css'
import Header from './assets/components/Header'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Dettagli from './pages/Dettagli'
import Salvate from './pages/Salvate'

function App() {

  return (
    <>
    <Header/>
    <Container>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/notizie' element={<Dettagli/>}/>
        <Route path='/salvate' element={<Salvate/>}/>
      </Routes>
    </Container>
    </>
  )
}

export default App
