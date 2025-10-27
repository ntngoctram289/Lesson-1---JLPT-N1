
import React, { useState, useEffect, useMemo } from 'react';
import type { QuizQuestion } from '../types';

interface QuizSectionProps {
  initialQuizData: QuizQuestion[];
}

const QuizSection: React.FC<QuizSectionProps> = ({ initialQuizData }) => {
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizData, setQuizData] = useState<QuizQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const shuffledQuizData = initialQuizData.map(q => ({
        ...q,
        options: [...q.options].sort(() => Math.random() - 0.5)
    }));
    setQuizData(shuffledQuizData);
    setUserAnswers(Array(shuffledQuizData.length).fill(null));
  }, [initialQuizData]);

  const answeredCount = useMemo(() => userAnswers.filter(a => a !== null).length, [userAnswers]);

  const selectAnswer = (qIndex: number, oIndex: number) => {
    if (isSubmitted) return;
    setError(null);
    const newAnswers = [...userAnswers];
    newAnswers[qIndex] = oIndex;
    setUserAnswers(newAnswers);
  };

  const checkQuiz = () => {
    if (answeredCount < quizData.length) {
        setError('❌ Bạn chưa trả lời hết các câu hỏi. Hãy hoàn thành bài kiểm tra trước khi nộp bài nhé!');
        return;
    }
    setIsSubmitted(true);
    setError(null);
  };

  const { score, total, feedback, resultBgClass, resultBorderClass, resultTextClass } = useMemo(() => {
    if (!isSubmitted) return { score: 0, total: 0, feedback: '', resultBgClass: '', resultBorderClass: '', resultTextClass: '' };

    let currentScore = 0;
    quizData.forEach((q, qIndex) => {
      const selectedOptionIndex = userAnswers[qIndex];
      if (selectedOptionIndex !== null && q.options[selectedOptionIndex].text === q.correctAnswer) {
        currentScore++;
      }
    });

    const currentTotal = quizData.length;
    const percentage = (currentScore / currentTotal) * 100;
    let currentFeedback = '';

    if (percentage === 100) {
      currentFeedback = 'Tuyệt vời! Bạn đã đạt điểm tuyệt đối. Ngữ pháp N1 đã nằm trong tầm tay bạn rồi! 🌟';
    } else if (percentage >= 60) {
      currentFeedback = 'Khá tốt! Bạn đã nắm được phần lớn kiến thức. Cố gắng ôn lại các câu chưa đúng nhé! 👍';
    } else {
      currentFeedback = 'Cần luyện tập thêm. Đừng nản chí, hãy xem lại phần giải thích để hiểu rõ hơn nha! 💪';
    }
    
    return { 
        score: currentScore, 
        total: currentTotal, 
        feedback: currentFeedback,
        resultBgClass: 'bg-green-100',
        resultBorderClass: 'border-green-500',
        resultTextClass: 'text-green-700'
    };
  }, [isSubmitted, userAnswers, quizData]);

  return (
    <section id="quiz-section" className="mt-12 pt-8 border-t-4 border-dashed border-indigo-200">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center">
        🧠 Bài Kiểm Tra Ngữ Pháp Mini ({quizData.length} Câu)
        <span className="ml-4 text-xl bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
          {answeredCount} / {quizData.length}
        </span>
      </h2>

      <div id="quiz-content">
        {quizData.map((q, qIndex) => (
          <div key={qIndex} className="mb-8 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <p className="text-lg font-semibold text-gray-800 mb-4">
              <span className="text-2xl font-extrabold text-purple-600 mr-2">{qIndex + 1}.</span> {q.question}
            </p>
            <div className="space-y-3">
              {q.options.map((opt, oIndex) => {
                const isSelected = userAnswers[qIndex] === oIndex;
                const isCorrect = opt.text === q.correctAnswer;
                let btnClass = 'quiz-option w-full text-left p-3 border-2 border-purple-300 rounded-lg bg-purple-50 text-purple-800 font-medium hover:bg-purple-100 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all duration-200';
                
                if (isSubmitted) {
                    if (isCorrect) {
                        btnClass = 'w-full text-left p-3 border-2 rounded-lg font-medium bg-emerald-500 border-emerald-600 text-white';
                    } else if (isSelected && !isCorrect) {
                        btnClass = 'w-full text-left p-3 border-2 rounded-lg font-medium bg-red-500 border-red-600 text-white';
                    } else {
                        btnClass = 'w-full text-left p-3 border-2 rounded-lg font-medium bg-gray-100 text-gray-600 opacity-70';
                    }
                } else if (isSelected) {
                    btnClass = 'w-full text-left p-3 border-2 rounded-lg font-medium bg-purple-600 text-white border-purple-600';
                }

                return (
                  <button key={oIndex} onClick={() => selectAnswer(qIndex, oIndex)} disabled={isSubmitted} className={btnClass}>
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {isSubmitted && (
                <div className={`mt-4 p-3 text-sm rounded-lg border ${userAnswers[qIndex] !== null && q.options[userAnswers[qIndex]!].text === q.correctAnswer ? 'bg-green-50 text-green-800 border-green-500' : 'bg-red-50 text-red-800 border-red-500'}`}>
                    <p className="font-bold">{userAnswers[qIndex] !== null && q.options[userAnswers[qIndex]!].text === q.correctAnswer ? '✅ Chính xác!' : '❌ Chưa chính xác!'}</p>
                    <p>{q.options.find(opt => opt.text === q.correctAnswer)?.rationale}</p>
                </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        {!isSubmitted && (
          <button onClick={checkQuiz} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-xl transition duration-150 transform hover:scale-105">
            <span className="text-xl">Nộp Bài & Xem Kết Quả! 🎉</span>
          </button>
        )}
      </div>

      {(isSubmitted || error) && (
        <div className={`mt-8 p-6 border-l-4 rounded-lg shadow-inner ${isSubmitted ? `${resultBgClass} ${resultBorderClass} ${resultTextClass}` : 'bg-red-100 border-red-500 text-red-700'}`}>
          <p className="text-xl font-semibold mb-2">{isSubmitted ? 'Kết quả của bạn:' : 'Lỗi:'}</p>
          <p className="text-2xl font-bold">
            {isSubmitted ? (
                <>Bạn đạt <span className="text-4xl">{score}/{total}</span> câu đúng. {feedback}</>
            ) : (
                error
            )}
          </p>
        </div>
      )}
    </section>
  );
};

export default QuizSection;
