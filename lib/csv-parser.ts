import Papa from 'papaparse';
import { Question } from './types';

export function parseScores(scoreString: string): Record<string, number> {
  const scores: Record<string, number> = {};
  
  const parts = scoreString.split(',').map(s => s.trim());
  
  parts.forEach(part => {
    const match = part.match(/(\w+)\s*\+(\d+)/);
    if (match) {
      const [, archetype, points] = match;
      scores[archetype] = parseInt(points, 10);
    }
  });
  
  return scores;
}

export async function loadQuestions(): Promise<Question[]> {
  const response = await fetch('/self-assessment-test.csv');
  const csvText = await response.text();
  
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const questions: Question[] = results.data.map((row: any) => {
          const options = ['A', 'B', 'C', 'D', 'E', 'F']
            .filter(letter => row[`Вариант ${letter}`])
            .map(letter => ({
              label: letter,
              text: row[`Вариант ${letter}`],
              scores: parseScores(row[`Баллы ${letter}`] || ''),
            }));

          return {
            number: parseInt(row['Номер вопроса'], 10),
            category: row['Категория'],
            text: row['Текст вопроса'],
            options,
          };
        });

        resolve(questions);
      },
      error: (error: Error) => {
        reject(error);
      },
    });
  });
}
