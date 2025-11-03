
import React, { useState, useEffect, useCallback, useRef } from 'react';

// --- Helper Functions ---
const fileToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// --- SVG Icons ---
const TrashIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const TrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21A2.5 2.5 0 0 1 7.5 21H7" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21A2.5 2.5 0 0 0 16.5 21H17" />
    <path d="M12 2v5" />
    <path d="M12 7c-2.76 0-5 2.24-5 5v2c0 1.66 1.34 3 3 3h4c1.66 0 3-1.34 3-3v-2c0-2.76-2.24-5-5-5z" />
  </svg>
);

const UserPlusIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>
    </svg>
);

const UsersIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
);


// --- Main App Component ---
export default function App() {
  const [participants, setParticipants] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [winner, setWinner] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawingName, setDrawingName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !participants.includes(inputValue.trim())) {
      setParticipants([...participants, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleRemoveParticipant = (name: string) => {
    setParticipants(participants.filter(p => p !== name));
  };

  const handleDrawWinner = useCallback(() => {
    if (participants.length < 2) return;
    setIsDrawing(true);
    setWinner(null);
    let drawCount = 0;
    const totalDrawTime = 3000; // 3 seconds
    const intervalTime = 75; // ms

    const intervalId = setInterval(() => {
      drawCount++;
      const randomIndex = Math.floor(Math.random() * participants.length);
      setDrawingName(participants[randomIndex]);
      
      if (drawCount * intervalTime >= totalDrawTime) {
        clearInterval(intervalId);
        const finalWinnerIndex = Math.floor(Math.random() * participants.length);
        const finalWinner = participants[finalWinnerIndex];
        setWinner(finalWinner);
        setDrawingName(finalWinner); // Ensure final name displayed is the winner
        setIsDrawing(false);
      }
    }, intervalTime);
  }, [participants]);

  const handleReset = () => {
    setParticipants([]);
    setWinner(null);
    setIsDrawing(false);
    setDrawingName('');
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };
  
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const content = await file.text();
      const names = content.split(/[\n,]+/).map(name => name.trim()).filter(Boolean);
      const uniqueNames = Array.from(new Set([...participants, ...names]));
      setParticipants(uniqueNames);
    }
  };


  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 font-sans text-slate-200">
      <div className="w-full max-w-2xl mx-auto bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-cyan-500/10 border border-slate-700">
        <header className="p-6 border-b border-slate-700 text-center">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            Raffle Winner Picker
          </h1>
          <p className="text-slate-400 mt-1">Pick a winner for your event, fair and square.</p>
        </header>

        <main className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
          {/* Left Column: Input and Participants List */}
          <div className="flex flex-col gap-6">
            <form onSubmit={handleAddParticipant} className="flex flex-col gap-4">
               <label htmlFor="participant-name" className="font-semibold text-slate-300">Add Participant</label>
               <div className="flex gap-2">
                 <input
                    id="participant-name"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter a name..."
                    className="flex-grow bg-slate-900 border border-slate-700 rounded-md px-4 py-2 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
                    disabled={isDrawing}
                  />
                  <button type="submit" disabled={isDrawing || !inputValue.trim()} className="bg-cyan-500 text-slate-900 font-bold px-4 py-2 rounded-md hover:bg-cyan-400 transition-colors disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed flex items-center gap-2">
                    <UserPlusIcon className="w-5 h-5"/> Add
                  </button>
               </div>
               
               <div className="text-center text-slate-500">or</div>

               <input
                  type="file"
                  ref={fileInputRef}
                  accept=".txt,.csv"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-700 file:text-cyan-400 hover:file:bg-slate-600 transition"
                  disabled={isDrawing}
                />
            </form>
            
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="font-semibold text-slate-300 flex items-center gap-2"><UsersIcon/> Participants</h2>
                    <span className="bg-slate-700 text-cyan-400 text-xs font-bold px-2.5 py-1 rounded-full">{participants.length}</span>
                </div>
                <div className="flex-grow bg-slate-900/70 border border-slate-700 rounded-lg p-2 overflow-y-auto min-h-[200px] max-h-[300px]">
                  {participants.length === 0 ? (
                     <div className="flex items-center justify-center h-full text-slate-500">No participants yet.</div>
                  ) : (
                    <ul className="space-y-1">
                      {participants.map((p) => (
                        <li key={p} className="flex items-center justify-between bg-slate-800 p-2 rounded-md animate-participant-add">
                          <span className="text-slate-300">{p}</span>
                          <button onClick={() => handleRemoveParticipant(p)} disabled={isDrawing} className="text-slate-500 hover:text-red-500 transition-colors disabled:opacity-50">
                            <TrashIcon />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
            </div>
          </div>

          {/* Right Column: Draw Winner and Results */}
          <div className="flex flex-col justify-between items-center bg-slate-900/70 border border-slate-700 rounded-lg p-6 text-center">
            <div>
              <h2 className="text-xl font-bold text-slate-300">The Winner Is...</h2>
              <div className="my-6 min-h-[80px] flex items-center justify-center bg-slate-950/50 border-2 border-dashed border-slate-700 rounded-lg p-4">
                {winner ? (
                    <div className="animate-winner-pop flex flex-col items-center gap-2">
                      <TrophyIcon className="w-10 h-10 text-yellow-400" />
                      <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400 break-all">
                        {winner}
                      </p>
                    </div>
                ) : isDrawing ? (
                  <p className="text-3xl font-bold text-cyan-400 transition-opacity duration-100 ease-in-out break-all">
                    {drawingName}
                  </p>
                ) : (
                  <p className="text-slate-500">Click "Draw Winner" to start</p>
                )}
              </div>
            </div>
            
            <div className="w-full flex flex-col gap-3">
              <button
                onClick={handleDrawWinner}
                disabled={isDrawing || participants.length < 2}
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105 disabled:from-slate-700 disabled:to-slate-600 disabled:text-slate-500 disabled:cursor-not-allowed disabled:shadow-none disabled:scale-100"
              >
                {isDrawing ? 'Drawing...' : 'Draw Winner'}
              </button>
              <button
                onClick={handleReset}
                disabled={isDrawing}
                className="w-full bg-slate-700 text-slate-300 font-semibold py-2 px-4 rounded-lg hover:bg-slate-600 transition-colors disabled:opacity-50"
              >
                Reset Raffle
              </button>
            </div>
          </div>
        </main>
      </div>
      <footer className="text-center mt-8 text-slate-500 text-sm">
        <p>Good luck to all participants!</p>
      </footer>
    </div>
  );
}
