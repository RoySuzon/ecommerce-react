
// import { ArrowRight, ChevronsLeft, ChevronsRight, Heart, Linkedin, MoreHorizontal, Search, ShoppingBag, Star, Twitter, Upload } from 'lucide-react';
// import SocialIcon from '../components/SocialIcon';

// export default function Home() {
//   return (
//     <div className="bg-[#F0F2F5] min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
//       <main className="w-full max-w-7xl bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-gray-300/40 p-5 sm:p-8 border border-white">

//         {/* Header Section */}
//         {header()}



//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

//           {/* Left Column */}
//           <div className="lg:col-span-2 space-y-8">
//             {/* Hero Section */}
//             <div className="bg-gray-50/80 rounded-2xl p-8 relative overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
//               <div className="absolute -left-8 -top-8 text-gray-100 font-extrabold text-9xl select-none z-0">01</div>
//               <div className="z-10">
//                 <p className="text-sm font-medium text-gray-500 mb-2">Music is Classic</p>
//                 <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">Sequoia Inspiring Musico.</h2>
//                 <div className="mt-6 pl-4 border-l-2 border-lime-300">
//                   <h3 className="font-bold text-gray-700">Clear Sounds</h3>
//                   <p className="text-gray-500 text-sm mt-1">Making your dream music come true stay with Sequios Sounds!</p>
//                 </div>
//                 <button className="mt-8 bg-lime-300 text-gray-900 font-bold py-3 pl-6 pr-4 rounded-lg flex items-center gap-4 hover:bg-lime-400 transition-all transform hover:scale-105">
//                   View All Products
//                   <span className="bg-black text-white rounded-full p-1">
//                     <ArrowRight className="w-5 h-5" />
//                   </span>
//                 </button>
//                 <div className="mt-12 flex items-center gap-4">
//                   <p className="text-sm text-gray-500">Follow us on:</p>
//                   <div className="flex gap-2">
//                     <SocialIcon><Twitter className="w-4 h-4 text-gray-600" /></SocialIcon>
//                     <SocialIcon><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-gray-600" viewBox="0 0 16 16"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z" /></svg></SocialIcon>
//                     <SocialIcon><MoreHorizontal className="w-4 h-4 text-gray-600" /></SocialIcon>
//                     <SocialIcon><Linkedin className="w-4 h-4 text-gray-600" /></SocialIcon>
//                   </div>
//                 </div>
//               </div>

//               {/* Headphone Image and Decor */}
//               <div className="relative h-64 md:h-full flex items-center justify-center">
//                 <div className="absolute w-20 h-20 bg-blue-200/50 rounded-full blur-2xl"></div>
//                 <span className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-900 rounded-full"></span>
//                 <span className="absolute top-1/2 left-4 w-4 h-4 bg-blue-800 rounded-full"></span>
//                 <span className="absolute bottom-1/4 right-8 w-2 h-2 bg-blue-900 rounded-full"></span>
//                 <span className="absolute top-8 right-1/4 w-3 h-3 bg-blue-900 rounded-full"></span>
//                 <img src="https://i.ibb.co/6yJ4V6X/headphones.png" alt="Blue Headphones" className="w-full max-w-xs drop-shadow-2xl z-10" />
//                 <div className="absolute bottom-12 md:bottom-20 flex gap-4 z-20">
//                   <div className="p-2 bg-white/50 backdrop-blur-sm rounded-full cursor-pointer"><ChevronsLeft className="w-5 h-5 text-gray-700" /></div>
//                   <div className="p-2 bg-white/50 backdrop-blur-sm rounded-full cursor-pointer"><ChevronsRight className="w-5 h-5 text-gray-700" /></div>
//                 </div>
//               </div>
//             </div>

//             {/* Bottom Row */}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//               <div className="bg-gray-50/80 rounded-2xl p-5">
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <h4 className="font-bold text-gray-800">More Products</h4>
//                     <p className="text-xs text-gray-500 mt-1">460 plus items.</p>
//                   </div>
//                   <Heart className="w-5 h-5 text-red-500 fill-current" />
//                 </div>
//                 <div className="flex -space-x-4 mt-4 justify-center">
//                   <img className="w-14 h-14 rounded-lg object-cover border-2 border-white shadow-md" src="https://i.ibb.co/3kC0bJm/product-box.png" alt="Product 1" />
//                   <img className="w-14 h-14 rounded-lg object-cover border-2 border-white shadow-md" src="https://i.ibb.co/qN9pTjC/product-headphone.png" alt="Product 2" />
//                   <img className="w-14 h-14 rounded-lg object-cover border-2 border-white shadow-md" src="https://i.ibb.co/Xz9G3zC/product-vr.png" alt="Product 3" />
//                 </div>
//               </div>
//               <div className="bg-blue-900 text-white rounded-2xl p-5 flex flex-col items-center justify-center text-center">
//                 <div className="flex -space-x-3">
//                   <img className="w-10 h-10 rounded-full border-2 border-blue-800" src="https://i.pravatar.cc/40?img=1" alt="User 1" />
//                   <img className="w-10 h-10 rounded-full border-2 border-blue-800" src="https://i.pravatar.cc/40?img=2" alt="User 2" />
//                   <img className="w-10 h-10 rounded-full border-2 border-blue-800" src="https://i.pravatar.cc/40?img=3" alt="User 3" />
//                 </div>
//                 <h4 className="font-bold text-lg mt-3">5m+</h4>
//                 <p className="text-xs text-blue-200">Downloads</p>
//                 <p className="text-xs bg-blue-800 px-2 py-1 rounded-full mt-2">46 reviews</p>
//               </div>
//               <div className="bg-gray-50/80 rounded-2xl p-5 relative">
//                 <div className="absolute top-3 right-3 p-1 text-xs bg-white/50 rounded-full"><Upload className="w-4 h-4 text-gray-700" /></div>
//                 <p className="text-xs bg-red-100 text-red-600 font-semibold px-2 py-1 rounded-full inline-block">Popular</p>
//                 <h4 className="font-bold text-gray-800 mt-2">Listening Has Been Released</h4>
//                 <div className="flex items-center justify-between mt-4">
//                   <img src="https://i.ibb.co/fHj6c0Y/product-earbud.png" className="w-16 h-16 -ml-4" alt="Earbud" />
//                   <div className="flex items-center gap-1 text-sm font-bold text-yellow-500">
//                     <Star className="w-4 h-4 fill-current" /> 4.7
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Column (Sidebar) */}
//           <div className="space-y-6">
//             <div className="bg-gray-50/80 rounded-2xl p-5">
//               <h4 className="font-bold text-gray-800 mb-4">Popular Colors</h4>
//               <div className="flex justify-between">
//                 <div className="w-8 h-8 rounded-full bg-blue-900 cursor-pointer border-2 border-white ring-2 ring-blue-900"></div>
//                 <div className="w-8 h-8 rounded-full bg-orange-400 cursor-pointer hover:scale-110 transition-transform"></div>
//                 <div className="w-8 h-8 rounded-full bg-red-500 cursor-pointer hover:scale-110 transition-transform"></div>
//                 <div className="w-8 h-8 rounded-full bg-green-400 cursor-pointer hover:scale-110 transition-transform"></div>
//                 <div className="w-8 h-8 rounded-full bg-cyan-300 cursor-pointer hover:scale-110 transition-transform"></div>
//               </div>
//             </div>

//             <div className="bg-gray-50/80 rounded-2xl p-5 relative flex items-center justify-between">
//               <div className="absolute top-3 right-3 p-1 text-xs bg-white/50 rounded-full"><Upload className="w-4 h-4 text-gray-700" /></div>
//               <div>
//                 <p className="text-xs text-gray-500">New Gen</p>
//                 <h4 className="font-bold text-gray-800">X-Bud</h4>
//               </div>
//               <img src="https://i.ibb.co/VMy4bCg/x-bud.png" alt="X-Bud Earbuds" className="w-24 drop-shadow-lg" />
//             </div>

//             <div className="bg-gray-200 rounded-2xl p-5 relative overflow-hidden h-80 flex flex-col justify-end">
//               <div className="absolute top-3 right-3 p-1 bg-white/30 backdrop-blur-sm rounded-full cursor-pointer"><Upload className="w-4 h-4 text-gray-800" /></div>
//               <img src="https://i.ibb.co/BGCs1fK/vr-woman.png" alt="Woman wearing VR headset" className="absolute top-0 left-0 w-full h-full object-cover" />
//               <div className="relative z-10 text-white">
//                 <h3 className="font-bold text-lg">Light Grey Surface Headphone</h3>
//                 <p className="text-xs text-gray-200 mt-1">Boosted with bass</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }
// function header() {
//   return <header className="flex items-center justify-between mb-8">
//     <div className="flex items-center gap-10">
//       <h1 className="text-2xl font-bold text-gray-800">ROY</h1>
//       <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-72">
//         <input type="text" placeholder="Search products..." className="bg-transparent focus:outline-none w-full text-sm" />
//         <Search className="text-gray-400 w-5 h-5" />
//       </div>
//     </div>
//     <div className="flex items-center gap-4">
//       <div className="p-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200">
//         <ShoppingBag className="w-5 h-5 text-gray-600" />
//       </div>
//       <div className="p-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200">
//         <Heart className="w-5 h-5 text-gray-600" />
//       </div>
//       <div className="flex items-center gap-3">
//         <img src="https://placehold.co/40x40/FFC107/FFFFFF?text=RA" alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-white" />
//         <span className="hidden sm:inline font-semibold text-gray-700 text-sm">Ryman Alex</span>
//       </div>
//     </div>
//   </header>;
// }

