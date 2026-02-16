import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from '../components/navbar';
import ChatComponent from '../components/ChatComponent';
import PdfComponentUploader from '../components/PdfComponentUploader';
import PdfListComponent from '../components/PdfListComponent';
import PdfViewerComponent from '../components/PdfViewerComponent';
import CameraComponent from '../components/CameraComponent';
import AuthService from '../services/authService';
import AlertModal from '../components/AlertModal';
import styles from '../styles/WelcomePage.module.css'; // Assuming this has general layout styles

const HallPage = () => {
    const user = AuthService.getUser();
    const navigate = useNavigate();
    const { roomId } = useParams();

    const [selectedFileForPreview, setSelectedFileForPreview] = useState(null);
    const pdfListComponentRef = useRef(null);
    const [alertConfig, setAlertConfig] = useState(null);

    const showAlert = (message, type = 'info') => {
        setAlertConfig({ message, type });
    };

    const closeAlert = () => {
        setAlertConfig(null);
    };

    const handlePreviewPdf = (file) => {
        setSelectedFileForPreview(file);
    };

    const handleClosePreview = () => {
        setSelectedFileForPreview(null);
    };

    const handlePdfFileAction = (actionType, alertMessage, alertType) => {
        if (pdfListComponentRef.current) {
            pdfListComponentRef.current.loadFiles();
        }
        if (selectedFileForPreview && actionType === 'delete') {
            setSelectedFileForPreview(null);
        }
        if (alertMessage) {
            showAlert(alertMessage, alertType);
        }
    };

    if (!user) {
        return (
            <div className={`${styles.roomsPageWrapper} d-flex justify-content-center align-items-center`}>
                <div className="text-center p-4 rounded" style={{ backgroundColor: '#2a2a3d', color: '#f0f0f5', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
                    <p className="lead mb-3">Por favor, inicia sesión para acceder al contenido.</p>
                    <button
                        className={styles.loginPrimaryButton}
                        onClick={() => navigate('/login')}
                    >
                        Ir a Iniciar Sesión
                    </button>
                </div>
            </div>
        );
    }

    if (!roomId) {
        return (
            <div className={`${styles.roomsPageWrapper} d-flex justify-content-center align-items-center`}>
                <div className="text-center p-4 rounded" style={{ backgroundColor: '#2a2a3d', color: '#f0f0f5', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
                    <p className="lead mb-3">No se ha seleccionado ninguna sala.</p>
                    <button
                        className={styles.loginPrimaryButton}
                        onClick={() => navigate('/')}
                    >
                        Volver al inicio
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`${styles.roomsPageWrapper} p-3`}>
            <Navbar />

            <div className="row h-100 g-3" style={{ marginTop: '70px', flex: 1 }}>
               
                {/* COLUMNA IZQUIERDA */}
<div className="col-12 col-lg-3 d-flex flex-column" style={{ gap: '1rem' }}>
    {/* Cámara (arriba) */}
    <div style={{ height: '510px', overflow: 'hidden', borderRadius: '8px' }}>
        <CameraComponent roomId={Number(roomId)} />
    </div>

    {/* Lista de PDFs (abajo con scroll) */}
    <div style={{ flexGrow: 1, overflowY: 'auto' }}>
        <PdfListComponent
            roomId={Number(roomId)}
            previewPdf={handlePreviewPdf}
            onFileAction={(actionType, message, type) => handlePdfFileAction(actionType, message, type)}
            ref={pdfListComponentRef}
        />
    </div>
</div>

                {/* COLUMNA CENTRAL */}
                <div className="col-12 col-lg-6 d-flex flex-column">
                    <PdfViewerComponent
                        selectedFile={selectedFileForPreview}
                        onClosePreview={handleClosePreview}
                    />
                </div>
                {/* COLUMNA DERECHA */}
                <div className="col-12 col-lg-3 d-flex flex-column">
                    <div className="mb-3" style={{ height: '150px', flexShrink: 0 }}> {/* Reduced height for PdfComponentUploader */}
                        <PdfComponentUploader
                            roomId={Number(roomId)}
                            userId={user.id}
                            onUploadSuccess={() => handlePdfFileAction('upload', 'Archivo subido exitosamente', 'success')}
                            showAlert={showAlert}
                        />
                    </div>
                    <div className="flex-grow-1">
                        <ChatComponent
                            roomId={Number(roomId)}
                            userId={user.id}
                            username={user.username || user.email.split('@')[0]}
                        />
                    </div>
                </div>
            </div>
            {alertConfig && (
                <AlertModal
                    message={alertConfig.message}
                    type={alertConfig.type}
                    onClose={closeAlert}
                />
            )}
        </div>
    );
};

export default HallPage;