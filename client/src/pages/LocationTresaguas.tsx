import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MessageCircle, Star, CheckCircle, MapPin } from "lucide-react";

export default function LocationTresaguas() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="font-bold text-lg">Pintotest</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:+34XXX" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg">
              <Phone size={18} />
              <span className="text-sm">Llamar</span>
            </a>
            <a href="https://wa.me/34XXX" className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg">
              <MessageCircle size={18} />
              <span className="text-sm">WhatsApp</span>
            </a>
          </div>
        </nav>
      </header>

      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                🏪 Centro Comercial Tresaguas
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Pintores Profesionales en Tresaguas
              </h1>
              <p className="text-xl text-gray-700">
                Pintura para locales comerciales, oficinas y negocios. Disponibilidad 24h.
              </p>
              <div className="space-y-3 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-gray-700 font-medium">4.9/5 (156 reseñas)</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Especialización en Comercios</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Disponibilidad 24h</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Presupuesto para tu Negocio
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600">
                  Consulta Comercial
                </Button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl h-96 flex items-center justify-center shadow-2xl">
              <div className="text-center text-white">
                <MapPin size={64} className="mx-auto mb-4" />
                <p className="text-2xl font-bold">Tresaguas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            Servicios para Tresaguas
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Locales Comerciales</h3>
              <p className="text-gray-600 mb-4">Pintura profesional para tiendas y establecimientos.</p>
              <Button variant="outline" className="w-full">Presupuesto</Button>
            </Card>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Oficinas</h3>
              <p className="text-gray-600 mb-4">Acabados corporativos y profesionales.</p>
              <Button variant="outline" className="w-full">Presupuesto</Button>
            </Card>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Reformas</h3>
              <p className="text-gray-600 mb-4">Reformas integrales para negocios.</p>
              <Button variant="outline" className="w-full">Presupuesto</Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Necesitas Pintar tu Negocio en Tresaguas?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Presupuesto gratis para tu local comercial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Presupuesto Gratis
            </Button>
            <a href="https://wa.me/34XXX">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm">&copy; 2024 Pintotest. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
