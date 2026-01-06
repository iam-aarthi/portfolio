import React from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.jpg";
import { IoCall } from "react-icons/io5";

function Contact() {
  return (
    <div className="contact-wrapper">
      {/* LEFT SIDE: Contact Info */}
      <div className="contact-left">
        <h1>Contact Me</h1>
        <div className="contact-info">
          <a href="mailto:aarthi.eng25@gmail.com">
            <FaEnvelope className="contact-icon" /> aarthi.eng25@gmail.com
          </a>

          <a href="tel:+917845464196">
            <IoCall className="contact-icon" /> +91 7845464196
          </a>

          <a
            href="https://github.com/iam-aarthi"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub className="contact-icon" /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/aarthi-thirumurugan-a84a08315/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin className="contact-icon" /> LinkedIn
          </a>
        </div>
      </div>

      {/* RIGHT SIDE: Profile Image */}
      <div className="contact-right">
        <img src={profile} alt="profile" className="profile-img" />
      </div>
    </div>
  );
}

export default Contact;
