import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { createRoom } from '../services/api';
import AuthService from '../services/authService';
import '../styles/CreateRoomModal.css';

const CreateRoomModal = ({ show, onHide }) => {
  const [roomName, setRoomName] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState('');
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    // --- CAMBIO CLAVE AQUÍ: AuthService.getUser() en lugar de AuthService.getCurrentUser() ---
    const user = AuthService.getUser(); // <--- ¡CORREGIDO!
    if (user && user.id) {
      setCurrentUserId(user.id);
    } else {
      console.error('CreateRoomModal: ID de usuario no encontrado. El usuario podría no haber iniciado sesión o el token es inválido.');
    }
  }, [show]);

  const handleSubmit = async () => {
    if (!currentUserId) {
      alert('No se pudo obtener el ID del usuario. Por favor, asegúrese de iniciar sesión e intente de nuevo.');
      return;
    }

    try {
      await createRoom({
        name: roomName,
        isPrivate,
        password,
        creatorId: currentUserId,
      });

      setRoomName('');
      setIsPrivate(false);
      setPassword('');
      onHide();
      window.location.reload();
    } catch (error) {
      console.error('Error al crear la sala:', error);
      alert('Error al crear la sala: ' + (error.response?.data?.message || error.response?.data?.error || error.message || 'Error desconocido'));
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered className="custom-room-modal">
      <Modal.Header closeButton className="modal-header-dark">
        <Modal.Title>Crear Nueva Sala</Modal.Title>
      </Modal.Header>
      <Modal.Body className="modal-body-dark">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Nombre de la Sala</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej. Reunión del equipo"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              className="custom-input"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="¿Sala privada?"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="custom-checkbox"
            />
          </Form.Group>
          {isPrivate && (
            <Form.Group className="mb-3">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Ingresa una contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="custom-input"
              />
            </Form.Group>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer className="modal-footer-dark">
        <Button variant="outline-light" onClick={onHide}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Crear Sala
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateRoomModal;