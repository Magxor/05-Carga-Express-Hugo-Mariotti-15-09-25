import React, { useState } from 'react';
import { Truck, Phone, MessageCircle, Menu, X, Wrench, Package, MapPin, Clock, Star, ChevronRight } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const whatsappNumber = '5493471671085';
  const utmParams = '&?utm_source=mi-web&utm_medium=boton-whatsapp&utm_campaign=conversiones';
  const baseMessage = 'Hola! ¿Cómo estás? Me Comunico desde tu Web "Carga Express", Creada con Magxor, Me Interesa Saber más, Me Podrías Orientar?';

  const getWhatsAppUrl = (customMessage = '') => {
    const message = customMessage || baseMessage;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}${utmParams}`;
  };

  const services = [
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Moto Auxilio',
      description: 'Asistencia y auxilio las 24 horas. Servicio rápido y confiable para cuando más lo necesites.',
      message: 'Hola! Me interesa el servicio de Moto Auxilio. ' + baseMessage
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: 'Logística',
      description: 'Servicios de logística. Optimizamos tus envíos con eficiencia y seguridad.',
      message: 'Hola! Me interesa el servicio de Logística. ' + baseMessage
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Mini Fletes',
      description: 'Transporte de carga pequeña y mediana. Soluciones flexibles para tus necesidades de envío.',
      message: 'Hola! Me interesa el servicio de Mini Fletes. ' + baseMessage
    }
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner Magxor */}
      <div className="bg-gradient-to-r from-blue-500 to-red-500 text-white py-2 px-4 text-center">
        <p className="text-sm font-medium">
          ¡Obtén una página como esta Ahora!{' '}
          <a 
            href="https://Magxor.short.gy/magxor" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:text-blue-200 transition-colors"
          >
            Haz clic aquí
          </a>
        </p>
      </div>

      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Carga Express</h1>
                <p className="text-sm text-gray-600">Auxilio y Logística</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {['home', 'servicios', 'contacto'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize font-medium transition-colors ${
                    activeSection === section
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {section}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                {['home', 'servicios', 'contacto'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize font-medium text-left transition-colors ${
                      activeSection === section
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Home Section */}
      <section id="home" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-5xl font-bold mb-6 leading-tight">
                  Tu Solución en <span className="text-orange-400">Moto Auxilio</span> y <span className="text-orange-400">Logística</span>
                </h2>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  Servicios profesionales de moto auxilio, logística y mini fletes. 
                  Confiabilidad y rapidez cuando más lo necesitas.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contáctanos por WhatsApp
                </a>
                <button
                  onClick={() => scrollToSection('servicios')}
                  className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-900 transition-all duration-300"
                >
                  Ver Servicios
                  <ChevronRight className="w-5 h-5 ml-2" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                  <p className="text-sm font-medium">24/7</p>
                  <p className="text-xs text-blue-200">Disponible</p>
                </div>
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                  <p className="text-sm font-medium">Calidad</p>
                  <p className="text-xs text-blue-200">Garantizada</p>
                </div>
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-2 text-orange-400" />
                  <p className="text-sm font-medium">Correa</p>
                  <p className="text-xs text-blue-200">Santa Fe</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
                <img
                  src="https://www.cuidamostumoto.com/sites/default/files/averia-moto1.jpg?auto=compress&cs=tinysrgb&w=800"
                  alt="Servicios de transporte y logística"
                  className="w-full h-80 object-cover rounded-lg shadow-lg"
                />
                <div className="mt-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">Estamos cuando más lo Necesitas!</h3>
                  <p className="text-blue-100">Disponibles para Auxiliarte en cualquier Momento!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos Moto Auxilio cercano, remolque cubierto y grúa para todo tipo de motos, también logistica y mini fletes, para transportar lo que tu necesites.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="p-8">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <a
                    href={getWhatsAppUrl(service.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300"
                  >
                    Más Información
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contacto</h2>
            <p className="text-xl text-gray-600">
              Estamos aquí para ayudarte. Contáctanos cuando lo necesites.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Teléfono</p>
                      <a 
                        href="tel:+5493471671085" 
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        +54 9 347 167-1085
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">WhatsApp</p>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-800 transition-colors"
                      >
                        Enviar mensaje
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-orange-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Ubicación</p>
                      <p className="text-gray-600">Correa, Santa Fe, Argentina</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">¿Necesitas Nuestros Servicio?</h3>
              <p className="text-gray-600 mb-8">
                Contáctanos ahora y obtén la solución para tus necesidades de Moto Auxilio, transporte ó logística.
              </p>
              
              <div className="space-y-4">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-300 text-center"
                >
                  <MessageCircle className="w-5 h-5 inline mr-2" />
                  Contactar por WhatsApp
                </a>
                
                <a
                  href="tel:+5493471671085"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-300 text-center"
                >
                  <Phone className="w-5 h-5 inline mr-2" />
                  Llamar Ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">Carga Express</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Tu asistencia en ruta, moto auxilio cercano, logistica y mini fletes al alcance de un mensaje.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Moto Auxilio</li>
                <li>Logística</li>
                <li>Mini Fletes</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <p>Correa, Santa Fe, Argentina</p>
                <p>+54 9 347 167-1085</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400">
                © 2025 Carga Express. Todos los derechos reservados.
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-gray-400">Sitio web creado por Magxor. Andres Munini</span>
                <a
                  href="https://Magxor.short.gy/magxor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 text-sm font-medium"
                >
                  Visítanos
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;