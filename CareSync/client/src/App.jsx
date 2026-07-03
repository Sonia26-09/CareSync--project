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
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { reset } from './redux/slice/authSlice';
import { getLoginUserDetails } from './redux/actions/authActions';
import AppointmentDetails from './pages/User/AppointmentDetails';
import ResetPassword from "./pages/User/ResetPassword";
function App() {
   const dispatch = useDispatch();

  useEffect(()=>{
   dispatch(reset());
   const localData=localStorage.getItem('appData');
   const appData = JSON.parse(localData);
   if (appData) {
    const id = appData?.user?._id;
     dispatch(getLoginUserDetails(id));
   }
   }, [dispatch]);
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
         <Route path='/doctors/:id' element={<Appointment />} />
          <Route path='/user/profile' element={<UserProfile />} />
       <Route path='/user/appointments' element={<MyAppointments />} />
       <Route path='/user/appointments/:id' element={<AppointmentDetails />} />
        <Route path='/user/reset-password/:id' element={<ResetPassword />} />
      </Routes>
    <Footer/>
    </>
  )
}

export default App
