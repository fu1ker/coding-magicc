import { useState, useEffect } from 'react';
import { Play, CheckCircle, BookOpen, Sparkles, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { lessons, Lesson } from './lessons';

declare global {
  interface Window {
    fengari: any;
  }
}

export default function App() {
  const [activeLesson, setActiveLesson] = useState<Lesson>(lessons[0]);
  const [code, setCode] = useState(lessons[0].initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setCode(activeLesson.initialCode);
    setOutput(null);
    setIsSuccess(false);
  }, [activeLesson]);

  const runCode = () => {
    setIsRunning(true);
    setIsSuccess(false);
    
    setTimeout(() => {
      if (!window.fengari) {
        setOutput("Lua engine is loading... please try again!");
        setIsRunning(false);
        return;
      }

      let out = "";
      const origLog = console.log;
      console.log = (...args) => {
        out += args.map(String).join(" ") + "\n";
      };

      try {
        const load = window.fengari.load(code);
        load();
        if (!out) {
          out = "Nothing happened! Did you use print()?";
        }
      } catch (e: any) {
        let msg = String(e);
        if (msg.includes("syntax error") || msg.includes("unexpected symbol")) {
            msg = "Oops! Check your spelling or punctuation. 🕵️‍♂️\n\n(Error: " + msg + ")";
        }
        out = msg;
      } finally {
        console.log = origLog;
      }

      const finalOutput = out.trim();
      setOutput(finalOutput);
      setIsRunning(false);

      if (activeLesson.expectedOutput && finalOutput.includes(activeLesson.expectedOutput)) {
        setIsSuccess(true);
      }
    }, 400); // Slight delay for dramatic effect for kids
  };

  return (
    <div className="min-h-screen bg-[#FFD93D] flex flex-col p-4 md:p-6 font-sans overflow-x-hidden selection:bg-pink-300">
      {/* Header Section */}
      <header className="flex items-center justify-between mb-6 bg-white border-4 border-black rounded-3xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-7xl mx-auto w-full shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#FF6B6B] border-4 border-black rounded-xl flex items-center justify-center text-white text-2xl font-black italic">
            L
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight uppercase">Coding Magic</h1>
        </div>
        <div className="hidden md:flex gap-4">
          <div className="bg-white border-4 border-black rounded-full px-6 py-2 flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-bold uppercase text-sm">Ready to Code</span>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto w-full">
        
        {/* Sidebar: Missions */}
        <aside className="w-full lg:w-1/4 flex flex-col gap-4 shrink-0">
          <div className="flex-1 bg-[#6BCB77] border-4 border-black rounded-3xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col">
            <h2 className="text-lg font-black uppercase mb-4 text-black flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Missions
            </h2>
            <div className="space-y-3">
              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                  className={`w-full text-left border-4 border-black rounded-xl p-3 flex flex-col gap-1 transition-transform ${
                    activeLesson.id === lesson.id
                      ? 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] scale-105 z-10 relative'
                      : 'bg-white/80 hover:bg-white'
                  }`}
                >
                  <span className="font-black text-sm uppercase text-slate-800">{lesson.title}</span>
                </button>
              ))}
            </div>
            
            <div className="mt-auto pt-6 hidden lg:block">
              <div className="bg-white border-4 border-black rounded-3xl p-4 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="text-center">
                  <p className="text-[10px] font-black uppercase text-pink-500">Need Help?</p>
                  <p className="text-xs font-bold text-slate-700">Follow the instructions carefully!</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Editor Section */}
        <section className="flex-1 flex flex-col gap-6 lg:min-w-0">
          {/* Briefing */}
          <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] shrink-0">
            <h3 className="text-2xl font-black text-slate-800 mb-2 uppercase tracking-wide">
              {activeLesson.title}
            </h3>
            <p className="text-lg font-bold text-slate-600 mb-4">{activeLesson.description}</p>
            <div className="bg-[#FFD93D] border-4 border-black text-black font-black px-4 py-3 rounded-xl flex items-start gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-6 h-6 shrink-0 mt-0.5" />
              <p>{activeLesson.instructions}</p>
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 bg-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col min-h-[350px]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b-4 border-black shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-400 border-2 border-black rounded-full"></div>
                <div className="w-4 h-4 bg-yellow-400 border-2 border-black rounded-full"></div>
                <div className="w-4 h-4 bg-green-400 border-2 border-black rounded-full"></div>
                <span className="ml-2 font-mono text-sm font-bold text-slate-500">script.lua</span>
              </div>
              <button
                onClick={runCode}
                disabled={isRunning}
                className="bg-[#4D96FF] hover:bg-[#1a75ff] text-white border-4 border-black rounded-xl px-6 py-2 font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 disabled:opacity-50 active:translate-y-1 active:shadow-none transition-all"
              >
                <Play className="w-5 h-5 fill-current" />
                Run Code
              </button>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 w-full bg-slate-50 border-4 border-slate-200 rounded-xl p-4 font-mono text-xl md:text-2xl resize-none focus:outline-none focus:border-blue-400 font-bold text-slate-800"
              placeholder='print("Hello!")'
            />
          </div>
        </section>

        {/* Output Section */}
        <section className="w-full lg:w-1/3 flex flex-col gap-6 shrink-0">
          
          {/* Feedback/Preview */}
          <div className="flex-1 bg-[#4D96FF] border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center relative p-8 min-h-[250px] shrink-0">
            <div className="absolute top-4 left-4 bg-white border-2 border-black px-2 py-1 rounded-lg text-black font-black text-[10px] uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              Status
            </div>
            
            {isSuccess ? (
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="flex flex-col items-center text-center mt-4"
              >
                <div className="w-24 h-24 bg-white border-4 border-black rounded-full flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h4 className="text-white font-black text-3xl uppercase tracking-widest">Great Job!</h4>
              </motion.div>
            ) : (
               <div className="flex flex-col items-center text-center opacity-90 mt-4">
                <div className="w-24 h-24 bg-white border-4 border-black rounded-full flex flex-col items-center justify-center gap-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10">
                   <div className="flex gap-2">
                     <div className="w-3 h-3 bg-black rounded-full"></div>
                     <div className="w-3 h-3 bg-black rounded-full"></div>
                   </div>
                   <div className="w-8 h-2 bg-red-400 rounded-full mt-2"></div>
                </div>
                <p className="mt-6 text-white font-black text-xl uppercase tracking-widest">Waiting...</p>
               </div>
            )}
          </div>

          {/* Terminal */}
          <div className="h-64 lg:h-auto lg:flex-1 bg-[#FF6B6B] border-4 border-black rounded-3xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col shrink-0">
            <h2 className="text-white font-black uppercase text-sm mb-2 px-1 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Console
            </h2>
            <div className="flex-1 bg-black border-4 border-black rounded-xl p-4 font-mono text-sm md:text-base text-green-400 overflow-y-auto whitespace-pre-wrap">
              {output === null ? (
                <span className="opacity-70 italic text-white/50">&gt; Output will appear here</span>
              ) : isRunning ? (
                <span className="opacity-70 animate-pulse">&gt; Running...</span>
              ) : (
                output.split('\n').map((line, i) => line && <div key={i}>&gt; {line}</div>)
              )}
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer Nav */}
      <footer className="mt-6 max-w-7xl mx-auto w-full flex justify-end shrink-0">
        <div className="bg-black text-white px-4 py-2 rounded-t-xl text-[10px] font-bold uppercase tracking-widest border-x-4 border-t-4 border-black">
          Built for Future Genius V1.0
        </div>
      </footer>
    </div>
  );
}
