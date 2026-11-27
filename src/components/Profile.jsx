import { useState, useEffect } from "react";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        });
        const Data = await res.json();
        setUser(Data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    getUser();
  }, []);

  return (
    <div className="container py-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "450px" }}>
        <div className="card-body text-center p-4">
          <h2 className="mb-4">Mi perfil 👤</h2>

          <p className="text-muted">BIENVENIDO</p>

          <p className="fw-bold">{user ? user.email : "Cargando..."}</p>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
            className="btn btn-outline-danger mt-3"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
