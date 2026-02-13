import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Server, Zap, AlertCircle } from 'lucide-react';
import { CalculatorAnswers, HostingRecommendation } from './types';
import { generateRecommendation } from '../recommendation/engine';
import { ResultsView } from './ResultsView';
import { AdSlot } from '@/components/ads/AdSlot';

type ViewState = 'questionnaire' | 'results';

export function HostingCalculator() {
  const [viewState, setViewState] = useState<ViewState>('questionnaire');
  const [answers, setAnswers] = useState<Partial<CalculatorAnswers>>({});
  const [recommendation, setRecommendation] = useState<HostingRecommendation | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = () => {
    const validationErrors: string[] = [];

    if (!answers.websiteType) validationErrors.push('Please select a website type');
    if (!answers.monthlyVisitors) validationErrors.push('Please select monthly visitors range');
    if (!answers.cmsPlatform) validationErrors.push('Please select a CMS/platform');
    if (!answers.websiteSize) validationErrors.push('Please select website size');

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    const result = generateRecommendation(answers as CalculatorAnswers);
    setRecommendation(result);
    setViewState('results');
  };

  const handleEditAnswers = () => {
    setViewState('questionnaire');
    setErrors([]);
  };

  if (viewState === 'results' && recommendation) {
    return <ResultsView recommendation={recommendation} onEditAnswers={handleEditAnswers} />;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 border-b">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Server className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Hosting Calculator
              </h1>
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              Answer a few quick questions about your website, and we'll recommend the perfect hosting solution for your needs.
            </p>
            
            {/* Hero Image */}
            <div className="rounded-xl overflow-hidden shadow-lg border bg-card">
              <img 
                src="/assets/generated/hosting-hero.dim_1600x600.png" 
                alt="Web hosting infrastructure illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Questionnaire Form */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Content - Questions */}
            <div className="lg:col-span-8 space-y-6">
              {errors.length > 0 && (
                <Alert variant="destructive" className="mb-6">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <ul className="list-disc list-inside">
                      {errors.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {/* Website Type */}
              <Card>
                <CardHeader>
                  <CardTitle>What type of website are you building?</CardTitle>
                  <CardDescription>
                    This helps us understand your hosting requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={answers.websiteType}
                    onValueChange={(value) => setAnswers({ ...answers, websiteType: value as any })}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { value: 'blog', label: 'Blog / Content Site', desc: 'Articles, news, or content-focused' },
                        { value: 'business', label: 'Business Website', desc: 'Company site or landing pages' },
                        { value: 'ecommerce', label: 'E-commerce Store', desc: 'Online shop with products' },
                        { value: 'portfolio', label: 'Portfolio', desc: 'Showcase work or projects' },
                        { value: 'application', label: 'Web Application', desc: 'Interactive web app or SaaS' },
                        { value: 'enterprise', label: 'Enterprise Site', desc: 'Large-scale corporate website' }
                      ].map((option) => (
                        <div key={option.value} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                          <RadioGroupItem value={option.value} id={option.value} />
                          <Label htmlFor={option.value} className="cursor-pointer flex-1">
                            <div className="font-medium">{option.label}</div>
                            <div className="text-sm text-muted-foreground">{option.desc}</div>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Monthly Visitors */}
              <Card>
                <CardHeader>
                  <CardTitle>Expected monthly visitors</CardTitle>
                  <CardDescription>
                    Estimate your average monthly traffic
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Select
                    value={answers.monthlyVisitors}
                    onValueChange={(value) => setAnswers({ ...answers, monthlyVisitors: value as any })}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select visitor range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-1k">Under 1,000 visitors/month</SelectItem>
                      <SelectItem value="1k-10k">1,000 - 10,000 visitors/month</SelectItem>
                      <SelectItem value="10k-50k">10,000 - 50,000 visitors/month</SelectItem>
                      <SelectItem value="50k-100k">50,000 - 100,000 visitors/month</SelectItem>
                      <SelectItem value="100k-500k">100,000 - 500,000 visitors/month</SelectItem>
                      <SelectItem value="over-500k">Over 500,000 visitors/month</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* CMS Platform */}
              <Card>
                <CardHeader>
                  <CardTitle>Which CMS or platform will you use?</CardTitle>
                  <CardDescription>
                    Select your content management system or framework
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Select
                    value={answers.cmsPlatform}
                    onValueChange={(value) => setAnswers({ ...answers, cmsPlatform: value as any })}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select CMS/platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wordpress">WordPress</SelectItem>
                      <SelectItem value="woocommerce">WooCommerce (WordPress)</SelectItem>
                      <SelectItem value="drupal">Drupal</SelectItem>
                      <SelectItem value="joomla">Joomla</SelectItem>
                      <SelectItem value="shopify">Shopify</SelectItem>
                      <SelectItem value="magento">Magento</SelectItem>
                      <SelectItem value="static">Static Site (Hugo, Jekyll, Next.js, etc.)</SelectItem>
                      <SelectItem value="custom">Custom / Other</SelectItem>
                    </SelectContent>
                  </Select>
                </CardContent>
              </Card>

              {/* Website Size */}
              <Card>
                <CardHeader>
                  <CardTitle>Approximate website size</CardTitle>
                  <CardDescription>
                    Consider your content, media files, and database size
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={answers.websiteSize}
                    onValueChange={(value) => setAnswers({ ...answers, websiteSize: value as any })}
                  >
                    <div className="space-y-3">
                      {[
                        { value: 'small', label: 'Small (Under 5 GB)', desc: 'Few pages, minimal media' },
                        { value: 'medium', label: 'Medium (5-20 GB)', desc: 'Multiple pages, moderate media' },
                        { value: 'large', label: 'Large (20-100 GB)', desc: 'Many pages, lots of media' },
                        { value: 'very-large', label: 'Very Large (Over 100 GB)', desc: 'Extensive content and media library' }
                      ].map((option) => (
                        <div key={option.value} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
                          <RadioGroupItem value={option.value} id={`size-${option.value}`} />
                          <Label htmlFor={`size-${option.value}`} className="cursor-pointer flex-1">
                            <div className="font-medium">{option.label}</div>
                            <div className="text-sm text-muted-foreground">{option.desc}</div>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <Button 
                  size="lg" 
                  onClick={handleSubmit}
                  className="min-w-[200px] gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Get Recommendations
                </Button>
              </div>
            </div>

            {/* Sidebar - Ad Slots */}
            <aside className="lg:col-span-4 space-y-6">
              <AdSlot size="medium" label="Advertisement" />
              <AdSlot size="small" label="Sponsored" />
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
