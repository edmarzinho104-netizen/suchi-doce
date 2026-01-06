
import React, { useState, useEffect, useCallback, useRef } from 'react';

/**
 * App component: Landing Page Sushi Doce Premium.
 * Recálculo de Valores:
 * - Principal: R$ 197,00
 * - Bônus (13 itens): R$ 549,70
 * - Total Real: R$ 746,70
 */
const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const timerRef = useRef<number | null>(null);
  const recapSectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const CHECKOUT_URL = "https://go.allpes.com.br/sut9amrdqd";

  // Parallax logic - Subtle adjustment
  useEffect(() => {
    const handleScroll = () => {
      if (recapSectionRef.current) {
        const rect = recapSectionRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const sectionCenter = rect.top + rect.height / 2;
        const viewportCenter = viewportHeight / 2;
        const distanceFromCenter = sectionCenter - viewportCenter;
        // Reduced from -0.05 to -0.02 for a more subtle effect
        setParallaxY(distanceFromCenter * -0.02);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Smoother intersection observer
    const observerOptions = { threshold: 0.05, rootMargin: '0px 0px -20px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const carouselImages = [
    "https://iili.io/fVu9b8N.webp",
    "https://iili.io/fVu9Dap.webp",
    "https://iili.io/fVu9p9I.webp",
    "https://iili.io/fVu9tFR.webp",
    "https://iili.io/fVu9yut.webp",
    "https://iili.io/fVuHdns.webp"
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === carouselImages.length - 1 ? 0 : prev + 1));
  }, [carouselImages.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselImages.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isHovered && dragStartX === null) {
      timerRef.current = window.setInterval(nextSlide, 5000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [nextSlide, isHovered, dragStartX]);

  const onDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    setDragStartX(clientX);
    setIsHovered(true);
  };

  const onDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragStartX === null) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const offset = clientX - dragStartX;
    setDragOffset(offset);
  };

  const onDragEnd = () => {
    if (dragStartX === null) return;
    if (Math.abs(dragOffset) > 50) {
      if (dragOffset > 0) prevSlide(); else nextSlide();
    }
    setDragStartX(null);
    setDragOffset(0);
    setIsHovered(false);
  };

  // Keyboard navigation for Carousel
  const handleCarouselKeyDown = (e: React.KeyboardEvent) => {
    if (e.key('ArrowLeft')) prevSlide();
    if (e.key('ArrowRight')) nextSlide();
  };

  const features = [
    { title: "Variedade Completa", text: "Aprenda passo a passo como preparar diferentes tipos de Sushi Doce: com arroz, crepe, pão de ló, massa de biscoito e combinações, seguindo receitas claras e detalhadas." },
    { title: "Técnica Perfeita", text: "Domine os fundamentos e as técnicas essenciais para conseguir cachos perfeitos, suaves e visualmente irresistíveis desde as suas primeiras sessões de prática." },
    { title: "Criatividade Sem Limites", text: "Descubra combinações criativas e decorações profissionais para destacar suas sobremesas em eventos, mesas de doces ou nas redes sociais." },
    { title: "Organização Profissional", text: "Organize seu espaço e materiais como um profissional, otimizando tempo e recursos na hora de preparar seu delicioso sushi." },
    { title: "Apresentação Irresistível", text: "Receba dicas práticas de apresentação e embalagem, ideais para vendas individuais, em embalagens ou para serviços de catering." },
    { title: "Gestão e Lucratividade", text: "Aprenda a se diferenciar e a definir preços lucrativos calculando corretamente seus custos e margens de lucro." },
    { title: "Marketing e Vendas", text: "Tenha acesso a estratégias reais de vendas e promoção para oferecer seu sushi doce nas redes sociais ou pessoalmente." },
    { title: "Empreenda em Casa", text: "Transforme sua paixão por confeitaria em uma fonte de renda, abrindo seu próprio negócio de doces em casa." }
  ];

  const bonuses = [
    { number: 1, title: "OS PILARES DA CONFEITARIA PROFISSIONAL", desc: "Aprenda tudo, desde o básico essencial até as técnicas mais utilizadas pelos especialistas. Compreenda a ciência por trás de cada preparo e alcance resultados perfeitos em todos os tipos de sobremesas.\n\nE-books 2 por 1: \"Fundamentos da Confeitaria\" + \"Técnicas de Confeitaria\"", value: "37,90" },
    { number: 2, title: "Receitas de bolos e tortas + equivalências de medidas", desc: "Aprenda a preparar bolos e doces irresistíveis com receitas fáceis de seguir e domine as equivalências de medidas na confeitaria para que suas criações fiquem sempre perfeitas.\n\nE-books 2 por 1: \"Bolos e Doces\" + \"Equivalências de Medidas na Confeitaria\"", value: "42,90" },
    { number: 3, title: "Receitas de cupcakes e muffins + etiquetas de venda", desc: "Prepare sobremesas individuais, como cupcakes e muffins, com resultados perfeitos e descubra como criar rótulos de venda que façam seus produtos se venderem sozinhos.\n\nE-books 2 por 1: \"Sobremesas Individuais: Cupcakes, Muffins\" + \"Como Criar Etiquetas de Venda\"", value: "54,90" },
    { number: 4, title: "MESTRE DA CONFEITARIA SAUDÁVEL", desc: "Descubra receitas de confeitaria saudáveis, sem culpa e deliciosas, e domine as melhores substituições para criar sobremesas irresistíveis que cuidam da saúde dos seus clientes.\n\nE-books 2 por 1: \"Confeitaria Saudável, Sem Culpa e Deliciosa\" + \"Substituições Saudáveis para Sobremesas\"", value: "27,90" },
    { number: 5, title: "SEU CAMINHO PARA UMA CONFEITARIA LUCRATIVA", desc: "Conquiste o mundo da confeitaria lucrativa com estratégias claras, listas de verificação práticas e um roteiro para o sucesso da sua confeitaria.\n\nE-books 3 em 1: \"Como Iniciar um Negócio de Confeitaria\" + \"Checklist para Iniciar seu Negócio de Confeitaria\" + \"Roteiro para uma Confeitaria Lucrativa e de Sucesso\"", value: "54,90" },
    { number: 6, title: "ORGANIZE SUAS REDES SOCIAIS E SUAS PRÓPRIAS RECEITAS", desc: "Organize seu negócio com um planejador de postagens para mídias sociais com sugestões do ChatGPT + um livro de receitas editável que permitirá que você tenha suas receitas em formato digital ou impresso.\n\nE-books 2 por 1: \"Calendário de Planejamento de Mídias Sociais com Sugestões para ChatGPT\" + \"Modelo de Receita 100% Editável\"", value: "27,90" },
    { number: 7, title: "DOCES SAUDÁVEIS", desc: "Versões fit e deliciosas para seu cardápio.", value: "54,90" },
    { number: 8, title: "SUBSTITUIÇÕES SAUDÁVEHEIS", desc: "Como trocar ingredientes sem perder o sabor.", value: "54,90" },
    { number: 9, title: "INICIANDO SEU NEGÓCIO", desc: "Passo a passo para abrir sua confeitaria em casa.", value: "54,90" },
    { number: 10, title: "CHECKLIST DO NEGÓCIO", desc: "Organização total para não esquecer nenhum detalhe.", value: "54,90" },
    { number: 11, title: "CONFEITARIA LUCRATIVA", desc: "Roteiro estratégico para aumentar sua margem.", value: "27,90" },
    { number: 12, title: "PLANEJAMENTO DE POSTAGENS", desc: "Com dicas de ChatGPT para criar conteúdo viral.", value: "27,90" },
    { number: 13, title: "LIVRO DE RECEITAS CANVA", desc: "Modelo 100% editável para criar seu próprio livro.", value: "27,90" }
  ];

  const totalOfferItems = [
    "Principal Sushi Doce como Negócio (VALOR ANTES: R$ 197,00)",
    "Acesso vitalício e atualizações",
    "Cupom de desconto de 90%",
    "Pagamento único, sem mensalidades.",
    "BÔNUS 1: Os Pilares da Confeitaria Profissional (VALOR ANTES: R$ 37,90)",
    "BÔNUS 2: Receitas de bolos e tortas + equivalências de medidas (VALOR ANTES: R$ 42,90)",
    "BÔNUS 3: Receitas de cupcakes e muffins + etiquetas de venda (VALOR ANTES: R$ 54,90)",
    "BÔNUS 4: Mestre da Confeitaria Saudável (VALOR ANTES: R$ 27,90)",
    "BÔNUS 5: Seu Caminho para uma Confeitaria Lucrativa (VALOR ANTES: R$ 54,90)",
    "BÔNUS 6: Organize suas Redes Sociais e Receitas (VALOR ANTES: R$ 27,90)",
    "BÔNUS 7: Doces Saudáveis (VALOR ANTES: R$ 54,90)",
    "BÔNUS 8: Substituições Saudáveis (VALOR ANTES: R$ 54,90)",
    "BÔNUS 9: Iniciar Negócio de Confeitaria (VALOR ANTES: R$ 54,90)",
    "BÔNUS 10: Checklist do Negócio (VALOR ANTES: R$ 54,90)",
    "BÔNUS 11: Roteiro Confeitaria Lucrativa (VALOR ANTES: R$ 27,90)",
    "BÔNUS 12: Planejamento Mídias Sociais + ChatGPT (VALOR ANTES: R$ 27,90)",
    "BÔNUS 13: Modelo Livro Editável Canva (VALOR ANTES: R$ 27,90)",
    "VALOR TOTAL REAL: R$ 746,70"
  ];

  const renderBonusDesc = (text: string) => {
    const parts = text.split('\n\n');
    return parts.map((part, i) => {
      if (part.startsWith('E-books')) {
        return (
          <span key={i} className="block mt-4 font-extrabold text-zinc-900 border-l-2 border-orange-500 pl-3">
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const QualityIcon = ({ type }: { type: string }) => {
    const props = { className: "w-12 h-12 text-orange-500 mx-auto block drop-shadow-sm", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", "aria-hidden": "true" };
    switch (type) {
      case 'seguro':
        return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
      case 'envio':
        return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
      case 'exclusivo':
        return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0v4l-3-1l-3 1v-4m6 0h-6m6 0l1 2h-8l1-2" /></svg>;
      case 'perfeito':
        return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" /></svg>;
      default: return null;
    }
  };

  const HelpIcon = ({ idx }: { idx: number }) => {
    const props = { className: "w-6 h-6 text-orange-600", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", "aria-hidden": "true" };
    switch (idx) {
      case 0: return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
      case 1: return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;
      case 2: return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>;
      case 3: return <svg {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex justify-center font-sans antialiased overflow-x-hidden page-fade-in">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
        body { font-family: 'Montserrat', sans-serif; color: #1a1a1a; scroll-behavior: smooth; }
        .mobile-container { width: 100%; max-width: 500px; background-color: white; box-shadow: 0 0 80px rgba(0,0,0,0.06); position: relative; }
        
        /* Subtler page fade-in */
        .page-fade-in { animation: fadeInPage 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        @keyframes fadeInPage { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        
        /* Subtler reveal effect */
        .reveal { opacity: 0; transform: translateY(15px); transition: all 0.6s cubic-bezier(0.2, 1, 0.3, 1); }
        .reveal.active { opacity: 1; transform: translateY(0); }
        
        .orange-fita-effect { background: linear-gradient(90deg, #ff8c00, #ff4500, #ff8c00); background-size: 200% 100%; animation: moveGradient 3s linear infinite; }
        @keyframes moveGradient { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        .cta-button { 
          background: linear-gradient(135deg, #ff8c00 0%, #ff4500 100%); 
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); 
          cursor: pointer; 
          border: none; 
          font-weight: 900; 
          position: relative; 
          overflow: hidden; 
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .cta-button::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent, rgba(255,255,255,0.2), transparent); transform: rotate(45deg); animation: shine 3s infinite; }
        @keyframes shine { 0% { left: -100%; } 100% { left: 100%; } }
        .cta-button:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 20px 40px rgba(255, 69, 0, 0.35); color: white; }
        .cta-button:active { transform: scale(0.98); }
        .shimmer-text { background: linear-gradient(90deg, #ff6600, #ffb066, #ff6600); background-size: 200% auto; color: transparent; -webkit-background-clip: text; animation: moveGradient 4s linear infinite; }
        
        /* Subtler floating effect */
        .floating { animation: floating 4s ease-in-out infinite; }
        @keyframes floating { 0% { transform: translateY(0px); } 50% { transform: translateY(-8px); } 100% { transform: translateY(0px); } }
        
        .glass-card-dark { background: rgba(20, 20, 20, 0.8); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.05); }
        h1, h2, h3 { font-weight: 900; letter-spacing: -0.04em; }
        p { letter-spacing: -0.01em; line-height: 1.6; }
        .pulse-glow { animation: pulseGlow 2s infinite; }
        @keyframes pulseGlow { 0% { text-shadow: 0 0 0px rgba(255, 69, 0, 0); } 50% { text-shadow: 0 0 20px rgba(255, 69, 0, 0.3); } 100% { text-shadow: 0 0 0px rgba(255, 69, 0, 0); } }
        .bg-pattern { background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px); background-size: 30px 30px; }
        
        /* Focus styles for keyboard users */
        :focus-visible { outline: 3px solid #ff8c00; outline-offset: 4px; border-radius: 8px; }
        .cta-button:focus-visible { outline-color: white; }

        /* Enhanced Badge Neon Border Effect */
        .neon-badge-container {
          position: relative;
          display: inline-block;
          padding: 2px;
          border-radius: 9999px;
          overflow: hidden;
          margin-bottom: 2.5rem;
          background: #f8fafc;
          box-shadow: 0 10px 25px -5px rgba(255, 140, 0, 0.2);
        }
        
        .neon-border-trail {
          position: absolute;
          width: 250%;
          height: 250%;
          top: -75%;
          left: -75%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 280deg,
            #ff4500 320deg,
            #ff8c00 340deg,
            #fff 360deg
          );
          animation: rotateNeon 3s linear infinite;
          z-index: 0;
          filter: blur(2px);
        }

        .neon-badge-content {
          position: relative;
          z-index: 1;
          background: #ffffff;
          color: #ff8c00;
          padding: 0.6rem 2rem;
          border-radius: 9999px;
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          display: block;
          white-space: nowrap;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
        }

        @keyframes rotateNeon {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Image load effect */
        img { opacity: 0; transition: opacity 0.8s ease-in-out; }
        img[src] { opacity: 1; }
      `}</style>

      <div className="mobile-container">
        <header role="banner" className="fixed top-0 w-full max-w-[500px] orange-fita-effect text-white py-4 px-4 text-center font-black shadow-2xl z-[100] flex items-center justify-center">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.15em] leading-none flex items-center gap-3 drop-shadow-md">
            <span className="animate-pulse" aria-hidden="true">🔥</span> Oferta especial com 90% de DESCONTO <span className="animate-pulse" aria-hidden="true">🔥</span>
          </span>
        </header>

        <main role="main" className="pt-24 pb-10">
          {/* HERO */}
          <section aria-labelledby="hero-title" className="px-8 pb-16 text-center reveal active">
            <div className="neon-badge-container">
              <div className="neon-border-trail" aria-hidden="true"></div>
              <div className="neon-badge-content">
                OPORTUNIDADE ÚNICA NOVIDADE 2026
              </div>
            </div>
            
            <h1 id="hero-title" className="text-[#1a130f] text-3xl sm:text-4xl mb-8 leading-[1.1] tracking-tighter">
              Descubra como a <span className="text-orange-600">tendência do sushi doce</span>, pronto em 15 minutos, pode criar uma <span className="text-orange-600 relative inline-block">segunda fonte de renda<span className="absolute bottom-1 left-0 w-full h-2 bg-orange-100 -z-10 rounded-full"></span></span> para você e sua família.
            </h1>
            <p className="text-[#4a3f37] text-[17px] font-semibold leading-snug mb-12 max-w-[360px] mx-auto border-l-[6px] border-orange-500 pl-6 text-left opacity-95">
              Pronto para baixar e ganhar dinheiro com deliciosos rolinhos doces.
            </p>
            <div className="relative rounded-[32px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] mb-8 group border border-zinc-100 floating">
               <img src="https://iili.io/fVIVinS.png" alt="Exemplos de sushi doce deliciosos e bem apresentados" className="w-full h-auto transition duration-700 group-hover:scale-110" loading="lazy" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="flex items-center justify-center gap-3 mt-8 bg-zinc-50/50 py-3 rounded-2xl border border-zinc-100/50 mx-4">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              <span className="text-[10px] font-black uppercase tracking-[0.1em] text-zinc-600">PAGAMENTO 100% SEGURO E ENVIO IMEDIATO</span>
            </div>
          </section>

          {/* FEATURES BLACK */}
          <section aria-labelledby="features-title" className="bg-zinc-950 pt-20 pb-16 px-6 text-white text-center rounded-t-[50px] shadow-[0_-20px_50px_rgba(0,0,0,0.2)]">
            <h2 id="features-title" className="text-xl uppercase italic text-orange-500 mb-2 leading-tight tracking-widest font-black">LIVRO DE RECEITAS 100% PREMIUM</h2>
            <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-[0.3em] mb-14">+ VIDEOAULAS PASSO A PASSO</p>
            <div className="grid grid-cols-1 gap-5 mb-16" role="list">
              {features.map((f, i) => (
                <div key={i} role="listitem" className="flex gap-5 p-6 glass-card-dark rounded-[28px] text-left reveal hover:border-orange-500/30 transition-colors duration-500 group">
                  <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_20px_rgba(255,69,0,0.4)] group-hover:scale-110 transition-transform">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <h3 className="text-white font-black text-[13px] uppercase mb-2 tracking-normal group-hover:text-orange-400 transition-colors">{f.title}</h3>
                    <p className="text-zinc-400 text-[11px] leading-relaxed font-medium opacity-80">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* CAROUSEL */}
            <div 
              className="relative group focus-within:ring-2 focus-within:ring-orange-500 rounded-[40px]" 
              role="region" 
              aria-roledescription="carrossel" 
              aria-label="Galeria de resultados e receitas"
              onKeyDown={handleCarouselKeyDown}
              tabIndex={0}
            >
              <div 
                ref={carouselRef}
                className="relative overflow-hidden rounded-[40px] aspect-square shadow-[0_30px_60px_rgba(0,0,0,0.5)] cursor-grab border border-white/10 bg-zinc-900" 
                onMouseDown={onDragStart} onMouseMove={onDragMove} onMouseUp={onDragEnd} onTouchStart={onDragStart} onTouchMove={onDragMove} onTouchEnd={onDragEnd}
              >
                <div className="flex h-full transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1)" style={{ transform: `translateX(calc(-${currentSlide * 100}% + ${dragOffset}px))` }}>
                  {carouselImages.map((src, idx) => {
                    // Lazy Loading: Load current, next, and previous for smoothness
                    const isNearby = Math.abs(idx - currentSlide) <= 1;
                    return (
                      <div key={idx} className="min-w-full relative bg-zinc-900" role="group" aria-roledescription="slide" aria-label={`${idx + 1} de ${carouselImages.length}`}>
                        {isNearby ? (
                          <img 
                            src={src} 
                            className="w-full h-full object-cover pointer-events-none transition-opacity duration-1000" 
                            alt={`Resultado final do sushi doce modelo ${idx + 1}`} 
                            loading="lazy" 
                          />
                        ) : (
                          <div className="w-full h-full animate-pulse bg-zinc-800/50 flex items-center justify-center">
                            <span className="text-zinc-700 text-[10px] font-black tracking-widest uppercase">Carregando...</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex justify-center gap-3 mt-10" role="tablist">
                {carouselImages.map((_, idx) => (
                  <button 
                    key={idx} 
                    role="tab"
                    aria-selected={currentSlide === idx}
                    aria-label={`Ir para slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)} 
                    className={`h-2 rounded-full transition-all duration-500 ${currentSlide === idx ? 'w-10 bg-orange-600' : 'w-2 bg-zinc-800 hover:bg-zinc-700'}`} 
                  />
                ))}
              </div>
              <p className="sr-only">Use as setas do teclado para navegar entre as imagens.</p>
            </div>
          </section>

          {/* BUSINESS SECTION */}
          <section aria-labelledby="business-title" className="py-24 px-8 text-center bg-white rounded-t-[50px] -mt-12 relative z-10 shadow-[0_-20px_40px_rgba(255,255,255,1)]">
            <h2 id="business-title" className="text-zinc-900 text-3xl sm:text-4xl uppercase mb-10 tracking-tighter leading-[1.1] reveal">
              Comece agora e descubra <br/><span className="shimmer-text">COMO ABRIR SEU PRÓPRIO NEGÓCIO!</span>
            </h2>
            <div className="relative mb-12 group">
              <div className="absolute -inset-2 bg-orange-600/5 blur-3xl rounded-full transition-opacity group-hover:opacity-100 opacity-50"></div>
              <p className="text-zinc-900 text-[26px] font-black italic uppercase mb-3 tracking-tighter relative">Comece a VENCER</p>
              <p className="text-zinc-400 text-[12px] font-extrabold uppercase tracking-[0.25em] mb-12 opacity-80 relative">Ganhe dinheiro com seu próprio negócio</p>
            </div>
            
            <div className="relative group mb-10">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-red-600 rounded-[36px] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <img src="https://iili.io/fVugSZ7.png" alt="Empreendedora de sucesso apresentando seus doces" className="w-full rounded-[35px] shadow-2xl relative transition duration-500 group-hover:scale-[1.01]" loading="lazy" />
            </div>

            <div className="p-10 rounded-[45px] bg-orange-50/50 border-2 border-dashed border-orange-200/60 mb-16 relative overflow-hidden group reveal text-center">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-orange-100 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
              <p className="text-zinc-900 text-[15px] font-black uppercase leading-tight relative">
                Além disso, hoje você recebe <br/> 
                <span className="text-orange-600 block text-2xl my-2 drop-shadow-sm">bônus adicionais exclusivos</span> 
                totalmente <span className="underline decoration-orange-500 decoration-[6px] underline-offset-8">grátis</span>.
              </p>
            </div>

            {/* BONUS CARDS - SHOW ONLY FIRST 6 */}
            <div className="space-y-10 mb-20 px-2" role="list" aria-label="Bônus exclusivos incluídos">
              {bonuses.slice(0, 6).map((b) => (
                <div key={b.number} role="listitem" className="relative group reveal">
                  <div className="absolute -inset-1 bg-gradient-to-br from-orange-100 to-orange-50 rounded-[45px] opacity-0 group-hover:opacity-100 transition duration-500 -z-10 blur-xl"></div>
                  <article className="p-8 rounded-[40px] border-[3px] border-orange-500 bg-white shadow-[0_15px_30px_-5px_rgba(234,88,12,0.1)] text-left relative overflow-hidden transition-all duration-500 group-hover:translate-y-[-8px] group-hover:shadow-[0_25px_50px_-10px_rgba(234,88,12,0.2)]">
                    <div className="absolute -top-1 -right-1">
                      <div className="bg-orange-600 text-white font-black text-[9px] uppercase tracking-[0.2em] px-6 py-2 rounded-bl-[20px] shadow-lg">100% Grátis</div>
                    </div>
                    <div className="flex items-start gap-5 mb-6">
                      <div className="flex-shrink-0 w-14 h-14 bg-orange-50 rounded-[20px] flex items-center justify-center text-orange-600 shadow-inner group-hover:rotate-6 transition-transform">
                        <span className="text-2xl font-black" aria-label={`Bônus número ${b.number}`}>#{b.number}</span>
                      </div>
                      <div className="pt-1">
                        <h4 className="text-zinc-900 font-black text-[15px] uppercase leading-tight mb-2 tracking-tight group-hover:text-orange-600 transition-colors">{b.title}</h4>
                        <div className="h-1 w-12 bg-orange-500 rounded-full" aria-hidden="true"></div>
                      </div>
                    </div>
                    <div className="text-zinc-500 text-[12px] font-medium leading-relaxed mb-8 opacity-80 whitespace-pre-line">
                      {renderBonusDesc(b.desc)}
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-zinc-50">
                      <div className="flex flex-col">
                        <span className="text-[#e11d48] line-through text-[12px] font-black uppercase mb-1 drop-shadow-sm">VALOR R$ {b.value}</span>
                        <span className="text-green-600 font-black text-2xl uppercase tracking-tighter animate-pulse">GRÁTIS!</span>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500 shadow-sm">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            {/* OFFER BOX */}
            <section aria-labelledby="offer-box-title" className="bg-zinc-50 p-12 rounded-[60px] border border-zinc-200/50 shadow-inner reveal relative overflow-hidden group">
               <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-orange-100/50 rounded-full blur-[100px] pointer-events-none" aria-hidden="true"></div>
               <h2 id="offer-box-title" className="text-zinc-900 text-3xl uppercase mb-8 tracking-tighter relative"> QUAL É O <span className="text-orange-600">PREÇO?</span></h2>
               <p className="text-[#e11d48] text-2xl font-black line-through mb-2 uppercase drop-shadow-md">R$ 746,70</p>
               <div className="mb-10 relative">
                  <p className="text-zinc-900 text-[11px] font-black uppercase tracking-[0.3em] mb-3 opacity-60">HOJE APENAS:</p>
                  <p className="text-orange-600 text-[85px] font-black leading-none tracking-tighter drop-shadow-sm pulse-glow">R$ 19,90</p>
                  <div className="mt-8 space-y-4 px-4">
                    <p className="text-zinc-600 text-[13px] font-semibold leading-relaxed opacity-80 italic">Acesso imediato e vitalício por um investimento simbólico.</p>
                    <div className="bg-white/80 p-6 rounded-[35px] border border-zinc-200/50 text-left text-zinc-700 text-[12px] font-medium leading-relaxed shadow-sm">
                      <p className="mb-4">Após a conclusão da sua compra, você receberá automaticamente todas as informações de acesso por e-mail.</p>
                      <p className="mb-4 font-bold text-zinc-900 border-l-4 border-orange-500 pl-4">O pacote completo e todos os bônus somam um valor real de R$ 746,70 e hoje você irá obtê-los com o cupom de 90% de desconto adicional.</p>
                      <p className="mb-4">Ao se cadastrar agora, você garante o acesso integral a todo o material por um preço promocional exclusivo.</p>
                      <p className="font-black text-orange-600 uppercase tracking-tight bg-orange-50 p-3 rounded-xl text-center">Tudo isso por apenas R$ 19,90</p>
                    </div>
                  </div>
               </div>
               <a 
                 href={CHECKOUT_URL} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="cta-button w-full py-8 rounded-[35px] text-white text-xl font-black uppercase tracking-widest shadow-[0_15px_30px_rgba(255,69,0,0.3)] mb-8"
               >
                 QUERO MEU ACESSO AGORA
               </a>
               <div className="flex flex-col items-center gap-6">
                  <div className="flex items-center gap-6 opacity-60 hover:opacity-100 transition-opacity" aria-label="Bandeiras de pagamento aceitas: Visa, Mastercard e Pix">
                     <img src="https://logodownload.org/wp-content/uploads/2014/07/visa-logo-1.png" className="h-4" alt="Visa" loading="lazy" />
                     <img src="https://logodownload.org/wp-content/uploads/2014/07/mastercard-logo.png" className="h-7" alt="Mastercard" loading="lazy" />
                     <img src="https://logodownload.org/wp-content/uploads/2020/02/pix-logo.png" className="h-5" alt="Pix" loading="lazy" />
                  </div>
                  <div className="flex items-center gap-2"><svg className="w-3.5 h-3.5 text-zinc-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg><p className="text-zinc-400 font-black text-[10px] uppercase tracking-[0.2em]">SISTEMA 100% SEGURO E CRIPTOGRAFADO</p></div>
               </div>
            </section>
          </section>

          {/* QUALITY SECTION */}
          <section aria-labelledby="quality-title" className="bg-[#0c0c0c] py-24 px-10 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent" aria-hidden="true"></div>
            <h2 id="quality-title" className="text-3xl sm:text-4xl uppercase tracking-tighter mb-20 leading-none relative font-black">
              POR QUE ESCOLHER E LEVAR PARA CASA <br/> <span className="text-orange-500">NOSSAS SUPER RECEITAS?</span>
            </h2>
            <div className="grid grid-cols-1 gap-16 relative">
              {[
                { icon: "seguro", title: "Pagamento 100% seguro", desc: "Nosso site possui certificado de segurança para compras online; as transações são 100% protegidas." },
                { icon: "envio", title: "ENVIO IMEDIATO", desc: "Acesse sua compra imediatamente. Você receberá um e-mail com seus dados de login. Verifique sua caixa de entrada ou pasta de spam." },
                { icon: "exclusivo", title: "RECEITAS EXCLUSIVAS", desc: "Obtenha receitas para iniciar seu novo negócio com doces modernos e de alta qualidade." },
                { icon: "perfeito", title: "PERFEITO PARA VOCÊ", desc: "Eles foram criados para ajudar você a iniciar um negócio de confeitaria, aumentar sua produtividade e alcançar mais clientes." }
              ].map((item, idx) => (
                <article key={idx} className="reveal group">
                  <div className="mb-6 group-hover:scale-125 group-hover:rotate-3 transition-transform duration-500">
                    <QualityIcon type={item.icon} />
                  </div>
                  <h3 className="text-2xl font-black uppercase mb-4 tracking-tight text-white group-hover:text-orange-500 transition-colors">{item.title}</h3>
                  <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-xs mx-auto opacity-80 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* RISK FREE GUARANTEE */}
          <section aria-labelledby="guarantee-title" className="py-24 px-10 text-center bg-white border-b border-zinc-100 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zinc-100 to-transparent" aria-hidden="true"></div>
            <h2 id="guarantee-title" className="text-zinc-900 text-3xl uppercase mb-20 tracking-tighter leading-none reveal">SUA SATISFAÇÃO <br/> <span className="text-orange-600">GARANTIDA</span></h2>
            <div className="flex flex-col items-center gap-10">
              <div className="relative group reveal">
                <div className="absolute -inset-4 bg-orange-600/10 rounded-full blur-2xl group-hover:bg-orange-600/20 transition duration-700" aria-hidden="true"></div>
                <div className="w-64 h-64 bg-white rounded-full border-[10px] border-orange-500 flex flex-col items-center justify-center text-orange-600 shadow-[0_30px_70px_-15px_rgba(255,69,0,0.2)] relative transition-transform duration-500 group-hover:scale-105">
                  <span className="text-9xl font-black leading-none tracking-tighter">7</span>
                  <span className="text-[12px] font-black uppercase tracking-[0.2em] mt-3">DIAS DE RISCO ZERO</span>
                </div>
              </div>
              <div className="max-w-sm px-6 reveal">
                <blockquote className="text-zinc-700 text-[16px] font-bold leading-relaxed opacity-90 italic">
                  "Temos plena confiança de que nosso produto é 100% satisfatório. Oferecemos uma garantia de 7 dias sem riscos para o seu investimento. O valor real de R$ 746,70 está sendo oferecido por uma fração do preço hoje. Você não tem nada a perder!"
                </blockquote>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq-title" className="py-24 px-8 bg-[#fafafa]">
            <h2 id="faq-title" className="text-zinc-900 text-3xl uppercase text-center mb-16 tracking-tighter leading-none reveal">DÚVIDAS <br/> <span className="text-orange-600">FREQUENTES</span></h2>
            <div className="space-y-5 max-w-md mx-auto">
              {[
                { q: "O pagamento é seguro?", a: "Sim! Utilizamos criptografia de ponta para garantir 100% de segurança nos seus dados através de plataformas líderes de mercado." },
                { q: "Até quando terei acesso?", a: "O acesso é vitalício! Uma vez adquirido, o conteúdo é seu para sempre, incluindo todas as futuras atualizações e novos bônus adicionados." },
                { q: "Como faço para efetuar o pagamento?", a: "Aceitamos diversas formas de pagamento para sua comodidade, incluindo Cartão de Crédito (com parcelamento), Pix (aprovação instantânea) e Boleto Bancário." },
                { q: "Como faço para receber minhas receitas e brindes?", a: "Imediatamente após a confirmação do pagamento, você receberá um e-mail automático com seus dados de acesso exclusivos à nossa área de membros premium." }
              ].map((f, i) => (
                <div key={i} className="bg-white border border-zinc-200 rounded-[35px] overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.02)] transition-all duration-300 hover:border-orange-200 reveal">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)} 
                    aria-expanded={activeFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full p-7 text-left flex justify-between items-center outline-none group"
                  >
                    <span className={`text-[12px] font-black uppercase pr-4 leading-snug tracking-tight transition-colors duration-300 ${activeFaq === i ? 'text-orange-600' : 'text-zinc-800'}`}>{f.q}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${activeFaq === i ? 'bg-orange-600 text-white rotate-180' : 'bg-zinc-50 text-zinc-400'}`} aria-hidden="true"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M19 9l-7 7-7-7"></path></svg></div>
                  </button>
                  <div 
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    className={`transition-all duration-500 ease-in-out ${activeFaq === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
                  >
                    <div className="p-7 pt-0 text-zinc-500 text-[12px] font-medium leading-relaxed border-t border-zinc-50 pt-5">{f.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* RECAPITULATION WITH PARALLAX - SHOW ALL 13 ITEMS */}
          <section ref={recapSectionRef} aria-labelledby="recap-title" className="bg-[#ea580c] py-24 px-8 text-white text-center overflow-hidden relative bg-pattern">
            <div 
              className="absolute inset-0 bg-white/5 opacity-40 pointer-events-none transition-transform duration-300 ease-out"
              style={{ transform: `translateY(${parallaxY * 0.5}px)` }}
              aria-hidden="true"
            ></div>
            <h2 id="recap-title" className="text-4xl uppercase tracking-tighter mb-16 leading-none reveal">TUDO O QUE <br/> <span className="text-orange-200 drop-shadow-sm">VOCÊ RECEBERÁ</span></h2>
            
            <div 
              className="relative mb-20 flex justify-center reveal transition-transform duration-300 ease-out"
              style={{ transform: `translateY(${parallaxY}px)` }}
            >
                <div className="absolute inset-0 bg-white/20 blur-[80px] rounded-full scale-75 animate-pulse" aria-hidden="true"></div>
                <img src="https://iili.io/fX48YQ4.png" alt="Visualização completa do pacote Sushi Doce Premium incluindo todos os bônus" className="w-full h-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.3)] rounded-[40px] relative z-10 floating" loading="lazy" />
            </div>

            <div className="bg-black/20 backdrop-blur-2xl rounded-[50px] p-10 text-left border border-white/15 mb-16 shadow-2xl reveal">
              <h4 className="text-orange-200 font-black text-[13px] uppercase mb-8 tracking-[0.2em] flex items-center gap-3"><span className="w-6 h-[2px] bg-orange-200" aria-hidden="true"></span> Oferta Completa Sushi Doce Premium</h4>
              <p className="text-[10px] font-black uppercase mb-8 opacity-60 tracking-[0.3em] border-b border-white/10 pb-5">LISTA DE CONTEÚDO PREMIUM</p>
              <ul className="space-y-4 text-[11px] font-bold uppercase tracking-tight" role="list">
                {totalOfferItems.map((item, i) => (
                  <li key={i} className="flex gap-4 items-start opacity-90 leading-tight group" role="listitem">
                    <div className="w-4 h-4 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 mt-[-1px] group-hover:bg-white/20 transition-colors">
                      <svg className="w-2.5 h-2.5 text-orange-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-[60px] p-14 text-zinc-900 shadow-2xl reveal border-t-[12px] border-orange-500 relative group">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] font-black px-8 py-3 rounded-full uppercase tracking-widest shadow-xl">PROMOÇÃO POR TEMPO LIMITADO</div>
              <p className="text-[#e11d48] line-through text-2xl font-black mb-2 uppercase drop-shadow-sm opacity-100 mt-4">R$ 746,70</p>
              <p className="text-orange-600 text-[95px] font-black mb-12 leading-none tracking-tighter drop-shadow-sm">R$ 19,90</p>
              <a 
                href={CHECKOUT_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cta-button w-full py-8 rounded-[35px] text-white text-2xl font-black uppercase tracking-widest shadow-2xl mb-8"
              >
                ADQUIRIR AGORA
              </a>
              <p className="text-zinc-900 font-black text-[11px] uppercase tracking-widest leading-tight opacity-80">PAGAMENTO 100% SEGURO E ENVIO IMEDIATO</p>
            </div>
          </section>

          {/* HELP SECTION */}
          <section aria-labelledby="help-title" className="py-28 px-10 bg-white text-center border-b border-zinc-50 relative overflow-hidden">
            <div className="absolute -right-32 top-20 w-64 h-64 bg-orange-50 rounded-full blur-[120px] opacity-60" aria-hidden="true"></div>
            <h2 id="help-title" className="text-zinc-900 text-3xl sm:text-4xl uppercase tracking-tighter mb-20 leading-none reveal">HOJE QUEREMOS <br/> <span className="text-orange-600 relative">TE AJUDAR<span className="absolute bottom-1 left-0 w-full h-3 bg-orange-100/50 -z-10 rounded-full"></span></span></h2>
            <div className="space-y-8 relative">
              {[
                "Hoje queremos te ajudar, por isso estamos oferecendo um super e-book sobre Sushi Doce como Negócio + Bônus, com diversas receitas prontas para preparar e ganhar dinheiro.",
                "Oferecemos diversas receitas em formato PDF e videoaulas didáticas passo a passo do 0 ao avançado, prontas para baixar, imprimir, assistir e usar.",
                "Você pode imprimir em qualquer impressora e os ingredientes são fáceis de encontrar.",
                "Lembre-se que, antes da compra, o acesso será enviado imediatamente para o seu endereço de e-mail."
              ].map((text, i) => (
                <div key={i} className="bg-zinc-50/70 p-7 rounded-[40px] border border-zinc-100 flex items-center gap-7 reveal group hover:bg-white hover:shadow-xl hover:border-orange-100 transition-all duration-500">
                  <div className="bg-orange-50 p-4 rounded-2xl flex-shrink-0 shadow-inner group-hover:rotate-6 transition duration-500">
                    <HelpIcon idx={i} />
                  </div>
                  <p className="text-zinc-700 text-[14px] leading-relaxed font-bold text-left opacity-90">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FOOTER */}
          <footer role="contentinfo" className="bg-[#080808] py-20 px-10 text-center border-t border-white/5 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-[1px] bg-gradient-to-r from-transparent via-orange-600 to-transparent opacity-30" aria-hidden="true"></div>
            <div className="mb-14 opacity-40 hover:opacity-100 transition-opacity duration-500">
              <span className="text-white text-2xl font-black italic tracking-tighter uppercase">SUSHI DOCE PREMIUM</span>
            </div>
            <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4 opacity-60">© 2026 SUSHI DOCE PREMIUM • TODOS OS DIREITOS RESERVADOS</p>
            
            {/* META POLICY DISCLAIMER */}
            <div className="max-w-md mx-auto mb-10 reveal">
               <p className="text-zinc-600 text-[9px] font-bold uppercase leading-relaxed tracking-[0.05em] opacity-50">
                Política da META: AVISO IMPORTANTE: Este site não faz parte do Facebook nem do site da Meta, Inc. Além disso, este site não é endossado pelo Facebook de forma alguma. FACEBOOK é uma marca registrada da META, Inc. Copyright ©
               </p>
            </div>

            <nav className="flex justify-center gap-12 text-zinc-700 text-[10px] font-black uppercase tracking-[0.3em] opacity-40" aria-label="Links úteis de rodapé">
              <a href="#" className="hover:text-orange-500 transition-colors focus-visible:text-orange-500">Termos</a>
              <a href="#" className="hover:text-orange-500 transition-colors focus-visible:text-orange-500">Privacidade</a>
            </nav>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
