import { useState } from "react";
import { login } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = await login(correo, password);

      console.log("Login exitoso:", user);

      navigate("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Lado izquierdo */}
      <div className="hidden md:flex w-1/2 bg-green-700 text-white items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Sistema Comunitario</h1>
          <p className="mt-4 text-lg">
            Gestión de JAC, Cabildos y Organizaciones
          </p>
        </div>
      </div>

      {/* Lado derecho */}
      <div className="flex w-full md:w-1/2 items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl shadow-lg w-[90%] max-w-md"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Iniciar Sesión
          </h2>

          <input
            type="email"
            placeholder="Correo"
            className="w-full p-3 border rounded-lg mb-4"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-3 border rounded-lg mb-6"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-green-700 text-white p-3 rounded-lg"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
