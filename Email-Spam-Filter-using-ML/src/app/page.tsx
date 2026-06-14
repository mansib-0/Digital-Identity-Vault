import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-6 md:p-12">
      
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-12">
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
               <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
             </div>
             <h1 className="text-2xl font-bold tracking-tight text-white">Spam<span className="font-light text-indigo-400">Guard ML</span></h1>
           </div>
           
           <div className="flex items-center gap-4">
             <div className="bg-slate-800 rounded-full px-4 py-1.5 flex items-center gap-2 border border-slate-700 shadow-inner">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               <span className="text-xs font-bold text-slate-300">Model: v4.2 Active</span>
             </div>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Email Input / Analysis Area */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
               <h2 className="text-lg font-bold text-white mb-4 relative z-10">Email Analyzer</h2>
               
               <div className="space-y-4 relative z-10">
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                   <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors" defaultValue="URGENT: Your account will be suspended in 24 hours" />
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Sender</label>
                   <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors" defaultValue="security@paypal-update-urgent.com" />
                 </div>
                 <div>
                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Body</label>
                   <textarea className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors h-48 resize-none font-mono leading-relaxed" defaultValue={"Dear Customer,\n\nWe have detected unusual activity on your account. To prevent immediate suspension, you must verify your identity immediately by clicking the link below.\n\nhttp://paypal-update-urgent.com/login/secure-auth\n\nFailure to do so will result in permanent account closure.\n\nRegards,\nSecurity Team"}></textarea>
                 </div>
               </div>
               
               <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                 Analyze with ML
               </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="flex flex-col gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl relative overflow-hidden flex-1">
               <h2 className="text-lg font-bold text-white mb-6">Analysis Results</h2>
               
               <div className="flex flex-col items-center justify-center mb-8">
                 <div className="w-32 h-32 rounded-full border-4 border-red-500/20 flex items-center justify-center relative">
                   <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                     <circle cx="50" cy="50" r="46" stroke="#EF4444" strokeWidth="8" fill="none" strokeDasharray="289" strokeDashoffset="28" strokeLinecap="round" />
                   </svg>
                   <div className="text-center">
                     <span className="text-4xl font-black text-red-500">98%</span>
                     <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Spam Prob.</span>
                   </div>
                 </div>
               </div>

               <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6">
                 <div className="flex items-start gap-3">
                   <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                   <div>
                     <h3 className="text-sm font-bold text-red-400 mb-1">High Risk Detected</h3>
                     <p className="text-xs text-red-400/80 leading-relaxed">This email exhibits strong characteristics of a phishing attempt or malicious spam.</p>
                   </div>
                 </div>
               </div>

               <div>
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Key Factors</h3>
                 <div className="space-y-3">
                   {[
                     { label: "Suspicious Sender Domain", value: "+45%", color: "text-red-400" },
                     { label: "Urgency Keywords", value: "+32%", color: "text-red-400" },
                     { label: "Suspicious URL", value: "+18%", color: "text-red-400" },
                     { label: "Known Phishing Pattern", value: "+21%", color: "text-red-400" }
                   ].map((f, i) => (
                     <div key={i} className="flex justify-between items-center text-sm border-b border-slate-700/50 pb-2">
                       <span className="text-slate-300">{f.label}</span>
                       <span className={`font-bold ${f.color}`}>{f.value}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}
