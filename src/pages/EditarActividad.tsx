import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function EditarActividad() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    titulo: "",

    descripcion: "",

    fecha: "",

    hora: "",

    lugar: "",

    responsable: "",
  });

  useEffect(() => {
    cargarActividad();
  }, []);

  async function cargarActividad() {
    try {
      const response = await invoke<string>("obtener_actividad", {
        id: Number(id),
      });

      const actividad = JSON.parse(response);

      setForm({
        titulo: actividad.titulo,

        descripcion: actividad.descripcion,

        fecha: actividad.fecha,

        hora: actividad.hora,

        lugar: actividad.lugar,

        responsable: actividad.responsable,
      });
    } catch (error) {
      console.error(error);

      alert("Error al cargar actividad");
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  }

  async function actualizarActividad() {
    try {
      await invoke("actualizar_actividad", {
        id: Number(id),

        titulo: form.titulo,

        descripcion: form.descripcion,

        fecha: form.fecha,

        hora: form.hora,

        lugar: form.lugar,

        responsable: form.responsable,
      });

      alert("Actividad actualizada correctamente");

      navigate("/actividades");
    } catch (error) {
      console.error(error);

      alert("Error al actualizar actividad");
    }
  }

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="page-header">
        <div>
          <h1 className="text-3xl font-bold">Editar Actividad</h1>
          <p className="text-gray-500 mt-1">
            Actualiza los datos de la actividad
          </p>
        </div>
      </div>
      <div className="form-card">
        <div className="grid gap-4">
          <input
            type="text"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            className="input"
            placeholder="Título"
          />

          <textarea
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            className="textarea"
            placeholder="Descripción"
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
            value={form.lugar}
            onChange={handleChange}
            className="input"
            placeholder="Lugar"
          />

          <input
            type="text"
            name="responsable"
            value={form.responsable}
            onChange={handleChange}
            className="input"
            placeholder="Responsable"
          />
        </div>
      </div>
      <br />
      <button onClick={actualizarActividad} className="btn-success">
        Actualizar actividad
      </button>
    </div>
  );
}
