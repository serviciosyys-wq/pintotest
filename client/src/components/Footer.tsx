import { Link } from "wouter";
import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";

export default function Footer() {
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
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Empresa */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <span className="font-bold text-lg text-white">Pintotest</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Pintores profesionales en Alcorcón con garantía de 5 años y disponibilidad 24h.
            </p>
            <div className="space-y-2">
              <a href="tel:+34XXX" className="flex items-center gap-2 text-sm hover:text-blue-400">
                <Phone size={16} />
                +34 XXX XXX XXX
              </a>
              <a href="https://wa.me/34XXX" className="flex items-center gap-2 text-sm hover:text-green-400">
                <MessageCircle size={16} />
                WhatsApp 24h
              </a>
              <a href="mailto:info@pintotest.es" className="flex items-center gap-2 text-sm hover:text-blue-400">
                <Mail size={16} />
                info@pintotest.es
              </a>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} />
                Alcorcón, Madrid
              </div>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-white font-bold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {servicios.map((servicio) => (
                <li key={servicio.url}>
                  <Link href={servicio.url}>
                    <a className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                      {servicio.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Zonas */}
          <div>
            <h4 className="text-white font-bold mb-4">Zonas de Alcorcón</h4>
            <ul className="space-y-2">
              {zonas.slice(0, 4).map((zona) => (
                <li key={zona.url}>
                  <Link href={zona.url}>
                    <a className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                      {zona.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Más Zonas */}
          <div>
            <h4 className="text-white font-bold mb-4">Más Zonas</h4>
            <ul className="space-y-2">
              {zonas.slice(4).map((zona) => (
                <li key={zona.url}>
                  <Link href={zona.url}>
                    <a className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                      {zona.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                    Inicio
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/alcorcon">
                  <a className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                    Alcorcón
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-blue-400 transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-blue-400 transition-colors">
                  Términos de Servicio
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Pintotest Madrid. Todos los derechos reservados.</p>
          <p className="mt-2">Pintores profesionales en Alcorcón | Garantía de 5 años | Disponibilidad 24h</p>
        </div>
      </div>
    </footer>
  );
}
