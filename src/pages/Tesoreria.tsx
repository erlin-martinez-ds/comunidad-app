import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate } from "react-router-dom";

interface Movimiento {
  id: number;
  fecha: string;
  tipo: string;
  categoria: string;
  descripcion: string;
  valor: number;
  responsable: string;
  actividad: string;
}

interface Estadisticas {
  ingresos: number;
  egresos: number;
  saldo: number;
}

export default function Tesoreria() {
  const navigate = useNavigate();

  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);

  const [estadisticas, setEstadisticas] = useState<Estadisticas>({
    ingresos: 0,
    egresos: 0,
    saldo: 0,
  });

  const cargarMovimientos = async () => {
    try {
      const response = await invoke<string>("obtener_movimientos");

      setMovimientos(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  };

  const cargarEstadisticas = async () => {
    try {
      const response = await invoke<string>("obtener_estadisticas_tesoreria");

      setEstadisticas(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  };

  const eliminarMovimiento = async (id: number) => {
    const confirmar = confirm("¿Eliminar movimiento?");

    if (!confirmar) return;

    try {
      await invoke("eliminar_movimiento", {
        movimientoId: id,
      });

      await cargarMovimientos();

      await cargarEstadisticas();
    } catch (error) {
      console.error(error);

      alert(String(error));
    }
  };

  useEffect(() => {
    void cargarMovimientos();
    void cargarEstadisticas();
  }, []);

  const formatearMoneda = (valor: number) => {
    return valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Tesorería</h1>

          <p className="page-subtitle">Gestión financiera de la comunidad</p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
           >
          <button className="btn-primary" onClick={() => navigate("/cuotas")}>
            Cuotas
          </button>

          <button
            className="btn-primary"
            onClick={() => navigate("/tesoreria/nuevo")}
            >
            + Nuevo Movimiento
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="info-card">
          <div className="info-card-label">Ingresos</div>

          <div className="info-card-value">
            {formatearMoneda(estadisticas.ingresos)}
          </div>
        </div>

        <div className="info-card">
          <div className="info-card-label">Egresos</div>

          <div className="info-card-value">
            {formatearMoneda(estadisticas.egresos)}
          </div>
        </div>

        <div className="info-card">
          <div className="info-card-label">Saldo Disponible</div>

          <div className="info-card-value">
            {formatearMoneda(estadisticas.saldo)}
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Categoría</th>
              <th>Valor</th>
              <th>Actividad</th>
              <th>Responsable</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {movimientos.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{
                    textAlign: "center",
                    padding: "24px",
                  }}
                >
                  No hay movimientos registrados
                </td>
              </tr>
            ) : (
              movimientos.map((movimiento) => (
                <tr key={movimiento.id}>
                  <td>{movimiento.fecha}</td>

                  <td>{movimiento.tipo}</td>

                  <td>{movimiento.categoria}</td>

                  <td>{formatearMoneda(movimiento.valor)}</td>

                  <td>{movimiento.actividad || "-"}</td>

                  <td>{movimiento.responsable || "-"}</td>

                  <td>
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                      }}
                     >
                      <button
                        className="btn-primary"
                        onClick={() =>
                          navigate(`/tesoreria/${movimiento.id}/editar`)
                        }
                      >
                        Editar
                      </button>

                      <button
                        className="btn-danger"
                        onClick={() => eliminarMovimiento(movimiento.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
