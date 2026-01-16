
import React, { useState, useMemo } from 'react';
import { UserStats } from '../types';

interface PremiumCourse {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  isNew?: boolean;
}

const PREMIUM_DATA: PremiumCourse[] = [
  { id: 1, title: "Medicina de Emergência", category: "Cursos Completos", description: "Protocolos atualizados de ACLS e PALS.", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" },
  { id: 2, title: "Revisão Intensiva Módulo 7", category: "Revisão", description: "O essencial para a prova de Concepção.", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" },
  { id: 3, title: "Anatomia Aplicada", category: "Cursos Completos", description: "Correlações clínicas essenciais.", image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=600", isNew: true },
  { id: 4, title: "Apostila Pediatria ASE 8", category: "Apostilas Digital", description: "Resumos em alta definição para iPad.", image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600" },
  { id: 5, title: "Manejo PBL: Casos Clínicos", category: "Masterclass", description: "A lógica por trás dos fechamentos.", image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600" },
  { id: 6, title: "Eletrocardiograma do Zero", category: "Cursos Completos", description: "Interpretação rápida para o plantão.", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600" },
  { id: 7, title: "Antibioticoterapia Guia 2024", category: "Apostilas Digital", description: "Guia de bolso para prescrição.", image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=600" },
  { id: 8, title: "Ginecologia Endócrina", category: "Masterclass", description: "Eixos hormonais e patologias.", image: "https://images.unsplash.com/photo-1581594632702-52c1138395c5?auto=format&fit=crop&q=80&w=600" }
];

interface PremiumViewProps {
  userStats: UserStats;
}

const PremiumView: React.FC<PremiumViewProps> = ({ userStats }) => {
  const [search, setSearch] = useState('');

  const filteredCourses = useMemo(() => {
    return PREMIUM_DATA.filter(c => 
      c.title.toLowerCase().includes(search.toLowerCase()) || 
      c.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const categories = Array.from(new Set(PREMIUM_DATA.map(c => c.category)));

  if (!userStats.isPremium) {
    return (
      <div className="max-w-[1200px] mx-auto pt-6 md:pt-10 pb-32 px-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/30 px-3 md:px-4 py-1.5 rounded-full mb-6 md:mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
            <span className="text-blue-500 text-[8px] md:text-[10px] font-black uppercase tracking-widest">Upgrade Disponível</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight md:leading-none px-4">
            Estude sem limites com o <span className="text-blue-600">Nexus Premium</span>
          </h1>
          <p className="text-neutral-400 text-lg md:text-2xl font-light max-w-3xl mx-auto leading-relaxed px-4">
            A ferramenta definitiva para quem leva a medicina a sério. Vá além das questões e domine o método PBL.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20 px-4">
          {[
            { title: "Questões Ilimitadas", desc: "Esqueça o limite diário. Pratique até a exaustão com nossa base completa.", icon: "∞" },
            { title: "Streaming Educacional", desc: "Acesso a cursos de revisão e masterclasses focadas em raciocínio clínico.", icon: "▶" },
            { title: "Materiais Exclusivos", desc: "Download de apostilas estruturadas para todos os módulos PBL.", icon: "📄" }
          ].map((feat, i) => (
            <div key={i} className="bg-neutral-900/30 border border-neutral-800 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] hover:border-blue-600/30 transition-all group shadow-xl">
              <div className="text-3xl md:text-4xl text-blue-600 mb-6 font-bold opacity-50 group-hover:opacity-100 transition-opacity">{feat.icon}</div>
              <h3 className="text-lg md:text-xl font-black text-white mb-3 md:mb-4 tracking-tight">{feat.title}</h3>
              <p className="text-neutral-500 text-xs md:text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-0.5 md:p-1.5 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl shadow-blue-600/20 mx-4">
          <div className="bg-[#0a0a0a] rounded-[2.3rem] md:rounded-[3.3rem] p-8 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12">
            <div className="w-full lg:max-w-xl text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight">Pronto para o próximo nível?</h2>
              <ul className="space-y-4 mb-8 md:mb-10 inline-block text-left">
                {["Acesso instantâneo a todos os ciclos", "Suporte prioritário via WhatsApp", "Ranking VIP de desempenho"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-300 text-sm md:text-base font-medium">
                    <div className="w-5 h-5 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-500 shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full lg:w-auto bg-blue-600 hover:bg-blue-500 text-white font-black py-4 md:py-5 px-10 md:px-12 rounded-2xl transition-all shadow-xl shadow-blue-600/30 text-base md:text-lg uppercase tracking-widest active:scale-95">
                Assinar Agora
              </button>
            </div>
            <div className="hidden lg:flex w-64 h-64 md:w-80 md:h-80 bg-blue-600/5 rounded-full border border-blue-600/10 items-center justify-center relative">
               <div className="absolute inset-0 blur-[100px] bg-blue-600/20 rounded-full"></div>
               <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 pb-12">
      <section className="relative w-full h-[400px] md:h-[600px] mb-10 md:mb-12 overflow-hidden rounded-[1.5rem] md:rounded-[3rem] group mx-0 md:mx-0">
        <img 
          src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=2000" 
          alt="Destaque" 
          className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[3s]" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
        
        <div className="absolute left-6 md:left-16 bottom-10 md:bottom-20 max-w-2xl z-10 px-4 md:px-0">
          <span className="bg-red-600 text-white text-[8px] md:text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest mb-4 inline-block">Em Destaque</span>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-4 md:mb-6 tracking-tighter italic leading-none">Residência 2024</h1>
          <p className="text-neutral-300 text-sm md:text-xl font-light mb-6 md:mb-8 leading-relaxed line-clamp-2 md:line-clamp-none">
            Prepare-se para as provas mais concorridas do país com um roteiro estruturado baseado em evidências.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="w-full sm:w-auto bg-white text-black font-black py-3 md:py-4 px-8 md:px-10 rounded-xl hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-3 text-xs md:text-base">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Assistir
            </button>
            <button className="w-full sm:w-auto bg-neutral-800/50 backdrop-blur-md text-white font-black py-3 md:py-4 px-8 md:px-10 rounded-xl hover:bg-neutral-700 transition-all border border-white/10 text-xs md:text-base">
              Detalhes
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8 mb-10 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tighter">Explorar Catálogo</h2>
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Pesquisar Premium..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl md:rounded-2xl py-3 md:py-4 px-10 md:px-12 text-xs md:text-sm text-white focus:border-blue-600 outline-none transition-all placeholder:text-neutral-700 shadow-2xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <svg className="absolute left-3.5 md:left-4 top-1/2 -translate-y-1/2 text-neutral-600" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
        </div>

        <div className="space-y-12 md:space-y-16">
          {search ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6 gap-6">
              {filteredCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            categories.map(cat => (
              <section key={cat} className="animate-in fade-in duration-1000">
                <h3 className="text-[10px] md:text-xs font-black text-neutral-600 uppercase tracking-[0.3em] mb-4 md:mb-6 flex items-center gap-4">
                  {cat} <div className="h-px flex-grow bg-neutral-900"></div>
                </h3>
                <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 md:pb-8 no-scrollbar scroll-smooth">
                  {PREMIUM_DATA.filter(c => c.category === cat).map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const CourseCard: React.FC<{ course: PremiumCourse }> = ({ course }) => (
  <div className="min-w-[240px] max-w-[240px] md:min-w-[340px] md:max-w-[340px] group cursor-pointer shrink-0">
    <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden mb-3 md:mb-4 border border-neutral-800 group-hover:border-blue-500 transition-all duration-300">
      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      {course.isNew && (
        <span className="absolute top-2 left-2 md:top-3 md:left-3 bg-blue-600 text-white text-[7px] md:text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-tighter shadow-lg">Novo</span>
      )}
      <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <button className="w-full bg-white text-black font-black py-2 rounded-lg text-[9px] md:text-xs uppercase tracking-widest shadow-xl">Ver Agora</button>
      </div>
    </div>
    <h4 className="text-white font-bold text-sm md:text-lg mb-1 leading-tight group-hover:text-blue-500 transition-colors line-clamp-1">{course.title}</h4>
    <p className="text-neutral-500 text-[10px] md:text-xs font-medium line-clamp-1">{course.description}</p>
  </div>
);

export default PremiumView;
