import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import StudentForm from './StudentForm'
import ProductForm from './ProductForm'
import EmployeeForm from './EmployeeForm'
import BankForm from './Bankform'
import LoginForm from './LoginForm'
import RegistrationForm from './RegistrationForm'
import ContactForm from './Contactform'
import FeedbackForm from './FeedbackForm'
import HospitalForm from './HospitalForm'
import LibraryForm from './LibraryForm'
import VehicleForm from './VehicleForm'
import CollegeAdmissionForm from './CollegeAdmissionForm'
import HotelBookingForm from './HotelBookingForm'
import MovieBookingForm from './MovieBookingForm'
import CustomerForm from './CustomerForm'
import CourierForm from './CourierForm'
import GymMembershipForm from './GymMembershipForm'
import './App.css'


function App() {

  const [form, setForm] = useState("");

  return (
    <div style={{ textAlign: "center" }}>

      <h1>React Forms</h1>

      <button onClick={() => setForm("student")}>Student</button>
      <button onClick={() => setForm("employee")}>Employee</button>
      <button onClick={() => setForm("product")}>Product</button>
      <button onClick={() => setForm("customer")}>Customer</button>
      <button onClick={() => setForm("bank")}>Bank</button>
      <button onClick={() => setForm("login")}>Login</button>
      <button onClick={() => setForm("registration")}>Registration</button>
      <button onClick={() => setForm("contact")}>Contact</button>
      <button onClick={() => setForm("feedback")}>Feedback</button>
      <button onClick={() => setForm("hospital")}>Hospital</button>
      <button onClick={() => setForm("library")}>Library</button>
      <button onClick={() => setForm("vehicle")}>Vehicle</button>
      <button onClick={() => setForm("college")}>College</button>
      <button onClick={() => setForm("hotel")}>Hotel</button>
      <button onClick={() => setForm("movie")}>Movie</button>
      <button onClick={() => setForm("Courier")}>Courier</button>
      <button onClick={() => setForm("GymMembership")}>Gym Membership</button>


      <hr />

      {form === "student" && <StudentForm />}
      {form === "employee" && <EmployeeForm />}
      {form === "product" && <ProductForm />}
      {form === "customer" && <CustomerForm />}
      {form === "bank" && <BankForm />}
      {form === "login" && <LoginForm />}
      {form === "registration" && <RegistrationForm />}
      {form === "contact" && <ContactForm />}
      {form === "feedback" && <FeedbackForm />}
      {form === "hospital" && <HospitalForm />}
      {form === "library" && <LibraryForm />}
      {form === "vehicle" && <VehicleForm />}
      {form === "college" && <CollegeAdmissionForm />}
      {form === "hotel" && <HotelBookingForm />}
      {form === "movie" && <MovieBookingForm />}
      {form === "Courier" && <CourierForm />}
      {form === "GymMembership" && <GymMembershipForm />}

    

    {/* <StudentForm/>
    <EmployeeForm/>
    <ProductForm/>
    <BankForm/>
    <LoginForm/>
    <RegistrationForm/>
    <ContactForm/>
    <FeedbackForm/>
    <HospitalForm/>
    <LibraryForm/>
    <VehicleForm/>
    <CollegeAdmissionForm/>
    <HotelBookingForm/>
    <MovieBookingForm/>
    <CustomerForm/> */}
      {/* <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section> */}
    </div>
  )
}

export default App
