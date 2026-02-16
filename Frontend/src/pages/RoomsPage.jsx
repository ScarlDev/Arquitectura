import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/navbar';
import RoomList from '../components/RoomList';
import CreateRoomModal from '../components/CreateRoomModal';
import '../styles/RoomsPage.css';
import {
  FaPlus, FaUserCircle, FaVideo,
  FaSignOutAlt, FaUsers, FaCogs, FaQuestionCircle, FaSun, FaMoon
} from 'react-icons/fa';

import sharedStyles from '../styles/WelcomePage.module.css';
import { getRooms } from '../services/api';

const RoomsPage = () => {
  const [userName, setUserName] = useState("Gonzalo");
  const [showModal, setShowModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();

  // New state to hold the list of rooms
  const [rooms, setRooms] = useState([]);

  const [messageBox, setMessageBox] = useState({
    isVisible: false,
    type: '',
    message: '',
    onConfirm: null,
    onCancel: null,
  });

  const showAlert = (message) => {
    setMessageBox({
      isVisible: true,
      type: 'alert',
      message,
      onConfirm: () => setMessageBox({ ...messageBox, isVisible: false }),
      onCancel: null,
    });
  };

  const showConfirm = (message, onConfirmCallback) => {
    setMessageBox({
      isVisible: true,
      type: 'confirm',
      message,
      onConfirm: () => {
        onConfirmCallback();
        setMessageBox({ ...messageBox, isVisible: false });
      },
      onCancel: () => setMessageBox({ ...messageBox, isVisible: false }),
    });
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-theme' : 'light-theme';
  }, [isDarkMode]);

  const handleLogout = () => {
    showConfirm('¿Estás seguro de que quieres cerrar sesión?', () => {
      console.log('Sesión cerrada');
      showAlert("Sesión cerrada correctamente.");
      navigate('/');
    });
  };

  // --- NEW: Function to fetch rooms ---
  // In a real application, this would make an API call.
  // For now, we'll simulate it.
  const fetchRooms = async () => {
    try {
      const response = await getRooms();
      setRooms(response.rooms || []); 
    } catch (error) {
      setRooms([]); // Set to empty array on error
      console.error("Error fetching rooms:", error);
      showAlert("Error al cargar las salas. Por favor, inténtalo de nuevo más tarde.");
    }
  };

  // --- NEW: Fetch rooms on component mount ---
  useEffect(() => {
    fetchRooms();
  }, []); // Empty dependency array means this runs once on mount

  // --- NEW: Function to handle successful room creation ---
  const handleRoomCreated = () => {
    setShowModal(false); // Close the modal
    showAlert('¡Sala creada exitosamente!'); // Show success alert
    fetchRooms(); // Re-fetch rooms to update the list
  };


  return (
    <div className={`rooms-page-wrapper ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <Navbar />

      <div className="main-layout-container" style={{ paddingTop: '70px' }}>
        <nav className="sidebar" aria-label="Navegación principal">
          <ul>
            <li onClick={() => showAlert("Ya estás en Salas")}>
              <FaUsers className="sidebar-icon" aria-hidden="true" /> Salas
            </li>
            <li onClick={() => showAlert("Ir a configuración")}>
              <FaCogs className="sidebar-icon" aria-hidden="true" /> Configuración
            </li>
            <li onClick={() => showAlert("Ir a ayuda")}>
              <FaQuestionCircle className="sidebar-icon" aria-hidden="true" /> Ayuda
            </li>
            <li onClick={toggleTheme}>
              {isDarkMode ? <FaSun className="sidebar-icon" /> : <FaMoon className="sidebar-icon" />}
              <span> {isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}</span>
            </li>
          </ul>
        </nav>

        <main className="rooms-page-content" role="main">
          <div className="rooms-main-container">
            <section className="welcome-section" aria-labelledby="welcome-heading">
              <h1 id="welcome-heading">¡Bienvenido a tu espacio de reuniones!</h1>
              <p>Organiza, únete o descubre salas de videollamadas. Todo desde un solo lugar, rápido y seguro.</p>
            </section>

            <div className="rooms-page-topbar">
              <button
                className="create-room-button"
                aria-label="Crear nueva sala de videollamada"
                onClick={() => setShowModal(true)}
              >
                <FaPlus className="create-room-icon" aria-hidden="true" /> Crear nueva sala
              </button>
            </div>

            <section aria-labelledby="available-rooms-title">
              <h2 id="available-rooms-title" className="rooms-page-title">Salas disponibles</h2>
              <div className="room-list-scroll-container">
                {/* --- UPDATED: Pass rooms data to RoomList --- */}
                <RoomList rooms={rooms} />
              </div>
            </section>

            <section className="recent-activity" aria-labelledby="recent-activity-title">
              <h2 id="recent-activity-title">Actividad reciente</h2>
              <ul>
                <li>🎤 {userName} organizó la sala "Reunión Semanal"</li>
                <li>👥 Juan y Ana se unieron a "Brainstorming UX"</li>
                <li>📅 Nueva sala programada: "Planificación Q3"</li>
              </ul>
            </section>

            <section className="recommended-section" aria-labelledby="recommended-meetings-title">
              <h2 id="recommended-meetings-title">Reuniones recomendadas</h2>
              <div className="recommended-cards">
                <div className="recommended-card">💬 Conversación informal</div>
                <div className="recommended-card">🚀 Pitch de ideas</div>
                <div className="recommended-card">📊 Análisis de resultados</div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <section className="info-section" aria-labelledby="why-use-title">
        <div className="info-section-content-wrapper">
          <h2 id="why-use-title">¿Por qué usar MiVideollamada?</h2>
          <p>Tu experiencia de reunión debe ser simple, confiable y sin interrupciones.</p>
          <div className="info-grid">
            <div className="info-box">
              <h3>🔒 Seguridad primero</h3>
              <p>Cifrado de extremo a extremo para que tus conversaciones sean solo tuyas.</p>
            </div>
            <div className="info-box">
              <h3>📹 Video nítido</h3>
              <p>Reuniones con calidad HD, incluso con internet inestable.</p>
            </div>
            <div className="info-box">
              <h3>⚡ Súper fácil</h3>
              <p>Únete con un clic. Sin instalaciones ni complicaciones.</p>
            </div>
            <div className="info-box">
              <h3>📅 Agenda integrada</h3>
              <p>Programa reuniones y sincroniza con tu calendario favorito.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="rooms-page-footer" role="contentinfo">
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} MiVideollamada. Todos los derechos reservados.
        </div>
      </footer>

      {/* --- UPDATED: Pass onRoomCreated prop to CreateRoomModal --- */}
      <CreateRoomModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onRoomCreated={handleRoomCreated}
      />

      {messageBox.isVisible && (
        <div className={sharedStyles.customModalOverlay}>
          <div className={sharedStyles.customModalContent}>
            <h3 className="mb-3">{messageBox.type === 'alert' ? 'Mensaje' : 'Confirmar'}</h3>
            <p>{messageBox.message}</p>
            <div>
              {messageBox.type === 'confirm' && (
                <button
                  className={`btn ${sharedStyles.customModalContent['btn-cancel']}`}
                  onClick={messageBox.onCancel}
                >
                  Cancelar
                </button>
              )}
              <button
                className={`btn ${sharedStyles.customModalContent['btn-confirm']}`}
                onClick={messageBox.onConfirm}
              >
                {messageBox.type === 'alert' ? 'Aceptar' : 'Confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomsPage;