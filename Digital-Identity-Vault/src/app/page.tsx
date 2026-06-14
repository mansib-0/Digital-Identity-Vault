import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-6">
      
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar Profile */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-[2rem] p-1 mb-4 shadow-lg shadow-emerald-500/30">
               <div className="w-full h-full bg-white rounded-[1.75rem] flex items-center justify-center overflow-hidden">
                 <Image src="/next.svg" width={40} height={40} alt="Avatar" className="opacity-50" />
               </div>
            </div>
            <h2 className="text-xl font-black text-slate-900 mb-1">Mansib Saiful</h2>
            <p className="text-sm font-bold text-slate-400 mb-6 flex items-center gap-1 justify-center">
               <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               Identity Verified
            </p>
            
            <div className="w-full grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Trust Score</p>
                <p className="text-2xl font-black text-slate-900">98<span className="text-sm text-slate-400">/100</span></p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Documents</p>
                <p className="text-2xl font-black text-slate-900">4</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-900/20 text-white relative overflow-hidden">
             <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
             <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Secure Sharing</h3>
             <p className="text-sm text-slate-300 font-medium leading-relaxed mb-6">
               Share verified identity claims without revealing your underlying documents using Zero-Knowledge Proofs.
             </p>
             <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-emerald-500/20">
               Generate Proof
             </button>
          </div>
        </div>

        {/* Right Main Content */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="flex justify-between items-end mb-8">
               <div>
                 <h2 className="text-2xl font-black text-slate-900 mb-1">Identity Wallet</h2>
                 <p className="text-sm font-medium text-slate-500">Manage your official credentials securely.</p>
               </div>
               <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-xl text-sm transition-colors flex items-center gap-2">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                 Add Document
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               
               {/* Document Card 1 */}
               <div className="border-2 border-slate-100 rounded-2xl p-6 hover:border-emerald-500 transition-colors cursor-pointer group relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                 <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                   </div>
                   <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Verified</span>
                 </div>
                 <h3 className="text-lg font-bold text-slate-900 mb-1">Passport</h3>
                 <p className="text-sm font-mono text-slate-500 mb-4">PXXXXXX89</p>
                 <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest border-t border-slate-100 pt-4">
                   <span>Exp: 12/2030</span>
                   <button className="text-emerald-600 hover:text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity">View Details</button>
                 </div>
               </div>

               {/* Document Card 2 */}
               <div className="border-2 border-slate-100 rounded-2xl p-6 hover:border-blue-500 transition-colors cursor-pointer group relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                 <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path></svg>
                   </div>
                   <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Verified</span>
                 </div>
                 <h3 className="text-lg font-bold text-slate-900 mb-1">Driver's License</h3>
                 <p className="text-sm font-mono text-slate-500 mb-4">DLXXXXX54</p>
                 <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest border-t border-slate-100 pt-4">
                   <span>Exp: 08/2028</span>
                   <button className="text-blue-600 hover:text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity">View Details</button>
                 </div>
               </div>

            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex-1">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
            <div className="space-y-6">
               <div className="flex gap-4">
                 <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                   <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                 </div>
                 <div>
                   <p className="text-sm font-bold text-slate-900">Identity Proof Shared <span className="text-emerald-500 text-xs ml-2 bg-emerald-50 px-2 py-0.5 rounded">Success</span></p>
                   <p className="text-sm text-slate-500 mt-0.5">Age verification proof shared with Binance Exchange.</p>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Today, 10:42 AM</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
                   <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                 </div>
                 <div>
                   <p className="text-sm font-bold text-slate-900">Document Verified</p>
                   <p className="text-sm text-slate-500 mt-0.5">Driver's License successfully verified by Gov API.</p>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Yesterday, 14:30 PM</p>
                 </div>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
