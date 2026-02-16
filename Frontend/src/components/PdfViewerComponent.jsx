import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { FaFilePdf, FaTimesCircle, FaClipboardList } from 'react-icons/fa';
import { summarizePdf } from '../services/api';

import styles from '../styles/WelcomePage.module.css';

const PdfViewerComponent = ({ selectedFile, onClosePreview }) => {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    try {
      if (selectedFile && selectedFile.file_id) {
        const res = await summarizePdf(selectedFile.file_id);
        setSummary(res.data.summary);
        setShowSummaryModal(true);
      } else {
        console.warn("No file selected or file_id missing for summarization.");
        setSummary("No se puede generar un resumen sin un archivo seleccionado.");
        setShowSummaryModal(true);
      }
    } catch (error) {
      console.error("Error summarizing PDF:", error);
      setSummary("Error al generar el resumen. Inténtalo de nuevo.");
      setShowSummaryModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSummaryModal = () => setShowSummaryModal(false);

  if (!selectedFile || !selectedFile.publicUrl) {
    return (
      <div className={`rounded p-3 h-100 d-flex flex-column justify-content-center align-items-center text-center ${styles.pdfListGroup || ''}`} style={{ backgroundColor: '#1e1e2f', color: '#f0f0f5' }}>
        <FaFilePdf size={100} className="text-danger mb-4" />
        <h6 className="mb-2">Vista previa de PDF</h6>
        <p className="text-muted mb-0">Selecciona un archivo de la lista para visualizarlo aquí.</p>
      </div>
    );
  }

  return (
    <div className={`rounded p-3 h-100 d-flex flex-column ${styles.pdfListGroup || ''}`} style={{ backgroundColor: '#1e1e2f' }}>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="mb-0 text-white">Vista previa: {selectedFile.file_name}</h6>
        <button
          className={`btn btn-sm ${styles.loginSecondaryButton || 'btn-outline-light'}`}
          onClick={onClosePreview}
          title="Cerrar vista previa"
          style={{ padding: '5px 10px' }}
        >
          <FaTimesCircle size={20} />
        </button>
      </div>
      <div className="flex-grow-1 d-flex">
        <iframe
          src={selectedFile.publicUrl}
          className={`w-100 h-100 rounded ${styles.pdfPreviewFrame || ''}`}
          title={selectedFile.file_name}
          allowFullScreen
          style={{ border: 'none' }}
        ></iframe>
      </div>
      {/* New div for button alignment */}
      <div className="d-flex justify-content-end mt-3"> {/* Use d-flex and justify-content-end */}
        <button
          className={`btn ${styles.summarizeButton}`} // Removed mt-3 as it's now on the parent div
          onClick={handleSummarize}
          disabled={loading}
        >
          {loading ? (
            <>
              <FaClipboardList className="me-2" /> Resumiendo...
            </>
          ) : (
            <>
              <FaClipboardList className="me-2" /> Resumir (IA)
            </>
          )}
        </button>
      </div>

      <Modal show={showSummaryModal} onHide={handleCloseSummaryModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Resumen IA del PDF</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {summary ? <p>{summary}</p> : <p>Cargando resumen...</p>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseSummaryModal} className={styles.modalCloseButton}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PdfViewerComponent;