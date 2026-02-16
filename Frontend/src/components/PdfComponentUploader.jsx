// src/components/PdfComponentUploader.jsx
import React, { useRef, useState } from 'react';
import { FaFileAlt, FaCloudUploadAlt, FaSpinner } from 'react-icons/fa';
import { fileService } from '../services/api';
import styles from '../styles/WelcomePage.module.css';

const PdfComponentUploader = ({ roomId = 1, userId, onUploadSuccess, showAlert }) => {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    handleFiles(selectedFiles);
  };

  const handleFiles = async (fileList) => {
    const pdfFiles = fileList.filter(file => file.type === 'application/pdf');

    if (pdfFiles.length === 0) {
      showAlert('Por favor, selecciona solo archivos PDF.', 'error');
      return;
    }

    for (const file of pdfFiles) {
      await uploadFile(file);
    }
  };

  const uploadFile = async (file) => {
    setUploading(true);
    try {
      const response = await fileService.uploadFile(file, roomId, userId);
      console.log('Archivo subido:', response.data);
      showAlert('Archivo subido exitosamente.', 'success');
      if (onUploadSuccess) {
        onUploadSuccess();
      }
    } catch (error) {
      console.error('Error subiendo archivo:', error);
      showAlert('Error al subir el archivo: ' + (error.response?.data?.error || error.message), 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  return (
    <div className={`card h-100 shadow-sm ${styles.cardDark}`}>
      <div className={`card-header ${styles.pdfCardHeader}`}>
        <h5 className="card-title mb-0">Subir PDF</h5>
      </div>
      <div className={`card-body ${styles.pdfCardBody} d-flex flex-column`}>
        <div
          className={`border-dashed border-2 rounded p-2 d-flex flex-column flex-md-row justify-content-center align-items-center flex-grow-1 ${ // Keep p-2 or adjust for more reduction if needed
            styles.pdfUploadArea
            } ${dragActive ? styles.pdfUploadAreaActive : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {uploading ? (
            <>
              <FaSpinner className={`me-md-2 spin ${styles.pdfUploadIcon}`} size={25} /> {/* Smaller icon */}
              <small className={`${styles.pdfMutedText}`}>Subiendo archivo...</small> {/* Removed mb classes */}
            </>
          ) : (
            <>
              <FaCloudUploadAlt className={`me-md-2 ${styles.pdfUploadIcon}`} size={25} /> {/* Smaller icon */}
              <small className={`me-md-2 ${styles.pdfMutedText}`}> {/* Removed mb classes */}
                {dragActive ? 'Suelta tus PDF aquí' : 'Arrastra PDF o'}
              </small>
              <input
                ref={fileInputRef}
                type="file"
                className={`form-control mb-2 ${styles.loginFormControl}`}
                accept=".pdf,application/pdf"
                multiple
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <button
                style={{
                  backgroundColor: '#6366f1',
                  color: '#fff',
                  fontWeight: '600',
                  fontSize: '14px',
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  cursor: uploading ? 'not-allowed' : 'pointer',
                  opacity: uploading ? 0.6 : 1,
                  transition: 'background-color 0.3s ease, transform 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                <FaFileAlt size={16} />
                Subir Archivo
              </button>


            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PdfComponentUploader;