import { Outlet, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./MainLayout.css";

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ClipboardCheck,
  Wallet,
  FileText,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
  Search,
} from "lucide-react";

export default function MainLayout() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menu = [
    {
      nombre: "Inicio",
      ruta: "/dashboard",
      icono: LayoutDashboard,
    },
    {
      nombre: "Familias",
      ruta: "/familias",
      icono: Users,
    },
    {
      nombre: "Actividades",
      ruta: "/actividades",
      icono: CalendarDays,
    },
    {
      nombre: "Asistencias",
      ruta: "/asistencias",
      icono: ClipboardCheck,
    },
    {
      nombre: "Tesorería",
      ruta: "/tesoreria",
      icono: Wallet,
    },
    {
      nombre: "Certificados",
      ruta: "/certificados",
      icono: FileText,
    },
    {
      nombre: "Reportes",
      ruta: "/reportes",
      icono: BarChart3,
    },
    {
      nombre: "Configuración",
      ruta: "/configuracion",
      icono: Settings,
    },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="sidebar-toggle"
          >
            {collapsed ? (
              <PanelLeftOpen size={20} />
            ) : (
              <PanelLeftClose size={20} />
            )}
          </button>

          {!collapsed && <h1 className="sidebar-title">Sistema Comunitario</h1>}
        </div>

        <nav className="sidebar-menu">
          {menu.map((item) => {
            const Icono = item.icono;
            const activo = location.pathname.startsWith(item.ruta);

            return (
              <Link
                key={item.ruta}
                to={item.ruta}
                className={`
                menu-item
                ${activo ? "active" : ""}
                ${collapsed ? "collapsed" : ""}
               `}
              >
                <Icono size={22} className="menu-icon" />
                {!collapsed && (
                  <span className="font-medium">{item.nombre}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-4">
          <button
            className="
            w-full
            bg-red-500
            hover:bg-red-600
            transition-all
            text-white
            py-3
            rounded-2xl
            font-semibold
            shadow-md
            "
          >
            {collapsed ? "↩" : "Cerrar sesión"}
          </button>
        </div>
      </aside>

      <main className="main-content">
        <div className="main-header">
          <div className="topbar-actions">
            <div className="topbar-search">
              <Search size={16} className="topbar-icon" />
              <input
                type="text"
                placeholder="Buscar..."
                className="topbar-input"
              />
            </div>

            <button className="topbar-button" aria-label="Notificaciones">
              <Bell size={18} className="topbar-icon" />
              <span className="topbar-badge" />
            </button>

            <div className="topbar-user">
              <div className="topbar-user-info">
                <span>Administrador</span>
                <small>Gobernador</small>
              </div>
              <div className="topbar-avatar">A</div>
            </div>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
}
