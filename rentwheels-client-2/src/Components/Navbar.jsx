import { Link, NavLink } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { Car, User, Calendar, Settings, LogOut, Menu, X, Sun, Moon, PlusCircle } from "lucide-react";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("ocr-theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    const theme = newTheme ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ocr-theme", theme);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsUserDropdownOpen(false);
      setIsMenuOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Navigation links for desktop
  const desktopNavLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition-all duration-300 ${isActive
              ? "bg-primary text-primary-content font-semibold"
              : "hover:bg-base-200 text-base-content"
            }`
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/cars"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition-all duration-300 ${isActive
              ? "bg-primary text-primary-content font-semibold"
              : "hover:bg-base-200 text-base-content"
            }`
          }
        >
          Browse Cars
        </NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink
              to="/my-bookings"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-300 ${isActive
                  ? "bg-secondary text-secondary-content font-semibold"
                  : "hover:bg-base-200 text-base-content"
                }`
              }
            >
              <Calendar className="w-4 h-4 inline mr-2" />
              My Bookings
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/add-car"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-300 ${isActive
                  ? "bg-accent text-accent-content font-semibold"
                  : "hover:bg-base-200 text-base-content"
                }`
              }
            >
              <PlusCircle className="w-4 h-4 inline mr-2" />
              Add Car
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-listings"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition-all duration-300 ${isActive
                  ? "bg-accent text-accent-content font-semibold"
                  : "hover:bg-base-200 text-base-content"
                }`
              }
            >
              <Settings className="w-4 h-4 inline mr-2" />
              My Listings
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  // Navigation links for mobile
  const mobileNavLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block px-4 py-3 rounded-lg transition-all duration-300 ${isActive
              ? "bg-primary text-primary-content font-semibold"
              : "hover:bg-base-200 text-base-content"
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/cars"
          className={({ isActive }) =>
            `block px-4 py-3 rounded-lg transition-all duration-300 ${isActive
              ? "bg-primary text-primary-content font-semibold"
              : "hover:bg-base-200 text-base-content"
            }`
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Browse Cars
        </NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink
              to="/my-bookings"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-300 ${isActive
                  ? "bg-secondary text-secondary-content font-semibold"
                  : "hover:bg-base-200 text-base-content"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              My Bookings
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/add-car"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-300 ${isActive
                  ? "bg-accent text-accent-content font-semibold"
                  : "hover:bg-base-200 text-base-content"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Add Car
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-listings"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-300 ${isActive
                  ? "bg-accent text-accent-content font-semibold"
                  : "hover:bg-base-200 text-base-content"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              My Listings
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar bg-base-100 border-b border-base-300 sticky top-0 z-50 backdrop-blur-md bg-base-100/95">
      {/* Mobile Menu Button */}
      <div className="navbar-start">
        <button
          className="btn btn-ghost md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 ml-4 md:ml-0 hover:scale-105 transition-transform duration-300"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <Car className="w-6 h-6 text-primary-content" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            RentWheel
          </span>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal gap-2">{desktopNavLinks}</ul>
      </div>

      {/* Right Side - User & Theme */}
      <div className="navbar-end flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        {/* User Section */}
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
              className="btn btn-ghost btn-circle"
              aria-label="User menu"
            >
              <div className="avatar placeholder">
                <div className="bg-primary text-primary-content w-10 h-10 rounded-full flex items-center justify-center">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "User"}
                      className="rounded-full w-10 h-10 object-cover"
                    />
                  ) : user.displayName ? (
                    <span className="font-semibold text-lg">
                      {user.displayName.charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
              </div>
            </button>

            {/* User Dropdown for Desktop */}
            {isUserDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-base-100 rounded-box shadow-2xl border border-base-300 z-50">
                <div className="p-4 border-b border-base-300">
                  <div className="flex items-center gap-3">
                    <div className="avatar placeholder">
                      <div className="bg-primary text-primary-content w-12 h-12 rounded-full flex items-center justify-center">
                        {user.photoURL ? (
                          <img
                            src={user.photoURL}
                            alt={user.displayName || "User"}
                            className="rounded-full w-12 h-12 object-cover"
                          />
                        ) : user.displayName ? (
                          <span className="font-semibold text-xl">
                            {user.displayName.charAt(0).toUpperCase()}
                          </span>
                        ) : (
                          <User className="w-6 h-6" />
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-base">
                        {user.displayName || user.email?.split('@')[0] || 'User'}
                      </div>
                      <div className="text-sm text-base-content/70">
                        {user.email}
                      </div>
                      <div className="text-xs mt-1 px-2 py-1 bg-base-200 rounded-full inline-block">
                        {localStorage.getItem("user-role") === 'provider' ? 'Provider' : 'User'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-error hover:bg-error/10 rounded-lg transition-all duration-300"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="btn btn-outline btn-primary btn-sm"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="btn btn-primary btn-sm hidden md:inline-flex"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-16 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-base-content/20 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute left-0 right-0 top-0 bg-base-100 border-t border-base-300 shadow-2xl">
            <div className="p-4 border-b border-base-300">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="avatar placeholder">
                    <div className="bg-primary text-primary-content w-12 h-12 rounded-full flex items-center justify-center">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || "User"}
                          className="rounded-full w-12 h-12 object-cover"
                        />
                      ) : user.displayName ? (
                        <span className="font-semibold text-xl">
                          {user.displayName.charAt(0).toUpperCase()}
                        </span>
                      ) : (
                        <User className="w-6 h-6" />
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold">
                      {user.displayName || user.email?.split('@')[0] || 'User'}
                    </div>
                    <div className="text-sm text-base-content/70">
                      {user.email}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <ul className="menu p-4 space-y-2">
              {mobileNavLinks}

              {user && (
                <li className="pt-4 mt-4 border-t border-base-300">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 rounded-lg text-error hover:bg-error/10 transition-all duration-300 flex items-center gap-3"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              )}

              {!user && (
                <>
                  <li className="pt-4 mt-4 border-t border-base-300">
                    <Link
                      to="/login"
                      className="block px-4 py-3 rounded-lg bg-base-200 hover:bg-base-300 text-base-content transition-all duration-300 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="block px-4 py-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-content transition-all duration-300 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;