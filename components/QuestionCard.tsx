'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Question } from '@/lib/types';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onAnswerSelect: (answer: string) => void;
  totalQuestions: number;
}

export function QuestionCard({ 
  question, 
  selectedAnswer, 
  onAnswerSelect,
  totalQuestions 
}: QuestionCardProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardDescription className="text-sm">
          Вопрос {question.number} из {totalQuestions} • {question.category}
        </CardDescription>
        <CardTitle className="text-xl md:text-2xl leading-tight">
          {question.text}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={selectedAnswer || ''} onValueChange={onAnswerSelect}>
          {question.options.map((option) => (
            <RadioGroupItem key={option.label} value={option.label}>
              <span className="font-semibold mr-2">{option.label})</span>
              {option.text}
            </RadioGroupItem>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
