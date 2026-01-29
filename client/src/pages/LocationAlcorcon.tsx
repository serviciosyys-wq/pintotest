import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MessageCircle, Star, CheckCircle, MapPin, Clock, Shield, Zap } from "lucide-react";

export default function LocationAlcorcon() {
  return (
    <div className="min-h-screen bg-white">
      {/* HEADER / NAVEGACIÓN */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-lg text-gray-900">Pintotest</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-gray-700 hover:text-blue-600 transition">Inicio</a>
            <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition">Servicios</a>
            <a href="#galeria" className="text-gray-700 hover:text-blue-600 transition">Galería</a>
            <a href="#contacto" className="text-gray-700 hover:text-blue-600 transition">Contacto</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+34XXX" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <Phone size={18} />
              <span className="text-sm">Llamar</span>
            </a>
            <a href="https://wa.me/34XXX" className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
              <MessageCircle size={18} />
              <span className="text-sm">WhatsApp</span>
            </a>
          </div>
        </nav>
      </header>

      {/* HERO SECTION - ALCORCÓN ESPECÍFICO */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                🏘️ Servicios en Alcorcón
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Pintores Profesionales en Alcorcón
              </h1>

              <p className="text-xl text-gray-700">
                Pintura interior, exterior y decoración con garantía de 5 años. Disponibilidad 24h en emergencias para toda la zona de Alcorcón, Parque de Lisboa y Centro Comercial Tresaguas.
              </p>

              {/* Trust Signals */}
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
                  <span>Disponibilidad 24h - Emergencias incluidas</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Garantía de 5 años en todos los trabajos</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Presupuesto gratis - Sin compromiso</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Solicita tu Presupuesto Hoy
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  Consulta Gratuita 24h
                </Button>
              </div>

              <p className="text-sm text-gray-600 pt-4">
                ⏱️ Respuesta en menos de 2 horas | 📍 Atendemos toda la zona de Alcorcón
              </p>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl h-96 flex items-center justify-center shadow-2xl">
                <div className="text-center text-white">
                  <MapPin size={64} className="mx-auto mb-4" />
                  <p className="text-2xl font-bold">Alcorcón</p>
                  <p className="text-blue-100 mt-2">Zona de cobertura completa</p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg">
                <p className="text-sm font-semibold text-gray-900">Presupuesto gratis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN: POR QUÉ ALCORCÓN ELIGE PINTOTEST */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            ¿Por Qué Alcorcón Confía en Pintotest?
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Somos los únicos en Alcorcón con disponibilidad 24h y garantía de 5 años
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Diferenciador 1 */}
            <Card className="p-8 border-l-4 border-l-blue-600 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <Zap className="text-blue-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Disponibilidad 24h</h3>
                  <p className="text-gray-600 mb-3">
                    A diferencia de otros pintores en Alcorcón, estamos disponibles 24 horas para emergencias. Tuberías rotas, daños por humedad, o trabajos urgentes: nosotros respondemos.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Respuesta en menos de 2 horas
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Servicio de emergencia sin recargo
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Diferenciador 2 */}
            <Card className="p-8 border-l-4 border-l-green-600 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <Shield className="text-green-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Garantía de 5 Años</h3>
                  <p className="text-gray-600 mb-3">
                    Otros pintores en Alcorcón ofrecen 1 o 2 años. Nosotros garantizamos 5 años completos. Si hay algún problema, lo solucionamos sin coste adicional.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Cobertura completa de defectos
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Reparaciones sin coste
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Diferenciador 3 */}
            <Card className="p-8 border-l-4 border-l-purple-600 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <Clock className="text-purple-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Presupuesto Gratis</h3>
                  <p className="text-gray-600 mb-3">
                    Muchos pintores en Alcorcón cobran por presupuesto. Nosotros ofrecemos análisis detallado sin compromiso ni coste.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Análisis en profundidad
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Sin obligación de contratación
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Diferenciador 4 */}
            <Card className="p-8 border-l-4 border-l-orange-600 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <CheckCircle className="text-orange-600 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Profesionales Certificados</h3>
                  <p className="text-gray-600 mb-3">
                    Experiencia de 15+ años en Alcorcón y zona metropolitana. Certificaciones verificadas y referencias de clientes locales.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Equipo profesional y formado
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={18} className="text-green-600" />
                      Referencias verificables
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* SECCIÓN: SERVICIOS EN ALCORCÓN */}
      <section id="servicios" className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Servicios de Pintura en Alcorcón
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Soluciones completas para viviendas y negocios en toda la zona
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Servicio 1: Pintura Interior */}
            <Card className="p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pintura Interior en Alcorcón</h3>
              <p className="text-gray-600 mb-4">
                Transformamos los interiores de viviendas y locales comerciales en Alcorcón. Desde pisos en el Parque de Lisboa hasta locales en Tresaguas, aplicamos acabados de calidad superior.
              </p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Preparación profesional de superficies
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Pintura de paredes, techos y molduras
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Acabados especiales (mate, satinado, brillante)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Garantía de 5 años
                </li>
              </ul>
              <Button variant="outline" className="w-full">
                Solicita Presupuesto Interior
              </Button>
            </Card>

            {/* Servicio 2: Pintura Exterior */}
            <Card className="p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pintura Exterior y Fachadas</h3>
              <p className="text-gray-600 mb-4">
                Protegemos y embellecemos las fachadas de edificios en Alcorcón. Trabajamos en viviendas unifamiliares, bloques de pisos y locales comerciales con materiales de alta resistencia.
              </p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Pintura de fachadas y muros
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Tratamiento profesional de humedad
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Impermeabilización y protección
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Resistencia a intemperie garantizada
                </li>
              </ul>
              <Button variant="outline" className="w-full">
                Solicita Presupuesto Exterior
              </Button>
            </Card>

            {/* Servicio 3: Decoración */}
            <Card className="p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Decoración y Papel Tapiz</h3>
              <p className="text-gray-600 mb-4">
                Dale un toque especial a tus espacios en Alcorcón. Papel tapiz premium, pintura decorativa y efectos especiales para dormitorios, salones y espacios comerciales.
              </p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Papel tapiz premium de marcas reconocidas
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Pintura decorativa y efectos especiales
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Asesoramiento de diseño personalizado
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Instalación profesional garantizada
                </li>
              </ul>
              <Button variant="outline" className="w-full">
                Solicita Presupuesto Decoración
              </Button>
            </Card>

            {/* Servicio 4: Reformas */}
            <Card className="p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Reformas Integrales</h3>
              <p className="text-gray-600 mb-4">
                Reformas completas de viviendas y locales comerciales en Alcorcón. Coordinación integral de trabajos, gestión de proyectos y acabados de calidad.
              </p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Coordinación completa de trabajos
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Presupuesto transparente y detallado
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Plazos garantizados
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-600" />
                  Gestión de permisos y licencias
                </li>
              </ul>
              <Button variant="outline" className="w-full">
                Solicita Presupuesto Reforma
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* SECCIÓN: COBERTURA GEOGRÁFICA EN ALCORCÓN */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Cobertura Completa en Alcorcón
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Atendemos todas las zonas de Alcorcón y alrededores
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { zone: "Parque de Lisboa", desc: "Viviendas unifamiliares y apartamentos" },
              { zone: "Centro Comercial Tresaguas", desc: "Locales comerciales y oficinas" },
              { zone: "Zona Centro", desc: "Viviendas y negocios tradicionales" },
              { zone: "Polígono Industrial", desc: "Naves y locales industriales" },
              { zone: "Residencial Alcorcón", desc: "Bloques de pisos y comunidades" },
              { zone: "Zona Comercial", desc: "Tiendas y establecimientos" },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 text-center hover:shadow-lg transition">
                <MapPin className="text-blue-600 mx-auto mb-3" size={32} />
                <h3 className="font-bold text-gray-900 mb-2">{item.zone}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 p-8 rounded-xl border border-blue-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Puntos de Referencia</h3>
            <p className="text-gray-700 mb-4">
              Conocemos perfectamente Alcorcón. Trabajamos regularmente en:
            </p>
            <ul className="grid md:grid-cols-2 gap-4">
              <li className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                Parque de Lisboa y alrededores
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                Centro Comercial Tresaguas
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                Avenida de la Constitución
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                Calle Mayor y zona centro
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                Polígono Industrial Sur
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-green-600" />
                Zona residencial norte
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECCIÓN: TESTIMONIOS ALCORCÓN */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            Lo Que Dicen Nuestros Clientes en Alcorcón
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "María Rodríguez",
                location: "Parque de Lisboa, Alcorcón",
                text: "Excelente trabajo en mi apartamento. Los profesionales fueron puntuales y limpios. El resultado es impecable. Muy recomendado.",
                rating: 5,
              },
              {
                name: "Carlos López",
                location: "Centro Comercial Tresaguas",
                text: "Reformamos nuestro local comercial. Disponibilidad 24h fue crucial para no interrumpir el negocio. Profesionales de confianza.",
                rating: 5,
              },
              {
                name: "Juana García",
                location: "Zona Centro, Alcorcón",
                text: "Pintura exterior de mi casa. Garantía de 5 años me da tranquilidad. Presupuesto justo y trabajo de calidad. Gracias.",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex text-yellow-400 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN: FAQ ALCORCÓN */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            Preguntas Frecuentes - Alcorcón
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "¿Cuál es el precio de pintar una habitación en Alcorcón?",
                a: "El precio depende del tamaño y estado de la habitación. En Alcorcón, normalmente oscila entre 250-700€. Solicita tu presupuesto gratis para una cotización exacta sin compromiso.",
              },
              {
                q: "¿Ofrecen servicio de emergencia 24 horas en Alcorcón?",
                a: "Sí, somos los únicos en Alcorcón con disponibilidad 24h. Contacta por teléfono o WhatsApp para trabajos urgentes. Respondemos en menos de 2 horas.",
              },
              {
                q: "¿Qué garantía ofrecen en Alcorcón?",
                a: "Todos nuestros trabajos incluyen garantía de 5 años. Si hay algún problema, nos encargamos de solucionarlo sin coste adicional. Esto nos diferencia de otros pintores en Alcorcón.",
              },
              {
                q: "¿Atendéis toda la zona de Alcorcón?",
                a: "Sí, atendemos toda Alcorcón: Parque de Lisboa, Centro Comercial Tresaguas, zona centro, polígono industrial y residencial. Conocemos perfectamente la zona.",
              },
              {
                q: "¿Cómo solicitar un presupuesto en Alcorcón?",
                a: "Puedes contactarnos por teléfono, WhatsApp, correo electrónico o rellenando el formulario. Visitamos tu domicilio en Alcorcón sin coste para analizar el proyecto.",
              },
            ].map((item, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-bold text-gray-900 mb-3">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL - ALCORCÓN */}
      <section id="contacto" className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Necesitas Pintar en Alcorcón?
          </h2>
          <p className="text-xl text-blue-100 mb-4">
            Solicita tu presupuesto gratis hoy mismo. Sin compromiso.
          </p>
          <p className="text-blue-100 mb-10">
            Disponibilidad 24h • Garantía 5 años • Presupuesto gratis
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Presupuesto Gratis Ahora
            </Button>
            <a href="https://wa.me/34XXX">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto">
                Contactar por WhatsApp
              </Button>
            </a>
            <a href="tel:+34XXX">
              <Button size="lg" className="bg-blue-800 hover:bg-blue-900 text-white w-full sm:w-auto">
                Llamar Ahora
              </Button>
            </a>
          </div>

          <p className="text-blue-100 mt-8 text-sm">
            ⏱️ Respuesta en menos de 2 horas | 📍 Atendemos toda Alcorcón
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">Pintotest Alcorcón</h4>
              <p className="text-sm">Pintores profesionales en Alcorcón. Disponibilidad 24h y garantía de 5 años.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Pintura Interior</a></li>
                <li><a href="#" className="hover:text-white transition">Pintura Exterior</a></li>
                <li><a href="#" className="hover:text-white transition">Decoración</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contacto</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="tel:+34XXX" className="hover:text-white transition">+34 XXX XXX XXX</a></li>
                <li><a href="https://wa.me/34XXX" className="hover:text-white transition">WhatsApp 24h</a></li>
                <li><a href="mailto:info@pintotest.es" className="hover:text-white transition">info@pintotest.es</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Ubicación</h4>
              <p className="text-sm">Alcorcón, Madrid</p>
              <p className="text-sm mt-2">Atendemos: Parque de Lisboa, Tresaguas, Centro, Polígono Industrial</p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; 2024 Pintotest Madrid. Todos los derechos reservados.</p>
            <div className="flex gap-6 text-sm mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Política de Privacidad</a>
              <a href="#" className="hover:text-white transition">Términos y Condiciones</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
