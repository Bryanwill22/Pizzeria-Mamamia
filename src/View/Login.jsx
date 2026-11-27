import { useState, useContext } from "react";
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import { GlobalContext } from "../contexts/GlobalContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { setToken } = useContext(GlobalContext);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      localStorage.setItem("token", data.token);

      if (!response.ok || !data.token) {
        setError(data.message || "Credenciales incorrectas.");
        return;
      }

      // Guardamos el JWT real
      setToken(data.token);

      // Redirigimos al usuario
      navigate("/Pizzas");
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      setError("No se pudo conectar con el servidor.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">🍕</div>

        <h2>¡Bienvenido!</h2>
        <p className="login-subtitle">Ingresa a Pizza Mamamia</p>

        <form onSubmit={handleSubmit}>
          <div className="login-group">
            <label htmlFor="email">Correo electrónico</label>

            <div className="login-input">
              <span>✉️</span>

              <input
                type="email"
                id="email"
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-group">
            <label htmlFor="password">Contraseña</label>

            <div className="login-input">
              <span>🔒</span>

              <input
                type="password"
                id="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-button">
            Iniciar sesión
          </button>
        </form>

        <div className="login-footer">
          <p>¿No tienes una cuenta?</p>
          <Link to="/Registro">Regístrate aquí</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
