import React, { useEffect, useState } from "react";

import "./account.css";

import {
  User,
  Camera,
  Check,
  X,
  ArrowLeft,
  Mail,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { onAuthStateChanged } from "firebase/auth";

import { toast } from "react-toastify";

import {
  auth,
  getUserData,
  updateUserData,
  updateProfileImage,
} from "../firebase";


const Account = () => {

  const navigate = useNavigate();


  // ======================================================
  // STATES
  // ======================================================

  const [userData, setUserData] = useState(null);

  const [editMode, setEditMode] = useState(false);

  const [newName, setNewName] = useState("");

  const [selectedImage, setSelectedImage] = useState(null);

  const [savingName, setSavingName] = useState(false);

  const [uploadingImage, setUploadingImage] = useState(false);


  // ======================================================
  // GET CURRENT USER
  // ======================================================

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

            setNewName(
              data.name || ""
            );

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


  // ======================================================
  // CHANGE NAME
  // ======================================================

  const handleUpdateName = async () => {

    if (!newName.trim()) {

      toast.error(
        "Please enter your name"
      );

      return;

    }


    if (!auth.currentUser) {

      toast.error(
        "User not found"
      );

      return;

    }


    setSavingName(true);


    const success = await updateUserData(
      auth.currentUser.uid,
      newName.trim()
    );


    if (success) {

      setUserData((previousData) => ({
        ...previousData,

        name: newName.trim(),
      }));


      setEditMode(false);


      toast.success(
        "Name updated successfully"
      );

    } else {

      toast.error(
        "Failed to update name"
      );

    }


    setSavingName(false);

  };


  // ======================================================
  // CHANGE PROFILE PICTURE
  // ======================================================

  const handleImageChange = async (event) => {

    const file = event.target.files[0];


    if (!file) {
      return;
    }


    // Check image type
    if (!file.type.startsWith("image/")) {

      toast.error(
        "Please select an image file"
      );

      return;

    }


    // Maximum 5MB
    if (file.size > 5 * 1024 * 1024) {

      toast.error(
        "Image must be smaller than 5MB"
      );

      return;

    }


    // Show image immediately
    const previewURL =
      URL.createObjectURL(file);

    setSelectedImage(previewURL);


    if (!auth.currentUser) {

      toast.error(
        "User not found"
      );

      return;

    }


    setUploadingImage(true);


    const imageURL =
      await updateProfileImage(
        auth.currentUser.uid,
        file
      );


    if (imageURL) {

      setUserData((previousData) => ({
        ...previousData,

        profileImage: imageURL,
      }));


      toast.success(
        "Profile picture updated successfully"
      );

    } else {

      toast.error(
        "Failed to upload profile picture"
      );

    }


    setUploadingImage(false);

  };


  // ======================================================
  // CANCEL EDIT
  // ======================================================

  const handleCancelEdit = () => {

    setNewName(
      userData.name
    );

    setEditMode(false);

  };


  // ======================================================
  // LOADING
  // ======================================================

  if (!userData) {

    return (

      <div className="account-page">

        <div className="account-loading">

          <h2>
            Loading account...
          </h2>

        </div>

      </div>

    );

  }


  // ======================================================
  // ACCOUNT PAGE
  // ======================================================

  return (

    <div className="account-page">


      {/* ==================================================
          BACK BUTTON
      ================================================== */}

      <button
        className="account-back-btn"
        onClick={() => navigate("/profile")}
      >

        <ArrowLeft size={20} />

        Back to Profile

      </button>


      {/* ==================================================
          ACCOUNT CONTAINER
      ================================================== */}

      <div className="account-container">


        {/* TITLE */}

        <h1 className="account-title">
          Account
        </h1>


        <p className="account-subtitle">
          Manage your account information
        </p>


        {/* ==================================================
            PROFILE SECTION
        ================================================== */}

        <div className="account-profile-section">


          {/* PROFILE IMAGE */}

          <div className="account-image-wrapper">


            {selectedImage ||
            userData.profileImage ? (

              <img
                src={
                  selectedImage ||
                  userData.profileImage
                }
                alt="Profile"
                className="account-profile-image"
              />

            ) : (

              <div className="account-default-avatar">

                <User size={65} />

              </div>

            )}


            {/* CAMERA BUTTON */}

            <label
              htmlFor="account-profile-image"
              className="account-camera-btn"
            >

              <Camera size={20} />

            </label>


            <input
              id="account-profile-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />


          </div>


          {/* UPLOAD TEXT */}

          <div className="account-image-info">

            <h3>
              Profile Picture
            </h3>

            <p>
              Click the camera icon to change
              your profile picture.
            </p>

            {uploadingImage && (

              <span>
                Uploading...
              </span>

            )}

          </div>


        </div>


        {/* ==================================================
            PERSONAL INFORMATION
        ================================================== */}

        <div className="account-information">


          <h2>
            Personal Information
          </h2>


          {/* ==================================================
              NAME
          ================================================== */}

          <div className="account-field">


            <div className="field-label">

              <User size={20} />

              <span>
                Name
              </span>

            </div>


            {editMode ? (

              <div className="edit-name-area">


                <input
                  type="text"
                  value={newName}
                  onChange={(event) =>
                    setNewName(
                      event.target.value
                    )
                  }
                  className="account-name-input"
                  placeholder="Enter your name"
                />


                <div className="account-edit-buttons">


                  {/* SAVE */}

                  <button
                    className="account-save-btn"
                    onClick={handleUpdateName}
                    disabled={savingName}
                  >

                    <Check size={18} />

                    {savingName
                      ? "Saving..."
                      : "Save"}

                  </button>


                  {/* CANCEL */}

                  <button
                    className="account-cancel-btn"
                    onClick={
                      handleCancelEdit
                    }
                  >

                    <X size={18} />

                    Cancel

                  </button>


                </div>


              </div>

            ) : (

              <div className="account-value-area">


                <strong>
                  {userData.name}
                </strong>


                <button
                  className="account-edit-btn"
                  onClick={() => {

                    setNewName(
                      userData.name
                    );

                    setEditMode(true);

                  }}
                >

                  Edit

                </button>


              </div>

            )}

          </div>


          {/* ==================================================
              EMAIL
          ================================================== */}

          <div className="account-field">


            <div className="field-label">

              <Mail size={20} />

              <span>
                Email
              </span>

            </div>


            <div className="account-value-area">

              <strong>
                {userData.email}
              </strong>

              <span className="read-only">
                Read only
              </span>

            </div>


          </div>


          {/* ==================================================
              ACCOUNT TYPE
          ================================================== */}

          <div className="account-field">


            <div className="field-label">

              <User size={20} />

              <span>
                Account Type
              </span>

            </div>


            <div className="account-value-area">

              <strong>
                {userData.authProvider}
              </strong>

            </div>


          </div>


        </div>


        {/* ==================================================
            INFORMATION
        ================================================== */}

        <div className="account-notice">

          <strong>
            Account Information
          </strong>

          <p>
            You can change your name and
            profile picture at any time.
            Your email address cannot be
            changed here.
          </p>

        </div>


      </div>

    </div>

  );

};


export default Account;