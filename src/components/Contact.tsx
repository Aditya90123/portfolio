import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>

        <div className="contact-flex">
          {/* Contact Info */}
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:aditya_garje@cosmoinstrumentsindia.com" data-cursor="disable">
                aditya_garje@cosmoinstrumentsindia.com
              </a>
            </p>

            <h4>Phone</h4>
            <p>
              <a href="tel:+917499514303" data-cursor="disable">
                +91 7499514303
              </a>
            </p>
          </div>

          {/* Social Links (GitHub removed) */}
          <div className="contact-box">
            <h4>Social</h4>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>

            <a
              href="https://x.com"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Twitter <MdArrowOutward />
            </a>

            <a
              href="https://www.instagram.com/a4itya.___?igsh=MWI4enRoOTkyMXo2dg%3D%3D&utm_source=qr"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>

          {/* Credit */}
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Aditya Garje</span>
            </h2>

            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
