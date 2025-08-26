import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="container-about">
      <div className="details">
        <h1>Contact Us</h1>
        <div className="social-icons">
          <a
            href="https://www.instagram.com/shikharai1828"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} size="1x" />
          </a>
          <a
            href="https://www.linkedin.com/in/shikharai1828"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} size="1x" />
          </a>
          <a href="mailto:shikhalawjeeminurai1828@gmail.com">
            <FontAwesomeIcon icon={faEnvelope} size="1x" />
          </a>
          <a
            href="https://github.com/shikharai1828"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faGithub} size="1x" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
