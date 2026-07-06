// src/pages/Home.js
import 'react';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <>
    <Navbar />
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section id="home" className="bg-white py-5">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 animate__animated animate__fadeInLeft">
              <span className="badge rounded-pill bg-primary-subtle text-primary mb-3 px-3 py-2">
                Trusted Medical Professionals
              </span>
              <h1 className="display-3 fw-bold text-dark mb-4">
                Quality Care <br />
                <span className="text-primary">Starts Here.</span>
              </h1>
              <p className="lead text-muted mb-5">
                Our platform connects you with top-rated doctors and manages your medical history seamlessly through our secure appointment system.
              </p>
              <div className="d-flex gap-3">
                <a href="/register" className="btn btn-primary btn-lg px-4 rounded-pill shadow-lg hover-up">
                  Book Appointment
                </a>
                <a href="#services" className="btn btn-outline-secondary btn-lg px-4 rounded-pill">
                  View Services
                </a>
              </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0 text-center animate__animated animate__zoomIn">
              <div className="position-relative">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
                  alt="Doctor" 
                  className="img-fluid rounded-5 shadow-2xl" 
                />
                {/* Floating Stats Decoration */}
                <div className="position-absolute bottom-0 start-0 bg-white p-3 shadow rounded-4 m-3 animate__animated animate__bounceInUp animate__delay-1s">
                  <h5 className="mb-0 fw-bold">24/7</h5>
                  <small className="text-muted">Emergency Care</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
       <section className="services-section" id="services">

        <div className="container">

          <div className="text-center mb-5">

            <h2>Our Services</h2>

            <p>
              Modern healthcare facilities with online appointment management.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-lg-4">
              <div className="service-card">

                <img
                  src="https://cdn-icons-png.flaticon.com/512/2785/2785544.png"
                  alt=""
                />

                <h4>Doctor Appointment</h4>

                <p>
                  Book appointments with experienced doctors easily.
                </p>

              </div>
            </div>

            <div className="col-lg-4">
              <div className="service-card">

                <img
                  src="https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
                  alt=""
                />

                <h4>Emergency Support</h4>

                <p>
                  Fast and secure healthcare support for emergency cases.
                </p>

              </div>
            </div>

            <div className="col-lg-4">
              <div className="service-card">

                <img
                  src="https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
                  alt=""
                />

                <h4>Medical Records</h4>

                <p>
                  Maintain and access patient medical records online.
                </p>

              </div>
            </div>

          </div>

        </div>

      </section>
 

      {/* ABOUT US WITH ANIMATION */}
      <section id="about" className="py-5">
        <div className="container py-5">
          <div className="row align-items-center">
             <div className="col-md-6 animate__animated animate__slideInLeft">
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                  className="img-fluid rounded-4 shadow" 
                  alt="Hospital" 
                />
             </div>
             <div className="col-md-6 animate__animated animate__slideInRight mt-4 mt-md-0">
                <h2 className="fw-bold mb-4">Why Choose HealthCare+?</h2>
                <p className="text-muted fs-5">
                  We provide a unified dashboard for patients to update profiles, check notifications, and manage health reports securely.
                </p>
                <ul className="list-unstyled">
                  <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i> Verified Specialist Doctors</li>
                  <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i> Instant Notifications</li>
                  <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2"></i> Role-Based Access Control</li>
                </ul>
             </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">

        <div className="container">

          <div className="text-center mb-5">

            <h2>Contact Us</h2>

            <p>Get in touch with our healthcare team.</p>

          </div>

          <div className="row">

            <div className="col-lg-6">

              <img
                src="https://img.freepik.com/free-vector/customer-support-flat-design-illustration_23-2148889374.jpg"
                alt=""
                className="img-fluid contact-image"
              />

            </div>

            <div className="col-lg-6">

              <form className="contact-form">

                <input
                  type="text"
                  placeholder="Enter Name"
                  className="form-control mb-3"
                />

                <input
                  type="email"
                  placeholder="Enter Email"
                  className="form-control mb-3"
                />

                <textarea
                  rows="5"
                  placeholder="Enter Message"
                  className="form-control mb-3"
                ></textarea>

                <button className="btn btn-primary w-100">
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
    </>
  );
};

export default Home;