import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Menu, X, ChevronDown, ArrowRight, Sparkles, Brain, Clock, Zap, Globe } from 'lucide-react';

// ============== TRANSLATIONS ==============
const translations = {
  en: {
    nav: {
      about: 'About',
      technology: 'Technology', 
      products: 'Products',
      global: 'Global',
      contact: 'Contact',
      getStarted: 'Get Started'
    },
    hero: {
      subtitle: 'Human Insight Core',
      title: 'FATE',
      tagline: 'INTELLIGENCE ENGINE',
      slogan: '"Where Data Meets Destiny"',
      sloganSub: 'Transform destiny into data, data into insight',
      cta1: 'Partner With Us',
      cta2: 'Explore'
    },
    about: {
      label: 'About',
      title: 'Human Insight Core',
      subtitle: 'The Science of Human Understanding',
      desc1: 'We predict life\'s pivotal moments',
      desc2: 'based on human tendencies and behavioral patterns',
      highlight: 'Human Predictive AI',
      missionLabel: 'Mission',
      mission: '"At the frontier of human understanding,\na better future begins"'
    },
    engine: {
      label: 'Core Technology',
      title: '3-Way Prediction Engine',
      subtitle: 'From fortune to formula',
      nature: 'NATURE',
      natureSub: 'Essence',
      natureDesc: 'Who You Are',
      behavior: 'BEHAVIOR',
      behaviorSub: 'Action',
      behaviorDesc: 'What You Do',
      time: 'TIME',
      timeSub: 'Timing',
      timeDesc: 'When It Matters',
      result: 'HUMAN FLOW PREDICTION'
    },
    products: {
      label: 'Products',
      title: 'Solutions',
      b2c: {
        tag: 'Consumer',
        name: 'FateMate',
        desc: 'AI-Powered Insight App',
        features: ['Relationship compatibility', 'Daily guidance', 'MBTI × Saju integration']
      },
      b2b: {
        tag: 'Enterprise',
        name: 'FIE API',
        desc: 'Intelligence Platform',
        features: ['Behavioral prediction API', 'Customer segmentation', 'White-label solutions']
      }
    },
    verticals: {
      label: 'Industries',
      title: 'Verticals',
      items: ['Relationship', 'Finance', 'Healthcare', 'Fashion', 'HR & Talent']
    },
    global: {
      label: 'Global',
      title: 'K-Saju Worldwide',
      live: 'Live',
      ready: 'Ready',
      partner: 'Become a Partner →'
    },
    contact: {
      label: 'Contact',
      title: "Let's Connect",
      name: 'Name',
      email: 'Email',
      company: 'Company',
      message: 'Message',
      send: 'Send Message'
    },
    footer: {
      company: 'Human Insight Core',
      copyright: '© 2025 InsightCore Inc.'
    }
  },
  ko: {
    nav: {
      about: '소개',
      technology: '기술',
      products: '제품',
      global: '글로벌',
      contact: '문의',
      getStarted: '시작하기'
    },
    hero: {
      subtitle: 'Human Insight Core',
      title: 'FATE',
      tagline: 'INTELLIGENCE ENGINE',
      slogan: '"Where Data Meets Destiny"',
      sloganSub: '운명을 데이터로, 데이터를 통찰로',
      cta1: '파트너십 문의',
      cta2: '자세히 보기'
    },
    about: {
      label: '소개',
      title: 'Human Insight Core',
      subtitle: '인간 이해의 과학',
      desc1: '인간의 성향과 행동 패턴을 기반으로',
      desc2: '삶의 주요 순간을 예측합니다',
      highlight: 'Human Predictive AI',
      missionLabel: '미션',
      mission: '"인간 이해의 끝에서,\n더 나은 미래가 시작된다"'
    },
    engine: {
      label: '핵심 기술',
      title: '3-Way Prediction Engine',
      subtitle: '운명에서 공식으로',
      nature: 'NATURE',
      natureSub: '본성',
      natureDesc: '당신은 누구인가',
      behavior: 'BEHAVIOR',
      behaviorSub: '행동',
      behaviorDesc: '무엇을 하는가',
      time: 'TIME',
      timeSub: '시간',
      timeDesc: '언제가 중요한가',
      result: 'HUMAN FLOW PREDICTION'
    },
    products: {
      label: '제품',
      title: '솔루션',
      b2c: {
        tag: '소비자용',
        name: 'FateMate',
        desc: 'AI 기반 인사이트 앱',
        features: ['관계 궁합 분석', '데일리 가이드', 'MBTI × 사주 통합']
      },
      b2b: {
        tag: '기업용',
        name: 'FIE API',
        desc: '인텔리전스 플랫폼',
        features: ['행동 예측 API', '고객 세분화', '화이트라벨 솔루션']
      }
    },
    verticals: {
      label: '산업',
      title: '적용 분야',
      items: ['연애/관계', '금융', '헬스케어', '패션', 'HR/인재']
    },
    global: {
      label: '글로벌',
      title: 'K-사주, 세계로',
      live: '운영중',
      ready: '준비완료',
      partner: '파트너 되기 →'
    },
    contact: {
      label: '문의',
      title: '함께 시작해요',
      name: '이름',
      email: '이메일',
      company: '회사명',
      message: '메시지',
      send: '메시지 보내기'
    },
    footer: {
      company: 'Human Insight Core',
      copyright: '© 2025 InsightCore Inc.'
    }
  },
  th: {
    nav: {
      about: 'เกี่ยวกับ',
      technology: 'เทคโนโลยี',
      products: 'ผลิตภัณฑ์',
      global: 'ทั่วโลก',
      contact: 'ติดต่อ',
      getStarted: 'เริ่มต้น'
    },
    hero: {
      subtitle: 'Human Insight Core',
      title: 'FATE',
      tagline: 'INTELLIGENCE ENGINE',
      slogan: '"Where Data Meets Destiny"',
      sloganSub: 'เปลี่ยนโชคชะตาเป็นข้อมูล ข้อมูลเป็นความเข้าใจ',
      cta1: 'เป็นพาร์ทเนอร์',
      cta2: 'สำรวจ'
    },
    about: {
      label: 'เกี่ยวกับ',
      title: 'Human Insight Core',
      subtitle: 'ศาสตร์แห่งการเข้าใจมนุษย์',
      desc1: 'เราทำนายช่วงเวลาสำคัญของชีวิต',
      desc2: 'ด้วยการวิเคราะห์นิสัยและพฤติกรรม',
      highlight: 'Human Predictive AI',
      missionLabel: 'พันธกิจ',
      mission: '"ที่สุดแห่งการเข้าใจมนุษย์\nคืออนาคตที่ดีกว่า"'
    },
    engine: {
      label: 'เทคโนโลยีหลัก',
      title: '3-Way Prediction Engine',
      subtitle: 'จากดวงสู่สูตร',
      nature: 'NATURE',
      natureSub: 'ธาตุแท้',
      natureDesc: 'คุณเป็นใคร',
      behavior: 'BEHAVIOR',
      behaviorSub: 'พฤติกรรม',
      behaviorDesc: 'คุณทำอะไร',
      time: 'TIME',
      timeSub: 'เวลา',
      timeDesc: 'เมื่อไหร่สำคัญ',
      result: 'HUMAN FLOW PREDICTION'
    },
    products: {
      label: 'ผลิตภัณฑ์',
      title: 'โซลูชัน',
      b2c: {
        tag: 'ผู้บริโภค',
        name: 'FateMate',
        desc: 'แอป AI วิเคราะห์ดวง',
        features: ['วิเคราะห์ความเข้ากัน', 'คำแนะนำรายวัน', 'MBTI × ดวงจีน']
      },
      b2b: {
        tag: 'องค์กร',
        name: 'FIE API',
        desc: 'แพลตฟอร์มอัจฉริยะ',
        features: ['API ทำนายพฤติกรรม', 'แบ่งกลุ่มลูกค้า', 'White-label']
      }
    },
    verticals: {
      label: 'อุตสาหกรรม',
      title: 'สาขาที่ใช้งาน',
      items: ['ความสัมพันธ์', 'การเงิน', 'สุขภาพ', 'แฟชั่น', 'HR']
    },
    global: {
      label: 'ทั่วโลก',
      title: 'K-Saju ทั่วโลก',
      live: 'เปิดแล้ว',
      ready: 'พร้อม',
      partner: 'เป็นพาร์ทเนอร์ →'
    },
    contact: {
      label: 'ติดต่อ',
      title: 'มาเชื่อมต่อกัน',
      name: 'ชื่อ',
      email: 'อีเมล',
      company: 'บริษัท',
      message: 'ข้อความ',
      send: 'ส่งข้อความ'
    },
    footer: {
      company: 'Human Insight Core',
      copyright: '© 2025 InsightCore Inc.'
    }
  }
};

// ============== LANGUAGE CONTEXT ==============
const LanguageContext = createContext();

const useLanguage = () => useContext(LanguageContext);

const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// ============== HOOKS ==============
const useInView = (threshold = 0.1) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsInView(true);
    }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, isInView];
};

// ============== LANGUAGE SWITCHER ==============
const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  
  const languages = [
    { code: 'en', flag: '🇺🇸', name: 'EN' },
    { code: 'ko', flag: '🇰🇷', name: 'KR' },
    { code: 'th', flag: '🇹🇭', name: 'TH' }
  ];
  
  const current = languages.find(l => l.code === lang);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-all text-xs"
      >
        <span>{current.flag}</span>
        <span className="text-white/70">{current.name}</span>
        <ChevronDown className={`w-3 h-3 text-white/50 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-black/95 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden z-50">
          {languages.map(l => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setIsOpen(false); }}
              className={`flex items-center gap-2 w-full px-4 py-2.5 text-left text-xs hover:bg-white/5 transition-colors ${lang === l.code ? 'text-violet-400' : 'text-white/70'}`}
            >
              <span>{l.flag}</span>
              <span>{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ============== NAVIGATION ==============
const Navigation = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'about', href: '#about' },
    { key: 'technology', href: '#technology' },
    { key: 'products', href: '#products' },
    { key: 'global', href: '#global' },
    { key: 'contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5' : ''}`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-14">
          <a href="#hero" className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600 to-fuchsia-500 opacity-80" />
              <div className="absolute inset-[2px] rounded-full bg-black flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-violet-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-light tracking-widest text-white">FATE</span>
              <span className="text-[8px] tracking-widest text-white/40 -mt-0.5">INTELLIGENCE</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-5">
            {navItems.map(item => (
              <a key={item.key} href={item.href} className="text-xs text-white/50 hover:text-white transition-colors">
                {t.nav[item.key]}
              </a>
            ))}
            <LanguageSwitcher />
            <a href="#contact" className="px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs">
              {t.nav.getStarted}
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <LanguageSwitcher />
            <button className="text-white/70" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden absolute top-14 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/5">
            <div className="py-3 px-4 space-y-1">
              {navItems.map(item => (
                <a key={item.key} href={item.href} className="block py-2 text-white/60 text-sm" onClick={() => setIsOpen(false)}>
                  {t.nav[item.key]}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// ============== HERO ==============
const HeroSection = () => {
  const { t } = useLanguage();
  
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,50,190,0.3),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_50%,rgba(100,50,200,0.15),transparent)]" />
      
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-600/20 rounded-full blur-[80px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-fuchsia-600/15 rounded-full blur-[60px] animate-pulse" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-14">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600/40 to-fuchsia-500/40 blur-xl animate-pulse" />
          <div className="absolute inset-1 rounded-full border border-white/10" />
          <div className="absolute inset-3 rounded-full border border-white/5" />
          <div className="absolute inset-5 rounded-full bg-gradient-to-br from-violet-600/30 to-fuchsia-600/30" />
        </div>

        <p className="text-violet-400/70 text-xs tracking-[0.3em] uppercase mb-3">{t.hero.subtitle}</p>
        
        <h1 className="text-5xl md:text-7xl font-extralight tracking-widest text-white mb-3">{t.hero.title}</h1>
        
        <p className="text-xs tracking-[0.3em] text-white/25 font-light mb-6">{t.hero.tagline}</p>

        <p className="text-xl md:text-2xl font-light bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent mb-2">
          {t.hero.slogan}
        </p>
        <p className="text-white/40 text-sm mb-10">{t.hero.sloganSub}</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#contact" className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium">
            {t.hero.cta1} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#about" className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-white/10 text-white/70 text-sm">
            {t.hero.cta2}
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="w-4 h-6 rounded-full border border-white/20 flex justify-center pt-1">
          <div className="w-0.5 h-1 rounded-full bg-white/40 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

// ============== ABOUT ==============
const AboutSection = () => {
  const { t } = useLanguage();
  const [ref, isInView] = useInView();
  
  return (
    <section id="about" ref={ref} className="py-20 px-4 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(100,50,180,0.08),transparent_70%)]" />
      <div className="max-w-2xl mx-auto relative">
        <div className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-center text-xs tracking-[0.2em] text-violet-400/60 uppercase mb-3">{t.about.label}</p>
          <h2 className="text-center text-2xl md:text-3xl font-extralight text-white mb-2">{t.about.title}</h2>
          <p className="text-center text-sm text-violet-400/70 mb-8">{t.about.subtitle}</p>

          <p className="text-center text-base text-white/50 leading-relaxed font-light mb-10">
            {t.about.desc1}<br/>
            {t.about.desc2} <span className="text-violet-400">{t.about.highlight}</span>
          </p>

          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 rounded-xl blur-lg" />
            <div className="relative bg-white/[0.02] backdrop-blur border border-white/[0.05] rounded-xl p-6 text-center">
              <p className="text-xs tracking-widest text-fuchsia-400/50 uppercase mb-3">{t.about.missionLabel}</p>
              <p className="text-base font-light text-white/90 leading-relaxed whitespace-pre-line">
                {t.about.mission}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============== 3-WAY ENGINE ==============
const EngineSection = () => {
  const { t } = useLanguage();
  const [ref, isInView] = useInView();
  
  return (
    <section id="technology" ref={ref} className="py-20 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(80,40,160,0.1),transparent_60%)]" />
      
      <div className="max-w-4xl mx-auto relative">
        <div className={`text-center mb-12 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs tracking-[0.2em] text-violet-400/60 uppercase mb-3">{t.engine.label}</p>
          <h2 className="text-2xl md:text-3xl font-extralight text-white mb-3">{t.engine.title}</h2>
          <p className="text-white/30 text-sm font-light">{t.engine.subtitle}</p>
        </div>

        {/* Horizontal 3-Way */}
        <div className={`mb-12 transition-all duration-1000 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            
            {/* Nature */}
            <div className="text-center group">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-rose-500/20 to-pink-500/20 border border-rose-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Brain className="w-5 h-5 text-rose-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-extralight text-white mb-0.5 tracking-wide">{t.engine.nature}</h3>
              <p className="text-rose-400/60 text-xs tracking-wider mb-1">{t.engine.natureSub}</p>
              <p className="text-white/30 text-xs">{t.engine.natureDesc}</p>
            </div>

            <div className="text-white/20 text-xl">×</div>

            {/* Behavior */}
            <div className="text-center group">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Zap className="w-5 h-5 text-violet-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-extralight text-white mb-0.5 tracking-wide">{t.engine.behavior}</h3>
              <p className="text-violet-400/60 text-xs tracking-wider mb-1">{t.engine.behaviorSub}</p>
              <p className="text-white/30 text-xs">{t.engine.behaviorDesc}</p>
            </div>

            <div className="text-white/20 text-xl">×</div>

            {/* Time */}
            <div className="text-center group">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Clock className="w-5 h-5 text-cyan-400" />
              </div>
              <h3 className="text-xl md:text-2xl font-extralight text-white mb-0.5 tracking-wide">{t.engine.time}</h3>
              <p className="text-cyan-400/60 text-xs tracking-wider mb-1">{t.engine.timeSub}</p>
              <p className="text-white/30 text-xs">{t.engine.timeDesc}</p>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className={`text-center transition-all duration-1000 delay-400 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-px bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-white/30">=</span>
            <div className="w-10 h-px bg-gradient-to-l from-transparent to-white/20" />
          </div>
          <div className="inline-block px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600/80 to-fuchsia-600/80 border border-white/10">
            <span className="text-white text-xs font-medium tracking-wider">{t.engine.result}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============== PRODUCTS ==============
const ProductsSection = () => {
  const { t } = useLanguage();
  const [ref, isInView] = useInView();
  
  return (
    <section id="products" ref={ref} className="py-20 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-10 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs tracking-[0.2em] text-violet-400/60 uppercase mb-3">{t.products.label}</p>
          <h2 className="text-2xl md:text-3xl font-extralight text-white">{t.products.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* B2C */}
          <div className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="h-full bg-white/[0.02] border border-white/[0.05] rounded-xl p-6 hover:border-violet-500/20 transition-all">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span className="text-violet-400/70 text-xs tracking-widest uppercase">{t.products.b2c.tag}</span>
              </div>
              <h3 className="text-xl font-light text-white mb-1">{t.products.b2c.name}</h3>
              <p className="text-white/40 mb-4 text-sm">{t.products.b2c.desc}</p>
              <ul className="space-y-1.5">
                {t.products.b2c.features.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/40 text-xs">
                    <div className="w-1 h-1 rounded-full bg-violet-400/50" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* B2B */}
          <div className={`transition-all duration-700 delay-150 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="h-full bg-white/[0.02] border border-white/[0.05] rounded-xl p-6 hover:border-cyan-500/20 transition-all">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="text-cyan-400/70 text-xs tracking-widest uppercase">{t.products.b2b.tag}</span>
              </div>
              <h3 className="text-xl font-light text-white mb-1">{t.products.b2b.name}</h3>
              <p className="text-white/40 mb-4 text-sm">{t.products.b2b.desc}</p>
              <ul className="space-y-1.5">
                {t.products.b2b.features.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-white/40 text-xs">
                    <div className="w-1 h-1 rounded-full bg-cyan-400/50" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============== VERTICALS ==============
const VerticalsSection = () => {
  const { t } = useLanguage();
  const [ref, isInView] = useInView();
  const emojis = ['💕', '📈', '🏥', '👗', '👥'];

  return (
    <section ref={ref} className="py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-8 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs tracking-[0.2em] text-violet-400/60 uppercase mb-3">{t.verticals.label}</p>
          <h2 className="text-2xl font-extralight text-white">{t.verticals.title}</h2>
        </div>

        <div className={`grid grid-cols-5 gap-2 transition-all duration-1000 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {t.verticals.items.map((item, i) => (
            <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all text-center">
              <div className="text-xl mb-1">{emojis[i]}</div>
              <h3 className="text-white font-light text-[10px]">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============== GLOBAL ==============
const GlobalSection = () => {
  const { t } = useLanguage();
  const [ref, isInView] = useInView();
  
  const markets = [
    { flag: '🇰🇷', name: 'Korea', statusKey: 'live' },
    { flag: '🇯🇵', name: 'Japan', statusKey: 'ready' },
    { flag: '🇹🇭', name: 'Thailand', statusKey: 'ready' },
    { flag: '🌏', name: 'Global', statusKey: 'ready' }
  ];

  return (
    <section id="global" ref={ref} className="py-20 px-4 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(80,40,160,0.08),transparent_60%)]" />
      <div className="max-w-3xl mx-auto relative">
        <div className={`text-center mb-10 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs tracking-[0.2em] text-violet-400/60 uppercase mb-3">{t.global.label}</p>
          <h2 className="text-2xl md:text-3xl font-extralight text-white">{t.global.title}</h2>
        </div>

        <div className={`flex flex-wrap justify-center gap-3 mb-6 transition-all duration-1000 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {markets.map(market => (
            <div key={market.name} className="bg-white/[0.02] border border-white/[0.05] rounded-lg px-5 py-3 text-center">
              <div className="text-2xl mb-0.5">{market.flag}</div>
              <p className="text-white font-light text-xs">{market.name}</p>
              <span className={`text-[10px] ${market.statusKey === 'live' ? 'text-emerald-400/70' : 'text-violet-400/70'}`}>
                {t.global[market.statusKey]}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#contact" className="text-violet-400/70 hover:text-violet-400 text-xs transition-colors">
            {t.global.partner}
          </a>
        </div>
      </div>
    </section>
  );
};

// ============== CONTACT ==============
const ContactSection = () => {
  const { t, lang } = useLanguage();
  const [ref, isInView] = useInView();
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[HIC Website] Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:gangnam.moneytree@gmail.com?subject=${subject}&body=${body}`;
  };
  
  return (
    <section id="contact" ref={ref} className="py-20 px-4 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(100,50,180,0.1),transparent_60%)]" />
      <div className="max-w-md mx-auto relative">
        <div className={`text-center mb-8 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-xs tracking-[0.2em] text-violet-400/60 uppercase mb-3">{t.contact.label}</p>
          <h2 className="text-2xl md:text-3xl font-extralight text-white">{t.contact.title}</h2>
        </div>

        <div className={`bg-white/[0.02] border border-white/[0.05] rounded-xl p-5 transition-all duration-1000 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder={t.contact.name} className="w-full px-3 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-white placeholder-white/25 focus:outline-none focus:border-violet-500/30 text-xs" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder={t.contact.email} className="w-full px-3 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-white placeholder-white/25 focus:outline-none focus:border-violet-500/30 text-xs" />
            </div>
            <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder={t.contact.company} className="w-full px-3 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-white placeholder-white/25 focus:outline-none focus:border-violet-500/30 text-xs" />
            <textarea rows={2} name="message" value={formData.message} onChange={handleChange} required placeholder={t.contact.message} className="w-full px-3 py-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-white placeholder-white/25 focus:outline-none focus:border-violet-500/30 text-xs resize-none" />
            
            <button 
              type="submit" 
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-medium hover:opacity-90 transition-opacity"
            >
              {t.contact.send}
            </button>
          </form>
          
          <div className="mt-4 pt-3 border-t border-white/[0.05] text-center">
            <a href="mailto:gangnam.moneytree@gmail.com" className="text-white/40 hover:text-violet-400 text-xs transition-colors">
              gangnam.moneytree@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============== FOOTER ==============
const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="py-8 px-4 border-t border-white/[0.03] bg-black">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-violet-600 to-fuchsia-500 opacity-60" />
          <span className="text-white/50 text-xs">{t.footer.company}</span>
        </div>
        <p className="text-white/20 text-xs">{t.footer.copyright}</p>
      </div>
    </footer>
  );
};

// ============== MAIN APP ==============
export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black text-white antialiased">
        <Navigation />
        <HeroSection />
        <AboutSection />
        <EngineSection />
        <ProductsSection />
        <VerticalsSection />
        <GlobalSection />
        <ContactSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
}
