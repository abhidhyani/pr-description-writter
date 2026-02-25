import { useState } from 'react';
import { PrForm } from './components/PrForm';
import { PrPreview } from './components/PrPreview';
import { initialPrData } from './types';
import type { PrData } from './types';
import { Github } from 'lucide-react';

function App() {
  const [prData, setPrData] = useState<PrData>(initialPrData);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b border-gray-200 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Github className="text-gray-800" size={28} />
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">PR Description Writer</h1>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          <div>
            <PrForm data={prData} onChange={setPrData} />
          </div>
          <div className="lg:sticky lg:top-24 h-[calc(100vh-8rem)]">
            <PrPreview data={prData} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;