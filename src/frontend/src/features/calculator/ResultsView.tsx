import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, CheckCircle2, Server, Info } from 'lucide-react';
import { HostingRecommendation } from './types';
import { AdSlot } from '@/components/ads/AdSlot';

interface ResultsViewProps {
  recommendation: HostingRecommendation;
  onEditAnswers: () => void;
}

export function ResultsView({ recommendation, onEditAnswers }: ResultsViewProps) {
  const getCategoryLabel = (category: string): string => {
    const labels: Record<string, string> = {
      'shared': 'Shared Hosting',
      'vps': 'VPS Hosting',
      'managed-wordpress': 'Managed WordPress',
      'cloud': 'Cloud Hosting',
      'dedicated': 'Dedicated Server',
      'ecommerce': 'E-commerce Hosting'
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      'shared': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
      'vps': 'bg-chart-3/10 text-chart-3 border-chart-3/20',
      'managed-wordpress': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
      'cloud': 'bg-chart-1/10 text-chart-1 border-chart-1/20',
      'dedicated': 'bg-chart-5/10 text-chart-5 border-chart-5/20',
      'ecommerce': 'bg-primary/10 text-primary border-primary/20'
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <div className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <Button variant="ghost" onClick={onEditAnswers} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Edit Answers
            </Button>
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" />
              <span className="font-semibold">Your Recommendations</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-8">
              {/* Recommendation Summary */}
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">
                        We recommend {getCategoryLabel(recommendation.category)}
                      </CardTitle>
                      <CardDescription className="text-base">
                        {recommendation.explanation}
                      </CardDescription>
                    </div>
                    <Badge className={`${getCategoryColor(recommendation.category)} border px-3 py-1 text-sm font-medium`}>
                      {getCategoryLabel(recommendation.category)}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>

              {/* Top 3 Plans */}
              <div>
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                  Top 3 Hosting Plans for You
                </h2>
                <div className="grid gap-6 md:grid-cols-1">
                  {recommendation.plans.map((plan, index) => (
                    <Card key={index} className={`relative ${index === 0 ? 'border-primary border-2 shadow-lg' : ''}`}>
                      {index === 0 && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <Badge className="bg-primary text-primary-foreground shadow-md">
                            Best Match
                          </Badge>
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <CardTitle className="text-xl">{plan.provider}</CardTitle>
                            <CardDescription className="text-base font-medium text-foreground/80">
                              {plan.planName}
                            </CardDescription>
                          </div>
                          <Badge variant="outline" className="shrink-0">
                            #{plan.rank}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <div className="text-2xl font-bold text-primary mb-1">
                            {plan.priceRange}
                          </div>
                          <p className="text-sm text-muted-foreground">{plan.bestFor}</p>
                        </div>

                        <Separator />

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Storage:</span>
                            <span className="font-medium">{plan.storage}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Bandwidth:</span>
                            <span className="font-medium">{plan.bandwidth}</span>
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <div className="text-sm font-medium mb-2">Key Features:</div>
                          <ul className="space-y-1">
                            {plan.features.map((feature, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Important Information */}
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Important Information</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
                    {recommendation.caveats.map((caveat, index) => (
                      <li key={index}>{caveat}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            </div>

            {/* Sidebar - Ad Slots */}
            <aside className="lg:col-span-4 space-y-6">
              <AdSlot size="large" label="Advertisement" />
              <AdSlot size="medium" label="Sponsored Content" />
            </aside>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} · Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'hosting-calculator')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
