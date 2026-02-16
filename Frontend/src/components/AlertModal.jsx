// src/components/AlertModal.jsx
import React, { useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa';
import styles from '../styles/WelcomePage.module.css';

const AlertModal = ({ message, type = 'info', onClose }) => {
  let icon;
  let title;
  let modalClass;

  switch (type) {
    case 'success':
      icon = <FaCheckCircle size={40} className={styles.alertSuccessIcon} />;
      title = 'Éxito';
      modalClass = styles.alertModalSuccess;
      break;
    case 'error':
      icon = <FaExclamationCircle size={40} className={styles.alertErrorIcon} />;
      title = 'Error';
      modalClass = styles.alertModalError;
      break;
    case 'info':
    default:
      icon = <FaInfoCircle size={40} className={styles.alertInfoIcon} />;
      title = 'Información';
      modalClass = styles.alertModalInfo;
      break;
  }

  // Opcional: Cerrar automáticamente después de unos segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // Cierra después de 3 segundos

    return () => clearTimeout(timer); // Limpia el temporizador si el componente se desmonta
  }, [onClose]);

  return (
    <div className={styles.customModalOverlay}>
      <div className={`${styles.customModalContent} ${modalClass}`}>
        <div className="text-center mb-3">
          {icon}
        </div>
        <h4 className="mb-2">{title}</h4>
        <p className="mb-4">{message}</p>
        <button onClick={onClose} className={`btn ${styles.loginPrimaryButton}`}>
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default AlertModal;