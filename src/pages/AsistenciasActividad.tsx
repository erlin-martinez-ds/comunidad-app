import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function AsistenciasActividad() {
  const { id } = useParams();

  const [integrantes, setIntegrantes] = useState<any[]>([]);
  const [asistentes, setAsistentes] = useState<number[]>([]);
  const [asistenciaCerrada, setAsistenciaCerrada] = useState(false);

  useEffect(() => {
    cargarIntegrantes();

    cargarAsistencias();

    cargarEstadoAsistencia();
  }, []);

  async function cargarIntegrantes() {
    try {
      const response = await invoke<string>("buscar_integrantes");

      setIntegrantes(JSON.parse(response));
    } catch (error) {
      console.error(error);

      alert("Error al cargar integrantes");
    }
  }
  function toggleAsistencia(integranteId: number) {
    if (asistentes.includes(integranteId)) {
      setAsistentes(asistentes.filter((id) => id !== integranteId));
    } else {
      setAsistentes([...asistentes, integranteId]);
    }
  }
  async function guardarAsistencias() {
    try {
      await invoke("guardar_asistencias", {
        actividadId: Number(id),

        asistentes,
      });

      alert("Asistencias guardadas correctamente");
    } catch (error) {
      console.error(error);

      alert("Error al guardar asistencias");
    }
  }
  async function cargarAsistencias() {
    try {
      const response = await invoke<string>("obtener_asistencias_actividad", {
        actividadId: Number(id),
      });

      setAsistentes(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }
  async function cargarEstadoAsistencia() {
    try {
      const estado = await invoke<boolean>("obtener_estado_asistencia", {
        actividadId: Number(id),
      });
      console.log("Estado asistencia:", estado);
      setAsistenciaCerrada(estado);
    } catch (error) {
      console.error(error);
    }
  }
  async function cerrarAsistencia() {
    const confirmar = window.confirm(
      "¿Desea guardar y cerrar la asistencia?\n\n" +
        "Se guardarán los cambios pendientes y la asistencia quedará bloqueada para futuras modificaciones.\n\n" +
        "Esta acción no podrá deshacerse.",
    );

    if (!confirmar) {
      return;
    }

    try {
      // Guardar primero
      await guardarAsistencias();

      // Luego cerrar
      await invoke("cerrar_asistencia", {
        actividadId: Number(id),
      });

      setAsistenciaCerrada(true);

      alert("Asistencia cerrada correctamente");
    } catch (error) {
      console.error(error);

      alert("Error al cerrar asistencia");
    }
  }

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-bold">Asistencias</h1>
          <p className="text-gray-500 mt-1">
            Marca los asistentes para la actividad seleccionada
          </p>
        </div>
      </div>

      <div className="form-card">
        <div className="space-y-3">
          {integrantes.map((integrante) => (
            <label key={integrante.id} className="checkbox-row">
              <input
                type="checkbox"
                disabled={asistenciaCerrada}
                checked={asistentes.includes(integrante.id)}
                onChange={() => toggleAsistencia(integrante.id)}
              />

              <span className="text-gray-200">
                {integrante.nombres} {integrante.apellidos}
              </span>
            </label>
          ))}

          {asistenciaCerrada ? (
            <div className="mt-6 p-4 rounded-lg bg-yellow-100 text-yellow-800">
              🔒 La asistencia ha sido cerrada y ya no puede modificarse.
            </div>
          ) : (
            <div className="flex flex-wrap gap-3 mt-6">
              <button onClick={guardarAsistencias} className="btn-success">
                Guardar asistencias
              </button>

              <button onClick={cerrarAsistencia} className="btn-danger">
                Cerrar asistencia
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
