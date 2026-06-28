import {Routes, Route} from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from "./components/layout/Navbar/Navbar";
import Footer from './components/layout/Footer/Footer';
import GalleryPage from './pages/Gallery/GalleryPage';
import Register from './pages/Auth/Register';
import {Toaster} from 'react-hot-toast';
import Login from './pages/Auth/Login';
import AllDoctors from './pages/Doctors/AllDoctors';
import Appointment from './pages/Doctors/Appointment';
import UserProfile from './pages/User/UserProfile';
import MyAppointments from './pages/User/MyAppointments';
function App() {

  return (
    <>
    <Navbar/>
    <Toaster/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/gallery' element={<GalleryPage />} />
         <Route path="/login" element={<Login />} />
         <Route path='/register' element={<Register />} />
         <Route path='/doctors' element={<AllDoctors />} />
         <Route path='/appointments/:id' element={<Appointment />} />
          <Route path='/user/profile' element={<UserProfile />} />
       <Route path='/user/appointments' element={<MyAppointments />} />
      </Routes>
    <Footer/>
    </>
  )
}

export default App
