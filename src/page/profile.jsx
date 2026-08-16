import React, { useEffect, useState } from "react";

import "./profile.css";

import {
  User,
  Settings,
  List,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  auth,
  getUserData,
  logout,
} from "../firebase";

import { onAuthStateChanged } from "firebase/auth";


const Profile = () => {

  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);


  // =========================================
  // GET USER DATA
  // =========================================

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {

        if (user) {

          const data = await getUserData(
            user.uid
          );

          if (data) {

            setUserData(data);

          } else {

            navigate("/login");

          }

        } else {

          navigate("/login");

        }

      }
    );


    return () => unsubscribe();

  }, [navigate]);


  // =========================================
  // LOGOUT
  // =========================================

  const handleLogout = async () => {

    await logout();

    navigate("/login");

  };


  // =========================================
  // LOADING
  // =========================================

  if (!userData) {

    return (

      <div className="profile-page">

        <div className="loading-profile">

          <h2>
            Loading profile...
          </h2>

        </div>

      </div>

    );

  }


  return (

    <div className="profile-page">


      {/* =========================================
          BACK TO HOME
      ========================================= */}

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>


      <div className="profile-container">


        {/* =========================================
            PROFILE HEADER
        ========================================= */}

        <div className="profile-header">


          {/* PROFILE PICTURE */}

          <div className="profile-image-wrapper">

            {userData.profileImage ? (

              <img
                src={userData.profileImage}
                alt="Profile"
                className="profile-image"
              />

            ) : (

              <div className="profile-avatar">

                <User size={55} />

              </div>

            )}

          </div>


          {/* USER INFORMATION */}

          <div className="profile-header-info">

            <h1>
              {userData.name}
            </h1>

            <p>
              {userData.email}
            </p>

          </div>

        </div>


        {/* =========================================
            ACCOUNT INFORMATION
        ========================================= */}

        <div className="user-information">

          <h2>
            Account Information
          </h2>


          <div className="user-info">

            <span>
              Name
            </span>

            <strong>
              {userData.name}
            </strong>

          </div>


          <div className="user-info">

            <span>
              Email
            </span>

            <strong>
              {userData.email}
            </strong>

          </div>


          <div className="user-info">

            <span>
              Account Type
            </span>

            <strong>
              {userData.authProvider}
            </strong>

          </div>

        </div>


        {/* =========================================
            PROFILE MENU
        ========================================= */}

        <div className="profile-menu">


          {/* ACCOUNT */}

          <div
            className="profile-item"
            onClick={() => navigate("/account")}
          >

            <div className="item-icon">

              <User size={24} />

            </div>


            <div className="item-text">

              <h3>
                Account
              </h3>

              <p>
                Manage your account and personal information
              </p>

            </div>


            <span>
              ›
            </span>

          </div>


          {/* SETTINGS */}

          <div className="profile-item">

            <div className="item-icon">

              <Settings size={24} />

            </div>


            <div className="item-text">

              <h3>
                Settings
              </h3>

              <p>
                Change your preferences and settings
              </p>

            </div>


            <span>
              ›
            </span>

          </div>


          {/* MY LIST */}

          <div className="profile-item">

            <div className="item-icon">

              <List size={24} />

            </div>


            <div className="item-text">

              <h3>
                My List
              </h3>

              <p>
                View movies and TV shows you saved
              </p>

            </div>


            <span>
              ›
            </span>

          </div>


          {/* LOGOUT */}

          <div
            className="profile-item logout-item"
            onClick={handleLogout}
          >

            <div className="item-icon">

              <LogOut size={24} />

            </div>


            <div className="item-text">

              <h3>
                Sign Out
              </h3>

              <p>
                Sign out of your Netflix account
              </p>

            </div>


            <span>
              ›
            </span>

          </div>


        </div>


      </div>

    </div>

  );

};


export default Profile;