import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

interface Actividad {
  id: number;
  titulo: string;
}

export default function NuevoMovimiento() {
  const navigate = useNavigate();
  const { actividadId } = useParams();
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [actividadSeleccionada, setActividadSeleccionada] = useState<any>(null);
  const [resumenActividad, setResumenActividad] = useState({
    ingresos: 0,
    egresos: 0,
    saldo: 0,
  });

  useEffect(() => {
    void cargarActividades();
    void cargarActividadSeleccionada();
    void cargarResumenActividad();
  }, []);

  const [form, setForm] = useState({
    fecha: new Date().toISOString().split("T")[0],
    tipo: "Ingreso",
    categoria: "",
    descripcion: "",
    valor: "",
    responsable: "",
    actividadId: "",
  });
  const formatearMoneda = (valor: number) => {
    return valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const guardarMovimiento = async () => {
    try {
      await invoke("crear_movimiento", {
        fecha: form.fecha,
        tipo: form.tipo,
        categoria: form.categoria,
        descripcion: form.descripcion,
        valor: Number(form.valor),
        actividadId: form.actividadId === "" ? null : Number(form.actividadId),
        responsable: form.responsable,
      });

      alert("Movimiento registrado");

      navigate("/tesoreria");
    } catch (error) {
      console.error(error);
      alert(String(error));
    }
  };

  const cargarActividades = async () => {
    try {
      const response = await invoke<string>("obtener_actividades_tesoreria");

      const actividadesData = JSON.parse(response);

      setActividades(actividadesData);

      if (actividadId) {
        setForm((prev) => ({
          ...prev,
          actividadId,
        }));
      }
    } catch (error) {
      console.error(error);
    }
  };
  async function cargarActividadSeleccionada() {
    if (!actividadId) return;

    try {
      const response = await invoke<string>("obtener_actividad", {
        id: Number(actividadId),
      });

      setActividadSeleccionada(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }
  async function cargarResumenActividad() {
    if (!actividadId) return;

    try {
      const response = await invoke<string>(
        "obtener_resumen_financiero_actividad",
        {
          actividadId: Number(actividadId),
        },
      );

      setResumenActividad(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <BackButton className="mb-6" />

      <div className="page-header">
        <div>
          <h1 className="page-title">Nuevo Movimiento</h1>
          {actividadSeleccionada && (
            <div className="info-card" style={{ marginTop: "20px" }}>
              <div className="info-card-label">Movimiento asociado a</div>

              <div className="info-card-title" style={{ marginTop: "8px" }}>
                {actividadSeleccionada.titulo}
              </div>

              <div className="page-subtitle">{actividadSeleccionada.fecha}</div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "16px",
                  marginTop: "20px",
                }}
              >
                <div>
                  <div className="info-card-label">Ingresos</div>

                  <div
                    style={{
                      fontWeight: 700,
                      marginTop: "4px",
                    }}
                  >
                    {formatearMoneda(resumenActividad.ingresos)}
                  </div>
                </div>

                <div>
                  <div className="info-card-label">Egresos</div>

                  <div
                    style={{
                      fontWeight: 700,
                      marginTop: "4px",
                    }}
                  >
                    {formatearMoneda(resumenActividad.egresos)}
                  </div>
                </div>

                <div>
                  <div className="info-card-label">Saldo</div>

                  <div
                    style={{
                      fontWeight: 700,
                      marginTop: "4px",
                    }}
                  >
                    {formatearMoneda(resumenActividad.saldo)}
                  </div>
                </div>
              </div>
            </div>
          )}

          <p className="page-subtitle">Registrar ingreso o egreso</p>
        </div>
      </div>

      <div className="form-card">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          <div>
            <label>Fecha</label>

            <input
              type="date"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
              className="input"
            />
          </div>

          <div>
            <label>Tipo</label>

            <select
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              className="input"
            >
              <option value="Ingreso">Ingreso</option>

              <option value="Egreso">Egreso</option>
            </select>
          </div>

          <div>
            <label>Categoría</label>

            <input
              type="text"
              name="categoria"
              value={form.categoria}
              onChange={handleChange}
              className="input"
              placeholder="Ej: Donación, Transporte, Materiales..."
            />
          </div>

          <div>
            <label>Valor</label>

            <input
              type="number"
              name="valor"
              value={form.valor}
              onChange={handleChange}
              className="input"
              placeholder="0"
            />
          </div>

          <div>
            <label>Responsable</label>

            <input
              type="text"
              name="responsable"
              value={form.responsable}
              onChange={handleChange}
              className="input"
              placeholder="Nombre del responsable"
            />
          </div>
          <div>
            <label>Actividad asociada</label>

            <select
              name="actividadId"
              value={form.actividadId}
              onChange={handleChange}
              className="input"
            >
              <option value="">Sin actividad</option>

              {actividades.map((actividad) => (
                <option key={actividad.id} value={actividad.id}>
                  {actividad.titulo}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginTop: "16px" }}>
          <label>Descripción</label>

          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            className="textarea"
            placeholder="Descripción del movimiento"
          />
        </div>

        <div
          style={{
            marginTop: "24px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button onClick={guardarMovimiento} className="btn-primary">
            Guardar Movimiento
          </button>
        </div>
      </div>
    </div>
  );
}
