import { useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function NuevaFamilia() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    vigencia: "",

    resguardo: "",

    comunidadIndigena: "",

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

    direccion: "",

    telefono: "",

    usuario: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const crearFamilia = async () => {
    try {
      const familiaId = await invoke<number>("crear_familia");

      await invoke("crear_integrante", {
        familiaId: familiaId,

        vigencia: form.vigencia,

        resguardo: form.resguardo,

        comunidadIndigena: form.comunidadIndigena,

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

        direccion: form.direccion,

        telefono: form.telefono,

        usuario: form.usuario,

        cabezaFamilia: true,
      });

      alert("Familia registrada");

      navigate("/familias");
    } catch (error) {
      console.error(error);

      alert("Error al registrar familia");
    }
  };

  return (
    <div>
      <BackButton className="mb-6" />

      <div className="page-header">
        <div>
          <h1 className="page-title">Nueva Familia</h1>
          <p className="page-subtitle">Registrar familia y representante</p>
        </div>
      </div>

      <div className="form-card">
        <h2 className="section-title">Datos de la Familia</h2>

        <div className="form-grid">
          <input
            name="vigencia"
            placeholder="Vigencia"
            onChange={handleChange}
            className="input"
          />

          <input
            name="resguardo"
            placeholder="Resguardo"
            onChange={handleChange}
            className="input"
          />

          <input
            name="comunidadIndigena"
            placeholder="Comunidad indígena"
            onChange={handleChange}
            className="input"
          />

          <input
            name="direccion"
            placeholder="Dirección"
            onChange={handleChange}
            className="input"
          />

          <input
            name="usuario"
            placeholder="Usuario"
            onChange={handleChange}
            className="input"
          />
        </div>
      </div>
      <br />

      <div className="form-card mt-6">
        <h2 className="section-title">Datos del Integrante</h2>

        <div className="form-grid">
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
      </div>

      <div className="actions" style={{ marginTop: "24px" }}>
        <button onClick={crearFamilia} className="btn-success">
          Guardar Familia
        </button>
      </div>
    </div>
  );
}
