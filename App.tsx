
import React, { useState, useEffect, useCallback } from 'react';
import { BookOpen, Send, ChevronRight, Download, RefreshCw, CheckCircle, PenTool, Layout, FileText } from 'lucide-react';
import { INTERVIEW_QUESTIONS, InterviewAnswers, EbookContent } from './types';
import { generateEbook } from './geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<number>(0); // 0: Welcome, 1-25: Questions, 26: Generating, 27: Result
  const [answers, setAnswers] = useState<InterviewAnswers>({});
  const [currentInput, setCurrentInput] = useState('');
  const [ebook, setEbook] = useState<EbookContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startInterview = () => setStep(1);

  const handleNext = () => {
    if (!currentInput.trim()) return;
    
    const newAnswers = { ...answers, [step]: currentInput };
    setAnswers(newAnswers);
    setCurrentInput('');
    
    if (step < INTERVIEW_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      processEbook(newAnswers);
    }
  };

  const processEbook = async (finalAnswers: InterviewAnswers) => {
    setLoading(true);
    setStep(26); // Generating state
    setError(null);
    try {
      const result = await generateEbook(finalAnswers);
      setEbook(result);
      setStep(27); // Result state
    } catch (err: any) {
      setError(err.message || "Ocorreu um erro inesperado.");
      setStep(step); // Stay on last question or go back
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleNext();
    }
  };

  const exportPDF = () => {
    window.print();
  };

  // Rendering logic
  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Header - Hidden on Print */}
      <header className="w-full bg-white border-b border-slate-200 py-4 px-6 flex justify-between items-center sticky top-0 z-50 no-print">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <BookOpen className="text-white w-5 h-5" />
          </div>
          <h1 className="font-bold text-slate-800 text-lg">Arquiteto Editorial</h1>
        </div>
        {step > 0 && step <= INTERVIEW_QUESTIONS.length && (
          <div className="text-sm font-medium text-slate-500">
            Questão {step} de {INTERVIEW_QUESTIONS.length}
          </div>
        )}
        {step === 27 && (
          <button 
            onClick={exportPDF}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-200"
          >
            <Download className="w-4 h-4" />
            Exportar PDF
          </button>
        )}
      </header>

      <main className="flex-1 w-full max-w-5xl flex flex-col items-center justify-center p-4 md:p-8">
        {step === 0 && (
          <div className="text-center max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="serif text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Transforme seu Conhecimento em um <span className="text-indigo-600 italic underline decoration-indigo-200">E-book Profissional</span>
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Vou te guiar através de uma entrevista estruturada para extrair toda a sua expertise e transformá-la em um material didático pronto para o mercado.
            </p>
            <button 
              onClick={startInterview}
              className="group bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center gap-3 mx-auto shadow-xl"
            >
              Iniciar Consultoria Editorial
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <FeatureCard icon={<PenTool className="text-indigo-500"/>} title="Escrita Editorial" desc="IA treinada para transformar respostas simples em textos técnicos elegantes." />
              <FeatureCard icon={<Layout className="text-indigo-500"/>} title="Estrutura 30 Páginas" desc="Organização completa em 10 capítulos fundamentais para aprendizado." />
              <FeatureCard icon={<FileText className="text-indigo-500"/>} title="Pronto para Exportar" desc="Gere o conteúdo final revisado e formatado para ser seu novo produto digital." />
            </div>
          </div>
        )}

        {step > 0 && step <= INTERVIEW_QUESTIONS.length && (
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 p-8 md:p-12 animate-in fade-in zoom-in-95 duration-300 no-print">
            <div className="mb-8">
              <div className="w-full bg-slate-100 h-2 rounded-full mb-8">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${(step / INTERVIEW_QUESTIONS.length) * 100}%` }}
                />
              </div>
              <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                Etapa {step}
              </span>
              <h3 className="text-2xl font-bold text-slate-800 leading-tight">
                {INTERVIEW_QUESTIONS[step - 1]}
              </h3>
            </div>
            
            <div className="space-y-6">
              <textarea
                autoFocus
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Sua resposta aqui..."
                className="w-full min-h-[150px] p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-slate-700 resize-none leading-relaxed"
              />
              
              <div className="flex justify-between items-center gap-4">
                <p className="text-xs text-slate-400">
                  Dica: Pressione <b>Enter</b> para enviar.
                </p>
                <button 
                  onClick={handleNext}
                  disabled={!currentInput.trim()}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
                >
                  Próxima
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 26 && (
          <div className="text-center py-20 no-print">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
              <BookOpen className="w-8 h-8 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Construindo sua Obra Prima...</h3>
            <p className="text-slate-500 max-w-xs mx-auto">
              Nossa inteligência editorial está processando suas respostas e estruturando seu e-book de 30 páginas.
            </p>
            <div className="mt-8 space-y-2 text-sm text-slate-400 font-medium">
              <p className="flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Analisando respostas técnicas</p>
              <p className="flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Gerando sugestões de títulos</p>
              <p className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div> Redigindo capítulos detalhados</p>
            </div>
          </div>
        )}

        {step === 27 && ebook && (
          <div className="w-full animate-in fade-in duration-1000">
            {/* suggestions for titles (non-printable UI only) */}
            <div className="mb-12 no-print bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm">
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-600" />
                Sugestões de Títulos Profissionais
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ebook.titles.map((t, i) => (
                  <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium hover:border-indigo-300 transition-colors">
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* THE E-BOOK ITSELF (Print-ready) */}
            <div id="ebook-container" className="bg-white shadow-2xl rounded-none md:rounded-lg overflow-hidden border border-slate-200">
              
              {/* PAGE 1: COVER */}
              <section className="page-break flex flex-col items-center justify-center text-center p-20 min-h-[1000px] bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600"></div>
                <div className="mb-12 opacity-30">
                  <BookOpen className="w-24 h-24 text-indigo-300" />
                </div>
                <h1 className="serif text-6xl font-bold text-slate-900 mb-6 leading-tight uppercase tracking-tighter">
                  {ebook.cover.title}
                </h1>
                <p className="text-2xl text-slate-600 mb-12 font-light tracking-wide italic max-w-2xl">
                  {ebook.cover.subtitle}
                </p>
                
                {/* Image Placeholder */}
                <div className="w-full max-w-md h-64 bg-slate-200 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center text-slate-400 mb-12">
                   <p className="font-medium">Espaço Reservado para {answers[24] === 'sim' ? 'sua Foto Pessoal' : 'Imagem Profissional'}</p>
                   <p className="text-xs mt-2 italic">Estilo Sugerido: {ebook.cover.visualStyle}</p>
                </div>

                <div className="mt-auto">
                  <p className="text-lg font-bold text-slate-900 tracking-widest uppercase mb-1">Escrito por</p>
                  <p className="text-2xl serif text-indigo-700 italic">{ebook.cover.author}</p>
                </div>
              </section>

              {/* PAGE 2: SUMMARY */}
              <section className="page-break p-16 md:p-24 bg-white min-h-[1000px]">
                <h2 className="serif text-4xl font-bold text-slate-900 mb-12 pb-4 border-b-2 border-indigo-600 inline-block">Sumário</h2>
                <div className="space-y-6 mt-12">
                  {ebook.chapters.map((chapter, idx) => (
                    <div key={idx} className="flex items-end gap-2 group cursor-default">
                      <span className="text-indigo-600 font-bold text-lg leading-none">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="text-slate-800 font-medium text-lg border-b border-dotted border-slate-300 flex-1 h-6">
                        {chapter.title}
                      </span>
                      <span className="text-slate-400 text-lg">{(idx + 1) * 3}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* CHAPTERS */}
              {ebook.chapters.map((chapter, idx) => (
                <section key={idx} className="page-break p-12 md:p-24 bg-white min-h-[1000px]">
                  <header className="mb-12">
                    <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm">Capítulo {idx + 1}</span>
                    <h2 className="serif text-4xl md:text-5xl font-bold text-slate-900 mt-2">{chapter.title}</h2>
                    <div className="w-20 h-1 bg-indigo-600 mt-6"></div>
                  </header>

                  <div className="prose prose-slate max-w-none">
                    {chapter.content.split('\n\n').map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-slate-700 text-lg leading-relaxed mb-8 first-letter:text-3xl first-letter:font-bold first-letter:text-indigo-600 first-letter:mr-1">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {chapter.imageSuggestion && (
                    <div className="mt-12 p-6 bg-slate-50 border border-slate-200 rounded-xl">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Sugestão de Imagem</p>
                      <p className="text-sm text-slate-600 italic">
                        {chapter.imageSuggestion}
                      </p>
                    </div>
                  )}

                  {idx === 0 && (
                    <div className="mt-20 border-t border-slate-100 pt-10 text-center">
                      <p className="text-slate-400 text-sm italic">E-book Profissional Gerado por Arquiteto Editorial &copy; 2024</p>
                    </div>
                  )}
                </section>
              ))}

              {/* FINAL MESSAGE */}
              <section className="p-24 bg-slate-900 text-white min-h-[1000px] flex flex-col items-center justify-center text-center">
                 <h2 className="serif text-4xl font-bold mb-8 italic">Mensagem Final</h2>
                 <p className="text-xl leading-relaxed text-slate-300 max-w-2xl mb-12">
                   "{answers[23]}"
                 </p>
                 <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-8">
                   <BookOpen className="w-6 h-6 text-indigo-400" />
                 </div>
                 <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Fim da Obra</p>
                 <div className="mt-20">
                    <p className="text-xs text-slate-600">E-book pronto para exportação.</p>
                 </div>
              </section>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-3">
            <RefreshCw className="w-5 h-5" />
            <p>{error}</p>
            <button onClick={() => processEbook(answers)} className="ml-auto underline font-bold">Tentar novamente</button>
          </div>
        )}
      </main>

      {/* Footer - Hidden on Print */}
      <footer className="w-full py-8 text-center text-slate-400 text-sm no-print">
        <p>Desenvolvido por Arquiteto Editorial Sênior &bull; 2024</p>
      </footer>
    </div>
  );
};

// Sub-components for better organization
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="mb-4">{icon}</div>
    <h4 className="font-bold text-slate-800 mb-2">{title}</h4>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default App;
