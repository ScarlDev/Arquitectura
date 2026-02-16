import React, { useState, useEffect, useRef } from 'react';
import { FaEye, FaDownload, FaTrashAlt, FaRedoAlt, FaFilePdf, FaSpinner } from 'react-icons/fa';
import { fileService } from '../services/api';

const PdfListComponent = ({ roomId = 1, previewPdf, onFileAction, style = {} }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const styleTagRef = useRef(null);

  const injectPdfScrollbarStyles = () => {
    if (styleTagRef.current) return;

    const styleTag = document.createElement('style');
    styleTag.id = 'pdf-list-scrollbar-styles';
    styleTag.innerHTML = `
      .pdf-list-scroll-style::-webkit-scrollbar {
        width: 8px;
      }
      .pdf-list-scroll-style::-webkit-scrollbar-track {
        background: #1f1f2e;
        border-radius: 10px;
      }
      .pdf-list-scroll-style::-webkit-scrollbar-thumb {
        background-color: #555878;
        border-radius: 10px;
        border: 2px solid #1f1f2e;
      }
      .pdf-list-scroll-style::-webkit-scrollbar-thumb:hover {
        background-color: #6a6e91;
      }
      .pdf-list-scroll-style {
        scrollbar-width: thin;
        scrollbar-color: #555878 #1f1f2e;
      }
    `;
    document.head.appendChild(styleTag);
    styleTagRef.current = styleTag;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const loadFiles = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fileService.getFilesByRoom(roomId);
      const pdfFiles = response.data.files.filter(
        (file) =>
          file.file_name.toLowerCase().endsWith('.pdf') ||
          file.file_path.toLowerCase().includes('.pdf')
      );
      setFiles(pdfFiles);
    } catch (err) {
      console.error('Error cargando archivos PDF:', err);
      setError('Error al cargar los archivos PDF.');
      if (onFileAction) onFileAction('load_error', 'Error al cargar la lista de archivos PDF.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteFile = async (fileId) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este archivo?')) return;

    try {
      await fileService.deleteFile(fileId);
      await loadFiles();
      if (onFileAction) onFileAction('delete', 'Archivo eliminado exitosamente', 'success');
    } catch (error) {
      console.error('Error eliminando archivo:', error);
      if (onFileAction) onFileAction('delete_error', 'Error al eliminar el archivo: ' + (error.response?.data?.error || error.message), 'error');
    }
  };

  const downloadFile = async (fileId) => {
    try {
      const response = await fileService.getDownloadUrl(fileId);
      window.open(response.data.downloadUrl, '_blank');
      if (onFileAction) onFileAction('download', 'Descarga iniciada.', 'info');
    } catch (error) {
      console.error('Error descargando archivo:', error);
      if (onFileAction) onFileAction('download_error', 'Error al descargar el archivo: ' + (error.response?.data?.error || error.message), 'error');
    }
  };

  useEffect(() => {
    injectPdfScrollbarStyles();
    loadFiles();

    return () => {
      if (styleTagRef.current) {
        document.head.removeChild(styleTagRef.current);
        styleTagRef.current = null;
      }
    };
  }, [roomId]);

  if (loading) {
    return (
      <div
  style={{
    ...cardStyle,
    ...style,
    minHeight: '265px', // <- mismo valor que el otro
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  }}
>
  <FaSpinner
    style={{
      marginBottom: '1rem',
      fontSize: '2rem',
      color: '#c5c5d8',
      animation: 'spin 1s linear infinite',
    }}
  />
  <p style={{ color: '#c5c5d8' }}>Cargando archivos...</p>
</div>

    );
  }

  if (error) {
    return (
      <div style={{ ...cardStyle, ...style }}>
        <p style={{ color: 'red' }}>{error}</p>
        <button className="btn btn-success mt-3" onClick={loadFiles}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div
      className="card shadow-sm"
      style={{
        backgroundColor: '#2a2a3d',
        color: '#f0f0f5',
        width: '100%',
        maxHeight: '300px', // ⬅ Altura reducida
        overflow: 'hidden',
        ...style,
      }}>
      <div className="card-header d-flex justify-content-between align-items-center"
        style={{ backgroundColor: '#1f1f2b', borderBottom: '1px solid #444' }}>
        <h5 className="card-title mb-0">Archivos PDF ({files.length})</h5>
        <button
  style={buttonStyle}
  onClick={loadFiles}
  title="Actualizar lista de archivos"
>
  <FaRedoAlt className="me-2" /> Actualizar
</button>
      </div>
      <div className="card-body d-flex flex-column p-2">
        {files.length === 0 ? (
          <div
            className="text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center"
            style={{
              color: '#c5c5d8',
              minHeight: '195px' // puedes aumentar este valor según lo necesites
            }}
          >
            <FaFilePdf style={{ marginBottom: '1rem', fontSize: '2rem' }} />
            No hay archivos PDF subidos
          </div>

        ) : (
          <div className="list-group list-group-flush pdf-list-scroll-style"
            style={{
              overflowY: 'auto',
              maxHeight: '195px', // ⬅ Scroll interno limitado
              flexGrow: 1,
            }}>
            {files.map((file) => (
              <div key={file.file_id} className="list-group-item d-flex justify-content-between align-items-start"
                style={{
                  backgroundColor: '#1f1f2b',
                  border: '1px solid #3a3a4a',
                  color: '#f0f0f5',
                  marginBottom: '5px',
                  borderRadius: '6px',
                }}>
                <div className="flex-grow-1 me-2" style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: '14px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    display: 'block',
                    maxWidth: '100%',
                  }} title={file.file_name}>
                    {file.file_name}
                  </div>
                  <small style={{ color: '#c5c5d8' }}>
                    Subido por {file.username || 'Usuario'} • {formatDate(file.uploaded_at)}
                  </small>
                </div>
                <div style={buttonGroupStyle}>
  <button
    style={previewStyle}
    onClick={() => previewPdf(file)}
    title="Vista previa"
  >
    <FaEye />
  </button>

  <button
    style={downloadStyle}
    onClick={() => downloadFile(file.file_id)}
    title="Descargar"
  >
    <FaDownload />
  </button>

  <button
    style={deleteStyle}
    onClick={() => deleteFile(file.file_id)}
    title="Eliminar"
  >
    <FaTrashAlt />
  </button>
</div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const cardStyle = {
  backgroundColor: '#2a2a3d',
  color: '#f0f0f5',
  minHeight: '200px',
  padding: '2rem',
  borderRadius: '8px',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
};
const buttonStyle = {
  backgroundColor: '#6366f1',
  color: 'white',
  fontWeight: '600',
  border: 'none',
  padding: '6px 14px',
  borderRadius: '8px',
  cursor: 'pointer',
};
const baseButtonStyle = {
  backgroundColor: '#2a2a3d',
  border: '1px solid #444452',
  color: '#c5c5d8',
  borderRadius: '6px',
  padding: '6px 10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  margin: '0 2px',
};

const buttonGroupStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '4px',
};

const previewStyle = {
  ...baseButtonStyle,
  color: '#00ffc6',
};

const downloadStyle = {
  ...baseButtonStyle,
  color: '#32ff7e',
};

const deleteStyle = {
  ...baseButtonStyle,
  color: '#FF0000',
};
export default PdfListComponent;
