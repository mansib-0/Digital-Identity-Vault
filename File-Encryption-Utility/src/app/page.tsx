import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-2xl bg-slate-800 rounded-3xl shadow-2xl border border-slate-700 overflow-hidden relative">
        
        {/* Decorative background blur */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none"></div>

        <div className="p-8 border-b border-slate-700/50 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">Cryptex Utility</h1>
              <p className="text-slate-400 text-sm font-medium">AES-256 Military Grade Encryption</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="bg-slate-700 text-white font-bold text-sm px-4 py-2 rounded-lg hover:bg-slate-600 transition-colors shadow-inner">Encrypt</button>
            <button className="text-slate-400 hover:text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors">Decrypt</button>
          </div>
        </div>

        <div className="p-8 relative z-10">
          
          {/* File Drop Zone */}
          <div className="border-2 border-dashed border-slate-600 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-indigo-500 hover:bg-indigo-500/5 transition-all cursor-pointer mb-8 group">
            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-slate-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-colors mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Drag & Drop files here</h3>
            <p className="text-slate-400 text-sm mb-4">or click to browse from your computer</p>
            <span className="text-xs font-bold text-slate-500 bg-slate-700/50 px-3 py-1 rounded-full border border-slate-600">Max file size: 2GB</span>
          </div>

          {/* Password Input Area */}
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-300">Encryption Password</label>
            <div className="relative">
              <input type="password" placeholder="Enter a strong password" className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono" />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
              </button>
            </div>
            
            {/* Password Strength Indicator */}
            <div className="flex gap-2 h-1.5">
               <div className="flex-1 bg-red-500 rounded-full"></div>
               <div className="flex-1 bg-amber-500 rounded-full"></div>
               <div className="flex-1 bg-emerald-500 rounded-full"></div>
               <div className="flex-1 bg-slate-700 rounded-full"></div>
            </div>
            <p className="text-xs text-slate-400 text-right">Strength: <span className="text-emerald-400 font-bold">Good</span></p>
          </div>

        </div>

        {/* Action Button */}
        <div className="p-8 bg-slate-800/80 border-t border-slate-700/50 mt-4 relative z-10">
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-3">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
             Encrypt Files
          </button>
        </div>
      </div>
    </div>
  );
}
