import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Flashcard } from '../types';
import { generateTtsAudio } from '../services/geminiService';
import { playAudioFromBase64 } from '../utils/audio';
import Spinner from './Spinner';
import SpeakerIcon from './icons/SpeakerIcon';

interface FlashcardSectionProps {
  initialFlashcards: Flashcard[];
}

const BATCH_SIZE = 20;

const FlashcardSection: React.FC<FlashcardSectionProps> = ({ initialFlashcards }) => {
  const [allFlashcards, setAllFlashcards] = useState<Flashcard[]>([]);
  const [batchNumber, setBatchNumber] = useState(0);
  const [currentCardIndexInBatch, setCurrentCardIndexInBatch] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTtsLoading, setIsTtsLoading] = useState(false);

  useEffect(() => {
    // Shuffle all flashcards on initial load
    setAllFlashcards([...initialFlashcards].sort(() => Math.random() - 0.5));
  }, [initialFlashcards]);

  const { currentBatch, totalBatches } = useMemo(() => {
    const total = Math.ceil(allFlashcards.length / BATCH_SIZE);
    const start = batchNumber * BATCH_SIZE;
    const end = start + BATCH_SIZE;
    const batch = allFlashcards.slice(start, end);
    return { currentBatch: batch, totalBatches: total };
  }, [allFlashcards, batchNumber]);


  const flipCard = () => setIsFlipped(!isFlipped);
  
  const showNextCard = () => {
    if (currentCardIndexInBatch < currentBatch.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentCardIndexInBatch(currentCardIndexInBatch + 1), 150);
    }
  };

  const showPrevCard = () => {
    if (currentCardIndexInBatch > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentCardIndexInBatch(currentCardIndexInBatch - 1), 150);
    }
  };

  const handleNextBatch = () => {
    if (batchNumber < totalBatches - 1) {
        setIsFlipped(false);
        setTimeout(() => {
            setBatchNumber(batchNumber + 1);
            setCurrentCardIndexInBatch(0);
        }, 150);
    }
  };

  const handlePrevBatch = () => {
      if (batchNumber > 0) {
          setIsFlipped(false);
          setTimeout(() => {
              setBatchNumber(batchNumber - 1);
              setCurrentCardIndexInBatch(0);
          }, 150);
      }
  };
  
  const currentCard = currentBatch[currentCardIndexInBatch];

  const handleTts = useCallback(async () => {
    if (isTtsLoading || !currentCard) return;
    
    setIsTtsLoading(true);
    const textToSpeak = currentCard.jp;
    const audioData = await generateTtsAudio(textToSpeak);
    if (audioData) {
        await playAudioFromBase64(audioData);
    }
    setIsTtsLoading(false);
  }, [currentCard, isTtsLoading]);

  const TtsButton: React.FC<{className?: string}> = ({className}) => (
    <button 
        onClick={(e) => { e.stopPropagation(); handleTts(); }} 
        disabled={isTtsLoading}
        className={`mt-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full shadow-lg flex items-center justify-center transition duration-150 transform hover:scale-105 disabled:opacity-75 disabled:cursor-wait ${className}`}
    >
        {isTtsLoading ? <Spinner /> : <SpeakerIcon className="w-5 h-5 mr-2" />}
        {isTtsLoading ? 'Đang phát...' : 'Phát âm'}
    </button>
  );

  if (!currentCard) {
    return (
      <section id="flashcard-section" className="mb-12 text-center text-gray-500">
        Đang tải flashcards...
      </section>
    );
  }

  return (
    <section id="flashcard-section" className="mb-12">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center flex-wrap">
        ✨ Flashcards
        <span id="card-counter" className="ml-4 text-xl bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {currentCardIndexInBatch + 1} / {currentBatch.length}
        </span>
        <span className="ml-2 text-base bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
            Bộ {batchNumber + 1} / {totalBatches}
        </span>
      </h2>
      <div className="flex justify-center">
        <div className={`flashcard h-[300px] w-full max-w-md ${isFlipped ? 'flipped' : ''}`} onClick={flipCard}>
          <div className="flashcard-inner relative w-full h-full text-center">
            {/* Front of the card */}
            <div className="flashcard-front absolute w-full h-full rounded-3xl flex flex-col justify-center items-center p-8 cursor-pointer bg-white text-indigo-700 border-4 border-indigo-600">
              <p className="text-5xl font-extrabold mb-2">{currentCard.jp}</p>
              <p className="text-xl text-gray-500">{currentCard.reading}</p>
              <span className="mt-4 text-sm font-semibold text-indigo-400">Ấn để xem nghĩa!</span>
              <TtsButton />
            </div>
            {/* Back of the card */}
            <div className="flashcard-back absolute w-full h-full rounded-3xl flex flex-col justify-center items-center p-8 cursor-pointer bg-indigo-600 text-white">
              <p className="text-2xl font-semibold">{currentCard.vn}</p>
              <p className="text-lg mt-2 font-light italic opacity-80">{currentCard.type}</p>
              <TtsButton className="bg-red-400 hover:bg-red-500"/>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center mt-6 space-x-2 sm:space-x-4">
        <button onClick={handlePrevBatch} disabled={batchNumber === 0} className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-3 sm:py-3 sm:px-4 rounded-full shadow-lg transition duration-150 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
            « Bộ trước
        </button>
        <button onClick={showPrevCard} disabled={currentCardIndexInBatch === 0} className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition duration-150 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
          <span className="text-xl hidden sm:inline">⬅️</span> Trước
        </button>
        <button onClick={showNextCard} disabled={currentCardIndexInBatch === currentBatch.length - 1} className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transition duration-150 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
          Tiếp <span className="text-xl hidden sm:inline">➡️</span>
        </button>
        <button onClick={handleNextBatch} disabled={batchNumber >= totalBatches - 1} className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-3 sm:py-3 sm:px-4 rounded-full shadow-lg transition duration-150 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
            Bộ tiếp »
        </button>
      </div>
    </section>
  );
};

export default FlashcardSection;