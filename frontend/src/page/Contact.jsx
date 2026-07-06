import "react";
import "./Contact.css";
import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
    <Navbar/>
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
    </>
  );
}

export default Contact;