import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function BusquedaIntegrantes() {
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");

  const [integrantes, setIntegrantes] = useState<any[]>([]);

  const cargarIntegrantes = async () => {
    try {
      const response: any = await invoke("buscar_integrantes");

      setIntegrantes(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarIntegrantes();
  }, []);

  const integrantesFiltrados = integrantes.filter((integrante: any) => {
    const texto = busqueda.trim().toLowerCase();

    return (
      integrante.nombres?.toLowerCase().includes(texto) ||
      integrante.apellidos?.toLowerCase().includes(texto) ||
      integrante.numeroDocumento?.includes(texto)
    );
  });

  return (
    <div>
      <BackButton className="mb-6" />

      <div className="page-header">
        <div>
          <h1 className="page-title">Buscar Integrantes</h1>
          <p className="page-subtitle">
            Encuentra integrantes por nombre, apellido o documento.
          </p>
        </div>
      </div>

      <div className="form-card">
        <input
          type="text"
          placeholder="Buscar integrante..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input"
        />
      </div>

      <div className="table-container mt-6">
        <table className="table">
          <thead>
            <tr>
              <th>Nombres</th>
              <th>Apellidos</th>
              <th>Documento</th>
              <th>Parentesco</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {integrantesFiltrados.map((integrante: any) => (
              <tr key={integrante.id}>
                <td>{integrante.nombres}</td>
                <td>{integrante.apellidos}</td>
                <td>{integrante.numeroDocumento}</td>
                <td>{integrante.parentesco}</td>
                <td className="flex gap-2">
                  <div
                  style={{
                    display: "flex",
                    gap: "8px",
                  }}
                  >
                  <button
                    onClick={() => navigate(`/integrante/${integrante.id}`)}
                    className="btn-primary"
                  >
                    Ver
                  </button>

                  <button
                    className="btn-primary"
                    onClick={() =>
                      navigate(`/familias/${integrante.familia_id}`)
                    }
                  >
                    Ver familia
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
