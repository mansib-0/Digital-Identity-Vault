import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-300 font-mono flex flex-col">
      {/* Top Navbar */}
      <header className="h-14 border-b border-slate-800 bg-[#0F0F11] flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          </div>
          <span className="font-bold text-white tracking-widest text-sm">SENTINEL NIDS</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs text-emerald-500 font-bold tracking-wider">SYSTEM ACTIVE</span>
          </div>
          <span className="text-xs text-slate-500 border-l border-slate-800 pl-6">NODE: GW-ALPHA-01</span>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        
        {/* Left Column: Stats & Alerts */}
        <div className="lg:col-span-2 flex flex-col gap-6 h-full min-h-0">
          
          {/* Top Metric Cards */}
          <div className="grid grid-cols-3 gap-4 shrink-0">
            <div className="bg-[#141417] border border-slate-800 rounded-lg p-4">
              <p className="text-xs text-slate-500 font-bold mb-1">TRAFFIC IN (1h)</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-white">4.2</span>
                <span className="text-sm text-slate-400 mb-1">TB</span>
              </div>
            </div>
            <div className="bg-[#141417] border border-slate-800 rounded-lg p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/10 blur-xl rounded-full"></div>
              <p className="text-xs text-red-400 font-bold mb-1">THREATS BLOCKED</p>
              <div className="flex items-end gap-2 relative z-10">
                <span className="text-3xl font-bold text-red-500">1,402</span>
              </div>
            </div>
            <div className="bg-[#141417] border border-slate-800 rounded-lg p-4">
              <p className="text-xs text-slate-500 font-bold mb-1">ANOMALY SCORE</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-amber-500">12</span>
                <span className="text-sm text-slate-400 mb-1">/100</span>
              </div>
            </div>
          </div>

          {/* Activity Graph Placeholder */}
          <div className="bg-[#141417] border border-slate-800 rounded-lg p-4 shrink-0 h-48 flex flex-col">
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-xs font-bold text-slate-400 tracking-wider">NETWORK ACTIVITY</h3>
               <div className="flex gap-2">
                 <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">1H</span>
                 <span className="text-[10px] text-slate-500 px-2 py-0.5 hover:text-slate-300 cursor-pointer">24H</span>
               </div>
             </div>
             <div className="flex-1 flex items-end gap-1 w-full pb-2">
               {/* Mock bars */}
               {Array.from({length: 40}).map((_, i) => (
                 <div key={i} className="flex-1 bg-indigo-500/20 hover:bg-indigo-500/40 rounded-t-sm transition-colors" style={{ height: `${Math.max(10, Math.random() * 100)}%` }}></div>
               ))}
             </div>
          </div>

          {/* Threat Log Table */}
          <div className="bg-[#141417] border border-slate-800 rounded-lg flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="p-4 border-b border-slate-800 shrink-0">
              <h3 className="text-xs font-bold text-slate-400 tracking-wider">REAL-TIME THREAT LOG</h3>
            </div>
            <div className="flex-1 overflow-auto p-2">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-500">
                    <th className="p-2 font-normal">TIMESTAMP</th>
                    <th className="p-2 font-normal">SOURCE IP</th>
                    <th className="p-2 font-normal">SIGNATURE</th>
                    <th className="p-2 font-normal">SEVERITY</th>
                    <th className="p-2 font-normal">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { t: "10:42:01", ip: "192.168.1.44", sig: "ET EXPLOIT Possible CVE-2021-44228", sev: "CRITICAL", act: "DROPPED" },
                    { t: "10:41:55", ip: "45.133.1.2", sig: "SSH Brute Force Attempt", sev: "HIGH", act: "BLOCKED" },
                    { t: "10:38:12", ip: "10.0.0.5", sig: "Suspicious DNS Query (DGA)", sev: "MEDIUM", act: "LOGGED" },
                    { t: "10:35:04", ip: "185.15.2.1", sig: "Port Scan Detected", sev: "LOW", act: "LOGGED" }
                  ].map((log, i) => (
                    <tr key={i} className="hover:bg-slate-800/30 border-b border-slate-800/50 cursor-pointer">
                      <td className="p-2 text-slate-400">{log.t}</td>
                      <td className="p-2 font-bold">{log.ip}</td>
                      <td className="p-2 text-indigo-400">{log.sig}</td>
                      <td className="p-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          log.sev === 'CRITICAL' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                          log.sev === 'HIGH' ? 'bg-orange-500/20 text-orange-500 border border-orange-500/30' :
                          log.sev === 'MEDIUM' ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' :
                          'bg-blue-500/20 text-blue-500 border border-blue-500/30'
                        }`}>{log.sev}</span>
                      </td>
                      <td className="p-2 text-slate-400">{log.act}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Terminal View */}
        <div className="bg-[#141417] border border-slate-800 rounded-lg flex flex-col min-h-0 overflow-hidden relative">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center shrink-0 bg-[#0F0F11]">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider">PACKET INSPECTOR</h3>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
          <div className="flex-1 p-4 overflow-auto font-mono text-[11px] leading-relaxed text-emerald-500/80">
            <p>Capturing on interface eth0...</p>
            <p className="text-slate-500">Reading rules from /etc/suricata/rules/...</p>
            <p className="mt-2 text-red-400">[!] Alert: 192.168.1.44 -> 10.0.0.10 [TCP]</p>
            <p>0000  45 00 00 3c 1c 46 40 00 40 06 b1 e6 c0 a8 01 2c</p>
            <p>0010  0a 00 00 0a c8 c0 00 50 29 dc 64 22 00 00 00 00</p>
            <p>0020  a0 02 72 10 3f c4 00 00 02 04 05 b4 04 02 08 0a</p>
            <p>0030  00 2e d8 32 00 00 00 00 01 03 03 07</p>
            <p className="mt-2 text-amber-400">Match: rule sid:2034511 "ET EXPLOIT Possible..."</p>
            <p className="mt-4 text-slate-500">Waiting for packets...</p>
            <div className="mt-2 animate-pulse w-2 h-4 bg-emerald-500 inline-block"></div>
          </div>
        </div>

      </main>
    </div>
  );
}
