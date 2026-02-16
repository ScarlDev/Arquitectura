import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../services/authService";
import { isUserBanned, checkRoomPassword } from "../services/api";
import { Modal, Button, Form } from "react-bootstrap";
import "../styles/RoomList.css";

const RoomItem = ({ room }) => {
  const navigate = useNavigate();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleJoin = async () => {
    const currentUser = AuthService.getUser();
    if (!currentUser) {
      alert("Debes iniciar sesión para unirte a una sala.");
      return;
    }

    // *** AÑADE ESTE CONSOLE.LOG TEMPORALMENTE PARA CONFIRMAR: ***
    console.log("currentUser en RoomItem:", currentUser);
    console.log(
      "ID del usuario para la verificación de baneo:",
      currentUser.id
    ); // Debería mostrar '2' si usas chris@gmail.com
    // ************************************************************

    try {
      // ¡CAMBIA currentUser.user_id a currentUser.id AQUÍ!
      const result = await isUserBanned(room.room_id, currentUser.id); // <-- ¡SOLUCIÓN!
      if (result.banned) {
        alert("🚫 Has sido expulsado de esta sala.");
        return;
      }

      if (room.is_private) {
        setShowPasswordModal(true);
      } else {
        navigate(`/rooms/${room.room_id}`);
      }
    } catch (error) {
      console.error("Error al verificar si estás baneado:", error);
      alert("Hubo un error al intentar ingresar a la sala.");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const result = await checkRoomPassword(room.room_id, password);
      if (result.success) {
        setShowPasswordModal(false);
        setPassword("");
        setError("");
        navigate(`/rooms/${room.room_id}`);
      } else {
        setError("Contraseña incorrecta");
      }
    } catch {
      setError("Error al verificar la contraseña");
    }
  };

  return (
    <div className="room-card">
      <div className="room-card-title">{room.name}</div>
      <div className="room-card-description">
        {room.is_private ? "🔒 Sala privada" : "🌐 Sala pública"}
      </div>
      {/* --- MODIFICADO: Añadido un icono (emoji) al lado del Host --- */}
      {room.creator_username && (
        <div className="room-card-description">
          👤 Host: {room.creator_username}{" "}
          {/* <--- ICONO AÑADIDO AQUÍ (emoji de persona) */}
        </div>
      )}
      {/* --- FIN MODIFICADO --- */}
      <Button className="room-card-button" onClick={handleJoin}>
        Entrar
      </Button>

      {/* Modal para contraseña */}
      <Modal
        show={showPasswordModal}
        onHide={() => setShowPasswordModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Ingresar contraseña</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handlePasswordSubmit}>
            <Form.Group>
              <Form.Label>Contraseña de la sala</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                placeholder="Contraseña"
              />
            </Form.Group>
            {error && (
              <div style={{ color: "red", marginTop: 10 }}>{error}</div>
            )}
            <div className="d-flex justify-content-end mt-3">
              <Button
                variant="secondary"
                onClick={() => setShowPasswordModal(false)}
                className="me-2"
              >
                Cancelar
              </Button>
              <Button variant="primary" type="submit">
                Entrar
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default RoomItem;
