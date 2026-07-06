
import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './page/Home'
import About from './page/About'
import Services from './page/Services'
import Contact from './page/Contact'
import Login from './page/Login'
import Register from './page/Register'
import Doctors from './page/Doctors'
import DoctorDetails from './page/DoctorDetails'
import BookAppointment
  from "./page/BookAppointment";

import MyAppointments
  from "./page/MyAppointments";
import PatientDashboard from "./page/PatientDashboard";
import Notifications from './page/Notifications'
import Profile from './page/Profile'
import DoctorDashboard
from "./page/DoctorDashboard";
import DoctorAppointments from './page/DoctorAppointments '
import DoctorPatients from './page/DoctorPatients'
import DoctorProfile from './page/DoctorProfile '
import DoctorNotifications from './page/DoctorNotifications'
import DoctorAvailability from './page/DoctorAvailability'

import AdminLayout from "./components/AdminLayout";
import DoctorReports from './page/DoctorReports'
import AdminDashboard from "./page/AdminDashboard";
import AdminDoctors from "./admin/AdminDoctors";
import AddDoctor from "./admin/AddDoctor";
import AdminPatients from "./admin/AdminPatients";
import AdminAppointments from "./admin/AdminAppointments";
import AdminProfile from './admin/AdminProfile'
import DoctorCreateReport from './page/DoctorCreateReport'
import PatientReports from './page/PatientReports'
function App() {


  return (
    <>

    
      <Routes>
        
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/contact' element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctors" element={<Doctors />} />

        <Route path="/doctor/:id" element={<DoctorDetails />} />
        <Route
          path="/book-appointment/:id"
          element={<BookAppointment />}
        />
        <Route
          path="/my-appointments"
          element={<MyAppointments />}
        />
        <Route
          path="/patient/dashboard"
          element={<PatientDashboard />}
        />
        <Route path='/notification' element={<Notifications />} />


        <Route path='/profile' element={<Profile />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />}/>
        <Route
  path="/doctor-appointments"
  element={<DoctorAppointments />}
/>
<Route
  path="/doctor-patients"
  element={<DoctorPatients />}
/>
<Route
  path="/doctor-profile"
  element={<DoctorProfile />}
/>
<Route path='/doctorNotifications' element={<DoctorNotifications/>}/>

<Route
  path="/doctor-availability"
  element={<DoctorAvailability />}
/>

<Route path="/admin" element={<AdminLayout />}/>

  <Route
    path="/admin/dashboard"
    element={<AdminDashboard />}
  />

  <Route
    path="/admin/doctors"
    element={<AdminDoctors />}
  />

  <Route
    path="/admin/add-doctor"
    element={<AddDoctor />}
  />

  <Route
    path="/admin/patients"
    element={<AdminPatients />}
  />

  <Route
    path="/admin/appointments"
    element={<AdminAppointments />}
  />

  <Route path='/admin/profile' element={<AdminProfile/>}/>
<Route
  path="/doctor/create-report"
  element={<DoctorCreateReport />}
/>    <Route path='/patient/report' element={<PatientReports/>}/>

<Route path='/doctor/patient-report' element={<DoctorReports/>}/>
   </Routes>

    </>
  )
}

export default App
