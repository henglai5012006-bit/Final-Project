import { initializeApp } from "firebase/app";

import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  addDoc,
  collection,
  getDocs,
  getFirestore,
  query,
  where,
  updateDoc,
} from "firebase/firestore";

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyDnW6awAeGzH_GOrbwI80RthMwEsFdfC04",
  authDomain: "netflix-clone-ae10d.firebaseapp.com",
  projectId: "netflix-clone-ae10d",
  storageBucket: "netflix-clone-ae10d.firebasestorage.app",
  messagingSenderId: "41508861990",
  appId: "1:41508861990:web:2ea65ee9e97c26dd704ee7",
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firebase Authentication
const auth = getAuth(app);


// Firestore
const db = getFirestore(app);


// Firebase Storage
const storage = getStorage(app);


// ======================================================
// SIGN UP
// ======================================================

const signup = async (name, email, password) => {
  try {

    const res = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = res.user;


    await addDoc(collection(db, "user"), {

      uid: user.uid,

      name: name,

      authProvider: "local",

      email: email,

      profileImage: "",

    });


    toast.success("Account created successfully");

  } catch (error) {

    console.log(error);

    toast.error(
      error.code
        .split("/")[1]
        .split("-")
        .join(" ")
    );

  }
};


// ======================================================
// LOGIN
// ======================================================

const login = async (email, password) => {

  try {

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    toast.success("Login successful");

  } catch (error) {

    console.log(error);

    toast.error(
      error.code
        .split("/")[1]
        .split("-")
        .join(" ")
    );

  }
};


// ======================================================
// LOGOUT
// ======================================================

const logout = async () => {

  try {

    await signOut(auth);

  } catch (error) {

    console.log(error);

  }

};


// ======================================================
// GET USER DATA
// ======================================================

const getUserData = async (uid) => {

  try {

    const q = query(
      collection(db, "user"),
      where("uid", "==", uid)
    );


    const snapshot = await getDocs(q);


    if (!snapshot.empty) {

      return {
        ...snapshot.docs[0].data(),

        docId: snapshot.docs[0].id,
      };

    }


    return null;

  } catch (error) {

    console.log(error);

    return null;

  }

};


// ======================================================
// UPDATE USER NAME
// ======================================================

const updateUserData = async (uid, name) => {

  try {

    const q = query(
      collection(db, "user"),
      where("uid", "==", uid)
    );


    const snapshot = await getDocs(q);


    if (!snapshot.empty) {

      const userDoc = snapshot.docs[0];


      await updateDoc(
        userDoc.ref,
        {
          name: name,
        }
      );


      return true;

    }


    return false;

  } catch (error) {

    console.log(error);

    return false;

  }

};


// ======================================================
// UPDATE PROFILE PICTURE
// ======================================================

const updateProfileImage = async (uid, imageFile) => {

  try {

    // Create unique file name
    const imageRef = ref(
      storage,
      `profile-images/${uid}/${imageFile.name}`
    );


    // Upload image
    await uploadBytes(
      imageRef,
      imageFile
    );


    // Get image URL
    const imageURL = await getDownloadURL(
      imageRef
    );


    // Find user's Firestore document
    const q = query(
      collection(db, "user"),
      where("uid", "==", uid)
    );


    const snapshot = await getDocs(q);


    if (!snapshot.empty) {

      const userDoc = snapshot.docs[0];


      // Save image URL
      await updateDoc(
        userDoc.ref,
        {
          profileImage: imageURL,
        }
      );


      return imageURL;

    }


    return null;

  } catch (error) {

    console.log(error);

    return null;

  }

};


// ======================================================
// EXPORT
// ======================================================

export {
  auth,
  db,
  storage,
  login,
  signup,
  logout,
  getUserData,
  updateUserData,
  updateProfileImage,
};