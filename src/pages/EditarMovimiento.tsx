import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate, useParams } from "react-router-dom";

import BackButton from "../components/BackButton";

export default function EditarMovimiento() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [form, setForm] = useState({
    fecha: "",
    tipo: "",
    categoria: "",
    descripcion: "",
    valor: "",
    responsable: "",
  });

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

  const cargarMovimiento = async () => {
    try {
      const response = await invoke<string>("obtener_movimiento", {
        movimientoId: Number(id),
      });

      const data = JSON.parse(response);

      setForm({
        fecha: data.fecha,
        tipo: data.tipo,
        categoria: data.categoria,
        descripcion: data.descripcion,
        valor: String(data.valor),
        responsable: data.responsable,
      });
    } catch (error) {
      console.error(error);
      alert("Error cargando movimiento");
    }
  };

  useEffect(() => {
    void cargarMovimiento();
  }, []);

  const actualizarMovimiento = async () => {
    try {
      await invoke("actualizar_movimiento", {
        movimientoId: Number(id),

        fecha: form.fecha,

        tipo: form.tipo,

        categoria: form.categoria,

        descripcion: form.descripcion,

        valor: Number(form.valor),

        responsable: form.responsable,
      });

      alert("Movimiento actualizado");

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
          <h1 className="page-title">Editar Movimiento</h1>

          <p className="page-subtitle">Modificar información financiera</p>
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
          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
            className="input"
          />

          <select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            className="input"
          >
            <option value="Ingreso">Ingreso</option>

            <option value="Egreso">Egreso</option>
          </select>

          <input
            name="categoria"
            value={form.categoria}
            onChange={handleChange}
            className="input"
            placeholder="Categoría"
          />

          <input
            type="number"
            name="valor"
            value={form.valor}
            onChange={handleChange}
            className="input"
            placeholder="Valor"
          />

          <input
            name="responsable"
            value={form.responsable}
            onChange={handleChange}
            className="input"
            placeholder="Responsable"
          />
        </div>

        <div style={{ marginTop: "16px" }}>
          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            className="textarea"
            placeholder="Descripción"
          />
        </div>

        <div style={{ marginTop: "24px" }}>
          <button onClick={actualizarMovimiento} className="btn-primary">
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
