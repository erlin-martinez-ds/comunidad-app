import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function EditarIntegrante() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [form, setForm] = useState({
    vigencia: "",

    resguardo: "",

    comunidadIndigena: "",

    direccion: "",

    usuario: "",

    tipoIdentificacion: "",

    numeroDocumento: "",

    nombres: "",

    apellidos: "",

    fechaNacimiento: "",

    parentesco: "",

    sexo: "",

    estadoCivil: "",

    profesion: "",

    escolaridad: "",

    telefono: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const cargarIntegrante = async (): Promise<void> => {
    try {
      const response = await invoke<string>("obtener_integrante", {
        integranteId: Number(id),
      });

      const data = JSON.parse(response);

      setForm(data);
    } catch (error) {
      console.error(error);

      alert("Error cargando integrante");
    }
  };

  useEffect(() => {
    void cargarIntegrante();
  }, []);

  const actualizarIntegrante = async () => {
    try {
      await invoke("actualizar_integrante", {
        integranteId: Number(id),

        vigencia: form.vigencia,

        resguardo: form.resguardo,

        comunidadIndigena: form.comunidadIndigena,

        direccion: form.direccion,

        usuario: form.usuario,

        tipoIdentificacion: form.tipoIdentificacion,

        numeroDocumento: form.numeroDocumento,

        nombres: form.nombres,

        apellidos: form.apellidos,

        fechaNacimiento: form.fechaNacimiento,

        parentesco: form.parentesco,

        sexo: form.sexo,

        estadoCivil: form.estadoCivil,

        profesion: form.profesion,

        escolaridad: form.escolaridad,

        telefono: form.telefono,
      });

      alert("Integrante actualizado");

      navigate(-1);
    } catch (error) {
      console.error(error);

      alert("Error actualizando");
    }
  };

  return (
    <div>
      <BackButton className="mb-6" />

      <div className="mb-8">
        <div className="page-header">
          <div>
            <h1 className="page-title">Editar Integrante</h1>

            <p className="page-subtitle">
              Actualizar información del integrante
            </p>
          </div>
        </div>

        <div className="form-grid">
          <input
            value={form.vigencia}
            disabled
            className="input input-disabled"
          />

          <input
            value={form.resguardo}
            disabled
            className="input input-disabled"
          />

          <input
            value={form.comunidadIndigena}
            disabled
            className="input input-disabled"
          />

          <input
            value={form.usuario}
            disabled
            className="input input-disabled"
          />

          <input
            value={form.direccion}
            disabled
            className="input input-disabled"
          />
        </div>
      </div>
      <br />

      <div className="form-card">
        <h2 className="section-title">Información del Integrante</h2>

        <input
          name="tipoIdentificacion"
          placeholder="Tipo identificación"
          value={form.tipoIdentificacion}
          onChange={handleChange}
          className="input"
        />

        <input
          name="numeroDocumento"
          placeholder="Número documento"
          value={form.numeroDocumento}
          onChange={handleChange}
          className="input"
        />

        <input
          name="nombres"
          placeholder="Nombres"
          value={form.nombres}
          onChange={handleChange}
          className="input"
        />

        <input
          name="apellidos"
          placeholder="Apellidos"
          value={form.apellidos}
          onChange={handleChange}
          className="input"
        />

        <input
          type="date"
          name="fechaNacimiento"
          value={form.fechaNacimiento}
          onChange={handleChange}
          className="input"
        />

        <input
          name="parentesco"
          placeholder="Parentesco"
          value={form.parentesco}
          onChange={handleChange}
          className="input"
        />

        <select
          name="sexo"
          value={form.sexo}
          onChange={handleChange}
          className="input"
        >
          <option value="">Sexo</option>

          <option value="M">Masculino</option>

          <option value="F">Femenino</option>
        </select>

        <input
          name="estadoCivil"
          placeholder="Estado civil"
          value={form.estadoCivil}
          onChange={handleChange}
          className="input"
        />

        <input
          name="profesion"
          placeholder="Profesión"
          value={form.profesion}
          onChange={handleChange}
          className="input"
        />

        <input
          name="escolaridad"
          placeholder="Escolaridad"
          value={form.escolaridad}
          onChange={handleChange}
          className="input"
        />

        <input
          name="telefono"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={handleChange}
          className="input"
        />
      </div>

      <div className="actions" style={{ marginTop: "24px" }}>
        <button onClick={actualizarIntegrante} className="btn-success">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
