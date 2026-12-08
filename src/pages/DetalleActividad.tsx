import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useParams, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function DetalleActividad() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actividad, setActividad] = useState<any>(null);
  const [resumen, setResumen] = useState({
    ingresos: 0,
    egresos: 0,
    saldo: 0,
  });

  const [movimientos, setMovimientos] = useState<any[]>([]);

  useEffect(() => {
    void cargarActividad();
    void cargarResumenFinanciero();
    void cargarMovimientos();
  }, []);

  async function cargarActividad() {
    try {
      const response = await invoke<string>("obtener_actividad", {
        id: Number(id),
      });

      setActividad(JSON.parse(response));
    } catch (error) {
      console.error(error);

      alert("Error al cargar actividad");
    }
  }
  async function cargarResumenFinanciero() {
    try {
      const response = await invoke<string>(
        "obtener_resumen_financiero_actividad",
        {
          actividadId: Number(id),
        },
      );

      setResumen(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }

  async function cargarMovimientos() {
    try {
      const response = await invoke<string>("obtener_movimientos_actividad", {
        actividadId: Number(id),
      });

      setMovimientos(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }
  const formatearMoneda = (valor: number) => {
    return valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    });
  };

  if (!actividad) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-bold">Detalle de actividad</h1>

          <p className="text-gray-500 mt-1">
            Información completa de la actividad seleccionada
          </p>
        </div>

        {actividad.asistencia_cerrada === 0 && (
          <button
            className="btn-primary"
            onClick={() => navigate(`/tesoreria/nuevo/${id}`)}
          >
            + Registrar Movimiento
          </button>
        )}
      </div>

      <div className="info-card">
        <h2 className="text-2xl font-semibold mb-4 text-white">
          {actividad.titulo}
        </h2>
        <div style={{ marginBottom: "16px" }}>
          {actividad.asistencia_cerrada === 0 ? (
            <span className="badge-success">Actividad abierta</span>
          ) : (
            <span className="badge-danger">Actividad cerrada</span>
          )}
        </div>

        <div className="space-y-4 text-gray-200">
          <p>
            <strong>Descripción:</strong> {actividad.descripcion}
          </p>

          <p>
            <strong>Fecha:</strong> {actividad.fecha}
          </p>

          <p>
            <strong>Hora:</strong> {actividad.hora}
          </p>

          <p>
            <strong>Lugar:</strong> {actividad.lugar}
          </p>

          <p>
            <strong>Responsable:</strong> {actividad.responsable}
          </p>

          <p>
            <strong>Estado:</strong> {actividad.estado}
          </p>
        </div>
      </div>
      <div className="stats-grid" style={{ marginTop: "24px" }}>
        <div className="info-card">
          <div className="info-card-label">Ingresos</div>

          <div className="info-card-value">
            {formatearMoneda(resumen.ingresos)}
          </div>
        </div>

        <div className="info-card">
          <div className="info-card-label">Egresos</div>

          <div className="info-card-value">
            {formatearMoneda(resumen.egresos)}
          </div>
        </div>

        <div className="info-card">
          <div className="info-card-label">Saldo</div>

          <div className="info-card-value">
            {formatearMoneda(resumen.saldo)}
          </div>
        </div>
      </div>
      <div className="table-container" style={{ marginTop: "24px" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Categoría</th>
              <th>Valor</th>
              <th>Responsable</th>
            </tr>
          </thead>

          <tbody>
            {movimientos.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: "center",
                  }}
                >
                  No hay movimientos financieros asociados
                </td>
              </tr>
            ) : (
              movimientos.map((movimiento, index) => (
                <tr key={index}>
                  <td>{movimiento.fecha}</td>

                  <td>{movimiento.tipo}</td>

                  <td>{movimiento.categoria}</td>

                  <td>{formatearMoneda(movimiento.valor)}</td>

                  <td>{movimiento.responsable || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
