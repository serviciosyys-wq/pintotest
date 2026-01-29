import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ServiceEmergencias24h() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Emergencias 24h - Pintura Interior Urgente
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl">
              Servicio de emergencias 24h para problemas urgentes de pintura. Respuesta en menos de 2 horas.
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
                <span>Garantía de 5 años</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={20} className="text-green-600" />
                <span>Disponibilidad 24h</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Solicita tu Presupuesto Hoy
              </Button>
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600">
                Consulta Gratuita
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            ¿Por Qué Elegir Nuestro Servicio?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Garantía de 5 Años</h3>
              <p className="text-gray-600">Protección completa en todos nuestros trabajos.</p>
            </Card>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Presupuesto Gratis</h3>
              <p className="text-gray-600">Sin compromiso, sin sorpresas.</p>
            </Card>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Disponibilidad 24h</h3>
              <p className="text-gray-600">Emergencias y urgencias incluidas.</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Necesitas Este Servicio?
          </h2>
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

      <Footer />
    </div>
  );
}
