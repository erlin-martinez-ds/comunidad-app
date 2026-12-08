import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

interface Cuota {
  id: number;
  nombre: string;
  descripcion: string;
  valor: number;
  obligatoria: boolean;
  fechaCreacion: string;
}

export default function Cuotas() {
  const navigate = useNavigate();

  const [cuotas, setCuotas] = useState<Cuota[]>([]);

  useEffect(() => {
    void cargarCuotas();
  }, []);

  async function cargarCuotas() {
    try {
      const response = await invoke<string>("listar_cuotas");

      setCuotas(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }

  async function eliminar(id: number) {
    const confirmar = confirm("¿Eliminar cuota?");

    if (!confirmar) return;

    try {
      await invoke("eliminar_cuota", {
        cuotaId: id,
      });

      await cargarCuotas();
    } catch (error) {
      console.error(error);
    }
  }

  const formatearMoneda = (valor: number) =>
    valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    });

  return (
    <div>
      <BackButton />
      <div className="page-header">
        <div>
          <h1 className="page-title">Cuotas</h1>

          <p className="page-subtitle">
            Administración de aportes comunitarios
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate("/cuotas/nueva")}
        >
          Nueva Cuota
        </button>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Valor</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {cuotas.map((cuota) => (
              <tr key={cuota.id}>
                <td>{cuota.nombre}</td>

                <td>{formatearMoneda(cuota.valor)}</td>

                <td>{cuota.obligatoria ? "Obligatoria" : "Voluntaria"}</td>

                <td>{cuota.fechaCreacion}</td>

                <td>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      className="btn-primary"
                      onClick={() => navigate(`/cuotas/${cuota.id}/editar`)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn-primary"
                      onClick={() =>
                        navigate(`/tesoreria/cuotas/${cuota.id}/pago`)
                      }
                    >
                      Registrar Pago
                    </button>

                    <button
                      className="btn-primary"
                      onClick={() => navigate(`/cuotas/${cuota.id}`)}
                    >
                      Gestionar
                    </button>

                    <button
                      className="btn-danger"
                      onClick={() => eliminar(cuota.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
