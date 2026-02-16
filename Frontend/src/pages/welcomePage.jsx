// WelcomePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaVideo,
  FaComments,
  FaFileAlt,
  FaUsers,
  FaSignInAlt,
  FaUserPlus,
  FaRocket,
  FaCloud,
  FaMobile,
  FaGlobe,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";
import styles from "../styles/WelcomePage.module.css";

const WelcomePage = () => {
  const navigate = useNavigate();

  const goToLogin = () => navigate("/login");
  const goToSignup = () => navigate("/signup");

  return (
    <div className="min-vh-100">
      {/* Navigation Header - Applied custom styles from WelcomePage.module.css */}
      <nav className={styles.navbarHeader}>
        <div className="container d-flex justify-content-between align-items-center">
          {/* Navbar Brand - Logo and Name */}
          <div className={styles.navbarBrand}>
            <FaVideo className={styles.navbarBrandIcon} />
            <span className={styles.navbarBrandText}>MiVideollamada</span> {/* Updated text as per image */}
          </div>

          {/* Navbar Actions - Login/Signup Buttons always visible */}
          <div className="d-flex gap-2"> {/* Using simple d-flex gap-2 for button spacing */}
            {/* "Entrar" button with secondary styling */}
            <button className={styles.navbarButtonSecondary} onClick={goToLogin}>
              <FaSignInAlt className="me-1" /> Entrar
            </button>
            {/* "Registro" button with primary styling */}
            <button className={styles.navbarButton} onClick={goToSignup}>
              <FaUserPlus className="me-1" /> Registro
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Main landing content */}
      <section className={`d-flex align-items-center text-white position-relative ${styles.heroSection}`}>
        {/* Adjusted padding-top to account for the fixed navbar height */}
        <div className="container" style={{ paddingTop: '80px' }}>
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div className="hero-content">
                <div className="mb-4">
                  {/* Badge with updated colors */}
                  <span className="badge px-3 py-2 rounded-pill mb-3" style={{ backgroundColor: '#6366f1', color: 'white' }}>
                    <FaRocket className="me-1" /> Nuevo lanzamiento
                  </span>
                </div>
                <h1 className="display-3 fw-bold mb-4 lh-1">
                  Videoconferencias <span style={{ color: '#6366f1' }} className="d-block">Colaborativas</span>
                  del Futuro
                </h1>
                {/* Paragraph text with muted color */}
                <p className="lead fs-4 mb-4" style={{ color: '#c5c5d8' }}>
                  Transforma la manera de trabajar en equipo con nuestra plataforma integral
                  de videoconferencias, chat y colaboración de archivos.
                </p>
                {/* Feature highlight with accent color */}
                <p className="fs-5 fw-semibold mb-3" style={{ color: '#6366f1' }}>
                  <FaCheckCircle className="me-2" /> Plataforma completa para equipos profesionales
                </p>
                <div className="row g-4 text-center mb-4">
                  <div className="col-4">
                    <div className="h3 fw-bold mb-1" style={{ color: '#6366f1' }}>50+</div>
                    <small style={{ color: '#c5c5d8' }}>Participantes</small>
                  </div>
                  <div className="col-4">
                    <div className="h3 fw-bold mb-1" style={{ color: '#6366f1' }}>99.9%</div>
                    <small style={{ color: '#c5c5d8' }}>Disponibilidad</small>
                  </div>
                  <div className="col-4">
                    <div className="h3 fw-bold mb-1" style={{ color: '#6366f1' }}>24/7</div>
                    <small style={{ color: '#c5c5d8' }}>Soporte</small>
                  </div>
                </div>
                {/* Call to action box with subtle background */}
                <div className="rounded-3 p-4 text-center" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
                  <p className="mb-2 fw-semibold">
                    <FaStar style={{ color: '#6366f1' }} className="me-2" /> ¿Listo para empezar?
                  </p>
                  <p className="small mb-0" style={{ color: '#c5c5d8' }}>
                    Accede a tu cuenta o crea una nueva para comenzar
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Meeting visual card */}
            <div className="col-lg-6">
              <div className="position-relative">
                {/* Card with backdrop blur and matching dark background */}
                <div className={`card p-4 ${styles.backdropBlur}`} style={{ backgroundColor: 'rgba(42, 42, 61, 0.8)' }}>
                  <div className="card-body text-center">
                    <FaVideo className={styles.videoIcon} />
                    <h4 className="text-white mb-3">Reunión en Vivo</h4>
                    {/* Inner section for participant count and avatars */}
                    <div className="rounded p-3 mb-3" style={{ backgroundColor: '#1f1f2e' }}>
                      <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
                        <div className="rounded-circle" style={{ width: "8px", height: "8px", backgroundColor: '#28a745' }}></div>
                        <small style={{ color: '#c5c5d8' }}>15 participantes conectados</small>
                      </div>
                      <div className="row g-1">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className="col-4">
                            <div className="rounded d-flex align-items-center justify-content-center" style={{ height: "60px", backgroundColor: '#334155' }}>
                              <FaUsers style={{ color: '#94a3b8' }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Action buttons for video, chat, files */}
                    <div className="d-flex justify-content-center gap-2">
                      <div className="btn btn-sm rounded-circle" style={{ backgroundColor: '#6366f1', color: 'white' }}><FaVideo /></div>
                      <div className="btn btn-sm rounded-circle" style={{ backgroundColor: '#28a745', color: 'white' }}><FaComments /></div>
                      <div className="btn btn-sm rounded-circle" style={{ backgroundColor: '#ffc107', color: 'white' }}><FaFileAlt /></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Explaining product benefits */}
      <section className={`py-5 ${styles.sectionLight}`}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3" style={{ color: '#ffffff' }}>Todo lo que Necesitas en un Solo Lugar</h2>
            <p className="lead" style={{ color: '#c5c5d8' }}>Herramientas profesionales para equipos modernos</p>
          </div>

          <div className="row g-4">
            {[{
              icon: <FaVideo style={{ color: '#6366f1' }} className="fs-3" />, title: "Video HD", text: "Calidad cristalina con tecnología de compresión avanzada",
            }, {
              icon: <FaComments style={{ color: '#28a745' }} className="fs-3" />, title: "Chat Inteligente", text: "Mensajería con IA, traducción automática y búsqueda avanzada",
            }, {
              icon: <FaCloud style={{ color: '#ffc107' }} className="fs-3" />, title: "Nube Segura", text: "Almacenamiento ilimitado con encriptación de grado militar",
            }, {
              icon: <FaMobile style={{ color: '#17a2b8' }} className="fs-3" />, title: "Multi-Plataforma", text: "Acceso desde cualquier dispositivo, en cualquier momento",
            }].map((feature, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className={`card h-100 text-center p-4 ${styles.cardDark} ${styles.hoverLift}`}>
                  <div className="card-body">
                    <div className={`${styles.cardIconContainer}`}>{feature.icon}</div>
                    <h5 className="fw-bold mb-3">{feature.title}</h5>
                    <p className="small" style={{ color: '#c5c5d8' }}>{feature.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Call to Action */}
      <section className="py-5 text-white" style={{ backgroundColor: '#1f1f2e' }}>
        <div className="container">
          <div className="text-center">
            <h3 className="display-6 fw-bold mb-3">¿Listo para Revolucionar tus Reuniones?</h3>
            <p className="lead mb-4" style={{ color: '#c5c5d8' }}>Únete a miles de equipos que ya confían en nuestra plataforma</p>
            <p className="fw-semibold fs-5" style={{ color: '#6366f1' }}>
              <FaRocket className="me-2" /> Utiliza los botones de navegación superior para acceder
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4" style={{ backgroundColor: '#0d0d0d' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="d-flex align-items-center">
                <FaVideo className="me-2" style={{ color: '#6366f1' }} />
                <span className="fw-bold" style={{ color: '#f0f0f5' }}>MiVideollamada</span>
                <span className="ms-2" style={{ color: '#888' }}>© 2025</span>
              </div>
            </div>
            <div className="col-md-6 text-md-end mt-2 mt-md-0">
              <small className={`${styles.footerText}`}>
                <FaGlobe className="me-1" /> Conectando el mundo, una reunión a la vez
              </small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WelcomePage;
