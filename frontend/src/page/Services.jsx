import "react";
import "./Services.css";
import Navbar from "../components/Navbar";

function Services() {
  return (
    <>

    <Navbar/>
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
    </>
  );
}

export default Services;