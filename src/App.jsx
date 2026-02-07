import React, { useState } from 'react';
import IntroSequence from './components/IntroSequence';
import RoseReveal from './components/RoseReveal';
import InteractiveRose from './components/InteractiveRose';
import LetterMessage from './components/LetterMessage';

function App() {
  const [stage, setStage] = useState('intro'); // intro -> reveal -> interactive -> letter

  const handleIntroComplete = () => {
    setStage('reveal');
  };

  const handleRevealComplete = () => {
    setStage('interactive');
  };

  const handleInteractiveComplete = () => {
    setStage('letter');
  };

  return (
    <div className="w-full min-h-screen bg-[#050505] text-white">
      {stage === 'intro' && <IntroSequence onComplete={handleIntroComplete} />}
      {stage === 'reveal' && <RoseReveal onComplete={handleRevealComplete} />}
      {stage === 'interactive' && <InteractiveRose onComplete={handleInteractiveComplete} />}
      {stage === 'letter' && <LetterMessage />}
    </div>
  );
}

export default App;
