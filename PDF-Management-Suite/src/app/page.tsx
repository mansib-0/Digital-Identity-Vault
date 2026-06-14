import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Top Navigation */}
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center shadow-md shadow-red-600/20">
             <span className="text-white font-black text-sm">PDF</span>
           </div>
           <span className="font-bold text-xl tracking-tight text-slate-900">PDF<span className="font-light text-slate-500">Master</span></span>
        </div>
        <div className="flex gap-4">
           <button className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">Tools</button>
           <button className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">Pricing</button>
           <button className="text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 px-4 py-1.5 rounded-lg transition-colors ml-4 shadow-sm">Sign In</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200 py-16 px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6">
            Every tool you need to work with <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">PDFs</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10">
            Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks. 100% secure and free.
          </p>
          
          <div className="bg-white border border-slate-200 p-2 rounded-2xl shadow-xl shadow-slate-200 flex flex-col md:flex-row max-w-2xl mx-auto">
             <div className="flex-1 px-4 py-3 flex items-center gap-3 border-b md:border-b-0 md:border-r border-slate-100">
               <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
               <input type="text" placeholder="Search for a tool (e.g. Merge PDF)" className="w-full outline-none text-slate-700 font-medium placeholder:text-slate-400" />
             </div>
             <button className="bg-red-600 text-white font-bold px-8 py-4 md:py-0 rounded-xl hover:bg-red-700 transition-colors m-1">Find Tool</button>
          </div>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="max-w-6xl mx-auto px-8 py-16">
         <h2 className="text-2xl font-black text-slate-900 mb-8">Popular Tools</h2>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           
           {[
             { name: "Merge PDF", desc: "Combine multiple PDFs into one unified document.", icon: "M", color: "bg-purple-500" },
             { name: "Split PDF", desc: "Separate one page or a whole set for easy conversion.", icon: "S", color: "bg-orange-500" },
             { name: "Compress PDF", desc: "Reduce file size while optimizing for maximal quality.", icon: "C", color: "bg-emerald-500" },
             { name: "PDF to Word", desc: "Convert your PDF to an editable Word document.", icon: "W", color: "bg-blue-600" },
             { name: "PDF to Excel", desc: "Pull data straight from PDFs into Excel spreadsheets.", icon: "E", color: "bg-green-600" },
             { name: "Word to PDF", desc: "Make DOC and DOCX files easy to read by converting.", icon: "P", color: "bg-red-500" },
             { name: "Edit PDF", desc: "Add text, images, shapes or freehand annotations.", icon: "E", color: "bg-indigo-500" },
             { name: "Sign PDF", desc: "Sign a document yourself or send a signature request.", icon: "S", color: "bg-slate-800" },
           ].map((tool, i) => (
             <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 transition-all cursor-pointer group flex flex-col items-center text-center">
                <div className={`w-16 h-16 ${tool.color} rounded-2xl text-white flex items-center justify-center text-2xl font-black mb-4 shadow-lg shadow-${tool.color.split('-')[1]}-500/30 group-hover:-translate-y-1 transition-transform`}>
                  {tool.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">{tool.name}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{tool.desc}</p>
             </div>
           ))}
           
         </div>
      </div>
      
    </div>
  );
}
