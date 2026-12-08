import { useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

import { useEffect } from "react";

interface Familia {
  nombres: string;

  apellidos: string;

  comunidadIndigena: string;

  resguardo: string;

  vigencia: string;

  direccion: string;

  usuario: string;
}

export default function NuevoIntegrante() {
  const navigate = useNavigate();

  const { id } = useParams();

  // PRIMERO states

  const [familia, setFamilia] = useState<Familia | null>(null);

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

  // DESPUÉS funciones

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };
  const cargarFamilia = async (): Promise<void> => {
    try {
      const response = await invoke<string>("obtener_familia", {
        familiaId: Number(id),
      });
      console.log(response);
      const data = JSON.parse(response);

      setFamilia(data);

      setForm((prev) => ({
        ...prev,

        vigencia: data.vigencia,

        resguardo: data.resguardo,

        comunidadIndigena: data.comunidadIndigena,

        direccion: data.direccion,

        usuario: data.usuario,
      }));
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    void cargarFamilia();
  }, []);
  const guardarIntegrante = async () => {
    try {
      console.log(form);

      await invoke("crear_integrante", {
        familiaId: Number(id),

        vigencia: form.vigencia,

        resguardo: form.resguardo,

        comunidadIndigena: form.comunidadIndigena,

        usuario: form.usuario,

        direccion: form.direccion,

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

        cabezaFamilia: false,
      });
      alert("Integrante agregado");

      navigate(`/familias/${id}`);
    } catch (error) {
      console.error(error);

      alert("Error al agregar integrante");
    }
  };

  return (
    <div>
      <BackButton className="mb-6" />
      <div className="mb-8">
        <div className="page-header">
          <div>
            <h1 className="page-title">Nuevo Integrante</h1>

            <p className="page-subtitle">Registrar integrante en la familia</p>
          </div>
        </div>

        {familia && (
          <div className="context-card">
            <p className="context-title">
              Familia: {familia.nombres} {familia.apellidos}
            </p>

            <p className="context-subtitle">
              {familia.comunidadIndigena} • {familia.resguardo}
            </p>
          </div>
        )}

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

        <div className="form-grid"></div>
        <input
          name="tipoIdentificacion"
          placeholder="Tipo identificación"
          onChange={handleChange}
          className="input"
        />

        <input
          name="numeroDocumento"
          placeholder="Número documento"
          onChange={handleChange}
          className="input"
        />

        <input
          name="nombres"
          placeholder="Nombres"
          onChange={handleChange}
          className="input"
        />

        <input
          name="apellidos"
          placeholder="Apellidos"
          onChange={handleChange}
          className="input"
        />

        <input
          type="date"
          name="fechaNacimiento"
          onChange={handleChange}
          className="input"
        />

        <input
          name="parentesco"
          placeholder="Parentesco"
          onChange={handleChange}
          className="input"
        />

        <select name="sexo" onChange={handleChange} className="input">
          <option value="">Sexo</option>

          <option value="M">Masculino</option>

          <option value="F">Femenino</option>
        </select>

        <input
          name="estadoCivil"
          placeholder="Estado civil"
          onChange={handleChange}
          className="input"
        />

        <input
          name="profesion"
          placeholder="Profesión"
          onChange={handleChange}
          className="input"
        />

        <input
          name="escolaridad"
          placeholder="Escolaridad"
          onChange={handleChange}
          className="input"
        />

        <input
          name="telefono"
          placeholder="Teléfono"
          onChange={handleChange}
          className="input"
        />
      </div>

      <div className="actions" style={{ marginTop: "24px" }}>
        <button onClick={guardarIntegrante} className="btn-success">
          Guardar Integrante
        </button>
      </div>
    </div>
  );
}
