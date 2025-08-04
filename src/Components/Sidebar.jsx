import { useState } from 'react';
import React from 'react';
import logo from '/img/books.gif';
import { Link, useLocation } from 'react-router-dom';


const Sidebar = ({ position }) => {

  // console.log("position in Sidebar:",position);
  
  const location = useLocation();
  const fileName = location.pathname.split('/').pop();

  const isActive = (name) => fileName === name;
  const isInGroup = (names) => names.includes(fileName);  

  return (
    
    <div className="sidebar">
      <div className="sidebar-header">
        <Link to="/" className="sidebar-brandLogo">
        <img src={logo} alt="Logo" />
        </Link>
      </div>

      <ul className="sidebar-menus" id="sidebarMenu">
        <li className={`accordion-item ${isActive('home') ? 'active' : ''}`}>
          <Link to="">
            <i className="material-icons">grid_view</i>
            <span>Dashboard</span>
          </Link>
        </li>

        {['Admin', 'Librarian'].includes(position) ? (
          <>
            <li className={`accordion-item ${isInGroup(['addcategory', 'addbook', 'allotedbook', 'bookrequest', 'addsubject']) ? 'active' : ''}`}>
              <a href="#menu0" data-bs-toggle="collapse" data-bs-target="#menu0" className="collapse-menu">
                <i className="material-icons">local_library</i>
                <span>Library Resources</span>
              </a>
              <div id="menu0" className={`accordion-collapse collapse ${isInGroup(['addcategory', 'addbook', 'allotedbook', 'bookrequest', 'addsubject']) ? 'show' : ''}`}>
                <Link to="/app/allotedbooks" className={`submenu ${isActive('allotedbook') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Allotted books</span>
                </Link>

                <Link to="/app/bookrequests" className={`submenu ${isActive('bookrequest') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Approval Request</span>
                </Link>

                <Link to="/app/addbook" className={`submenu ${isActive('addbook') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Books</span>
                </Link>

                <Link to="/app/bookcategory" className={`submenu ${isActive('addcategory') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Category</span>
                </Link>

                <Link to="/app/booksubject" className={`submenu ${isActive('addsubject') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Subjects</span>
                </Link>
              </div>
            </li>

            <li className={`accordion-item ${isInGroup(['addcourse', 'addsem']) ? 'active' : ''}`}>
              <a href="#menu1" data-bs-toggle="collapse" data-bs-target="#menu1" className="collapse-menu">
                <i className="material-icons">school</i>
                <span>Academic Details</span>
              </a>
              <div id="menu1" className={`accordion-collapse collapse ${isInGroup(['addcourse', 'addsem']) ? 'show' : ''}`}>
                <Link to="/app/courses" className={`submenu ${isActive('addcourse') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Course</span>
                </Link>

                <Link to="/app/semester" className={`submenu ${isActive('addsem') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Semester</span>
                </Link>

              </div>
            </li>

            <li className={`accordion-item ${isInGroup(['addstudent', 'addstaff']) ? 'active' : ''}`}>
              <a href="#menu2" data-bs-toggle="collapse" data-bs-target="#menu2" className="collapse-menu">
                <i className="material-icons">manage_accounts</i>
                <span>Manage Users</span>
              </a>
              <div id="menu2" className="accordion-collapse collapse">
                <Link to="/app/addstudent" className={`submenu ${isActive('addstudent') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Student</span>
                </Link>

                {position === 'Admin' && (
                  <Link to="/app/addstaff" className={`submenu ${isActive('addstaff') ? 'active-submenu' : ''}`}>
                    <i className="material-icons">fiber_manual_record</i>
                    <span>Staff</span>
                  </Link>
                )}
              </div>
            </li>
          </>
        ) : (
          <>
            <li className={`accordion-item ${isInGroup(['addbook', 'favbooks', 'issuedbook']) ? 'active' : ''}`}>
              <a href="#menu4" data-bs-toggle="collapse" data-bs-target="#menu4" className="collapse-menu">
                <i className="material-icons">library_books</i>
                <span>Books</span>
              </a>
              <div id="menu4" className="accordion-collapse collapse">
                <Link to="/app/addbook" className={`submenu ${isActive('addbook') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Search Book</span>
                </Link>
                <Link to="/app/favouritebooks" className={`submenu ${isActive('favbooks') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Favourite Book</span>
                </Link>
                <Link to="/app/issuedbook" className={`submenu ${isActive('issuedbook') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>Issued Books History</span>
                </Link>
              </div>
            </li>

            <li className={`accordion-item ${isActive('bookrequest') ? 'active' : ''}`}>
              <a href="#menu5" data-bs-toggle="collapse" data-bs-target="#menu5" className="collapse-menu">
                <i className="material-icons">send</i>
                <span>Requests</span>
              </a>
              <div id="menu5" className="accordion-collapse collapse">
                <Link to="/app/requestedbook" className={`submenu ${isActive('bookrequest') ? 'active-submenu' : ''}`}>
                  <i className="material-icons">fiber_manual_record</i>
                  <span>View requests</span>
                </Link>
              </div>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

export default Sidebar

