import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import AsistenciasActividad from "./AsistenciasActividad";

interface Actividad {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: string;
}

export default function Actividades() {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    cargarActividades();
  }, []);

  async function cargarActividades() {
    try {
      const response = await invoke<string>("obtener_actividades");

      setActividades(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }

  async function eliminarActividad(id: number) {
    const confirmar = window.confirm("¿Desea eliminar esta actividad?");

    if (!confirmar) {
      return;
    }

    try {
      await invoke("eliminar_actividad", { id });

      await cargarActividades();

      alert("Actividad eliminada correctamente");
    } catch (error) {
      console.error(error);

      alert("Error al eliminar actividad");
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-bold">Actividades</h1>
          <p className="text-gray-500 mt-1">
            Gestión de actividades comunitarias
          </p>
        </div>

        <Link to="/actividades/nueva" className="btn-primary">
          + Nueva actividad
        </Link>
      </div>

      <div className="stats-grid mb-6">
        <div className="info-card">
          <p className="info-card-title">Total de actividades</p>
          <p className="info-card-value">{actividades.length}</p>
        </div>
      </div>

      <div className="table-container">
        {actividades.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p className="text-lg">No hay actividades registradas.</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th className="p-4">Actividad</th>
                <th className="p-4">Fecha</th>
                <th className="p-4">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {actividades.map((actividad) => (
                <tr key={actividad.id}>
                  <td className="p-4">
                    <div className="font-semibold">{actividad.titulo}</div>
                  </td>
                  <td className="p-4">{actividad.fecha}</td>
                  <td className="p-4 action-buttons">
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                      }}
                    >
                      <button
                        className="btn-primary"
                        onClick={() => navigate(`/actividades/${actividad.id}`)}
                      >
                        Ver
                      </button>
                      <button
                        className="btn-primary"
                        onClick={() =>
                          navigate(`/actividades/${actividad.id}/editar`)
                        }
                      >
                        Editar
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => eliminarActividad(actividad.id)}
                      >
                        Eliminar
                      </button>
                      <button
                        onClick={() =>
                          navigate(`/actividades/${actividad.id}/asistencias`)
                        }
                        className="btn-primary"
                      >
                        Asistencias
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
