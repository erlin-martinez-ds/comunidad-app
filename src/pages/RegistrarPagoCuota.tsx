import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

interface Cuota {
  id: number;
  nombre: string;
  descripcion: string;
  valor: number;
}

interface Integrante {
  id: number;
  nombres: string;
  apellidos: string;
}

export default function RegistrarPagoCuota() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");

  const [integranteSeleccionado, setIntegranteSeleccionado] =
    useState<Integrante | null>(null);

  const [cuota, setCuota] = useState<Cuota | null>(null);

  const [integrantes, setIntegrantes] = useState<Integrante[]>([]);

  const [form, setForm] = useState({
    integranteId: "",
    valorPagado: "",
    fechaPago: new Date().toISOString().split("T")[0],
    observaciones: "",
  });
  const integrantesFiltrados = integrantes.filter((integrante) => {
    const texto = busqueda.toLowerCase();

    return (
      integrante.nombres.toLowerCase().includes(texto) ||
      integrante.apellidos.toLowerCase().includes(texto)
    );
  });
  const cargarCuota = async () => {
    try {
      if (!id) return;
      const cuotaResponse = await invoke<string>("obtener_cuota", {
        cuotaId: Number(id),
      });

      setCuota(JSON.parse(cuotaResponse));
    } catch (error) {
      console.error("Error al cargar cuota:", error);
    }
  };

  const cargarIntegrantes = async () => {
    try {
      const integrantesResponse = await invoke<string>("buscar_integrantes");

      const parsed = JSON.parse(integrantesResponse);

      setIntegrantes(parsed);

      console.debug(
        "Integrantes cargados:",
        Array.isArray(parsed) ? parsed.length : parsed,
      );
    } catch (error) {
      console.error("Error al cargar integrantes:", error);
    }
  };

  useEffect(() => {
    void cargarCuota();
    void cargarIntegrantes();
  }, []);

  const guardar = async () => {
    try {
      await invoke("crear_pago_cuota", {
        cuotaId: Number(id),
        integranteId: Number(form.integranteId),
        valorPagado: Number(form.valorPagado),
        fechaPago: form.fechaPago,
        observaciones: form.observaciones,
      });

      alert("Pago registrado");

      navigate("/tesoreria");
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
          <h1 className="page-title">Registrar Pago</h1>

          <p className="page-subtitle">Registro de pago de cuota</p>
        </div>
      </div>

      {cuota && (
        <div className="info-card" style={{ marginBottom: "24px" }}>
          <div className="info-card-title">{cuota.nombre}</div>

          <div className="info-card-label">Valor cuota:</div>

          <div className="info-card-value">
            ${cuota.valor.toLocaleString("es-CO")}
          </div>
        </div>
      )}

      <div className="form-card">
        <div
          style={{
            display: "grid",
            gap: "16px",
          }}
        >
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Buscar integrante"
              className="input"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);

                setForm({
                  ...form,
                  integranteId: "",
                });

                setIntegranteSeleccionado(null);
              }}
            />

            {busqueda.trim() !== "" && integranteSeleccionado === null && (
              <div className="autocomplete-list">
                {integrantesFiltrados.length > 0 &&
                  integrantesFiltrados.slice(0, 8).map((integrante) => (
                    <div
                      key={integrante.id}
                      className="autocomplete-item"
                      onClick={() => {
                        setIntegranteSeleccionado(integrante);

                        setForm({
                          ...form,
                          integranteId: String(integrante.id),
                        });

                        setBusqueda(
                          `${integrante.nombres} ${integrante.apellidos}`,
                        );
                      }}
                    >
                      <div className="autocomplete-item-title">
                        {integrante.nombres} {integrante.apellidos}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <input
            type="number"
            placeholder="Valor pagado"
            className="input"
            value={form.valorPagado}
            onChange={(e) =>
              setForm({
                ...form,
                valorPagado: e.target.value,
              })
            }
          />

          <input
            type="date"
            className="input"
            value={form.fechaPago}
            onChange={(e) =>
              setForm({
                ...form,
                fechaPago: e.target.value,
              })
            }
          />

          <textarea
            className="textarea"
            placeholder="Observaciones"
            value={form.observaciones}
            onChange={(e) =>
              setForm({
                ...form,
                observaciones: e.target.value,
              })
            }
          />

          <button className="btn-primary" onClick={guardar}>
            Registrar Pago
          </button>
        </div>
      </div>
    </div>
  );
}
