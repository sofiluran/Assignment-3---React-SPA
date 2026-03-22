import { useState } from 'react'
import Navbar from './components/Navbar'
import Rooms from './components/Rooms'
import Spa from './components/Spa'
import Home from './components/Home'
import Footer from './components/Footer'

function App() {
  const [page, setPage] = useState(null)

  return (
    <>
      <Navbar updateFunction={setPage}/>
      {page === "Rooms" && <Rooms /> } 
      {page === "Spa" && <Spa  />} 
      {!page && <Home />}
      <Footer />
    </>
  )
}

export default App
