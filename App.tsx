
import React from 'react';
import Header from './components/Header';
import FlashcardSection from './components/FlashcardSection';
import QuizSection from './components/QuizSection';
import ChatbotSection from './components/ChatbotSection';
import { flashcardData, quizData } from './constants';

const App: React.FC = () => {
  return (
    <div className="p-4 sm:p-8">
      <div className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-3xl shadow-2xl">
        <Header />
        <main>
          <FlashcardSection initialFlashcards={flashcardData} />
          <QuizSection initialQuizData={quizData} />
          <ChatbotSection />
        </main>
      </div>
    </div>
  );
};

export default App;
