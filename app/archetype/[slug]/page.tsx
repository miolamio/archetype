import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Footer } from '@/components/Footer';
import { ARCHETYPES_CONTENT } from '@/lib/archetypes-content';
import { CheckCircle2, XCircle, TrendingUp, AlertTriangle, BookOpen, Flag } from 'lucide-react';

export function generateStaticParams() {
  return Object.values(ARCHETYPES_CONTENT).map((archetype) => ({
    slug: archetype.slug,
  }));
}

export default function ArchetypePage({ params }: { params: { slug: string } }) {
  const archetype = Object.values(ARCHETYPES_CONTENT).find(
    (a) => a.slug === params.slug
  );

  if (!archetype) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="max-w-4xl mx-auto py-12 px-4 flex-1">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">{archetype.emoji}</div>
            <h1 className="text-4xl font-bold">{archetype.title}</h1>
            <p className="text-xl text-muted-foreground">{archetype.subtitle}</p>
          </div>

          {/* Essence */}
          <Card>
            <CardHeader>
              <CardTitle>Суть</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">{archetype.essence}</p>
            </CardContent>
          </Card>

          {/* Traits */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Характерные черты
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {archetype.traits.map((trait, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Strengths & Weaknesses */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-green-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-500">
                  <CheckCircle2 className="h-5 w-5" />
                  Сильные стороны
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {archetype.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-red-500/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-500">
                  <XCircle className="h-5 w-5" />
                  Слабые стороны
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {archetype.weaknesses.map((weakness, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <XCircle className="h-4 w-4 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-sm">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Ideal Path */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Идеальный путь
              </CardTitle>
              <CardDescription className="text-base font-semibold">
                {archetype.idealPath.title}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>{archetype.idealPath.description}</p>
              <div className="space-y-2">
                <p className="font-semibold">Варианты развития:</p>
                <ol className="space-y-2">
                  {archetype.idealPath.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Income Potential */}
          <Card>
            <CardHeader>
              <CardTitle>💰 {archetype.income.description}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {archetype.income.levels.map((level, index) => (
                  <div key={index} className="flex justify-between items-center p-3 rounded-lg bg-muted">
                    <div>
                      <p className="font-semibold">{level.level}</p>
                      <p className="text-sm text-muted-foreground">{level.details}</p>
                    </div>
                    <p className="font-bold text-primary">{level.amount}</p>
                  </div>
                ))}
                {archetype.income.ceiling && (
                  <p className="text-sm text-muted-foreground mt-4 p-3 bg-accent rounded-lg">
                    <strong>Потолок:</strong> {archetype.income.ceiling}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Risks */}
          <Card className="border-yellow-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-500">
                <AlertTriangle className="h-5 w-5" />
                Риски
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {archetype.risks.map((risk, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-1 flex-shrink-0" />
                    <span className="text-sm">{risk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Learning */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Что учить
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2">
                {archetype.learning.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Red Flags */}
          <Card className="border-red-500/20 bg-red-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-500">
                <Flag className="h-5 w-5" />
                Красные флаги — этот путь НЕ для тебя, если:
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {archetype.redFlags.map((flag, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Flag className="h-4 w-4 text-red-500 mt-1 flex-shrink-0" />
                    <span className="text-sm">{flag}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

        </div>
      </div>

      <Footer />
    </div>
  );
}
