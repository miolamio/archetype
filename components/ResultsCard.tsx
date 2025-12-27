'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ARCHETYPES, Scores } from '@/lib/types';
import { pluralizePoints } from '@/lib/utils-text';
import { Trophy } from 'lucide-react';

interface ResultsCardProps {
  scores: Scores;
  onRestart: () => void;
}

export function ResultsCard({ scores, onRestart }: ResultsCardProps) {
  const sortedArchetypes = ARCHETYPES.map(archetype => ({
    ...archetype,
    score: scores[archetype.key as keyof Scores],
  })).sort((a, b) => b.score - a.score);

  const primary = sortedArchetypes[0];
  const secondary = sortedArchetypes[1];

  return (
    <Card className="w-full">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Trophy className="w-16 h-16 text-yellow-500" />
        </div>
        <CardTitle className="text-3xl">Результаты теста</CardTitle>
        <CardDescription>
          Ваш профиль карьеры в агентной автоматизации
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="p-6 rounded-lg bg-accent border-2 border-primary">
            <h3 className="text-sm font-medium text-muted-foreground mb-1">
              Основной архетип
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{primary.label}</span>
              <span className="text-xl font-semibold text-primary">
                {pluralizePoints(primary.score)}
              </span>
            </div>
          </div>

          {secondary.score >= 35 && (
            <div className="p-6 rounded-lg bg-secondary">
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Вторичный архетип
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-xl font-semibold">{secondary.label}</span>
                <span className="text-lg font-medium text-muted-foreground">
                  {pluralizePoints(secondary.score)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Рассмотрите гибридную модель, комбинирующую оба архетипа
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Все результаты:</h3>
          <div className="space-y-2">
            {sortedArchetypes.map((archetype, index) => (
              <div 
                key={archetype.key}
                className="flex items-center justify-between p-3 rounded-lg bg-muted"
              >
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground font-medium">
                    #{index + 1}
                  </span>
                  <span className="font-medium">{archetype.label}</span>
                </div>
                <span className="font-semibold">{pluralizePoints(archetype.score)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <Button onClick={onRestart} className="w-full" size="lg">
            Пройти тест заново
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
