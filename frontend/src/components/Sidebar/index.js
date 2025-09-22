import React from "react";
import {
  IoHomeOutline,
  IoChatbubbleOutline,
  IoCheckmarkDoneOutline,
  IoPeopleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import "./index.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <h2 className="logo">Project M.</h2>
        <span className="collapse-icon">≪</span>
      </div>

      {/* Main Menu */}
      <ul className="sidebar-menu">
        <li className="menu-item active">
          <IoHomeOutline className="menu-icon" />
          <span>Home</span>
        </li>
        <li className="menu-item">
          <IoChatbubbleOutline className="menu-icon" />
          <span>Messages</span>
        </li>
        <li className="menu-item">
          <IoCheckmarkDoneOutline className="menu-icon" />
          <span>Tasks</span>
        </li>
        <li className="menu-item">
          <IoPeopleOutline className="menu-icon" />
          <span>Members</span>
        </li>
        <li className="menu-item">
          <IoSettingsOutline className="menu-icon" />
          <span>Settings</span>
        </li>
      </ul>

      {/* Projects */}
      <div className="projects-section">
        <p className="section-title">MY PROJECTS</p>
        <ul>
          <li className="project-item active">Mobile App</li>
          <li className="project-item">Website Redesign</li>
          <li className="project-item">Design System</li>
          <li className="project-item">Wireframes</li>
        </ul>
      </div>

      {/* Thoughts Time */}
      <div className="thoughts-card">
        <h4>Thoughts Time</h4>
        <p>
          We don’t have any notice for you, till then you can share your
          thoughts with your peers.
        </p>
        <button>Write a message</button>
      </div>
    </aside>
  );
};

export default Sidebar;
