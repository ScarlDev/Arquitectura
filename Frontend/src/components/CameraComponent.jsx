import React, { useEffect, useRef, useState, useCallback } from 'react';
import { startVideoCall, subscribeToRemoteUsers, leaveChannel } from '../services/agoraService';
import { FaMicrophone, FaMicrophoneSlash, FaVideo, FaVideoSlash, FaPhoneSlash, FaUsers } from 'react-icons/fa';

// --- Componente para tu propio video (Local) ---
const LocalVideoCard = ({
  localVideoRef,
  micEnabled,
  camEnabled,
  toggleMic,
  toggleCam,
  leaveCall,
  isConnected,
  isConnecting,
  connectionError,
  participantCount,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getConnectionStatus = () => {
    if (connectionError) return { text: 'Error', color: '#ef4444' };
    if (isConnecting) return { text: 'Conectando...', color: '#f59e0b' };
    if (isConnected) return { text: 'Conectado', color: '#10b981' };
    return { text: 'Desconectado', color: '#6b7280' };
  };

  const status = getConnectionStatus();

  return (
    <div
      style={isHovered ? { ...styles.videoBox, ...styles.videoBoxHover } : styles.videoBox}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ ...styles.statusIndicator, backgroundColor: status.color }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#fff',
            animation: isConnecting ? 'pulse 2s infinite' : 'none',
          }}
        />
        {status.text}
      </div>

      {isConnected && (
        <div
          style={{
            ...styles.statusIndicator,
            top: 10,
            left: 10,
            right: 'auto',
            backgroundColor: '#6366f1',
          }}
        >
          <FaUsers />
          {participantCount + 1}
        </div>
      )}

      <div ref={localVideoRef} style={{ ...styles.videoPlaceholder(camEnabled), width: '100%', height: '100%' }}>

        {!camEnabled && (
          <div style={styles.iconPlaceholder}>
            <FaVideoSlash style={{ color: '#9ca3af', fontSize: 40 }} />
            <span style={{ color: '#9ca3af', fontSize: 11, fontWeight: 500 }}>
              Cámara desactivada
            </span>
          </div>
        )}
        {connectionError && <div style={styles.errorDisplay}>{connectionError}</div>}
      </div>

      

      <div style={styles.buttonGroup}>
        <button onClick={toggleMic} style={styles.controlButton(micEnabled)} title={micEnabled ? 'Silenciar micrófono' : 'Activar micrófono'} disabled={!isConnected}>
          {micEnabled ? <FaMicrophone /> : <FaMicrophoneSlash />}
        </button>

        <button onClick={toggleCam} style={styles.controlButton(camEnabled)} title={camEnabled ? 'Apagar cámara' : 'Encender cámara'} disabled={!isConnected}>
          {camEnabled ? <FaVideo /> : <FaVideoSlash />}
        </button>

       
      </div>
    </div>
  );
};

// --- Componente para los videos remotos ---
const RemoteVideoCard = ({ user }) => {
  const ref = useRef(null);
  const [hasVideo, setHasVideo] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let mounted = true;
    const setupVideo = async () => {
      if (user.videoTrack && ref.current && mounted) {
        try {
          await user.videoTrack.play(ref.current);
          if (mounted) setHasVideo(true);
        } catch (error) {
          console.error('Error playing remote video:', error);
          if (mounted) setHasVideo(false);
        }
      } else {
        if (mounted) setHasVideo(false);
      }
    };

    setupVideo();

    if (user.audioTrack) {
      try {
        user.audioTrack.play();
        setHasAudio(true);
      } catch (error) {
        setHasAudio(false);
        console.error('Error playing remote audio:', error);
      }
    } else {
      setHasAudio(false);
    }

    return () => {
      mounted = false;
      if (user.videoTrack) user.videoTrack.stop();
      if (user.audioTrack) user.audioTrack.stop();
    };
  }, [user]);

  return (
    <div
      style={isHovered ? { ...styles.videoBox, ...styles.videoBoxHover } : styles.videoBox}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          display: 'flex',
          gap: 6,
          zIndex: 2,
        }}
      >
        {!hasAudio && (
          <div style={styles.audioVideoIndicator}>
            <FaMicrophoneSlash style={{ color: '#fff', fontSize: 11 }} />
          </div>
        )}
        {!hasVideo && (
          <div style={{ ...styles.audioVideoIndicator, background: '#9ca3af' }}>
            <FaVideoSlash style={{ color: '#fff', fontSize: 11 }} />
          </div>
        )}
      </div>

      <div ref={ref} style={{ ...styles.videoPlaceholder(hasVideo), width: '100%', height: '100%' }}>

        {!hasVideo && (
          <div style={styles.iconPlaceholder}>
            <div style={styles.initialsAvatar}>
              {String(user.uid).slice(-2).toUpperCase()}
            </div>
            <span style={{ color: '#9ca3af', fontSize: 11, fontWeight: 500 }}>
              Sin video
            </span>
          </div>
        )}
      </div>

     
    </div>
  );
};

// --- Componente principal de la cámara ---
const CameraComponent = ({ roomId }) => {
  const [remoteUsers, setRemoteUsers] = useState([]);
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState(null);
  const [participantCount, setParticipantCount] = useState(0);

  const localVideoRef = useRef(null);
  const localTracksRef = useRef([]);
  const clientRef = useRef(null);
  const mountedRef = useRef(true);
// ⬇️ Agrega aquí este useEffect para el scroll personalizado
  useEffect(() => {
    const styleTag = document.createElement('style');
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

    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);
  // Handlers optimizados con useCallback
  const handleUserPublished = useCallback(async (user, mediaType) => {
    if (!clientRef.current || !mountedRef.current) return;

    try {
      await clientRef.current.subscribe(user, mediaType);
      setRemoteUsers(prev => {
        const existingUser = prev.find(u => u.uid === user.uid);
        return existingUser
          ? prev.map(u => u.uid === user.uid ? { ...u, videoTrack: user.videoTrack, audioTrack: user.audioTrack } : u)
          : [...prev, { ...user, videoTrack: user.videoTrack, audioTrack: user.audioTrack }];
      });
      setParticipantCount(prev => prev + 1);
    } catch (error) {
      console.error('Error al suscribirse a usuario:', error);
    }
  }, []);

  const handleUserLeft = useCallback((user) => {
    if (!mountedRef.current) return;
    setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
    setParticipantCount(prev => Math.max(0, prev - 1));
  }, []);

  const handleConnectionStateChange = useCallback((newState) => {
    if (!mountedRef.current) return;
    setIsConnecting(newState === 'CONNECTING' || newState === 'RECONNECTING');
    setIsConnected(newState === 'CONNECTED');
    setConnectionError(newState === 'FAILED' ? 'Error de conexión' : null); // Puedes ajustar esto para errores específicos
  }, []);

  // Efecto para unirse y salir de la llamada
  useEffect(() => {
    let timeoutId;
    mountedRef.current = true;

    const joinCall = async () => {
      if (!mountedRef.current) return;
      try {
        setIsConnecting(true);
        setConnectionError(null);

        const { client: agoraClient, localTracks } = await startVideoCall(
          roomId,
          localVideoRef,
          handleUserPublished
        );

        if (!mountedRef.current) {
          localTracks?.forEach(track => { track.stop(); track.close(); });
          agoraClient?.leave();
          return;
        }

        clientRef.current = agoraClient;
        localTracksRef.current = localTracks;

        subscribeToRemoteUsers(handleUserPublished, handleUserLeft);
        agoraClient.on('connection-state-change', handleConnectionStateChange);

        setIsConnected(true);
        setIsConnecting(false);
      } catch (error) {
        console.error('Error al unirse a la llamada:', error);
        if (mountedRef.current) {
          setConnectionError('Error al conectar con la videollamada');
          setIsConnecting(false);
          setIsConnected(false);
        }
      }
    };

    timeoutId = setTimeout(joinCall, 100);

    return () => {
      mountedRef.current = false;
      if (timeoutId) clearTimeout(timeoutId);

      leaveChannel();
      setRemoteUsers([]);
      setIsConnected(false);
      setIsConnecting(false);
      setParticipantCount(0);
      localTracksRef.current = [];
      clientRef.current = null;
    };
  }, [roomId, handleUserPublished, handleUserLeft, handleConnectionStateChange]);

  // Alternar micrófono
  const toggleMic = useCallback(() => {
    const audioTrack = localTracksRef.current[0];
    if (audioTrack) {
      const newState = !micEnabled;
      audioTrack.setEnabled(newState);
      setMicEnabled(newState);
    }
  }, [micEnabled]);

  // Alternar cámara
  const toggleCam = useCallback(async () => {
    const videoTrack = localTracksRef.current[1];
    if (videoTrack && localVideoRef.current) {
      const newState = !camEnabled;
      videoTrack.setEnabled(newState);
      if (newState) {
        await videoTrack.play(localVideoRef.current);
      } else {
        videoTrack.stop();
        localVideoRef.current.innerHTML = '';
      }
      setCamEnabled(newState);
    }
  }, [camEnabled]);

  // Salir de la llamada
  const leaveCall = useCallback(async () => {
    try {
      await leaveChannel();
      setRemoteUsers([]);
      setIsConnected(false);
      setParticipantCount(0);
    } catch (error) {
      console.error('Error al salir de la llamada:', error);
    }
  }, []);

  return (
    <div
  className="d-flex flex-wrap gap-3 pdf-list-scroll-style"
  style={{
    width: '100%',
    justifyContent: 'center',
    maxHeight: 520,
    overflowY: 'auto',
   // Color de fondo igual al de los videos
  }}
>
      <div style={{ flex: 1, minWidth: 220, maxWidth: 350 }}>
        <LocalVideoCard
          localVideoRef={localVideoRef}
          micEnabled={micEnabled}
          camEnabled={camEnabled}
          toggleMic={toggleMic}
          toggleCam={toggleCam}
          leaveCall={leaveCall}
          isConnected={isConnected}
          isConnecting={isConnecting}
          connectionError={connectionError}
          participantCount={participantCount}
        />
      </div>
      {remoteUsers.map((user) => (
        <div key={user.uid} style={{ flex: 2, minWidth: 220, maxWidth: 350 }}>
          <RemoteVideoCard user={user} />
        </div>
      ))}
    </div>
  );
};
// --- Estilos Centralizados Ultra-Simplificados ---
const styles = {
  
  videoBox: {
    background: '#2a2a3d',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    position: 'relative',
    width: '100%',     // 🔧 adaptarse al contenedor externo
    height: 225,        // puedes ajustar la altura si deseas
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.08)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  videoBoxHover: {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 15px rgba(0,0,0,0.4)',
  },
  buttonGroup: {
    position: 'absolute',
    bottom: 12,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: 12,
    zIndex: 3,
    background: 'rgba(0,0,0,0.4)',
    backdropFilter: 'blur(8px)',
    borderRadius: '20px',
    padding: '8px 12px',
  },
  // La lógica para `controlButton` ahora usa colores directos y es más concisa
  controlButton: (active, isDestructive = false) => ({
    background: isDestructive ? '#ef4444' : (active ? '#6366f1' : '#475569'),
    border: 'none',
    borderRadius: '50%',
    width: 40,
    height: 40,
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    outline: 'none',
  }),
  labelText: {
    color: '#e2e8f0',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    fontWeight: 500,
    letterSpacing: 0.3,
  },
   statusIndicator: {
    position: 'absolute',
    top: 10,
    right: 10, // Mantiene el indicador de estado a la derecha
    background: 'rgba(0,0,0,0.6)',
    color: '#fff',
    padding: '3px 7px',
    borderRadius: '10px',
    fontSize: 11,
    display: 'flex',
    alignItems: 'center',
    gap: 3,
  },
   videoPlaceholder: (camEnabled) => ({
    width: '100%',       // 🔧 llenar todo el espacio
    height: '100%',
    background: camEnabled ? '#1a202c' : '#4a5568',
    borderRadius: 10,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  }),
  iconPlaceholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
  },
  errorDisplay: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    right: 6,
    background: 'rgba(239, 68, 68, 0.8)',
    color: '#fff',
    padding: '3px 6px',
    borderRadius: 5,
    fontSize: 10,
    textAlign: 'center',
  },
  audioVideoIndicator: {
    background: '#ef4444',
    borderRadius: '50%',
    width: 22,
    height: 22,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsAvatar: {
    width: 50,
    height: 50,
    borderRadius: '50%',
    background: '#6366f1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
};
export default CameraComponent;