import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
  const navigate = useNavigate();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      navigate("/login"); // si no hay token -> redirige
      return;
    }
    const load = async () => {
      try {
        const resp = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/private`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) throw new Error(data.msg || "Unauthorized");
        setInfo(data);
      } catch {
        navigate("/login"); // token inválido -> redirige
      }
    };
    load();
  }, [navigate]);

  const logout = () => {
    sessionStorage.removeItem("token"); // cierre de sesión
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center">
        <h2>Private</h2>
        <button className="btn btn-outline-secondary" onClick={logout}>Logout</button>
      </div>
      {info ? (
        <div className="alert alert-success mt-3">Token OK — user_id: {info.user_id}</div>
      ) : (
        <p className="mt-3">Validando token…</p>
      )}
    </div>
  );
};