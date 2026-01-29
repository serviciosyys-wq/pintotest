import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, ChevronDown, Calculator } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const servicios = [
    { name: "Pintura Interior", url: "/servicios/pintura-interior" },
    { name: "Emergencias 24h", url: "/servicios/emergencias-24h" },
    { name: "Humedad y Manchas", url: "/servicios/humedad-manchas" },
    { name: "Dormitorios", url: "/servicios/dormitorios" },
    { name: "Salones", url: "/servicios/salones" },
    { name: "Cocinas", url: "/servicios/cocinas" },
    { name: "Baños", url: "/servicios/baños" },
    { name: "Locales Comerciales", url: "/servicios/locales-comerciales" },
  ];

  const zonas = [
    { name: "Parque de Lisboa", url: "/alcorcon/parque-lisboa" },
    { name: "Centro Comercial Tresaguas", url: "/alcorcon/tresaguas" },
    { name: "Zona Centro", url: "/alcorcon/zona-centro" },
    { name: "Polígono Industrial", url: "/alcorcon/poligono-industrial" },
    { name: "Residencial", url: "/alcorcon/residencial" },
    { name: "Barrio de la Estación", url: "/alcorcon/barrio-estacion" },
    { name: "Zona Norte", url: "/alcorcon/zona-norte" },
    { name: "Zona Sur", url: "/alcorcon/zona-sur" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 cursor-pointer">
              <img src="/images/logo.png" alt="Pintotest" className="h-10 w-auto" />
              <span className="font-bold text-lg hidden sm:inline text-blue-600">Pintotest</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">
                Inicio
              </a>
            </Link>

            {/* Dropdown Servicios */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium">
                Servicios
                <ChevronDown size={18} />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {servicios.map((servicio) => (
                  <Link key={servicio.url} href={servicio.url}>
                    <a className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer first:rounded-t-lg last:rounded-b-lg">
                      {servicio.name}
                    </a>
                  </Link>
                ))}
              </div>
            </div>

            {/* Dropdown Zonas */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium">
                Zonas
                <ChevronDown size={18} />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {zonas.map((zona) => (
                  <Link key={zona.url} href={zona.url}>
                    <a className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer first:rounded-t-lg last:rounded-b-lg">
                      {zona.name}
                    </a>
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/alcorcon">
              <a className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer">
                Alcorcón
              </a>
            </Link>

            {/* Calculadora Button */}
            <Link href="/#calculator">
              <a className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all font-medium cursor-pointer">
                <Calculator size={18} />
                <span>Calcular</span>
              </a>
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a href="tel:+34XXX" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Phone size={18} />
              <span className="text-sm">Llamar</span>
            </a>
            <a href="https://wa.me/34XXX" className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
              <MessageCircle size={18} />
              <span className="text-sm hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden mt-4 space-y-2">
          <div>
            <button
              onClick={() => setOpenMenu(openMenu === "servicios" ? null : "servicios")}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg flex items-center justify-between"
            >
              Servicios
              <ChevronDown size={18} className={`transition-transform ${openMenu === "servicios" ? "rotate-180" : ""}`} />
            </button>
            {openMenu === "servicios" && (
              <div className="pl-4 space-y-1">
                {servicios.map((servicio) => (
                  <Link key={servicio.url} href={servicio.url}>
                    <a className="block px-4 py-2 text-gray-600 hover:text-blue-600 cursor-pointer text-sm">
                      {servicio.name}
                    </a>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setOpenMenu(openMenu === "zonas" ? null : "zonas")}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg flex items-center justify-between"
            >
              Zonas
              <ChevronDown size={18} className={`transition-transform ${openMenu === "zonas" ? "rotate-180" : ""}`} />
            </button>
            {openMenu === "zonas" && (
              <div className="pl-4 space-y-1">
                {zonas.map((zona) => (
                  <Link key={zona.url} href={zona.url}>
                    <a className="block px-4 py-2 text-gray-600 hover:text-blue-600 cursor-pointer text-sm">
                      {zona.name}
                    </a>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/alcorcon">
            <a className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg cursor-pointer">
              Alcorcón
            </a>
          </Link>

          <Link href="/#calculator">
            <a className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg cursor-pointer font-medium flex items-center gap-2">
              <Calculator size={18} />
              Calcular Presupuesto
            </a>
          </Link>
        </div>
      </nav>
    </header>
  );
}
