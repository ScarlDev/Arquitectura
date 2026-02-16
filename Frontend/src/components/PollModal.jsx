import React, { useState, useEffect, useCallback } from "react";
import {
  createPoll,
  votePoll,
  getPollsByRoom,
  getVotesByPoll,
  closePoll,
} from "../services/pollService";
import styles from "../styles/PollModal.module.css"; // Importa el módulo CSS

const PollModal = ({ show, onHide, roomId, userId, username, socket }) => {
  // --- State Management ---
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]); // Start with two empty options
  const [polls, setPolls] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [activePoll, setActivePoll] = useState(null); // Stores the currently active poll object
  const [votes, setVotes] = useState([]); // Stores votes for the active poll

  // --- Data Fetching Callbacks ---

  // Fetches votes for a specific poll or the currently active poll
  const fetchVotes = useCallback(
    async (pollIdParam) => {
      const currentPollId = pollIdParam || (activePoll && activePoll.poll_id);
      if (!currentPollId) return; // Exit if no poll ID is available

      try {
        const res = await getVotesByPoll(currentPollId);
        if (res.data && res.data.votes) {
          setVotes(res.data.votes);
          // Determine if the current user has voted
          const userVote = res.data.votes.find((v) => v.user_id === userId);
          setSelectedOption(userVote ? userVote.option_index : null);
        }
      } catch (error) {
        console.error("Error fetching votes:", error);
        // Handle error appropriately (e.g., show a toast notification)
      }
    },
    [activePoll, userId]
  );

  // Fetches all polls for the room and sets the active one
  const fetchPolls = useCallback(async () => {
    try {
      const res = await getPollsByRoom(roomId);
      if (res.data && res.data.polls) {
        setPolls(res.data.polls);
        const active = res.data.polls.find((p) => p.is_active);
        setActivePoll(active || null); // Set active poll or null
        if (active) {
          fetchVotes(active.poll_id); // Fetch votes for the newly active poll
        } else {
          setSelectedOption(null); // Clear selected option if no active poll
          setVotes([]); // Clear votes if no active poll
        }
      }
    } catch (error) {
      console.error("Error fetching polls:", error);
      // Handle error appropriately
    }
  }, [roomId, fetchVotes]);

  // --- Effects ---

  // Effect to load polls when the modal is shown
  useEffect(() => {
    if (show) {
      fetchPolls();
    }
  }, [show, fetchPolls]);

  // Effect for real-time socket listeners
  useEffect(() => {
  if (!socket) return;

  // Listen for new polls and vote updates
  socket.on("new poll", fetchPolls);
  socket.on("vote update", (data) => {
    // data puede ser un número o un objeto, normalízalo
    const pollId = typeof data === "object" && data !== null ? data.pollId : data;
    fetchVotes(pollId);
  });

  // Cleanup: remove listeners when component unmounts or socket/activePoll changes
  return () => {
    socket.off("new poll", fetchPolls);
    socket.off("vote update");
  };
}, [socket, fetchPolls, fetchVotes]);

  // --- Handlers for Poll Creation ---

  const handleOptionChange = (idx, value) => {
    const newOptions = [...options];
    newOptions[idx] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    // Limit options to prevent excessively long polls
    if (options.length < 5) {
      setOptions([...options, ""]);
    } else {
      alert("No puedes agregar más de 5 opciones.");
    }
  };

  const removeOption = (idx) => {
    // Ensure at least two options remain
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== idx));
    } else {
      alert("Una encuesta debe tener al menos dos opciones.");
    }
  };

  const handleCreatePoll = async () => {
    if (!question.trim()) {
      alert("Por favor, ingresa una pregunta para la encuesta.");
      return;
    }
    const validOptions = options.filter((opt) => opt.trim() !== "");
    if (validOptions.length < 2) {
      alert("Una encuesta debe tener al menos dos opciones válidas.");
      return;
    }

    try {
      await createPoll({
        roomId,
        question,
        options: validOptions,
        createdBy: userId,
      }); // Pass creator ID
      setQuestion("");
      setOptions(["", ""]); // Reset to initial two empty options
      onHide(); // Close modal on successful creation
      socket.emit("new poll", { roomId }); // Notify all clients in the room
    } catch (error) {
      console.error("Error creating poll:", error);
      alert("Error al crear la encuesta. Inténtalo de nuevo.");
    }
  };

  // --- Handlers for Voting and Closing Polls ---

  const handleVote = async (optionIndex) => {
    if (!activePoll || userId === "sistema") return;
    if (votes.find((v) => v.user_id === userId)) return;

    try {
      await votePoll({
        pollId: activePoll.poll_id,
        optionIndex,
        userId,
        username,
      });
      setSelectedOption(optionIndex);
      // Refresca los votos inmediatamente después de votar
      fetchVotes(activePoll.poll_id);
      socket.emit("vote update", { pollId: activePoll.poll_id, roomId });
    } catch (error) {
      console.error("Error casting vote:", error);
      alert("Error al votar. Inténtalo de nuevo.");
    }
  };

  const handleClosePoll = async () => {
    if (!activePoll) return;

    // Only the creator can close the poll
    if (activePoll.created_by !== userId) {
      alert("Solo el creador de la encuesta puede finalizarla.");
      return;
    }

    try {
      await closePoll(activePoll.poll_id);
      socket.emit("new poll", { roomId }); // Notify all clients that poll status changed
      // No need to call fetchPolls here; the socket event will trigger it.
    } catch (error) {
      console.error("Error closing poll:", error);
      alert("Error al finalizar la encuesta. Inténtalo de nuevo.");
    }
  };

  // --- Utility for Vote Counting ---
  const totalVotes = votes.length;
  const voteCounts = activePoll
    ? activePoll.options.map(
        (_, idx) => votes.filter((v) => v.option_index === idx).length
      )
    : [];

  // --- Render Logic ---
  if (!show) return null; // Don't render if modal is not shown

  return (
    <div className={styles.modalBackdrop}>
      <div className={styles.modalDialog}>
        <div className={styles.modalHeader}>
          <h5 className={styles.modalTitle}>
            {activePoll ? "Encuesta Activa" : "Crear Nueva Encuesta"}
          </h5>
          <button
            type="button"
            className={styles.modalCloseButton}
            onClick={onHide}
          >
            &times; {/* HTML entity for 'x' character */}
          </button>
        </div>
        <div className={styles.modalBody}>
          {/* Conditional Rendering: Create Poll vs. View Active Poll */}
          {!activePoll ? (
            // --- Create Poll Section ---
            <>
              <input
                className={`${styles.formControl} ${styles.mb3}`}
                placeholder="Escribe tu pregunta de la encuesta aquí..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              {options.map((opt, idx) => (
                <div key={idx} className={styles.inputGroup}>
                  <input
                    className={styles.formControl}
                    placeholder={`Opción ${idx + 1}`}
                    value={opt}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                  />
                  {options.length > 2 && ( // Only show remove button if more than 2 options
                    <button
                      className={styles.btnDanger}
                      onClick={() => removeOption(idx)}
                    >
                      &times; {/* Using &times; for delete icon consistency */}
                    </button>
                  )}
                </div>
              ))}
              <button
                className={`${styles.btnSecondary} ${styles.mb3}`}
                onClick={addOption}
              >
                Agregar opción
              </button>
              <button
                className={`${styles.btnPrimary} ${styles.w100}`}
                onClick={handleCreatePoll}
              >
                Crear encuesta
              </button>
            </>
          ) : (
            // --- Active Poll / Results Section ---
            <>
              <div className={styles.pollQuestion}>{activePoll.question}</div>
              {activePoll.options.map((opt, idx) => (
                <div key={idx} className={`${styles.formCheck} ${styles.mb3}`}>
                  {" "}
                  {/* Use mb3 here too */}
                  <input
                    className={styles.formCheckInput}
                    type="radio"
                    name="pollOption" // Same name for radio group
                    id={`option${idx}`}
                    checked={selectedOption === idx}
                    onChange={() => handleVote(idx)}
                    // Disable if user has voted OR poll is inactive OR current user is 'sistema'
                    disabled={
                      !!votes.find((v) => v.user_id === userId) ||
                      !activePoll.is_active ||
                      userId === "sistema"
                    }
                  />
                  <label
                    className={styles.formCheckLabel}
                    htmlFor={`option${idx}`}
                  >
                    {opt}
                    {/* Display vote count only if poll is inactive or user has voted (to avoid real-time count without selection) */}
                    {!activePoll.is_active || selectedOption !== null
                      ? ` (${voteCounts[idx] || 0} votos)`
                      : ""}
                  </label>
                  {/* Progress bar only shown if poll is inactive AND there are votes */}
                  {!activePoll.is_active && totalVotes > 0 && (
                    <div className={styles.progress}>
                      <div
                        className={styles.progressBar}
                        role="progressbar"
                        style={{
                          width: `${(voteCounts[idx] / totalVotes) * 100}%`,
                        }}
                        aria-valuenow={(voteCounts[idx] / totalVotes) * 100}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  )}
                </div>
              ))}

              {/* Status message for active poll */}
              {activePoll.is_active && (
                <div className={`${styles.mt3} ${styles.textMuted}`}>
                  {userId === "sistema"
                    ? "Los usuarios del sistema no pueden votar."
                    : votes.find((v) => v.user_id === userId)
                    ? "Ya has votado en esta encuesta."
                    : "Selecciona una opción para votar."}
                </div>
              )}

              {/* Final results section for inactive polls */}
              {!activePoll.is_active && (
                <div className={styles.mt3}>
                  <h6
                    className={styles.textCenter}
                    style={{ color: "#8892bf" }}
                  >
                    Resultados finales:
                  </h6>
                  {activePoll.options.map((opt, idx) => (
                    <p key={`final-${idx}`} className={styles.finalResultText}>
                      <span>{opt}</span>
                      <span>{voteCounts[idx] || 0} votos</span>
                    </p>
                  ))}
                  {totalVotes === 0 && (
                    <p className={`${styles.textMuted} ${styles.textCenter}`}>
                      Nadie ha votado en esta encuesta.
                    </p>
                  )}
                </div>
              )}

              {/* Close Poll button (only for creator of active poll) */}
              {activePoll.created_by === userId && activePoll.is_active && (
                <button
                  className={`${styles.btnDangerMt2} ${styles.w100}`}
                  onClick={handleClosePoll}
                >
                  Finalizar encuesta
                </button>
              )}
            </>
          )}
        </div>
        {/* Modal Footer (only has close button when active poll is showing) */}
        {activePoll && ( // Only show footer when an active poll is being displayed
          <div className={styles.modalFooter}>
            <button className={styles.btnSecondary} onClick={onHide}>
              Cerrar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PollModal;
