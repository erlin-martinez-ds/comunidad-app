import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";
import {
  Users,
  UserRound,
  CalendarDays,
  Wallet,
  UserCheck,
  UserX,
} from "lucide-react";

import "./Dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState({
    familias: 0,
    integrantes: 0,
    actividades: 0,
    ingresos: 0,
    hombres: 0,
    mujeres: 0,
  });

  const [actividad, setActividad] = useState<{ mensaje: string }[]>([]);

  async function cargarStats() {
    try {
      const response = await invoke<string>("obtener_estadisticas");
      setStats(JSON.parse(response));

      const actividadResponse = await invoke<string>(
        "obtener_actividad_reciente",
      );
      setActividad(JSON.parse(actividadResponse));
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    async function load() {
      await cargarStats();
    }

    load();
  }, []);

  const cards = [
    {
      titulo: "Familias",
      valor: stats.familias,
      icono: Users,
    },
    {
      titulo: "Integrantes",
      valor: stats.integrantes,
      icono: UserRound,
    },
    {
      titulo: "Actividades",
      valor: stats.actividades,
      icono: CalendarDays,
    },
    {
      titulo: "Tesorería",
      valor: "$0",
      icono: Wallet,
    },
    {
      titulo: "Hombres",
      valor: stats.hombres,
      icono: UserCheck,
    },
    {
      titulo: "Mujeres",
      valor: stats.mujeres,
      icono: UserX,
    },
  ];

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        {cards.map((card) => {
          const Icono = card.icono;

          return (
            <div key={card.titulo} className="stat-card">
              <div className="stat-content">
                <div>
                  <p className="stat-label">{card.titulo}</p>
                  <h2 className="stat-value">{card.valor}</h2>
                </div>

                <div className="stat-icon">
                  <Icono size={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="recent-activity-card">
        <div className="recent-activity-header">
          <h2 className="recent-activity-title">Actividad reciente</h2>
        </div>

        <div className="recent-activity-list">
          {actividad.length === 0 ? (
            <p className="recent-activity-empty">No hay actividad reciente</p>
          ) : (
            actividad.map((item, index) => (
              <div key={index} className="recent-activity-item">
                <div className="recent-activity-badge">✓</div>
                <p className="recent-activity-message">{item.mensaje}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
