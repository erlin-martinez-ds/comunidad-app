import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { Link } from "react-router-dom";

interface Actividad {
  id: number;
  titulo: string;
  fecha: string;
  cantidadAsistentes: number;
  cerrada: boolean;
}

export default function Asistencias() {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const totalActividades = actividades.length;

  const actividadesAbiertas = actividades.filter((a) => !a.cerrada).length;

  const actividadesCerradas = actividades.filter((a) => a.cerrada).length;

  const totalAsistentes = actividades.reduce(
    (total, actividad) => total + actividad.cantidadAsistentes,
    0,
  );

  async function cargarAsistencias() {
    try {
      const response = await invoke<string>("listar_asistencias");

      setActividades(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    async function init() {
      await cargarAsistencias();
    }

    void init();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Asistencias</h1>
      </div>
      <div className="stats-grid">
        <div className="info-card">
          <p className="info-card-label">Actividades</p>

          <h2 className="info-card-value">{totalActividades}</h2>
        </div>

        <div className="info-card">
          <p className="info-card-label">Abiertas</p>

          <h2 className="info-card-value" style={{ color: "#22c55e" }}>
            {actividadesAbiertas}
          </h2>
        </div>

        <div className="info-card">
          <p className="info-card-label">Cerradas</p>

          <h2 className="info-card-value" style={{ color: "#ef4444" }}>
            {actividadesCerradas}
          </h2>
        </div>

        <div className="info-card">
          <p className="info-card-label">Registros</p>

          <h2 className="info-card-value" style={{ color: "#3b82f6" }}>
            {totalAsistentes}
          </h2>
        </div>
      </div>

      <div className="cards-grid">
        {actividades.map((actividad) => (
          <div key={actividad.id} className="card">
            <h2
              style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}
            >
              {actividad.titulo}
            </h2>

            <p className="stat-label">Fecha: {actividad.fecha}</p>

            <p className="stat-label" style={{ marginTop: "8px" }}>
              Asistentes: {actividad.cantidadAsistentes}
            </p>

            <div style={{ marginTop: "12px" }}>
              {actividad.cerrada ? (
                <span className="badge-danger">🔒 Cerrada</span>
              ) : (
                <span className="badge-success">🟢 Abierta</span>
              )}
            </div>

            <Link
              to={`/asistencias/${actividad.id}`}
              className="btn-primary"
              style={{ display: "inline-block", marginTop: "16px" }}
            >
              Ver detalle
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
