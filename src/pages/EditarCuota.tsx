import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function EditarCuota() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    valor: 0,
    obligatoria: true,
  });

  useEffect(() => {
    void cargarCuota();
  }, []);

  async function cargarCuota() {
    try {
      const response = await invoke<string>("obtener_cuota", {
        cuotaId: Number(id),
      });

      setForm(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  }

  async function guardar() {
    try {
      await invoke("actualizar_cuota", {
        cuotaId: Number(id),

        nombre: form.nombre,

        descripcion: form.descripcion,

        valor: Number(form.valor),

        obligatoria: form.obligatoria,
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
          <h1 className="page-title">Editar Cuota</h1>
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
          value={form.valor}
          onChange={(e) =>
            setForm({
              ...form,
              valor: Number(e.target.value),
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
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
