import AgoraRTC from 'agora-rtc-sdk-ng';
import AuthService from './authService';
import API from './api'; // Usa tu instancia de Axios

let client = null;
let localTracks = [];

/**
 * Ahora acepta un callback onUserPublished para suscribirse a usuarios ya presentes.
 */
export const startVideoCall = async (roomId, localVideoRef, onUserPublished) => {
  try {
    client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

    // Usa el AuthService para obtener el token correcto
    const jwt = AuthService.getToken();
    if (!jwt) throw new Error('No autenticado');

    // Usa Axios (API) en vez de fetch
    const res = await API.post('/video-calls/start', { roomId });
    const data = res.data;

    if (!data.agora_token || !data.agora_channel_name) {
      throw new Error(data.message || 'No se pudo obtener el token o el nombre del canal');
    }

    const token = data.agora_token;
    const channelName = data.agora_channel_name;
    const uid = data.call?.uid || null;

    await client.join('405c1437f7be41398388e1a7c35fe5c6', channelName, token, uid);

    // SUSCRÍBETE a los usuarios que ya están en el canal
    if (onUserPublished && client.remoteUsers.length > 0) {
      for (const user of client.remoteUsers) {
        if (user.hasVideo) {
          await client.subscribe(user, 'video');
          onUserPublished(user, 'video');
        }
        if (user.hasAudio) {
          await client.subscribe(user, 'audio');
          onUserPublished(user, 'audio');
        }
      }
    }

    // Crea y publica ambos tracks (audio y video)
    localTracks = await AgoraRTC.createMicrophoneAndCameraTracks();
    await client.publish(localTracks);

    // Renderiza el video local
    if (localVideoRef && localVideoRef.current) {
      localTracks[1].play(localVideoRef.current);
    }

    return { client, localTracks };
  } catch (error) {
    if (localTracks.length) {
      localTracks.forEach(track => {
        track.stop();
        track.close();
      });
    }
    if (client) {
      await client.leave();
      client = null;
    }
    localTracks = [];
    throw error;
  }
};

export const subscribeToRemoteUsers = (onUserPublished, onUserLeft) => {
  if (!client) return;
  client.on('user-published', onUserPublished);
  client.on('user-left', onUserLeft);
};

export const leaveChannel = async () => {
  if (localTracks.length) {
    localTracks.forEach(track => {
      track.stop();
      track.close();
    });
  }
  if (client) {
    await client.leave();
    client.removeAllListeners();
    client = null;
  }
  localTracks = [];
};