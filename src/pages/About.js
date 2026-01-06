import React from "react";
import "./About.css";
import profile from "../assets/profile.jpg";

function About() {
  return (
    <div className="about-wrapper">
      <h1 className="title">About Me</h1>
      <div className="about-content">

        {/* LEFT SIDE: Profile Image */}
        <div className="about-left">
          <img 
            src={profile} 
            alt="My Pic"
            className="profile-img"
          />
        </div>

        {/* RIGHT SIDE: About Text */}
        <div className="about-right">
          <p className="about-text">
            I am a dedicated web developer with strong expertise in React, JavaScript, Springboot, Java  and modern web technologies. I specialize in building responsive, scalable, and user-centric web applications that deliver seamless user experiences and robust performance.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;
