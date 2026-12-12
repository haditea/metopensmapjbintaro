import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ModulesSection } from './components/ModulesSection';
import { ResearchToolsSection } from './components/ResearchToolsSection';
import { KnowledgeHubSection } from './components/KnowledgeHubSection';
import { RubricAndJournalsSection } from './components/RubricAndJournalsSection';
import { ShareModal } from './components/ShareModal';

const STORAGE_KEY = 'metopen_smapj_completed_modules_v1';

export default function App() {
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [completedIds]);

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900">
      <Navbar onOpenShare={() => setShareOpen(true)} />

      <main>
        <HeroSection
          completedCount={completedIds.length}
          onOpenShare={() => setShareOpen(true)}
        />
        <PhilosophySection />
        <ModulesSection
          completedIds={completedIds}
          onToggleComplete={handleToggleComplete}
        />
        <ResearchToolsSection />
        <KnowledgeHubSection />
        <RubricAndJournalsSection onOpenShare={() => setShareOpen(true)} />
      </main>

      <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} />
    </div>
  );
}
