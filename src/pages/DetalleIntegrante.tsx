import { useEffect, useState } from "react";

import { invoke } from "@tauri-apps/api/core";

import { useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function DetalleIntegrante() {
  const { id } = useParams();

  const [integrante, setIntegrante] = useState<any>(null);

  const cargarIntegrante = async () => {
    try {
      const response: any = await invoke("obtener_integrante", {
        integranteId: Number(id),
      });

      setIntegrante(JSON.parse(response));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarIntegrante();
  }, []);

  if (!integrante) {
    return <p>Cargando...</p>;
  }

  return (
    <div className="p-6">
      <BackButton className="mb-6" />
      <h1 className="text-2xl font-bold mb-4">Detalle Integrante</h1>

      <div className="space-y-2">
        <p>
          <strong>Nombres: </strong>
          {integrante.nombres}
        </p>

        <p>
          <strong>Apellidos: </strong>
          {integrante.apellidos}
        </p>

        <p>
          <strong>Documento: </strong>
          {integrante.numeroDocumento}
        </p>

        <p>
          <strong>Fecha de nacimiento: </strong>
          {integrante.fechaNacimiento}
        </p>

        <p>
          <strong>Parentesco: </strong>
          {integrante.parentesco}
        </p>

        <p>
          <strong>Sexo: </strong>
          {integrante.sexo}
        </p>

        <p>
          <strong>Estado civil: </strong>
          {integrante.estadoCivil}
        </p>

        <p>
          <strong>Profesión: </strong>
          {integrante.profesion}
        </p>

        <p>
          <strong>Escolaridad: </strong>
          {integrante.escolaridad}
        </p>

        <p>
          <strong>Dirección: </strong>
          {integrante.direccion}
        </p>

        <p>
          <strong>Teléfono: </strong>
          {integrante.telefono}
        </p>
      </div>
    </div>
  );
}
