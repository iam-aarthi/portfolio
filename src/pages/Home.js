import React from "react";
import "./Home.css";
import profile from "../assets/profile.jpg";

const Home = () => {
  return (
    <div className="home-wrapper">

      {/* LEFT SIDE TEXT */}
      <div className="text-section">
        <h1 className="title">Hi, I am Aarthi</h1>

        {/* Your original typing animation */}
        <p className="typing-animation">
          I am a dedicated web developer with strong expertise in React, JavaScript, and modern web technologies. I specialize in building responsive, scalable, and user-centric web applications that deliver seamless user experiences and robust performance.
        </p>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="image-section">
        <img src={profile} alt="profile" className="profile-img" />
      </div>

    </div>
  );
};

export default Home;
