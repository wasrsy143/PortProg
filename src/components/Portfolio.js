import React, { useState } from "react";
import "./Portfolio.css";
import warmage from "../assets/warmage.jpg";
import system from "../assets/system.png";
import newImage from "../assets/new.png"; // ✅ renamed variable
import newMeg from "../assets/message.png";

function Portfolio() {
  const [menuActive, setMenuActive] = useState(false);

  return React.createElement(
    React.Fragment,
    null,

    // Header
   // Header
React.createElement(
  "header",
  { className: "header" },
  React.createElement(
    "a",
    { href: "#", className: "logo" },
    React.createElement("span", null, "Warh Lee Gerald")
  ),
  React.createElement(
    "ul",
    { className: `nav-links ${menuActive ? "active" : ""}` },
    ["about", "experience", "projects", "contact"].map((item) =>
      React.createElement(
        "li",
        { key: item },
        React.createElement(
          "a",
          { href: `#${item}` },
          item.charAt(0).toUpperCase() + item.slice(1)
        )
      )
    )
  ),
  React.createElement("i", {
    className: "fa-solid fa-bars",
    id: "menu-icon",
    onClick: () => setMenuActive(!menuActive),
  }),
  // ✅ GitHub button linked properly
  React.createElement(
    "button",
    {
      className: "visit-btn",
      onClick: () => window.open("https://github.com/wasrsy143", "_blank"),
    },
    "Visit Github"
  )
),


    // About section
    React.createElement(
      "section",
      { id: "about", className: "about" },
      React.createElement(
        "div",
        { className: "about-container" },
        React.createElement("img", { src: warmage, alt: "profile" }),
        React.createElement(
          "div",
          { className: "info-box" },
          React.createElement(
            "div",
            { className: "text" },
            React.createElement("h3", null, "Hi, I'm"),
            React.createElement("h1", null, "Warh Lee"),
            React.createElement("span", null, "Future Programmer")
          ),
          React.createElement(
            "div",
            { className: "btn-group" },
            React.createElement("div", { className: "btn" }, "Download CV"),
            React.createElement("div", { className: "btn" }, "Contact")
          ),
          React.createElement(
            "div",
            { className: "socials" },
            React.createElement("i", { className: "fa-brands fa-github" }),
            React.createElement("i", { className: "fa-brands fa-linkedin" })
          )
        )
      )
    ),

    // Experience section
React.createElement(
  "section",
  { id: "experience", className: "experience" },
  React.createElement("h2", { className: "section-title" }, "Experience"),
  React.createElement(
    "div",
    { className: "experience-info" },
    React.createElement(
      "div",
      { className: "grid" },
      [
        {
          icon: "fa-code",
          title: "Frontend Development",
          desc: "Building responsive and interactive web interfaces using modern frameworks and clean UI principles.",
        },
        {
          icon: "fa-square-poll-vertical",
          title: "Graphic Design",
          desc: "Designing visually appealing layouts, graphics, and branding materials that enhance user engagement.",
        },
        {
          icon: "fa-laptop-code",
          title: "System Design",
          desc: "Planning and structuring efficient web systems with organized databases and optimized workflows.",
        },
        {
          icon: "fa-section",
          title: "Content Section",
          desc: "Creating well-structured and dynamic sections that present information clearly and attractively.",
        },
      ].map((item, i) =>
        React.createElement(
          "div",
          { className: "grid-card", key: i },
          React.createElement("i", { className: `fa-solid ${item.icon}` }),
          React.createElement("span", null, item.title),
          React.createElement("h3", null, "Currently Learning"),
          React.createElement("p", null, item.desc)
        )
      )
    ),
    React.createElement("img", { src: warmage, alt: "experience" })
  )
),


    // Projects section
    React.createElement(
      "section",
      { id: "projects", className: "projects" },
      React.createElement("h2", { className: "section-title" }, "Recent Projects"),
      React.createElement(
        "div",
        { className: "projects-grid" },

        // Project 1 ✅ FIXED (missing comma was here)
        React.createElement(
          "div",
          { className: "project-card ongoing" },
          React.createElement("span", { className: "status-badge" }, "Ongoing"),
          React.createElement("img", { src: newImage, alt: "project 1" }),
          React.createElement("h3", null, "OJT Attendance System"),
          React.createElement(
            "p",
            null,
            "An online attendance tracking web app for interns and coordinators."
          ),
          React.createElement(
            "div",
            { className: "btn-group" },
            React.createElement("div", { className: "btn" }, "Use Demo"),
            React.createElement("div", { className: "btn" }, "Github Demo")
          )
        ),

        // Project 2
        React.createElement(
          "div",
          { className: "project-card" },
          React.createElement("img", { src: system, alt: "project 2" }),
          React.createElement("h3", null, "Supply Chain Management"),
          React.createElement(
            "p",
            null,
  "A web-based system built with Laravel and React to monitor, manage, and streamline supply and inventory operations."
          ),
          React.createElement(
            "div",
            { className: "btn-group" },
            React.createElement("div", { className: "btn" }, "Use Demo"),
            React.createElement("div", { className: "btn" }, "Github Demo")
          )
        ),

        // Project 3
        React.createElement(
          "div",
          { className: "project-card" },
          React.createElement("img", { src: newMeg, alt: "project 3" }),
          React.createElement("h3", null, "Messaging System"),
          React.createElement(
            "p",
            null,
    "A real-time web messaging system that allows users to send and receive messages instantly with a clean and intuitive interface."
          ),
          React.createElement(
            "div",
            { className: "btn-group" },
            React.createElement("div", { className: "btn" }, "Use Demo"),
            React.createElement("div", { className: "btn" }, "Github Demo")
          )
        )
      )
    ),

    // Contact section
    React.createElement(
      "section",
      { className: "contact", id: "contact" },
      React.createElement(
        "div",
        { className: "input-box" },
        React.createElement("h2", { className: "section-title" }, "Contact Me"),
        React.createElement(
          "div",
          { className: "input" },
          React.createElement("input", {
            type: "text",
            placeholder: "example@gmail.com",
          }),
          React.createElement("i", { className: "fa-solid fa-envelope" })
        ),
        React.createElement("div", { className: "btn" }, "Submit")
      )
    ),

    // Footer
    React.createElement(
      "footer",
      null,
      React.createElement(
        "ul",
        null,
        ["about", "experience", "projects", "contact"].map((item) =>
          React.createElement(
            "li",
            { key: item },
            React.createElement(
              "a",
              { href: `#${item}` },
              item.charAt(0).toUpperCase() + item.slice(1)
            )
          )
        )
      ),
      React.createElement(
        "p",
        { className: "copyright" },
        "All Rights Reserved | Warh Lee"
      )
    )
  );
}

export default Portfolio;
