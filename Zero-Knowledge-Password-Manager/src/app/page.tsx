import Image from "next/image";

export default function Home() {
  return (
    <div className="h-screen bg-slate-900 text-slate-300 font-sans flex overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-indigo-500/20">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          </div>
          <span className="font-bold text-white text-lg tracking-tight">Vault<span className="text-indigo-400">Zero</span></span>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto">
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg mb-6 transition-colors shadow-md flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            New Item
          </button>
          
          <div className="space-y-1 mb-8">
            <div className="px-3 py-2 bg-slate-800/50 text-indigo-400 rounded-lg font-medium cursor-pointer flex items-center gap-3">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
              All Items
            </div>
            <div className="px-3 py-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 rounded-lg font-medium cursor-pointer flex items-center gap-3 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              Favorites
            </div>
          </div>
          
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-3">Categories</h3>
          <div className="space-y-1">
            {['Logins', 'Secure Notes', 'Credit Cards', 'Identities'].map(cat => (
              <div key={cat} className="px-3 py-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 rounded-lg font-medium cursor-pointer flex items-center justify-between transition-colors">
                <span>{cat}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center font-bold text-slate-300">MS</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-200 truncate">Mansib Saiful</p>
              <p className="text-xs text-slate-500 truncate">Encrypted Vault</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Topbar */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur shrink-0">
          <div className="relative w-96">
            <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            <input type="text" placeholder="Search vault..." className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-slate-200" />
          </div>
          <div className="flex items-center gap-4">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </button>
            <button className="text-sm font-bold text-slate-400 hover:text-white transition-colors">Lock Vault</button>
          </div>
        </header>

        {/* List View */}
        <div className="flex-1 overflow-auto p-8">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-white">All Items</h2>
            <div className="flex gap-2">
              <span className="text-sm font-medium text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">128 Items</span>
            </div>
          </div>
          
          <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-900/50">
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Username</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {[
                  { name: "Google Workspace", user: "mansib@company.com", cat: "Logins", icon: "G" },
                  { name: "GitHub Personal", user: "mansib-0", cat: "Logins", icon: "GH" },
                  { name: "AWS Production", user: "admin", cat: "Logins", icon: "AWS" },
                  { name: "Corporate Amex", user: "**** 1234", cat: "Credit Cards", icon: "CC" },
                  { name: "Database SSH Keys", user: "root", cat: "Secure Notes", icon: "KEY" }
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                          {item.icon}
                        </div>
                        <span className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-400">{item.user}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-2.5 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded border border-slate-700">{item.cat}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-500 hover:text-white px-2 transition-colors opacity-0 group-hover:opacity-100">Copy Password</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
