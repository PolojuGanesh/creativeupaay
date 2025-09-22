import React, { useContext } from "react";
import {
  IoCalendarClearOutline,
  IoNotificationsOutline,
  IoSearch,
} from "react-icons/io5";
import { TbMessageQuestion } from "react-icons/tb";
import { AppContext } from "../context";
import "./index.css";

const Navbar = () => {
  const { setSearchTerm } = useContext(AppContext);

  return (
    <nav className="navbar-container">
      <div className="left-part-navbar">
        <p>Project M.</p>
        <div className="icon-input">
          <IoSearch />
          <input
            type="text"
            placeholder="Search for anything..."
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="right-part-navbar">
        <div className="right-icons-container">
          <IoCalendarClearOutline />
          <TbMessageQuestion />
          <IoNotificationsOutline />
        </div>
        <div className="profile">
          <div className="profile-name">
            <p>Palak Jain</p>
            <p>Rajasthan, India</p>
          </div>
          <div className="profile-image">
            <img src="images/profile.png" alt="profile" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
