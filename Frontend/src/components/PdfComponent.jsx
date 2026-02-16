// src/components/PdfManagerComponent.jsx (o el nombre de tu página principal)
import React, { useState, useRef, useEffect } from 'react';
import PdfComponentUploader from './PdfComponentUploader';
import PdfViewerComponent from './PdfViewerComponent';
import PdfListComponent from './PdfListComponent';
import styles from '../styles/WelcomePage.module.css'; // Asegúrate de que los estilos están aquí

const PdfManagerComponent = ({ roomId = 1 }) => {
  const [selectedFileForPreview, setSelectedFileForPreview] = useState(null);
  const pdfListComponentRef = useRef(); // Referencia para llamar a loadFiles del componente hijo

  // Función para previsualizar un PDF (pasada a PdfListComponent)
  const handlePreviewPdf = (file) => {
    setSelectedFileForPreview(file);
  };

  // Función para cerrar la previsualización (pasada a PdfViewerComponent)
  const handleClosePreview = () => {
    setSelectedFileForPreview(null);
  };

  // Callback para cuando se sube o elimina un archivo, para que la lista se actualice
  const handlePdfFileAction = () => {
    // Si PdfListComponent está montado, llama a su método loadFiles
    if (pdfListComponentRef.current && typeof pdfListComponentRef.current.loadFiles === 'function') {
      pdfListComponentRef.current.loadFiles();
    }
    // Si el archivo que se eliminó estaba en previsualización, deseleccionarlo
    if (selectedFileForPreview) {
        setSelectedFileForPreview(null);
    }
  };

  // Renderiza la estructura de la página
  return (
    <div className="container-fluid h-100 p-3" style={{ backgroundColor: '#1a1a2b' }}>
      <div className="row h-100 g-3"> {/* g-3 para espaciado entre columnas */}
        {/* Columna izquierda: Cámaras (ejemplo) y Archivos PDF */}
        <div className="col-md-3 d-flex flex-column">
          {/* Espacio para Cámaras (Placeholder) */}
          <div className={`card shadow-sm mb-3 ${styles.cardDark}`} style={{ flex: '0 0 auto', minHeight: '150px' }}>
            <div className={`card-header ${styles.pdfCardHeader}`}>
              <h5 className="card-title mb-0">Cámaras</h5>
            </div>
            <div className="card-body d-flex justify-content-center align-items-center text-muted">
              Contenido de cámaras (ejemplo)
            </div>
          </div>

          {/* Componente de la lista de PDFs */}
          <div className="flex-grow-1" style={{minHeight: '200px'}}> {/* Asegura que ocupe el espacio restante y tenga un min-height */}
            <PdfListComponent 
              roomId={roomId} 
              previewPdf={handlePreviewPdf} 
              onFileAction={handlePdfFileAction} // Pasa el callback para recargar la lista
              ref={pdfListComponentRef} // Asigna la referencia al componente de lista
            />
          </div>
        </div>

        {/* Columna central: Visor de PDF */}
        <div className="col-md-6 d-flex flex-column">
          <PdfViewerComponent
            selectedFile={selectedFileForPreview}
            onClosePreview={handleClosePreview}
          />
        </div>

        {/* Columna derecha: Subir PDF y Chat */}
        <div className="col-md-3 d-flex flex-column">
          {/* Componente de Subida de PDF */}
          <div className="mb-3" style={{ flex: '0 0 auto', height: 'auto', minHeight: '200px' }}> {/* Altura automática o fija si necesitas */}
            <PdfComponentUploader 
              roomId={roomId} 
              onUploadSuccess={handlePdfFileAction} // Pasa el callback para recargar la lista después de subir
            />
          </div>

          {/* Espacio para Chat (Placeholder) */}
          <div className={`card shadow-sm flex-grow-1 ${styles.cardDark}`}>
            <div className={`card-header ${styles.pdfCardHeader}`}>
              <h5 className="card-title mb-0">Chat - Sala: {roomId}</h5>
            </div>
            <div className="card-body d-flex flex-column">
              <div className="flex-grow-1 border rounded p-2 mb-2" style={{ backgroundColor: '#1e1e2f', color: '#f0f0f5', overflowY: 'auto' }}>
                {/* Contenido del chat */}
                <p>Mensaje de ejemplo 1...</p>
                <p>Mensaje de ejemplo 2...</p>
              </div>
              <input type="text" className={`form-control ${styles.loginFormControl}`} placeholder="Escribe tu mensaje..." />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PdfManagerComponent;