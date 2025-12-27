'use client';

import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { ARCHETYPES, Scores } from '@/lib/types';
import { ARCHETYPE_DESCRIPTIONS } from '@/lib/archetype-descriptions';
import { ARCHETYPES_CONTENT } from '@/lib/archetypes-content';
import { pluralizePoints } from '@/lib/utils-text';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface ProgressBarsProps {
  scores: Scores;
  totalQuestions: number;
}

export function ProgressBars({ scores, totalQuestions }: ProgressBarsProps) {
  const maxPossibleScore = totalQuestions * 3;
  const [hoveredArchetype, setHoveredArchetype] = useState<string | null>(null);
  
  // Находим максимальный балл
  const maxScore = Math.max(...Object.values(scores));
  
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">
        Ваши результаты по архетипам
      </h3>
      <div className="grid gap-3">
        {ARCHETYPES.map((archetype) => {
          const score = scores[archetype.key as keyof Scores];
          const percentage = (score / maxPossibleScore) * 100;
          const isMax = score === maxScore && score > 0;
          
          return (
            <div 
              key={archetype.key} 
              className="space-y-1 relative"
              onMouseEnter={() => setHoveredArchetype(archetype.key)}
              onMouseLeave={() => setHoveredArchetype(null)}
            >
              <div className="flex justify-between items-center text-sm">
                <Link 
                  href={`/archetype/${ARCHETYPES_CONTENT[archetype.key as keyof typeof ARCHETYPES_CONTENT]?.slug || archetype.key.toLowerCase()}`}
                  className={`font-medium cursor-pointer hover:underline flex items-center gap-1 ${isMax ? 'text-red-500' : ''}`}
                  target="_blank"
                >
                  {archetype.label}
                  <ExternalLink className="h-3 w-3" />
                </Link>
                <span className={`${isMax ? 'text-red-500 font-semibold' : 'text-muted-foreground'}`}>
                  {pluralizePoints(score)}
                </span>
              </div>
              <div className="relative">
                <Progress 
                  value={percentage} 
                  className="h-3"
                />
                <div 
                  className={`absolute inset-0 h-3 rounded-full ${isMax ? 'bg-red-500' : archetype.color} transition-all`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              
              {hoveredArchetype === archetype.key && (
                <div className="absolute z-10 left-0 right-0 top-full mt-1 p-3 bg-popover border rounded-md shadow-lg text-xs text-popover-foreground">
                  {ARCHETYPE_DESCRIPTIONS[archetype.key as keyof typeof ARCHETYPE_DESCRIPTIONS]}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
