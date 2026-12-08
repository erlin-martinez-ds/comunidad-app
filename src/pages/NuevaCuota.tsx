import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function NuevaCuota() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    valor: "",
    obligatoria: true,
  });

  async function guardar() {
    try {
      await invoke("crear_cuota", {
        nombre: form.nombre,
        descripcion: form.descripcion,
        valor: Number(form.valor),
        obligatoria: form.obligatoria,
        fechaCreacion: new Date().toISOString().split("T")[0],
      });

      navigate("/cuotas");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <BackButton />

      <div className="page-header">
        <div>
          <h1 className="page-title">Nueva Cuota</h1>
        </div>
      </div>

      <div className="form-card">
        <input
          className="input"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) =>
            setForm({
              ...form,
              nombre: e.target.value,
            })
          }
        />

        <br />
        <br />

        <textarea
          className="textarea"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={(e) =>
            setForm({
              ...form,
              descripcion: e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          className="input"
          type="number"
          placeholder="Valor"
          value={form.valor}
          onChange={(e) =>
            setForm({
              ...form,
              valor: e.target.value,
            })
          }
        />

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={form.obligatoria}
            onChange={(e) =>
              setForm({
                ...form,
                obligatoria: e.target.checked,
              })
            }
          />{" "}
          Obligatoria
        </label>

        <br />
        <br />

        <button className="btn-primary" onClick={guardar}>
          Guardar
        </button>
      </div>
    </div>
  );
}
