import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";

interface Cuota {
  id: number;
  nombre: string;
  descripcion: string;
  valor: number;
  fechaCreacion: string;
}

interface Resumen {
  totalIntegrantes: number;
  pagados: number;
  pendientes: number;
  totalRecaudado: number;
  valorEsperado: number;
  porcentajeCumplimiento: number;
}

interface Pendiente {
  id: number;
  nombres: string;
  apellidos: string;
}

interface Pago {
  id: number;
  integrante: string;
  valorPagado: number;
  fechaPago: string;
  observaciones: string;
}

export default function DetalleCuota() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [cuota, setCuota] = useState<Cuota | null>(null);

  const [resumen, setResumen] = useState<Resumen>({
    totalIntegrantes: 0,
    pagados: 0,
    pendientes: 0,
    totalRecaudado: 0,
    valorEsperado: 0,
    porcentajeCumplimiento: 0,
  });

  const [pendientes, setPendientes] = useState<Pendiente[]>([]);
  const [pagos, setPagos] = useState<Pago[]>([]);

  useEffect(() => {
    void cargarDatos();
  }, []);

  async function cargarDatos() {
    try {
      const cuotaResponse = await invoke<string>("obtener_cuota", {
        cuotaId: Number(id),
      });

      setCuota(JSON.parse(cuotaResponse));

      const resumenResponse = await invoke<string>("obtener_resumen_cuota", {
        cuotaId: Number(id),
      });

      setResumen(JSON.parse(resumenResponse));

      const pagosResponse = await invoke<string>("listar_pagos_cuota", {
        cuotaId: Number(id),
      });

      const parsedPagos = JSON.parse(pagosResponse);

      setPagos(parsedPagos);

      console.debug(
        "Pagos cargados:",
        Array.isArray(parsedPagos) ? parsedPagos.length : parsedPagos,
        parsedPagos,
      );

      const pendientesResponse = await invoke<string>(
        "listar_pendientes_cuota",
        {
          cuotaId: Number(id),
        },
      );

      setPendientes(JSON.parse(pendientesResponse));
    } catch (error) {
      console.error(error);
    }
  }
  const formatearMoneda = (valor: number) =>
    valor.toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    });

  return (
    <div>
      <BackButton />

      <div className="page-header">
        <div>
          <h1 className="page-title">{cuota?.nombre}</h1>

          <p className="page-subtitle">Administración de la cuota</p>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate(`/tesoreria/cuotas/${id}/pago`)}
        >
          Registrar Pago
        </button>
      </div>

      <div className="stats-grid">
        <div className="info-card">
          <div className="info-card-label">Integrantes</div>

          <div className="info-card-value">{resumen.totalIntegrantes}</div>
        </div>

        <div className="info-card">
          <div className="info-card-label">Pagaron</div>

          <div className="info-card-value">{resumen.pagados}</div>
        </div>

        <div className="info-card">
          <div className="info-card-label">Pendientes</div>

          <div className="info-card-value">{resumen.pendientes}</div>
        </div>
        <div className="info-card">
          <div className="info-card-label">Total Recaudado</div>

          <div className="info-card-value">
            {formatearMoneda(resumen.totalRecaudado)}
          </div>
        </div>
        <div className="info-card">
          <div className="info-card-label">Valor Esperado</div>

          <div className="info-card-value">
            {formatearMoneda(resumen.valorEsperado)}
          </div>
        </div>
        <div className="info-card">
          <div className="info-card-label">Cumplimiento</div>

          <div className="info-card-value">
            {resumen.porcentajeCumplimiento.toFixed(1)}%
          </div>
        </div>
      </div>
      <div>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Pagos pendientes
        </h2>

        <p className="page-subtitle">
          Listado de personas pendientes por pagar{" "}
        </p>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Integrante</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {pendientes.map((integrante) => (
              <tr key={integrante.id}>
                <td>
                  {integrante.nombres} {integrante.apellidos}
                </td>

                <td>
                  <span className="badge-danger">Pendiente</span>
                </td>

                <td>
                  <button
                    className="btn-primary"
                    onClick={() => navigate(`/tesoreria/cuotas/${id}/pago`)}
                  >
                    Registrar pago
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        className="page-header"
        style={{
          marginTop: "32px",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            Pagos Registrados
          </h2>

          <p className="page-subtitle">Historial de recaudos de esta cuota</p>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Integrante</th>
              <th>Valor</th>
              <th>Fecha</th>
              <th>Observaciones</th>
            </tr>
          </thead>

          <tbody>
            {pagos.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  style={{
                    textAlign: "center",
                    padding: "24px",
                  }}
                >
                  No hay pagos registrados
                </td>
              </tr>
            ) : (
              pagos.map((pago) => (
                <tr key={pago.id}>
                  <td>{pago.integrante}</td>

                  <td>{formatearMoneda(pago.valorPagado)}</td>

                  <td>{pago.fechaPago}</td>

                  <td>{pago.observaciones || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
