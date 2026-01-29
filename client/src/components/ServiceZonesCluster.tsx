import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function ServiceZonesCluster() {
  const servicios = [
    {
      name: "Pintura Interior",
      description: "Acabados profesionales para tu hogar",
      url: "/servicios/pintura-interior",
      icon: "🎨",
    },
    {
      name: "Emergencias 24h",
      description: "Respuesta en menos de 2 horas",
      url: "/servicios/emergencias-24h",
      icon: "🚨",
    },
    {
      name: "Humedad y Manchas",
      description: "Solución profesional garantizada",
      url: "/servicios/humedad-manchas",
      icon: "💧",
    },
    {
      name: "Dormitorios",
      description: "Colores relajantes y acabados",
      url: "/servicios/dormitorios",
      icon: "🛏️",
    },
    {
      name: "Salones",
      description: "Espacios acogedores y modernos",
      url: "/servicios/salones",
      icon: "🛋️",
    },
    {
      name: "Cocinas",
      description: "Resistente a humedad y grasa",
      url: "/servicios/cocinas",
      icon: "🍳",
    },
    {
      name: "Baños",
      description: "Acabados resistentes a humedad",
      url: "/servicios/baños",
      icon: "🚿",
    },
    {
      name: "Locales Comerciales",
      description: "Pintura profesional para negocios",
      url: "/servicios/locales-comerciales",
      icon: "🏪",
    },
  ];

  const zonas = [
    {
      name: "Parque de Lisboa",
      description: "Zona residencial unifamiliar",
      url: "/alcorcon/parque-lisboa",
      icon: "🏘️",
    },
    {
      name: "Centro Comercial Tresaguas",
      description: "Centro comercial y negocios",
      url: "/alcorcon/tresaguas",
      icon: "🏬",
    },
    {
      name: "Zona Centro",
      description: "Centro tradicional de Alcorcón",
      url: "/alcorcon/zona-centro",
      icon: "🏙️",
    },
    {
      name: "Polígono Industrial",
      description: "Naves y locales industriales",
      url: "/alcorcon/poligono-industrial",
      icon: "🏭",
    },
    {
      name: "Residencial",
      description: "Bloques de pisos residenciales",
      url: "/alcorcon/residencial",
      icon: "🏢",
    },
    {
      name: "Barrio de la Estación",
      description: "Zona residencial tradicional",
      url: "/alcorcon/barrio-estacion",
      icon: "🚉",
    },
    {
      name: "Zona Norte",
      description: "Área norte de Alcorcón",
      url: "/alcorcon/zona-norte",
      icon: "⬆️",
    },
    {
      name: "Zona Sur",
      description: "Área sur de Alcorcón",
      url: "/alcorcon/zona-sur",
      icon: "⬇️",
    },
  ];

  return (
    <div className="space-y-16 py-16">
      {/* Servicios Cluster */}
      <section>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Soluciones completas de pintura y decoración para todos tus espacios
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicios.map((servicio) => (
              <Link key={servicio.url} href={servicio.url}>
                <a className="cursor-pointer">
                  <Card className="p-6 h-full hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:-translate-y-1">
                    <div className="text-4xl mb-4">{servicio.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {servicio.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {servicio.description}
                    </p>
                    <div className="flex items-center text-blue-600 font-semibold text-sm">
                      Ver más
                      <ArrowRight size={16} className="ml-2" />
                    </div>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Zonas Cluster */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Zonas de Alcorcón
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Disponibilidad en todas las zonas de Alcorcón con servicio 24h
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {zonas.map((zona) => (
              <Link key={zona.url} href={zona.url}>
                <a className="cursor-pointer">
                  <Card className="p-6 h-full hover:shadow-lg hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 bg-white">
                    <div className="text-4xl mb-4">{zona.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {zona.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {zona.description}
                    </p>
                    <div className="flex items-center text-blue-600 font-semibold text-sm">
                      Ver más
                      <ArrowRight size={16} className="ml-2" />
                    </div>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
