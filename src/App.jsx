import { createContext, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import ProtectedRoute from './ProtectedRoute'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import OtherChannel from './pages/OtherChannel'
import Video from './pages/Video'
import MainLayout from './components/MainLayout'
import MyChannel from './pages/MyChannel'
import CreateVideo from './pages/CreateVideo'
import UpdateVideo from './pages/UpdateVideo'

export const userContext = createContext()

function App() {
  const [user, setUser] = useState(() => Boolean(localStorage.getItem('token')))
  return (
    <>
      <BrowserRouter>
        <userContext.Provider value={{ user, setUser }}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route element={<ProtectedRoute />}>
                <Route path='/my-channel' element={<MyChannel />} />
                <Route path='/create-video' element={<CreateVideo />} />
                <Route path='/update-video/:uuid' element={<UpdateVideo />} />
              </Route>
              <Route path='/register' element={<Register />} />
              <Route path='/login' element={<Login />} />
              <Route path='/' element={<Home />} />
              <Route path='/video/:uuid' element={<Video />} />
              <Route path='/other-channel/:nickname' element={<OtherChannel />} />
            </Route>
          </Routes>
        </userContext.Provider>
      </BrowserRouter>
    </>
  )
}

export default App
