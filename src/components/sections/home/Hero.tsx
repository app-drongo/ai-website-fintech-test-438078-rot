'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Shield,
  BarChart3,
  Zap,
  Headphones,
  CheckCircle,
  Play,
  Circleee,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future with Next-Generation Technology',
  subheadline:
    'Empowering businesses and investors with cutting-edge fintech solutions that drive growth, optimize performance, and unlock new opportunities in the digital economy.',
  description:
    'Join thousands of forward-thinking companies who trust our platform to streamline operations, enhance security, and accelerate financial innovation.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  heroImageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  heroImageAlt: 'Modern fintech dashboard interface',
  trustBadge: 'Trusted by 10,000+ companies',
  features: [
    { icon: 'Shield', text: 'Enterprise-grade security' },
    { icon: 'BarChart3', text: 'Real-time analytics' },
    { icon: 'Zap', text: 'Seamless integrations' },
    { icon: 'Headphones', text: '24/7 support' },
  ],
  socialProof: ['SOC 2 Compliant', '99.9% Uptime', 'Bank-level Security'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    setIsVideoPlaying(true);
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Shield: Shield,
      BarChart3: BarChart3,
      Zap: Zap,
      Headphones: Headphones,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-5 w-5" />;
  };

  return (
    <section id="hero" className="bg-background text-foreground">
      {/* Main Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              <span data-editable="trustBadge">{config.trustBadge}</span>
            </Badge>

            {/* Headlines */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                <span data-editable="headline">{config.headline}</span>
              </h1>

              <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <Play className="mr-2 h-5 w-5" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              {config.features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-sm">
                  <div className="flex-shrink-0 p-2 bg-primary/10 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <span
                    data-editable={`features[${idx}].text`}
                    className="text-foreground font-medium"
                  >
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative">
            <Card className="bg-card border-border shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={config.heroImageUrl}
                    alt={config.heroImageAlt}
                    data-editable-src="heroImageUrl"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                </div>
              </CardContent>
            </Card>

            {/* Floating Social Proof */}
            <div className="absolute -bottom-6 left-6 right-6">
              <Card className="bg-card/95 backdrop-blur-sm border-border shadow-lg">
                <CardContent className="p-4">
                  <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                    {config.socialProof.map((proof, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2 text-primary" />
                        <span data-editable={`socialProof[${idx}]`}>{proof}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm text-muted-foreground">
              © 2024 FinTech Solutions. All rights reserved.
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="Follow us on LinkedIn"
              >
                <Circleee className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
