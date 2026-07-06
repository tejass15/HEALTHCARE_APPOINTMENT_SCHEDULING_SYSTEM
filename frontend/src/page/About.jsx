import "react";
import "./About.css"
import Navbar from "../components/Navbar";

function About() {
  return (
    <>
    <Navbar />
      <section className="about-section" id="about">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">
              <img
                src="https://img.freepik.com/free-vector/medical-team-concept-illustration_114360-1515.jpg"
                alt="About"
                className="img-fluid about-image"
              />
            </div>

            <div className="col-lg-6">

              <h2>About Our Healthcare System</h2>

              <p>
                Our Healthcare Appointment Scheduling System helps patients
                easily connect with doctors online. Patients can search doctors,
                book appointments, manage schedules, and receive notifications.
              </p>

              <p>
                This system provides secure, fast, and user-friendly healthcare
                services with modern technology.
              </p>

              <button className="btn btn-primary mt-3">
                Learn More
              </button>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default About;