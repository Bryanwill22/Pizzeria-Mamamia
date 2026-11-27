import { useState } from "react";
import { Link } from "react-router-dom";
import "./Registro.css";
import useInput from "../hooks/useInput";

function Registro() {
  const nombreInput = useInput("");
  const emailInput = useInput("");
  const passwordInput = useInput("");
  const confirmPasswordInput = useInput("");

  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  const registrarUsuario = async (event) => {
    event.preventDefault();

    // 1. Validar campos
    if (
      nombreInput.value.trim() === "" ||
      emailInput.value.trim() === "" ||
      passwordInput.value === "" ||
      confirmPasswordInput.value === ""
    ) {
      alert("Por favor, complete todos los campos.");
      return;
    }

    // 2. Validar contraseña
    if (passwordInput.value.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    // 3. Confirmar contraseña
    if (passwordInput.value !== confirmPasswordInput.value) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    // 4. Enviar datos al backend
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nombreInput.value.trim(),
          email: emailInput.value.trim(),
          password: passwordInput.value,
        }),
      });

      const data = await response.json();

      // 5. Comprobar respuesta
      if (!response.ok) {
        throw new Error(data.message || "Error al registrar el usuario.");
      }

      alert(`¡${nombreInput.value}! Te has registrado exitosamente. 🍕`);

      // 6. Limpiar formulario
      nombreInput.onChange({ target: { value: "" } });
      emailInput.onChange({ target: { value: "" } });
      passwordInput.onChange({ target: { value: "" } });
      confirmPasswordInput.onChange({ target: { value: "" } });
    } catch (error) {
      console.error("Error en el registro:", error);
      alert(error.message || "No se pudo conectar con el servidor.");
    }
  };

  return (
    <div className="registro-container">
      <div className="registro-card">
        <div className="registro-logo">🍕</div>

        <h2>¡Únete a nosotros!</h2>

        <p className="registro-subtitle">Crea tu cuenta en Pizza Mamamia</p>

        <form onSubmit={registrarUsuario}>
          {/* NOMBRE */}
          <div className="registro-group">
            <label htmlFor="nombre">Nombre completo</label>

            <div className="registro-input">
              <span>👤</span>

              <input
                type="text"
                id="nombre"
                placeholder="Ingresa tu nombre"
                value={nombreInput.value}
                onChange={nombreInput.onChange}
                autoComplete="name"
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="registro-group">
            <label htmlFor="email">Correo electrónico</label>

            <div className="registro-input">
              <span>✉️</span>

              <input
                type="email"
                id="email"
                placeholder="ejemplo@correo.com"
                value={emailInput.value}
                onChange={emailInput.onChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="registro-group">
            <label htmlFor="password">Contraseña</label>

            <div className="registro-input">
              <span>🔒</span>

              <input
                type={mostrarPassword ? "text" : "password"}
                id="password"
                placeholder="Mínimo 6 caracteres"
                value={passwordInput.value}
                onChange={passwordInput.onChange}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="registro-ver"
                onClick={() => setMostrarPassword(!mostrarPassword)}
              >
                {mostrarPassword ? "Ocultar" : "Ver"}
              </button>
            </div>
          </div>

          {/* CONFIRMAR PASSWORD */}
          <div className="registro-group">
            <label htmlFor="confirmPassword">Confirmar contraseña</label>

            <div className="registro-input">
              <span>🔐</span>

              <input
                type={mostrarConfirmacion ? "text" : "password"}
                id="confirmPassword"
                placeholder="Repite tu contraseña"
                value={confirmPasswordInput.value}
                onChange={confirmPasswordInput.onChange}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="registro-ver"
                onClick={() => setMostrarConfirmacion(!mostrarConfirmacion)}
              >
                {mostrarConfirmacion ? "Ocultar" : "Ver"}
              </button>
            </div>
          </div>

          {/* BOTÓN */}
          <button type="submit" className="registro-button">
            Crear mi cuenta
          </button>
        </form>

        <div className="registro-footer">
          <p>¿Ya tienes una cuenta?</p>
          <Link to="/Login">Inicia sesión aquí</Link>
        </div>
      </div>
    </div>
  );
}

export default Registro;
