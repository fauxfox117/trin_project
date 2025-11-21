import "./App.css";
import PrivateChefMockup from "./PrivateChefMockup";

function App() {
  return (
    <>
      <PrivateChefMockup />
    </>
  );
}

export default App;
// const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

// return (
//   <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
//     {/* Navigation */}
//     <nav className="fixed top-0 w-full z-50 bg-neutral-50/80 backdrop-blur-md border-b border-neutral-200">
//       <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
//         <div className="flex items-center space-x-3">
//           <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-rose-600 rounded-full"></div>
//           <div className="text-xs tracking-[0.3em] font-light">TRINITY</div>
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center space-x-12 text-xs tracking-[0.2em] font-light">
//           <a
//             href="#home"
//             className="hover:text-rose-700 transition-colors relative group"
//           >
//             HOME
//             <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-700 group-hover:w-full transition-all"></span>
//           </a>
//           <a
//             href="#about"
//             className="hover:text-rose-700 transition-colors relative group"
//           >
//             PHILOSOPHY
//             <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-700 group-hover:w-full transition-all"></span>
//           </a>
//           <a
//             href="#services"
//             className="hover:text-rose-700 transition-colors relative group"
//           >
//             SERVICES
//             <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-700 group-hover:w-full transition-all"></span>
//           </a>
//           <a
//             href="#contact"
//             className="bg-neutral-900 text-neutral-50 px-6 py-2.5 hover:bg-rose-900 transition-all duration-300 tracking-[0.2em]"
//           >
//             INQUIRE
//           </a>
//         </div>

//         <button
//           className="md:hidden"
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//         >
//           {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
//         </button>
//       </div>

//       {mobileMenuOpen && (
//         <div className="md:hidden bg-neutral-50 border-t border-neutral-200">
//           <div className="px-8 py-6 space-y-5 text-xs tracking-[0.2em]">
//             <a href="#home" className="block">
//               HOME
//             </a>
//             <a href="#about" className="block">
//               PHILOSOPHY
//             </a>
//             <a href="#services" className="block">
//               SERVICES
//             </a>
//             <a href="#contact" className="block">
//               INQUIRE
//             </a>
//           </div>
//         </div>
//       )}
//     </nav>

//     {/* Hero Section */}
//     <section className="relative min-h-screen flex items-center pt-24 px-8 overflow-hidden bg-gradient-to-br from-neutral-50 via-rose-50/30 to-amber-50/20">
//       <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-rose-400/10 to-amber-400/10 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-40 left-20 w-[500px] h-[500px] bg-gradient-to-tr from-amber-400/5 to-rose-400/5 rounded-full blur-3xl"></div>

//       <div className="relative z-10 max-w-7xl mx-auto w-full">
//         <div className="grid md:grid-cols-12 gap-16 items-center">
//           {/* Left side - Text */}
//           <div className="md:col-span-7 space-y-8">
//             <div className="space-y-4">
//               <div className="flex items-center space-x-4">
//                 <div className="h-px w-16 bg-gradient-to-r from-rose-600 to-amber-600"></div>
//                 <span className="text-[10px] tracking-[0.3em] text-neutral-600 font-light">
//                   PRIVATE CHEF ATLANTA
//                 </span>
//               </div>

//               <div className="relative">
//                 <h1 className="text-[120px] leading-[0.85] font-light tracking-tight mb-4">
//                   TRINITY
//                 </h1>
//                 <div className="absolute -top-8 -left-8 text-[200px] font-bold text-rose-900/5 -z-10">
//                   T
//                 </div>
//               </div>

//               <div className="relative inline-block">
//                 <p
//                   className="text-2xl font-light italic tracking-wide text-neutral-700"
//                   style={{ fontFamily: "Georgia, serif" }}
//                 >
//                   Where culinary art meets
//                   <br />
//                   uncompromising taste
//                 </p>
//                 <div className="absolute -bottom-2 left-0 w-24 h-1 bg-gradient-to-r from-amber-600 to-rose-600"></div>
//               </div>
//             </div>

//             <div className="flex items-center space-x-6 pt-8">
//               <button className="group relative bg-neutral-900 text-neutral-50 px-10 py-4 text-xs tracking-[0.25em] overflow-hidden hover:bg-rose-900 transition-all duration-500">
//                 <span className="relative z-10">BOOK EXPERIENCE</span>
//                 <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
//               </button>
//               <a
//                 href="#"
//                 className="text-xs tracking-[0.2em] text-neutral-600 hover:text-rose-700 transition-colors flex items-center group"
//               >
//                 VIEW PORTFOLIO
//                 <span className="ml-2 group-hover:ml-4 transition-all">
//                   →
//                 </span>
//               </a>
//             </div>

//             <div className="grid grid-cols-3 gap-8 pt-12 border-t border-neutral-200">
//               <div>
//                 <div className="text-3xl font-light mb-1">15+</div>
//                 <div className="text-[10px] tracking-[0.2em] text-neutral-600">
//                   YEARS
//                 </div>
//               </div>
//               <div>
//                 <div className="text-3xl font-light mb-1">★★★</div>
//                 <div className="text-[10px] tracking-[0.2em] text-neutral-600">
//                   MICHELIN
//                 </div>
//               </div>
//               <div>
//                 <div className="text-3xl font-light mb-1">500+</div>
//                 <div className="text-[10px] tracking-[0.2em] text-neutral-600">
//                   EVENTS
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right side - Image */}
//           <div className="md:col-span-5 relative">
//             <div className="relative">
//               <div className="aspect-[3/4] bg-gradient-to-br from-neutral-200 via-neutral-100 to-rose-100 relative overflow-hidden shadow-2xl">
//                 <div
//                   className="absolute inset-0 opacity-20 mix-blend-overlay"
//                   style={{
//                     backgroundImage:
//                       "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.02) 2px, rgba(0,0,0,.02) 4px)",
//                   }}
//                 ></div>
//                 <div className="absolute inset-0 flex items-center justify-center text-neutral-400 text-xs italic px-12 text-center">
//                   [Chef Trinity portrait
//                   <br />
//                   Film photography aesthetic]
//                 </div>
//                 <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/20 via-transparent to-transparent"></div>
//               </div>
//               <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gradient-to-br from-amber-400 to-rose-600 -z-10 opacity-80"></div>
//               <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-neutral-900"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Vertical text */}
//       <div className="absolute right-12 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[10px] tracking-[0.3em] text-neutral-400">
//         CURATED EXPERIENCES • ATLANTA
//       </div>
//     </section>

//     {/* Statement Section */}
//     <section className="relative py-40 px-8 bg-neutral-900 text-neutral-50 overflow-hidden">
//       <div
//         className="absolute inset-0 opacity-5"
//         style={{
//           backgroundImage:
//             "repeating-linear-gradient(45deg, transparent, transparent 60px, rgba(255,255,255,.03) 60px, rgba(255,255,255,.03) 120px)",
//         }}
//       ></div>

//       <div className="max-w-5xl mx-auto relative z-10">
//         <div className="text-center space-y-12">
//           <div className="inline-block">
//             <div className="text-[10px] tracking-[0.3em] mb-8 text-amber-500">
//               MANIFESTO
//             </div>
//             <h2 className="text-7xl md:text-8xl font-light leading-[0.9] mb-6">
//               Normal is
//             </h2>
//             <div className="relative inline-block">
//               <h2
//                 className="text-7xl md:text-9xl font-bold italic tracking-tight bg-gradient-to-r from-amber-500 to-rose-500 bg-clip-text text-transparent"
//                 style={{ fontFamily: "Georgia, serif" }}
//               >
//                 OVERRATED
//               </h2>
//               <div className="absolute -bottom-4 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 to-rose-500"></div>
//             </div>
//           </div>

//           <div className="max-w-3xl mx-auto space-y-6 text-lg font-light leading-relaxed text-neutral-300 pt-8">
//             <p
//               className="text-2xl italic"
//               style={{ fontFamily: "Georgia, serif" }}
//             >
//               "I don't believe in ordinary dining. Every plate is a statement,
//               every meal is an experience, every moment is intentional."
//             </p>
//             <p className="text-sm tracking-wide">
//               — Trinity, Chef & Culinary Artist
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
//         <div className="w-px h-20 bg-gradient-to-b from-amber-500 to-transparent"></div>
//       </div>
//     </section>

//     {/* Services Grid */}
//     <section className="py-40 px-8 bg-gradient-to-br from-amber-50 via-neutral-50 to-rose-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid md:grid-cols-2 gap-32 items-center mb-32">
//           <div className="space-y-8">
//             <div>
//               <div className="text-[10px] tracking-[0.3em] mb-4 text-neutral-600">
//                 OFFERINGS
//               </div>
//               <h2 className="text-7xl font-light leading-tight tracking-tight">
//                 Bespoke
//                 <br />
//                 <span className="bg-gradient-to-r from-rose-700 to-amber-700 bg-clip-text text-transparent font-normal">
//                   Experiences
//                 </span>
//               </h2>
//             </div>
//             <div className="h-px w-24 bg-gradient-to-r from-rose-600 to-amber-600"></div>
//             <p className="text-lg font-light leading-relaxed text-neutral-700">
//               No two events are the same. Each menu is crafted from scratch,
//               tailored to your vision, dietary needs, and the energy of your
//               gathering.
//             </p>
//           </div>

//           <div className="relative aspect-square bg-gradient-to-br from-neutral-200 to-rose-100 shadow-xl">
//             <div
//               className="absolute inset-0 opacity-10 mix-blend-multiply"
//               style={{
//                 backgroundImage:
//                   "repeating-radial-gradient(circle at 50% 50%, transparent 0, rgba(0,0,0,.05) 10px, transparent 20px)",
//               }}
//             ></div>
//             <div className="absolute inset-0 flex items-center justify-center text-neutral-400 text-xs">
//               [Signature dish styling]
//             </div>
//           </div>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {[
//             {
//               num: "01",
//               title: "INTIMATE DINNERS",
//               desc: "Multi-course tasting menus for 2-12 guests. Your home becomes a private restaurant.",
//               accent: "from-rose-600 to-rose-700",
//             },
//             {
//               num: "02",
//               title: "EVENT CURATION",
//               desc: "Weddings, corporate events, celebrations. Full-service menu design and execution.",
//               accent: "from-amber-600 to-amber-700",
//             },
//             {
//               num: "03",
//               title: "LIFESTYLE PREP",
//               desc: "Weekly meal preparation for busy professionals who refuse to compromise on quality.",
//               accent: "from-neutral-700 to-neutral-900",
//             },
//           ].map((service, i) => (
//             <div
//               key={i}
//               className="group relative bg-white p-10 hover:shadow-2xl transition-all duration-500 border border-neutral-200"
//             >
//               <div
//                 className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.accent}`}
//               ></div>
//               <div className="space-y-6">
//                 <div className="text-5xl font-light text-neutral-300">
//                   {service.num}
//                 </div>
//                 <h3 className="text-xl tracking-[0.15em] font-light">
//                   {service.title}
//                 </h3>
//                 <p className="text-sm font-light leading-relaxed text-neutral-600">
//                   {service.desc}
//                 </p>
//                 <a
//                   href="#"
//                   className="inline-flex items-center text-[10px] tracking-[0.2em] text-neutral-900 group-hover:text-rose-700 transition-colors"
//                 >
//                   EXPLORE
//                   <span className="ml-2 group-hover:ml-4 transition-all">
//                     →
//                   </span>
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>

//     {/* Portfolio Showcase */}
//     <section className="py-40 px-8 bg-neutral-900 text-neutral-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex items-end justify-between mb-20">
//           <div>
//             <div className="text-[10px] tracking-[0.3em] mb-4 text-amber-500">
//               RECENT WORK
//             </div>
//             <h2
//               className="text-6xl font-light italic"
//               style={{ fontFamily: "Georgia, serif" }}
//             >
//               Portfolio
//             </h2>
//           </div>
//           <a
//             href="#"
//             className="text-xs tracking-[0.2em] border-b border-neutral-50 pb-1 hover:border-amber-500 hover:text-amber-500 transition-colors"
//           >
//             VIEW ALL →
//           </a>
//         </div>

//         <div className="grid md:grid-cols-4 gap-6">
//           {[1, 2, 3, 4].map((i) => (
//             <div key={i} className="group cursor-pointer space-y-4">
//               <div className="aspect-[3/4] bg-gradient-to-br from-neutral-800 to-neutral-700 relative overflow-hidden">
//                 <div
//                   className="absolute inset-0 opacity-20 mix-blend-overlay"
//                   style={{
//                     backgroundImage:
//                       "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,.02) 1px, rgba(255,255,255,.02) 2px)",
//                   }}
//                 ></div>
//                 <div className="absolute inset-0 flex items-center justify-center text-neutral-600 text-[10px]">
//                   [Event {i}]
//                 </div>
//                 <div className="absolute inset-0 bg-gradient-to-br from-amber-600/0 to-rose-600/0 group-hover:from-amber-600/20 group-hover:to-rose-600/20 transition-all duration-500"></div>
//               </div>
//               <div className="text-[10px] tracking-[0.25em] text-neutral-400 group-hover:text-amber-500 transition-colors">
//                 PROJECT {i} • 2024
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>

//     {/* About Section */}
//     <section className="py-40 px-8 bg-gradient-to-br from-rose-50 via-neutral-50 to-amber-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid md:grid-cols-12 gap-20 items-start">
//           <div className="md:col-span-5 sticky top-32">
//             <div className="space-y-8">
//               <div>
//                 <div className="text-[10px] tracking-[0.3em] mb-4 text-neutral-600">
//                   THE ARTIST
//                 </div>
//                 <h2 className="text-7xl font-light leading-tight mb-8">
//                   Meet
//                   <br />
//                   <span
//                     className="italic bg-gradient-to-r from-rose-700 to-amber-700 bg-clip-text text-transparent"
//                     style={{ fontFamily: "Georgia, serif" }}
//                   >
//                     Trinity
//                   </span>
//                 </h2>
//               </div>

//               <div className="relative aspect-[4/5] bg-gradient-to-br from-neutral-200 to-rose-100 shadow-xl">
//                 <div
//                   className="absolute inset-0 opacity-10"
//                   style={{
//                     backgroundImage:
//                       "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.02) 2px, rgba(0,0,0,.02) 4px)",
//                   }}
//                 ></div>
//                 <div className="absolute inset-0 flex items-center justify-center text-neutral-400 text-xs px-8 text-center">
//                   [Trinity portrait
//                   <br />
//                   B&W film aesthetic]
//                 </div>
//                 <div className="absolute -bottom-8 -right-8 w-full h-full border-2 border-neutral-900 -z-10"></div>
//               </div>
//             </div>
//           </div>

//           <div className="md:col-span-7 space-y-12 text-lg font-light leading-relaxed text-neutral-700">
//             <p className="text-2xl font-light leading-relaxed">
//               15 years. Three Michelin stars. Kitchens across Paris, London,
//               and New York. But the real work? It started when I walked away
//               from all of that.
//             </p>

//             <p>
//               I didn't want to cook for accolades anymore. I wanted to cook
//               for people—real moments, real connections, real emotions around
//               a table.
//             </p>

//             <p>
//               Every dish I create is personal. I don't believe in trends or
//               shortcuts. Just honest ingredients, bold flavors, and the kind
//               of care that makes people remember a meal years later.
//             </p>

//             <div className="pt-8 border-t border-neutral-300 space-y-4">
//               <div className="text-sm tracking-wide text-neutral-600">
//                 <span className="font-normal text-neutral-900">
//                   Featured:
//                 </span>{" "}
//                 Better Homes & Gardens, MKR, Kitchen Nightmares, Australian
//                 Pork
//               </div>
//               <div className="text-sm tracking-wide text-neutral-600">
//                 <span className="font-normal text-neutral-900">Trained:</span>{" "}
//                 Le Bernardin NYC, The Ledbury London, L'Arpège Paris
//               </div>
//             </div>

//             <a
//               href="#"
//               className="inline-flex items-center text-xs tracking-[0.2em] text-neutral-900 hover:text-rose-700 transition-colors pt-4"
//             >
//               READ FULL STORY
//               <span className="ml-2">→</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Contact CTA */}
//     <section className="relative py-40 px-8 bg-neutral-900 text-neutral-50 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 to-amber-900/20"></div>
//       <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-gradient-to-br from-amber-600/10 to-rose-600/10 rounded-full blur-3xl"></div>

//       <div className="max-w-4xl mx-auto text-center relative z-10">
//         <div className="space-y-12">
//           <div>
//             <div className="text-[10px] tracking-[0.3em] mb-8 text-amber-500">
//               LET'S CONNECT
//             </div>
//             <h2 className="text-7xl md:text-8xl font-light leading-tight mb-6">
//               Ready to create
//               <span
//                 className="block italic bg-gradient-to-r from-amber-500 to-rose-500 bg-clip-text text-transparent mt-4"
//                 style={{ fontFamily: "Georgia, serif" }}
//               >
//                 something extraordinary?
//               </span>
//             </h2>
//           </div>

//           <p className="text-xl font-light text-neutral-300 max-w-2xl mx-auto leading-relaxed">
//             Book a complimentary consultation. We'll discuss your vision,
//             dietary preferences, and create a custom experience that exceeds
//             expectations.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
//             <button className="group relative bg-gradient-to-r from-amber-600 to-rose-600 text-neutral-50 px-12 py-5 text-xs tracking-[0.25em] overflow-hidden hover:shadow-2xl transition-all duration-500">
//               <span className="relative z-10 flex items-center">
//                 <Mail size={16} className="mr-3" />
//                 BOOK CONSULTATION
//               </span>
//               <div className="absolute inset-0 bg-neutral-50 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
//               <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-neutral-900">
//                 <Mail size={16} className="mr-3" />
//                 BOOK CONSULTATION
//               </span>
//             </button>

//             <a
//               href="#"
//               className="text-xs tracking-[0.2em] text-neutral-400 hover:text-amber-500 transition-colors flex items-center"
//             >
//               <Instagram size={16} className="mr-2" />
//               @CHEFTRINITY
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Footer */}
//     <footer className="bg-neutral-50 border-t border-neutral-200 py-16 px-8">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col space-y-8">
//           {/* Animated text ticker */}
//           <div className="overflow-hidden border-y border-neutral-200 py-6">
//             <div className="text-[10px] tracking-[0.3em] text-neutral-400 whitespace-nowrap">
//               CHEF TRINITY • ATLANTA • PRIVATE CHEF • BESPOKE EXPERIENCES •
//               CHEF TRINITY • ATLANTA • PRIVATE CHEF • BESPOKE EXPERIENCES •
//               CHEF TRINITY • ATLANTA •
//             </div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-12">
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3 mb-6">
//                 <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-rose-600 rounded-full"></div>
//                 <div className="text-sm tracking-[0.25em]">TRINITY</div>
//               </div>
//               <p className="text-xs font-light text-neutral-600 leading-relaxed">
//                 Michelin-trained private chef specializing in bespoke culinary
//                 experiences across Atlanta.
//               </p>
//             </div>

//             <div>
//               <div className="text-[10px] tracking-[0.3em] mb-4 text-neutral-400">
//                 NAVIGATION
//               </div>
//               <div className="space-y-3 text-sm font-light">
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Home
//                 </a>
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Philosophy
//                 </a>
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Services
//                 </a>
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Portfolio
//                 </a>
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Contact
//                 </a>
//               </div>
//             </div>

//             <div>
//               <div className="text-[10px] tracking-[0.3em] mb-4 text-neutral-400">
//                 CONNECT
//               </div>
//               <div className="space-y-3 text-sm font-light">
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Instagram
//                 </a>
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   Email
//                 </a>
//                 <a
//                   href="#"
//                   className="block hover:text-rose-700 transition-colors"
//                 >
//                   LinkedIn
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500">
//             <div>© 2024 Chef Trinity. All rights reserved.</div>
//             <div className="flex space-x-6 mt-4 md:mt-0">
//               <a href="#" className="hover:text-rose-700 transition-colors">
//                 Privacy
//               </a>
//               <a href="#" className="hover:text-rose-700 transition-colors">
//                 Terms
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   </div>
// );
