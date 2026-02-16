import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../services/api"; // Assuming this path is correct
import AuthService from "../services/authService";
import { BsEnvelope, BsLock, BsPerson, BsArrowLeft } from "react-icons/bs";
import styles from "../styles/WelcomePage.module.css"; // Import the CSS module

const SignUpPage = () => {
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await signup({ username, email, password });
      console.log("Registration successful:", response.data);
      const { token, user } = response.data;
      AuthService.saveToken(token);
      AuthService.saveUser(user);
      // Redirige a la página de login tras el registro
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
      setError("Error al registrarse. Por favor, intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const switchToLogin = () => {
    navigate("/login");
  };
  const goBackToWelcome = () => {
    navigate("/");
  };

  return (
    <div
      className={`container-fluid vh-100 d-flex align-items-center justify-content-center ${styles.loginPageBackground}`}
    >
      {/* Botón de regreso */}
      <button
        type="button"
        className={`btn position-absolute rounded-circle ${styles.loginBackBtn}`}
        style={{
          top: "20px",
          left: "20px",
          zIndex: 1000,
          width: "50px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        onClick={goBackToWelcome}
      >
        <BsArrowLeft size={20} />
      </button>
      <div className="row w-100">
        <div className="col-md-6 col-lg-4 mx-auto">
          <div className={`card shadow-lg border-0 ${styles.loginCardStyle}`}>
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <h2 className={`card-title fw-bold ${styles.loginCardTitle}`}>
                  Crear Cuenta
                </h2>
                <p className={styles.loginMutedText}>
                  Completa el formulario para registrarte
                </p>
              </div>

              {error && (
                <div
                  className={`alert alert-dismissible fade show ${styles.loginAlertDanger}`}
                  role="alert"
                >
                  {error}
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setError("")}
                    aria-label="Close"
                  ></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label
                    htmlFor="username"
                    className={`form-label fw-semibold ${styles.loginMutedText}`}
                  >
                    Nombre Completo
                  </label>
                  <div className="input-group mb-3">
                    <span
                      className={`input-group-text ${styles.loginInputGroupText}`}
                    >
                      <BsPerson />
                    </span>
                    <input
                      type="text"
                      className={`form-control form-control-lg ${styles.loginFormControl}`}
                      id="username"
                      value={username}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ingresa tu nombre completo"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="email"
                    className={`form-label fw-semibold ${styles.loginMutedText}`}
                  >
                    Correo Electrónico
                  </label>
                  <div className="input-group mb-3">
                    <span
                      className={`input-group-text ${styles.loginInputGroupText}`}
                    >
                      <BsEnvelope />
                    </span>
                    <input
                      type="email"
                      className={`form-control form-control-lg ${styles.loginFormControl}`}
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ejemplo@correo.com"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="password"
                    className={`form-label fw-semibold ${styles.loginMutedText}`}
                  >
                    Contraseña
                  </label>
                  <div className="input-group mb-3">
                    <span
                      className={`input-group-text ${styles.loginInputGroupText}`}
                    >
                      <BsLock />
                    </span>
                    <input
                      type="password"
                      className={`form-control form-control-lg ${styles.loginFormControl}`}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Ingresa tu contraseña"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className={`btn w-100 mb-3 ${styles.loginPrimaryButton}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Registrando...
                    </>
                  ) : (
                    "Crear Cuenta"
                  )}
                </button>
              </form>

              <div className="text-center">
                <p className={styles.loginMutedText}>¿Ya tienes una cuenta?</p>
                <button
                  type="button"
                  className={`btn ${styles.loginSecondaryButton}`}
                  onClick={switchToLogin}
                >
                  Iniciar Sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
