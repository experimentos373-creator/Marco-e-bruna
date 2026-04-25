import { Star, MapPin, Phone, MessageCircle, Clock, Utensils, ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Menu', href: '#menu' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Contactos', href: '#contactos' },
  ];

  return (
    <div className="min-h-screen bg-brand-beige selection:bg-brand-brown selection:text-white">
      {/* Navigation */}
      <nav
        className="fixed top-0 inset-x-0 z-50 h-20 border-b border-brand-sand bg-brand-beige flex items-center transition-all duration-300"
      >
        <div className="flex-1 w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <a href="#" className="font-serif text-2xl font-bold tracking-tighter text-brand-red uppercase">
              Marco e Bruna
            </a>
            <span className="hidden sm:inline text-[10px] uppercase tracking-widest text-brand-stone">Vieirinhos, Portugal</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-brand-red text-brand-dark transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contactos"
              className="bg-brand-red text-white px-5 py-2.5 rounded-full hover:bg-brand-brown transition-colors"
            >
              Fazer Reserva
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-50 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-brand-dark" />
            ) : (
              <MenuIcon className="w-6 h-6 text-brand-dark" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full bg-brand-beige/95 backdrop-blur-xl shadow-lg border-b border-brand-stone/30 pt-20 pb-8 flex flex-col items-center gap-6 md:hidden"
            >
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-2xl text-brand-brown"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row px-6 max-w-7xl mx-auto pt-32 pb-16 gap-12 overflow-hidden">
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center space-x-2 mb-6"
          >
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i === 4 ? 'fill-yellow-500/50' : 'fill-current'}`}
                />
              ))}
            </div>
            <span className="text-sm font-bold text-brand-dark">4,4</span>
            <span className="text-xs text-brand-stone uppercase tracking-wide">(800+ avaliações)</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl lg:text-7xl font-serif leading-[0.95] mb-6 text-brand-brown tracking-tight"
          >
            Sabor caseiro que <br className="hidden md:block" /> <span className="italic font-normal">faz lembrar casa.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-brand-brown/80 leading-relaxed max-w-md mb-10"
          >
            Restaurante tradicional português em Vieirinhos. <br className="hidden sm:block" /> 
            Ambiente acolhedor, comida de conforto e excelente relação qualidade-preço.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 mb-4"
          >
            <a
              href="#menu"
              className="px-6 py-3 bg-brand-red text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-brown transition-colors text-center"
            >
              Ver Menu
            </a>
            <a
              href="tel:+351967173762"
              className="px-6 py-3 bg-white border border-brand-sand text-brand-dark rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-beige transition-colors text-center"
            >
              Contactar
            </a>
            <a
              href="https://maps.google.com/?q=N109+Nº+68,+3105-069,+Vieirinhos,+Portugal"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white border border-brand-sand text-brand-dark rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-beige transition-colors text-center"
            >
              Como Chegar
            </a>
          </motion.div>
        </div>

        <div className="w-full md:w-1/2 min-h-[500px]">
          <div className="w-full h-full bg-brand-brown rounded-3xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,0,0,0.1),_rgba(0,0,0,0.3))] z-10 pointer-events-none"></div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80"
              alt="Interior acolhedor do restaurante"
              className="w-full h-full object-cover mix-blend-overlay opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 text-white z-20">
              <p className="text-xs uppercase font-bold tracking-widest mb-1 opacity-80 text-brand-sand">Ambiente</p>
              <p className="text-2xl font-serif leading-tight">Espaço acolhedor e familiar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nós Section */}
      <section id="sobre" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <img
              src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80"
              alt="Preparação de prato tradicional"
              className="w-full h-[600px] object-cover rounded-3xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-brand-brown">
              A Nossa História
            </h2>
            <div className="space-y-6 text-lg text-brand-brown/80 font-light leading-relaxed">
              <p>
                O <strong className="font-semibold text-brand-brown">Marco e Bruna</strong> nasceu de um sonho partilhado de trazer para Vieirinhos os verdadeiros sabores da cozinha tradicional portuguesa.
              </p>
              <p>
                A nossa filosofia é simples: <span className="italic font-serif">comida caseira</span>, confecionada com dedicação e ingredientes frescos, servida num ambiente familiar e acolhedor onde cada cliente é tratado como um amigo.
              </p>
              <p>
                Temos orgulho no nosso atendimento próximo, garantindo que cada refeição seja uma experiência memorável e de excelente qualidade-preço (10€ – 15€).
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-brand-sand pt-10">
              <div className="border-l-2 border-brand-red pl-4 flex flex-col items-start gap-2">
                <Utensils className="w-5 h-5 text-brand-stone" />
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-brand-stone mb-1">Comida Caseira</h3>
                  <p className="text-sm font-light text-brand-brown/80">Receitas passadas de geração em geração.</p>
                </div>
              </div>
              <div className="border-l-2 border-brand-red pl-4 flex flex-col items-start gap-2">
                <Star className="w-5 h-5 text-brand-stone" />
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-widest text-brand-stone mb-1">Ponto de Encontro</h3>
                  <p className="text-sm font-light text-brand-brown/80">Onde a comunidade se reúne.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlight Section */}
      <section id="menu" className="py-24 bg-brand-sand/50 px-6 border-y border-brand-sand">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-brand-brown">O Nosso Menu</h2>
            <p className="text-brand-brown/70 max-w-xl mx-auto">
              Pratos abundantes e cheios de sabor. Descubra as nossas especialidades pensadas para lhe proporcionar uma refeição deliciosa sem pesar na carteira.
            </p>
          </div>

          <div className="space-y-12">
            {/* Categoria: Entradas */}
            <div>
              <h3 className="font-serif text-3xl italic text-brand-brown border-b border-brand-sand pb-3 mb-6">Para Começar</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Tábua Regional</h4>
                    <p className="text-sm text-brand-brown/60 font-light mt-1">Seleção de queijos curados, enchidos caseiros, azeitonas e pão rústico.</p>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">8,50€</div>
                </div>
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Sopas do Dia</h4>
                    <p className="text-sm text-brand-brown/60 font-light mt-1">Sopa rica de legumes frescos da época.</p>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">2,50€</div>
                </div>
              </div>
            </div>

            {/* Categoria: Pratos Principais */}
            <div>
              <h3 className="font-serif text-3xl italic text-brand-brown border-b border-brand-sand pb-3 mb-6">Pratos Principais</h3>
              <div className="space-y-6">
                 {/* Item */}
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Bacalhau com Natas</h4>
                    <p className="text-sm text-brand-brown/60 font-light mt-1">Bacalhau lascado envolto em natas frescas e batata palha, gratinado no forno.</p>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">12,50€</div>
                </div>
                {/* Item */}
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Bitoque à Casa</h4>
                    <p className="text-sm text-brand-brown/60 font-light mt-1">Bife suculento com ovo a cavalo, batata frita caseira e salada mista.</p>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">10,00€</div>
                </div>
                 {/* Item */}
                 <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Carne de Porco à Alentejana</h4>
                    <p className="text-sm text-brand-brown/60 font-light mt-1">Carne de porco marinada com amêijoas frescas e coentros.</p>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">13,50€</div>
                </div>
              </div>
            </div>

            {/* Categoria: Sobremesas */}
            <div>
              <h3 className="font-serif text-3xl italic text-brand-brown border-b border-brand-sand pb-3 mb-6">Sobremesas Feitas em Casa</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Mousse de Chocolate</h4>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">3,00€</div>
                </div>
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Pudim Caseiro</h4>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">3,00€</div>
                </div>
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Leite Creme Queimado</h4>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">3,50€</div>
                </div>
              </div>
            </div>
            
            {/* Categoria: Bebidas */}
            <div>
              <h3 className="font-serif text-3xl italic text-brand-brown border-b border-brand-sand pb-3 mb-6">Bebidas</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Vinho da Casa (Jarro)</h4>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">5,00€</div>
                </div>
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Refrigerantes / Águas</h4>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">1,50€</div>
                </div>
                <div className="flex justify-between items-baseline group">
                  <div className="flex-1">
                    <h4 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-red transition-colors">Café Expresso</h4>
                  </div>
                  <div className="flex-shrink-0 ml-4 font-bold text-lg text-brand-brown border-b-2 border-brand-red/30">0,80€</div>
                </div>
              </div>
            </div>

            <div className="text-center pt-8">
               <p className="text-sm font-semibold text-brand-brown mb-2 tracking-wide uppercase">Preço Médio</p>
               <div className="inline-block py-2 px-6 rounded-full border border-brand-stone bg-white">
                 <span className="font-serif text-xl font-bold text-brand-red">10€ – 15€</span>
                 <span className="text-brand-brown/70 ml-2">por pessoa</span>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-brand-brown">Uma Espreitadela</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80" alt="Grelhados tradicionais" className="w-full h-72 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-300" referrerPolicy="no-referrer" />
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80" alt="Ambiente do restaurante" className="w-full h-72 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-300" referrerPolicy="no-referrer" />
          <img src="https://images.unsplash.com/photo-1621510464684-257a3e811bc2?auto=format&fit=crop&q=80" alt="Bacalhau" className="w-full h-72 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-300" referrerPolicy="no-referrer" />
        </div>
      </section>

      {/* Avaliações */}
      <section id="avaliacoes" className="py-24 bg-brand-beige border-y border-brand-sand">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center justify-center text-center mb-16">
             <div className="font-serif text-6xl font-bold text-brand-brown flex items-center gap-4 mb-4">
                4,4
                <div className="flex flex-col gap-1">
                   <div className="flex text-yellow-500">
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-current" />
                    <Star className="w-6 h-6 fill-yellow-500/30" />
                   </div>
                   <span className="text-xs font-bold font-sans text-brand-stone uppercase tracking-widest mt-1">De 800+ Avaliações</span>
                </div>
             </div>
             <p className="text-xl font-serif text-brand-brown/80 max-w-xl italic">
               O que dizem os nossos clientes sobre a sua experiência.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-white border border-brand-sand p-8 rounded-3xl shadow-sm">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-brand-brown/80 font-light mb-6">"Comida divinal e super bem servida! O atendimento faz-nos sentir em casa. A relação qualidade/preço é excelente. Recomendo vivamente o bacalhau."</p>
                <div className="font-bold text-xs uppercase tracking-widest text-brand-stone">— João S.</div>
             </div>
             
             <div className="bg-white border border-brand-sand p-8 rounded-3xl shadow-sm">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i===4?'fill-transparent': 'fill-current'}`} />)}
                </div>
                <p className="text-brand-brown/80 font-light mb-6">"Restaurante muito acolhedor em Vieirinhos. Fomos almoçar em família e adorámos. Espaço simples, limpo e comida genuinamente portuguesa."</p>
                <div className="font-bold text-xs uppercase tracking-widest text-brand-stone">— Maria C.</div>
             </div>

             <div className="bg-white border border-brand-sand p-8 rounded-3xl shadow-sm">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-brand-brown/80 font-light mb-6">"Simplesmente perfeito para um almoço de domingo. Atendimento 5 estrelas e pratos muito saborosos. Preço muito acessível para a quantidade."</p>
                <div className="font-bold text-xs uppercase tracking-widest text-brand-stone">— Pedro M.</div>
             </div>
          </div>
        </div>
      </section>

      {/* Contactos */}
      <section id="contactos" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-brand-brown">Visite-nos</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-stone/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-brown" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-xl mb-1 text-brand-brown">Morada</h3>
                  <p className="text-brand-brown/70">N109 Nº 68<br/>3105-069 Vieirinhos<br/>Portugal</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-stone/40 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-brand-brown" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-xl mb-1 text-brand-brown">Horário</h3>
                  <p className="text-brand-brown/70">Aberto diariamente<br/>Até às 23:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-stone/40 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-brown" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-xl mb-1 text-brand-brown">Contacto</h3>
                  <a href="tel:+351967173762" className="text-brand-brown/70 hover:text-brand-red transition-colors block text-lg">967 173 762</a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+351967173762" className="flex items-center justify-center gap-2 bg-brand-brown text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-brown/90 transition-colors">
                <Phone className="w-4 h-4" />
                Ligar Agora
              </a>
              <a href="https://wa.me/351967173762" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#1ebd5a] transition-colors">
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a href="https://maps.google.com/?q=N109+Nº+68,+3105-069,+Vieirinhos,+Portugal" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border border-brand-sand text-brand-dark px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-sand/50 transition-colors">
                <MapPin className="w-4 h-4" />
                Abrir no Mapa
              </a>
            </div>
          </div>

          <div className="h-[500px] bg-brand-stone/20 rounded-[2rem] overflow-hidden border border-brand-stone/50">
             {/* Emulating Google Maps Embed - Since we cannot embed real map trivially without API key, using standard iframe embed structure */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12117.842777174627!2d-8.7905187!3d40.0427329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2268615c1e55eb%3A0xe72ad41c881fa2c!2sVieirinhos!5e0!3m2!1spt-PT!2spt!4v1700000000000!5m2!1spt-PT!2spt" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa para Restaurante Marco e Bruna"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-sand py-12 text-center bg-brand-beige text-brand-stone">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-serif text-3xl font-bold text-brand-brown mb-6 uppercase tracking-widest">Marco e Bruna</h2>
          <p className="text-brand-stone mb-8 max-w-md mx-auto text-sm">
            A tradição da boa mesa em Vieirinhos. Esperamos por si para uma refeição inesquecível.
          </p>
          <div className="flex justify-center gap-6 mb-8 uppercase text-[10px] font-bold tracking-[0.2em]">
            {menuItems.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-brand-red transition-colors">
                {item.label}
              </a>
            ))}
          </div>
          <p className="text-xs uppercase tracking-widest text-brand-stone/60">
            &copy; {new Date().getFullYear()} Restaurante Marco e Bruna. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
