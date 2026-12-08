import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function NuevaActividad() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    fecha: "",
    hora: "",
    lugar: "",
    responsable: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }
  async function guardarActividad() {
    try {
      await invoke("crear_actividad", {
        titulo: form.titulo,
        descripcion: form.descripcion,
        fecha: form.fecha,
        hora: form.hora,
        lugar: form.lugar,
        responsable: form.responsable,
      });

      alert("Actividad registrada correctamente");

      navigate("/actividades");
    } catch (error) {
      console.error(error);

      alert("Error al registrar actividad");
    }
  }

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-bold">Nueva Actividad</h1>
          <p className="text-gray-500 mt-1">
            Registrar una nueva actividad comunitaria
          </p>
        </div>
      </div>

      <div className="form-card">
        <div className="grid gap-4">
          <input
            type="text"
            name="titulo"
            placeholder="Título"
            value={form.titulo}
            onChange={handleChange}
            className="input"
          />

          <textarea
            name="descripcion"
            placeholder="Descripción"
            value={form.descripcion}
            onChange={handleChange}
            className="textarea"
          />

          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
            className="input"
          />

          <input
            type="time"
            name="hora"
            value={form.hora}
            onChange={handleChange}
            className="input"
          />

          <input
            type="text"
            name="lugar"
            placeholder="Lugar"
            value={form.lugar}
            onChange={handleChange}
            className="input"
          />

          <input
            type="text"
            name="responsable"
            placeholder="Responsable"
            value={form.responsable}
            onChange={handleChange}
            className="input"
          />
        </div>
      </div>
      <br />
      <button onClick={guardarActividad} className="btn-success ">
        Guardar actividad
      </button>
    </div>
  );
}
