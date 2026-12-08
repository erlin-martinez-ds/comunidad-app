import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function FamiliaDetalle() {
  const { id } = useParams();

  interface Integrante {
    id: number;

    nombres: string;

    apellidos: string;

    numeroDocumento: string;

    parentesco: string;

    sexo: string;

    fechaNacimiento: string;
  }
  const navigate = useNavigate();
  const [integrantes, setIntegrantes] = useState<Integrante[]>([]);

  const cargarIntegrantes = async (): Promise<void> => {
    try {
      const response = await invoke<string>("obtener_integrantes", {
        familiaId: Number(id),
      });
      const parsed = JSON.parse(response) as Array<Record<string, unknown>>;
      setIntegrantes(
        parsed.map((item) => ({
          id: Number(item.id),
          nombres: String(item.nombres ?? ""),
          apellidos: String(item.apellidos ?? ""),
          numeroDocumento: String(
            item.numero_documento ?? item.numeroDocumento ?? "",
          ),
          parentesco: String(item.parentesco ?? ""),
          sexo: String(item.sexo ?? ""),
          fechaNacimiento: String(
            item.fecha_nacimiento ?? item.fechaNacimiento ?? "",
          ),
        })),
      );
    } catch (error) {
      console.error(error);
    }
  };
  const calcularEdad = (fecha: string): string | number => {
    if (!fecha) {
      return "-";
    }

    const nacimiento = new Date(fecha);

    if (isNaN(nacimiento.getTime())) {
      return "-";
    }

    const hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad;
  };
  useEffect(() => {
    void cargarIntegrantes();
  }, []);

  const eliminarIntegrante = async (id: number) => {
    const confirmar = confirm("¿Eliminar integrante?");

    if (!confirmar) return;

    try {
      await invoke("eliminar_integrante", {
        integranteId: id,
      });

      alert("Integrante eliminado");

      cargarIntegrantes();
    } catch (error) {
      console.error(error);

      alert(String(error));
    }
  };

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="page-header">
        <div>
          <h1 className="page-title">Detalle Familiar</h1>
        </div>

        <button
          onClick={() => navigate(`/familias/${id}/nuevo-integrante`)}
          className="btn-primary"
        >
          + Agregar Integrante
        </button>
      </div>
      <div className="stats-grid">
        <div className="info-card">
          <div className="stat-value">{integrantes.length}</div>

          <div className="stat-label">Integrantes Registrados</div>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <tr>
            <th>Nombre</th>

            <th>Documento</th>

            <th>Parentesco</th>

            <th>Sexo</th>

            <th>Edad</th>

            <th>Acciones</th>
          </tr>

          <tbody>
            {integrantes.map((i) => (
              <tr key={i.id} className="border-t hover:bg-gray-50">
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span>
                      {i.nombres} {i.apellidos}
                    </span>

                    {i.parentesco === "Cabeza Hogar" && (
                      <span className="badge-primary">Cabeza Hogar</span>
                    )}
                  </div>
                </td>

                <td className="p-4">{i.numeroDocumento}</td>

                <td className="p-4">{i.parentesco}</td>

                <td className="p-4">{i.sexo}</td>

                <td className="p-4">
                  {typeof calcularEdad(i.fechaNacimiento) === "number"
                    ? `${calcularEdad(i.fechaNacimiento)} años`
                    : "-"}
                </td>

                <td className="p-4">
                  <button
                    onClick={() => navigate(`/integrantes/${i.id}/editar`)}
                    className="btn-primary"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminarIntegrante(i.id)}
                    className="btn-danger"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          {integrantes.length === 0 && (
            <div className="empty-state">No hay integrantes registrados.</div>
          )}
        </table>
      </div>
    </div>
  );
}
