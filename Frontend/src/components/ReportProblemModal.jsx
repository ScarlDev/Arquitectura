import React, { useState } from "react";
import { createReport } from "../services/api";
// Importa el archivo de módulos CSS
import styles from '../styles/PollModal.module.css'; // Asegúrate de que la ruta sea correcta

const problemTypes = [
  { value: "bug", label: "Bug" },
  { value: "sugerencia", label: "Sugerencia" },
  { value: "otro", label: "Otro" },
];

const ReportProblemModal = ({ show, onClose }) => {
  const [type, setType] = useState("bug");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!description.trim()) {
      setError("La descripción es obligatoria.");
      return;
    }
    if (description.length > 255) {
      setError("La descripción debe tener máximo 255 caracteres.");
      return;
    }
    try {
      await createReport({ type, message: description });
      setSuccess("¡Reporte enviado correctamente!");
      setDescription("");
      setType("bug");
    } catch (error) {
      console.error("Error al enviar el reporte:", error);
      setError("Error al enviar el reporte: " + (error.message || "Por favor, inténtalo de nuevo."));
    }
  };

  if (!show) return null;

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalDialog}>
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <h5 className={styles.modalTitle}>Reportar un problema 🚨</h5>
            <button
              type="button"
              className={styles.modalCloseButton}
              onClick={onClose}
              aria-label="Cerrar"
            >
              &times; {/* Usar un signo de multiplicación para la "x" */}
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className={styles.modalBody}>
              <div className={styles.mb3}> {/* Usamos mb3 para el margin-bottom */}
                <label htmlFor="problemType" className="form-label">Tipo de problema</label>
                <select
                  id="problemType"
                  className={styles.formControl} // Aplica el estilo formControl
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  {problemTypes.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.mb3}> {/* Usamos mb3 para el margin-bottom */}
                <label htmlFor="problemDescription" className="form-label">Descripción</label>
                <textarea
                  id="problemDescription"
                  className={styles.formControl} // Aplica el estilo formControl
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={255}
                  rows={5}
                  placeholder="Describe detalladamente el problema o sugerencia (máx. 255 caracteres)..."
                  required
                />
                <div
                  className={`${styles.textEnd} ${styles.textMuted} ${styles.mt1}`} // Combina clases de estilo
                >
                  {description.length}/255 caracteres
                </div>
              </div>

              {error && <div className={`${styles.alert} ${styles.alertDanger} ${styles.mt3}`}>{error}</div>}
              {success && (
                <div className={`${styles.alert} ${styles.alertSuccess} ${styles.mt3}`}>{success}</div>
              )}
            </div>
            <div className={styles.modalFooter}>
              <button
                type="button"
                className={`${styles.btnSecondary} ${styles.me2}`} // Combina btnSecondary y me2
                onClick={onClose}
              >
                Cerrar
              </button>
              <button
                type="submit"
                className={styles.btnPrimary} // Aplica el estilo btnPrimary
              >
                Enviar reporte
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportProblemModal;