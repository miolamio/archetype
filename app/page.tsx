'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { QuestionCard } from '@/components/QuestionCard';
import { ProgressBars } from '@/components/ProgressBars';
import { ResultsCard } from '@/components/ResultsCard';
import { Footer } from '@/components/Footer';
import { loadQuestions } from '@/lib/csv-parser';
import { Question, Scores } from '@/lib/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Home() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentAnswer, setCurrentAnswer] = useState<string | null>(null);
  const [scores, setScores] = useState<Scores>({
    Builder: 0,
    Entrepreneur: 0,
    Specialist: 0,
    Corporate: 0,
    Educator: 0,
    Hybrid: 0,
  });
  const [isComplete, setIsComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuestions()
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading questions:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    // При смене вопроса загружаем сохранённый ответ
    const currentQuestion = questions[currentQuestionIndex];
    if (currentQuestion) {
      const savedAnswer = answers[currentQuestion.number];
      setCurrentAnswer(savedAnswer || null);
    }
  }, [currentQuestionIndex, questions, answers]);

  const handleAnswerSelect = (answer: string) => {
    // Просто сохраняем выбранный ответ, не пересчитывая баллы
    setCurrentAnswer(answer);
  };

  const handleNext = () => {
    if (!currentAnswer) return;

    const currentQuestion = questions[currentQuestionIndex];
    const previousAnswer = answers[currentQuestion.number];
    
    // Пересчитываем баллы только если ответ изменился
    if (previousAnswer !== currentAnswer) {
      const newScores = { ...scores };
      
      // Вычитаем баллы предыдущего ответа, если он был
      if (previousAnswer) {
        const previousOption = currentQuestion.options.find(
          (opt) => opt.label === previousAnswer
        );
        if (previousOption) {
          Object.entries(previousOption.scores).forEach(([archetype, points]) => {
            newScores[archetype as keyof Scores] -= points;
          });
        }
      }

      // Добавляем баллы нового ответа
      const selectedOption = currentQuestion.options.find(
        (opt) => opt.label === currentAnswer
      );
      
      if (selectedOption) {
        Object.entries(selectedOption.scores).forEach(([archetype, points]) => {
          newScores[archetype as keyof Scores] += points;
        });
      }

      setScores(newScores);
    }

    // Сохраняем ответ
    const newAnswers = {
      ...answers,
      [currentQuestion.number]: currentAnswer,
    };
    setAnswers(newAnswers);

    // Переходим к следующему вопросу или завершаем
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (Object.keys(newAnswers).length === questions.length) {
      setIsComplete(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setCurrentAnswer(null);
    setScores({
      Builder: 0,
      Entrepreneur: 0,
      Specialist: 0,
      Corporate: 0,
      Educator: 0,
      Hybrid: 0,
    });
    setIsComplete(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Загрузка теста...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive">Ошибка загрузки вопросов</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Тест на Определение Карьерного Пути
          </h1>
          <p className="text-muted-foreground">
            в Агентной Автоматизации
          </p>
        </div>

        {!isComplete ? (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <QuestionCard
                question={questions[currentQuestionIndex]}
                selectedAnswer={currentAnswer}
                onAnswerSelect={handleAnswerSelect}
                totalQuestions={questions.length}
              />

              <div className="flex justify-between items-center">
                <Button
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  variant="outline"
                  size="lg"
                >
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Назад
                </Button>

                <div className="text-sm text-muted-foreground">
                  {Object.keys(answers).length} из {questions.length} ответов
                </div>

                <Button
                  onClick={handleNext}
                  disabled={!currentAnswer}
                  size="lg"
                >
                  {currentQuestionIndex === questions.length - 1 ? 'Завершить' : 'Далее'}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <ProgressBars scores={scores} totalQuestions={questions.length} />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <ResultsCard scores={scores} onRestart={handleRestart} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
