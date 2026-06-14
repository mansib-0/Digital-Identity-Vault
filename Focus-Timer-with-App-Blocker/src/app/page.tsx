import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-800 font-sans flex items-center justify-center p-6">
      
      <div className="w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl shadow-indigo-500/5 border border-slate-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Panel - Timer */}
        <div className="flex-1 p-12 flex flex-col items-center justify-center relative bg-gradient-to-br from-indigo-50/50 to-white">
          
          <div className="absolute top-8 left-8 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-slate-200"></div>
            <div className="w-3 h-3 rounded-full bg-slate-200"></div>
            <div className="w-3 h-3 rounded-full bg-slate-200"></div>
          </div>

          <div className="text-center mb-12 relative">
             <h1 className="text-xl font-bold tracking-widest text-indigo-900 uppercase mb-2">Deep Work</h1>
             <p className="text-sm font-medium text-slate-500">Session 3 of 4</p>
          </div>

          {/* Circular Timer UI */}
          <div className="relative w-72 h-72 flex items-center justify-center mb-12">
            <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
               <circle cx="50" cy="50" r="46" stroke="#EEF2FF" strokeWidth="2" fill="none" />
               <circle cx="50" cy="50" r="46" stroke="#6366F1" strokeWidth="4" fill="none" strokeDasharray="289" strokeDashoffset="72" strokeLinecap="round" />
            </svg>
            <div className="text-center">
              <span className="text-7xl font-black tracking-tighter text-slate-900 tabular-nums block">45:00</span>
              <span className="text-indigo-500 font-bold text-sm tracking-widest uppercase mt-2 block">Focusing</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <button className="w-14 h-14 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             </button>
             <button className="w-20 h-20 rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 flex items-center justify-center hover:bg-indigo-700 hover:scale-105 transition-all">
                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
             </button>
             <button className="w-14 h-14 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
             </button>
          </div>
        </div>

        {/* Right Panel - Settings & Blocks */}
        <div className="w-full md:w-[380px] bg-slate-50 p-8 border-l border-slate-100 flex flex-col">
          
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
              Blocked Apps
            </h2>
            
            <div className="space-y-3">
              {[
                { name: "Twitter / X", active: true },
                { name: "Instagram", active: true },
                { name: "YouTube", active: true },
                { name: "Discord", active: false }
              ].map((app, i) => (
                <div key={i} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                  <span className="font-medium text-sm text-slate-700">{app.name}</span>
                  <div className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${app.active ? 'bg-indigo-500' : 'bg-slate-200'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${app.active ? 'translate-x-4' : 'translate-x-0'}`}></div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 py-3 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 font-bold text-sm hover:border-indigo-400 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Add App/Website
            </button>
          </div>

          <div className="mt-auto">
             <div className="bg-indigo-600 text-white p-5 rounded-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
               <h3 className="font-bold mb-1 relative z-10">Daily Goal</h3>
               <div className="flex items-end gap-2 mb-3 relative z-10">
                 <span className="text-3xl font-black tracking-tight">2.5</span>
                 <span className="text-indigo-200 font-medium mb-1">/ 4 hours</span>
               </div>
               <div className="w-full bg-indigo-900/50 rounded-full h-2 relative z-10">
                 <div className="bg-white h-2 rounded-full w-[62%]"></div>
               </div>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
}
