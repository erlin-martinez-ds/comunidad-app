import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { useNavigate } from "react-router-dom";

export default function Familias() {
  const navigate = useNavigate();

  interface Familia {
    id: number;

    cabeza_hogar: string;

    comunidad_indigena: string;

    numeroDocumento?: string;

    nombres?: string;

    apellidos?: string;

    integrantes: number;
  }

  const [familias, setFamilias] = useState<Familia[]>([]);

  const obtenerFamilias = async (): Promise<void> => {
    try {
      const response = await invoke<string>("listar_familias");

      setFamilias(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    void obtenerFamilias();
  }, []);

  const eliminarFamilia = async (id: number) => {
    const confirmar = confirm("¿Eliminar toda la familia?");

    if (!confirmar) return;

    try {
      await invoke("eliminar_familia", {
        familiaId: id,
      });

      alert("Familia eliminada");

      obtenerFamilias();
    } catch (error) {
      console.error(error);

      alert(String(error));
    }
  };

  const [busqueda, setBusqueda] = useState("");

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-bold">Familias Registradas</h1>

          <p className="text-gray-500 mt-1">Censo comunitario</p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
        >
          <button
            className="btn-primary"
            onClick={() => navigate("/buscar-integrantes")}
          >
            Buscar integrantes
          </button>

          <button
            className="btn-primary"
            onClick={() => navigate("/familias/nueva")}
          >
            + Nueva familia
          </button>
        </div>
      </div>

      <div className="stats-grid mb-6">
        <div className="info-card">
          <p className="info-card-title">Familias</p>
          <p className="info-card-value">{familias.length}</p>
        </div>

        <div className="info-card">
          <p className="info-card-title">Integrantes</p>
          <p className="info-card-value">
            {familias.reduce(
              (total, familia) => total + familia.integrantes,
              0,
            )}
          </p>
        </div>

        <div className="info-card">
          <p className="info-card-title">Promedio</p>
          <p className="info-card-value">
            {familias.length > 0
              ? (
                  familias.reduce((t, f) => t + f.integrantes, 0) /
                  familias.length
                ).toFixed(1)
              : "0"}
          </p>
        </div>

        <div className="info-card">
          <p className="info-card-title">Comunidades</p>
          <p className="info-card-value">
            {new Set(familias.map((f) => f.comunidad_indigena)).size}
          </p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Buscar familia, documento o comunidad..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="input mb-6 w-full max-w-md"
      />

      <div className="table-container">
        {(() => {
          const texto = busqueda.trim().toLowerCase();
          const familiasFiltradas = familias.filter(
            (familia: Familia) =>
              familia.cabeza_hogar?.toLowerCase().includes(texto) ||
              familia.comunidad_indigena?.toLowerCase().includes(texto) ||
              familia.id?.toString().includes(texto) ||
              familia.nombres?.toLowerCase().includes(texto) ||
              familia.apellidos?.toLowerCase().includes(texto) ||
              familia.numeroDocumento?.toString().includes(texto),
          );

          if (familiasFiltradas.length === 0 && busqueda.trim() !== "") {
            return (
              <div className="p-8 text-center text-gray-500">
                <p className="text-lg">No se encontraron familias</p>
              </div>
            );
          }

          return (
            <table className="table">
              <thead>
                <tr>
                  <th className="text-left p-4">Familia</th>
                  <th className="text-left p-4">Comunidad</th>
                  <th className="text-left p-4">Integrantes</th>
                  <th className="text-left p-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {familiasFiltradas.map((familia: Familia) => (
                  <tr key={familia.id}>
                    <td className="p-4">
                      <div className="font-semibold">
                        {familia.cabeza_hogar}
                      </div>
                    </td>
                    <td className="p-4">{familia.comunidad_indigena}</td>
                    <td className="p-4">{familia.integrantes}</td>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                        }}
                      >
                        <button
                          className="btn-primary"
                          onClick={() => navigate(`/familias/${familia.id}`)}
                        >
                          Ver Familia
                        </button>
                        <button
                          className="btn-danger"
                          onClick={() => eliminarFamilia(familia.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        })()}
      </div>
    </div>
  );
}
