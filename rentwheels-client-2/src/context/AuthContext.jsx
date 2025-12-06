import { createContext, useContext, useState, useEffect } from "react";
import { auth } from "../firebase/firebase.config";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import * as api from "../utils/api";
import { toast } from "react-toastify";

// Create context with default values
const AuthContext = createContext({
  user: null,
  loading: true,
  login: () => Promise.reject(new Error("Not implemented")),
  register: () => Promise.reject(new Error("Not implemented")),
  googleLogin: () => Promise.reject(new Error("Not implemented")),
  logout: () => Promise.reject(new Error("Not implemented"))
});

// Custom hook with error handling
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const googleProvider = new GoogleAuthProvider();

  const login = async (email, password) => {
    try {
      // Firebase authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();

      // Get user role from backend using API
      let userRole = "user";
      try {
        // Assuming your backend has an endpoint to get user role
        const response = await api.get(`/users/${userCredential.user.uid}`);
        userRole = response.data.role || "user";
      } catch (error) {
        console.warn("Could not fetch user role, using default:", error);
      }

      // Store data
      localStorage.setItem("access-token", token);
      localStorage.setItem("user-role", userRole);

      // Store user data
      const userData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName,
        photoURL: userCredential.user.photoURL,
        role: userRole
      };

      localStorage.setItem("user-data", JSON.stringify(userData));
      setUser(userData);

      return userCredential;
    } catch (error) {
      throw new Error(error.message || "Login failed");
    }
  };

  const register = async (email, password, name, photoURL) => {
    try {
      // Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Update profile
      if (name || photoURL) {
        await updateProfile(userCredential.user, {
          displayName: name || "",
          photoURL: photoURL || ""
        });
      }

      const token = await userCredential.user.getIdToken();

      // Register user in backend using API
      try {
        const response = await api.post("/users/register", {
          uid: userCredential.user.uid,
          email,
          name: name || "",
          photoURL: photoURL || "",
          role: "user" // Default role
        });

        localStorage.setItem("user-role", response.data.role || "user");
      } catch (error) {
        console.warn("Backend registration failed:", error);
        localStorage.setItem("user-role", "user");
      }

      localStorage.setItem("access-token", token);

      // Store user data
      const userData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: name || userCredential.user.displayName,
        photoURL: photoURL || userCredential.user.photoURL,
        role: localStorage.getItem("user-role") || "user"
      };

      localStorage.setItem("user-data", JSON.stringify(userData));
      setUser(userData);

      return userCredential;
    } catch (error) {
      throw new Error(error.message || "Registration failed");
    }
  };

  const googleLogin = async () => {
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const token = await userCredential.user.getIdToken();

      // Register/Login user in backend using API
      try {
        const response = await api.post("/users/google", {
          uid: userCredential.user.uid,
          email: userCredential.user.email,
          name: userCredential.user.displayName,
          photoURL: userCredential.user.photoURL
        });

        localStorage.setItem("user-role", response.data.role || "user");
      } catch (error) {
        console.warn("Backend Google login failed:", error);
        localStorage.setItem("user-role", "user");
      }

      localStorage.setItem("access-token", token);

      const userData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName,
        photoURL: userCredential.user.photoURL,
        role: localStorage.getItem("user-role") || "user"
      };

      localStorage.setItem("user-data", JSON.stringify(userData));
      setUser(userData);

      return userCredential;
    } catch (error) {
      throw new Error(error.message || "Google login failed");
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("access-token");
      localStorage.removeItem("user-data");
      localStorage.removeItem("user-role");
      setUser(null);
      toast.success("Logged out successfully!");
    } catch (error) {
      throw new Error(error.message || "Logout failed");
    }
  };

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const token = await currentUser.getIdToken();
          localStorage.setItem("access-token", token);

          // Try to get user role from localStorage or default
          const storedRole = localStorage.getItem("user-role") || "user";

          const userData = {
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            role: storedRole
          };

          localStorage.setItem("user-data", JSON.stringify(userData));
          setUser(userData);
        } catch (error) {
          console.error("Error getting token:", error);
        }
      } else {
        localStorage.removeItem("access-token");
        localStorage.removeItem("user-data");
        localStorage.removeItem("user-role");
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    login,
    register,
    googleLogin,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;