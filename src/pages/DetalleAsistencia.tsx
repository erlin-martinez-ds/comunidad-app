import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { invoke } from "@tauri-apps/api/core";
import BackButton from "../components/BackButton";

export default function DetalleAsistencia() {
  const [busqueda, setBusqueda] = useState("");
  const { id } = useParams();

  const [detalle, setDetalle] = useState<any>(null);

  async function cargarDetalle() {
    try {
      const response: any = await invoke("obtener_detalle_asistencia", {
        actividadId: Number(id),
      });

      setDetalle(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }
  const asistentesFiltrados =
    detalle?.asistentes.filter((asistente: any) => {
      const texto = (
        asistente.nombres +
        " " +
        asistente.apellidos +
        " " +
        asistente.documento
      ).toLowerCase();

      return texto.includes(busqueda.toLowerCase());
    }) || [];

  useEffect(() => {
    cargarDetalle();
  }, []);

  if (!detalle) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="page-header">
        <div>
          <h1 className="page-title">{detalle.actividad.titulo}</h1>

          <p className="page-subtitle">Fecha: {detalle.actividad.fecha}</p>
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Buscar asistente..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input"
        />
      </div>

      <div className="stats-grid">
        <div className="info-card">
          <p className="stat-label">Asistentes</p>

          <h2 className="stat-value">{detalle.asistentes.length}</h2>
        </div>

        <div className="info-card">
          <p className="stat-label">Estado</p>

          <h2 className="stat-value">
            {detalle.actividad.cerrada ? "🔒 Cerrada" : "🟢 Abierta"}
          </h2>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Nombres</th>
              <th>Apellidos</th>
            </tr>
          </thead>

          <tbody>
            {asistentesFiltrados.map((asistente: any, index: number) => (
              <tr key={index}>
                <td>{asistente.documento}</td>

                <td>{asistente.nombres}</td>

                <td>{asistente.apellidos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
