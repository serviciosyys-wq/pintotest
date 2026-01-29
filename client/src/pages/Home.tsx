import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MessageCircle, Star, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceZonesCluster from "@/components/ServiceZonesCluster";
import BudgetCalculator from "@/components/BudgetCalculator";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <Header />

      {/* HERO SECTION CON CALCULADORA */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Encabezado Hero */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Pintores Profesionales en Madrid
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              Pintura interior, exterior y decoración con garantía de 5 años
            </p>
            
            {/* Trust Signals */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-gray-700 font-medium">4.9/5 (156 reseñas)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                <span>1000+ clientes satisfechos</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                <span>Garantía 5 años</span>
              </div>
            </div>
          </div>

          {/* CALCULADORA DE PRESUPUESTO */}
          <div id="calculator" className="mb-16 scroll-mt-20">
            <BudgetCalculator />
          </div>

          {/* Sección secundaria con imagen */}
          <div className="grid md:grid-cols-2 gap-12 items-center mt-16 pt-16 border-t border-gray-200">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">¿Por qué confiar en Pintotest?</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Garantía de 5 años</div>
                    <div className="text-gray-600 text-sm">Protección completa en todos nuestros trabajos</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Disponibilidad 24h</div>
                    <div className="text-gray-600 text-sm">Emergencias y urgencias incluidas</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Presupuesto Gratis</div>
                    <div className="text-gray-600 text-sm">Sin compromiso, sin sorpresas</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl h-96 flex items-center justify-center shadow-2xl">
              <img
                src="/images/hero-pintura.jpg"
                alt="Pintores profesionales"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS Y ZONAS CLUSTER */}
      <section className="py-16 md:py-24 bg-gray-50">
        <ServiceZonesCluster />
      </section>

      {/* POR QUÉ ELEGIR PINTOTEST */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            ¿Por Qué Elegir Pintotest?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Garantía de 5 Años</h3>
              <p className="text-gray-600">
                Protección completa en todos nuestros trabajos. Garantía escrita y verificable.
              </p>
            </Card>
            <Card className="p-8">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Disponibilidad 24h</h3>
              <p className="text-gray-600">
                Emergencias y urgencias incluidas. Respuesta en menos de 2 horas.
              </p>
            </Card>
            <Card className="p-8">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Presupuesto Gratis</h3>
              <p className="text-gray-600">
                Sin compromiso, sin sorpresas. Presupuesto detallado y transparente.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            Testimonios de Clientes
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "María García",
                text: "Excelente trabajo. Los pintores fueron profesionales y limpios. Muy recomendable.",
                rating: 5,
              },
              {
                name: "Juan López",
                text: "Disponibilidad 24h fue clave. Tuvimos una emergencia y resolvieron en 2 horas.",
                rating: 5,
              },
              {
                name: "Ana Martínez",
                text: "La garantía de 5 años me dio total confianza. Trabajo de calidad superior.",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <Card key={i} className="p-8">
                <div className="flex text-yellow-400 mb-3">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "¿Cuál es el tiempo de garantía?",
                a: "Ofrecemos garantía de 5 años en todos nuestros trabajos de pintura.",
              },
              {
                q: "¿Tienen disponibilidad 24h?",
                a: "Sí, disponibilidad 24/7 para emergencias. Respuesta en menos de 2 horas.",
              },
              {
                q: "¿El presupuesto es gratis?",
                a: "Totalmente gratis y sin compromiso. Te damos un presupuesto detallado.",
              },
              {
                q: "¿Trabajan en Alcorcón?",
                a: "Sí, somos especialistas en Alcorcón. Cubrimos todas las zonas de la ciudad.",
              },
            ].map((item, i) => (
              <Card key={i} className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Necesitas Pintar en Alcorcón?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Solicita tu presupuesto gratis hoy mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Presupuesto Gratis Ahora
            </Button>
            <a href="https://wa.me/34XXX">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white">
                Contactar por WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
