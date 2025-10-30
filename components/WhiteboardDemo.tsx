
import React from 'react';

const ToolIcon: React.FC<{ children: React.ReactNode; active?: boolean }> = ({ children, active }) => (
  <div className={`w-10 h-10 rounded-md flex items-center justify-center transition-colors ${active ? 'bg-red-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-500'}`}>
    {children}
  </div>
);

const StickyNote: React.FC<{ text: string; color: string; rotation: string; position: string }> = ({ text, color, rotation, position }) => (
  <div className={`absolute w-32 h-32 p-3 shadow-lg rounded-md flex items-center justify-center text-sm font-medium text-slate-800 transition-transform hover:scale-110 hover:z-10 ${color} ${rotation} ${position}`}>
    {text}
  </div>
);

const WhiteboardDemo: React.FC = () => {
  return (
    <div className="relative aspect-video bg-slate-100 rounded-2xl shadow-2xl p-4 border border-slate-200 overflow-hidden" style={{
      backgroundImage: 'radial-gradient(circle at 1px 1px, #d1d5db 1px, transparent 0)',
      backgroundSize: '20px 20px',
    }}>
      {/* Toolbar */}
      <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-sm rounded-lg shadow-md p-2 flex flex-col space-y-2 z-20">
        <ToolIcon active>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>
        </ToolIcon>
        <ToolIcon>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </ToolIcon>
         <ToolIcon>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
        </ToolIcon>
      </div>

      {/* Sticky Notes */}
      <StickyNote text="Q4 Roadmap" color="bg-amber-200" rotation="-rotate-3" position="top-8 right-12" />
      <StickyNote text="User Personas" color="bg-sky-200" rotation="rotate-2" position="top-1/3 left-10" />
      <StickyNote text="Launch Strategy" color="bg-emerald-200" rotation="rotate-1" position="bottom-6 right-1/4" />
      
      {/* Drawing line */}
      <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
        <path d="M 120 150 Q 200 100 280 180" stroke="#dc2626" fill="none" strokeWidth="3" strokeDasharray="5,5" strokeLinecap="round" className="opacity-70" />
      </svg>
      
      {/* Avatars */}
      <div className="absolute bottom-4 right-4 flex -space-x-3">
        <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://picsum.photos/id/1011/100/100" alt="User 1" />
        <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://picsum.photos/id/1027/100/100" alt="User 2" />
      </div>
    </div>
  );
};

export default WhiteboardDemo;