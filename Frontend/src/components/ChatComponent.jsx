import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import styles from '../styles/WelcomePage.module.css'; // Asegúrate de que esta ruta sea correcta
import { FaPoll } from 'react-icons/fa';

import PollModal from './PollModal';

// Inicializa la conexión de Socket.IO fuera del componente para que no se reconecte en cada render
const socket = io('https://socketes.pp.ua/'); // Asegúrate de que esta URL coincida con tu backend

const ChatComponent = ({ roomId, userId, username }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false); // Estado para manejar el estado de envío del mensaje
  const messagesEndRef = useRef(null); // Referencia para hacer scroll automático al final del chat
  const [showPollModal, setShowPollModal] = useState(false);
  // useEffect para configurar los listeners de Socket.IO y unirse a la sala
  useEffect(() => {
    // Limpiamos los mensajes cuando cambia la sala o el usuario
    setMessages([]);

    // No hacemos nada si no tenemos roomId o userId
    if (!roomId || !userId) {
      console.warn("ChatComponent: roomId o userId no definidos, saltando la unión a la sala.");
      return;
    }

    console.log(`ChatComponent: Uniéndose a la sala ${roomId} como usuario ${userId} (${username})`);
    socket.emit('join room', { roomId, userId });

    // Listener para mensajes anteriores cuando te unes a una sala
    socket.on('previous messages', (prevMessages) => {
      console.log('ChatComponent: Mensajes anteriores recibidos:', prevMessages);
      // Ordena los mensajes por fecha de creación para asegurar el orden correcto
      const sorted = prevMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      setMessages(sorted);
    });

    // Listener para nuevos mensajes que llegan a la sala
    socket.on('new message', (message) => {
      console.log('ChatComponent: Nuevo mensaje recibido:', message);
      setMessages((prev) => [...prev, message]);
    });

    // Listener para notificaciones de usuarios que se unen
    socket.on('user joined', (data) => {
      console.log('ChatComponent: Notificación de usuario unido:', data);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(), // ID único para el mensaje del sistema
          text: data.message,
          sender: 'Sistema',
          userId: 'sistema', // Un userId especial para mensajes del sistema
          createdAt: new Date(),
          system: true, // Bandera para identificar mensajes del sistema
        },
      ]);
    });

    // Función de limpieza para desregistrar los listeners al desmontar el componente
    return () => {
      console.log(`ChatComponent: Desconectando listeners para la sala ${roomId}`);
      socket.off('previous messages');
      socket.off('new message');
      socket.off('user joined');
      // Opcional: Si quieres que el usuario abandone explícitamente la sala al desmontar
      // socket.emit('leave room', { roomId, userId });
    };
  }, [roomId, userId, username]); // Dependencias del useEffect

  // useEffect para hacer scroll al final del chat cada vez que los mensajes cambian
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Manejador para enviar un nuevo mensaje
  const handleSendMessage = () => {
    if (newMessage.trim() && roomId && userId && username) {
      setSending(true); // Indica que se está enviando el mensaje
      console.log('ChatComponent: Enviando mensaje:', { roomId, userId, text: newMessage, sender: username });
      socket.emit('new message', {
        roomId,
        userId,
        text: newMessage,
        sender: username, // Envía el nombre de usuario desde el cliente
      });
      setNewMessage(''); // Limpia el input
      setSending(false); // Resetea el estado de envío
    } else {
      console.warn("ChatComponent: No se puede enviar el mensaje, faltan datos o el mensaje está vacío.");
    }
  };

  // Manejador para enviar el mensaje al presionar Enter
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Previene un salto de línea en el textarea si fuera uno
      handleSendMessage();
    }
  };

  return (
    <div className={`card h-100 shadow-sm ${styles.cardDark}`}>
      <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#2a2a3d', color: '#f0f0f5' }}>
        <h5 className="card-title mb-0 d-flex align-items-center">
          <i className="bi bi-chat-dots me-2" style={{ color: '#8892bf' }}></i>
          Chat - Sala: <span className="ms-1" style={{ color: '#9fa8da' }}>{roomId}</span>
        </h5>
        <button
  className={`btn btn-sm btn-primary ${styles.pollButton} ms-auto`}
  onClick={() => setShowPollModal(true)}
  style={{ display: 'flex', alignItems: 'center', gap: '6px' }} // para espaciar ícono y texto
>
  <FaPoll />
  Encuesta
</button>

      </div>

      <div className="card-body d-flex flex-column" style={{ backgroundColor: '#1f1f2e', padding: '15px' }}>
        <div className={`${styles.messageArea} flex-grow-1 rounded p-2 mb-3`} style={{ maxHeight: '479px', overflowY: 'auto' }}>
          {messages.length === 0 ? (
            <div className="text-muted text-center mt-5" style={{ color: '#c5c5d8' }}>
              No hay mensajes aún. ¡Sé el primero en enviar uno!
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id} // Usa msg.id como key para una mejor renderización
                className={`d-flex mb-2 ${msg.system
                    ? 'justify-content-center' // Mensajes del sistema centrados
                    : msg.userId === userId // Tus mensajes a la derecha
                      ? 'justify-content-end'
                      : 'justify-content-start' // Mensajes de otros a la izquierda
                  }`}
              >
                <div
                  className={`${msg.system
                      ? styles.systemMessage
                      : msg.userId === userId
                        ? styles.myMessageBubble // Estilo para tus mensajes
                        : styles.otherMessageBubble // Estilo para mensajes de otros
                    }`}
                >
                  {!msg.system && ( // No muestra el remitente para mensajes del sistema
                    <div className="fw-semibold mb-1" style={{ fontSize: '0.8em', opacity: 0.85 }}>
                      {/* Lógica para mostrar "Tú" o el nombre del remitente */}
                      {msg.sender === username && msg.userId === userId ? 'Tú' : msg.sender || 'Usuario Desconocido'}
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                    <div style={{ wordBreak: 'break-word', flexGrow: 1 }}>{msg.text}</div>
                    <div style={{ fontSize: '0.7em', opacity: 0.6, whiteSpace: 'nowrap' }}>
                      {/* Formatea la fecha para mostrar solo la hora */}
                      {msg.createdAt && new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} /> {/* Elemento para el scroll automático */}
        </div>

        <div className="input-group">
          <input
            type="text"
            className={`form-control ${styles.loginFormControl}`}
            placeholder="Escribe tu mensaje..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ backgroundColor: '#2f2f45', color: '#f0f0f5', borderColor: '#3d3d5c' }}
          />
          <button
            className={`btn ${styles.loginPrimaryButton}`}
            type="button"
            onClick={handleSendMessage}
            disabled={sending || !newMessage.trim()} // Deshabilita si está enviando o el mensaje está vacío
            style={{ backgroundColor: '#6366f1', borderColor: '#6366f1' }}
          >
            <i className={`bi ${sending ? 'bi-arrow-repeat spin' : 'bi-send-fill'}`} style={{ color: '#ffffff' }}></i>
          </button>
        </div>
      </div>
      <PollModal
        show={showPollModal}
        onHide={() => setShowPollModal(false)}
        roomId={roomId}
        userId={userId}
        username={username}
        socket={socket}
      />
    </div>
  );
};
export default ChatComponent;