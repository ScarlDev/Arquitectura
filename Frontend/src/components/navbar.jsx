// components/Navbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../services/authService";
import { BsBoxArrowRight, BsPerson, BsChatDots, BsGear } from "react-icons/bs";
import styles from "../styles/Navbar.module.css"; // Import the Navbar specific CSS module
import sharedStyles from "../styles/WelcomePage.module.css"; // Import for shared modal styles
import ReportProblemModal from "./ReportProblemModal"; // Importa el modal

const Navbar = () => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const user = AuthService.getUser();
  const isAuthenticated = AuthService.isAuthenticated();
  const [showReportModal, setShowReportModal] = useState(false);

  // State for custom message box (using sharedStyles for this)
  const [messageBox, setMessageBox] = useState({
    isVisible: false,
    type: "", // 'alert', 'confirm'
    message: "",
    onConfirm: null,
    onCancel: null,
  });

  // Show a custom alert message
  const showAlert = (message) => {
    setMessageBox({
      isVisible: true,
      type: "alert",
      message,
      onConfirm: () => setMessageBox({ ...messageBox, isVisible: false }),
      onCancel: null,
    });
  };

  // Show a custom confirmation dialog
  const showConfirm = (message, onConfirmCallback) => {
    setMessageBox({
      isVisible: true,
      type: "confirm",
      message,
      onConfirm: () => {
        onConfirmCallback();
        setMessageBox({ ...messageBox, isVisible: false });
      },
      onCancel: () => setMessageBox({ ...messageBox, isVisible: false }),
    });
  };

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    // Usar el custom confirmation dialog
    showAlert("¡Atención, algo salió mal!");
    showConfirm("¿Estás seguro de que quieres cerrar sesión?", () => {
      AuthService.logout(); // Esto ya borra el JWT del localStorage
      setIsDropdownOpen(false);
      navigate("/");
    });
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  if (!isAuthenticated) {
    return null; // No mostrar navbar si no está autenticado
  }

  return (
    <nav className={`${styles.navbarHeader} shadow-lg`}>
      {/* Apply flex properties directly to the Bootstrap container to arrange its children */}
      <div className="container d-flex justify-content-between align-items-center">
        {/* Left side of Navbar: Brand and Navigation Links */}
        <div className={styles.navbarLeft}>
          {" "}
          {/* Container for brand and main links */}
          {/* Logo y título */}
          <a className={styles.navbarBrand} href="/public">
            <BsChatDots className={styles.navbarBrandIcon} />
            <span className={styles.navbarBrandText}>Sala de Debates</span>
          </a>
          {/* Navigation links - large screens */}
          <ul className={`${styles.navbarNav} d-none d-lg-flex`}>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="/public">
                Debates Públicos
              </a>
            </li>
          </ul>
        </div>

        {/* User dropdown - Re-added ms-auto here to explicitly push it to the right */}
        <div className="navbar-nav ms-auto d-flex align-items-center">
          <div
            className="nav-item dropdown position-relative"
            ref={dropdownRef}
          >
            <button
              className={styles.userDropdownToggle}
              type="button"
              onClick={toggleDropdown}
            >
              <div className={styles.userAvatar}>
                <BsPerson className={styles.userAvatarIcon} />
              </div>
              <span className="fw-medium me-2" style={{ color: "#f0f0f5" }}>
                {user?.username || user?.email?.split("@")[0] || "Usuario"}
              </span>
              <span
                className={`${styles.dropdownArrow} ${
                  isDropdownOpen ? styles.dropdownArrowOpen : ""
                }`}
              >
                ▼
              </span>
            </button>

            {/* Dropdown menu */}
            {isDropdownOpen && (
              <div
                className={`${styles.dropdownMenu} dropdown-menu dropdown-menu-end show position-absolute`}
              >
                {/* User info header */}
                <div className={styles.dropdownHeader}>
                  <div className="d-flex align-items-center">
                    <div className={styles.dropdownHeaderAvatar}>
                      <BsPerson className={styles.dropdownHeaderAvatarIcon} />
                    </div>
                    <div>
                      <div className="fw-bold">
                        {user?.username || "Usuario"}
                      </div>
                      <small className={styles.dropdownHeaderTextSmall}>
                        {user?.email}
                      </small>
                    </div>
                  </div>
                </div>

                {/* Menu items */}
                <div className="py-2">
                  <button
                    className={styles.dropdownItem}
                    onClick={() => {
                      setIsDropdownOpen(false);
                      setShowReportModal(true);
                    }}
                  >
                    <BsGear className={styles.dropdownItemIcon} />
                    <span>Reportar un problema</span>
                  </button>

                  <hr className={styles.dropdownDivider} />

                  <button
                    className={`${styles.dropdownItem} ${styles.logoutItem}`}
                    onClick={handleLogout}
                  >
                    <BsBoxArrowRight className={styles.logoutItemIcon} />
                    <span>ㅤCerrar Sesión</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ReportProblemModal
        show={showReportModal}
        onClose={() => setShowReportModal(false)}
      />

      {/* Custom Message Box - uses shared styles from WelcomePage.module.css */}
      {messageBox.isVisible && (
        <div className={sharedStyles.customModalOverlay}>
          <div className={sharedStyles.customModalContent}>
            <h3 className="mb-3">
              {messageBox.type === "alert" ? "Mensaje" : "Confirmar"}
            </h3>
            <p>{messageBox.message}</p>
            <div>
              {messageBox.type === "confirm" && (
                <button
                  className={`btn ${sharedStyles.customModalContent["btn-cancel"]}`}
                  onClick={messageBox.onCancel}
                >
                  Cancelar
                </button>
              )}
              <button
                className={`btn ${sharedStyles.customModalContent["btn-confirm"]}`}
                onClick={messageBox.onConfirm}
              >
                {messageBox.type === "alert" ? "Aceptar" : "Confirmar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
