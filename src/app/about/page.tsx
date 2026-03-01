'use client';

import Link from 'next/link';
import { Package, Zap, Shield, Users, ArrowRight, Code, Database, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  const techStack = [
    {
      icon: Code,
      name: 'Next.js 15',
      description: 'React framework with App Router for optimal performance',
    },
    {
      icon: Database,
      name: 'Prisma ORM',
      description: 'Type-safe database access with SQLite',
    },
    {
      icon: Palette,
      name: 'Tailwind CSS',
      description: 'Utility-first CSS framework for rapid UI development',
    },
    {
      icon: Package,
      name: 'shadcn/ui',
      description: 'Beautiful, accessible React components',
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Fast & Responsive',
      description: 'Built with performance in mind, ensuring a smooth experience across all devices.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data is stored securely with proper validation and error handling.',
    },
    {
      icon: Users,
      title: 'User-Friendly',
      description: 'Intuitive interface designed for ease of use and quick adoption.',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-medium mb-6">
            <span className="animate-pulse h-2 w-2 rounded-full bg-emerald-500" />
            About ProductHub
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            A Modern Product Management{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Solution
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ProductHub is a full-stack web application built with cutting-edge technologies
            to help you manage your products efficiently.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Built With Modern Technology</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((tech, index) => (
              <Card key={index} className="border-border/50 hover:border-emerald-500/30 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg mx-auto mb-4">
                    <tech.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{tech.name}</h3>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Why Choose ProductHub?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border/50 bg-card">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 mb-4">
                    <feature.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <Card className="max-w-3xl mx-auto border-border/50 bg-card">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-4">Project Information</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                This project was built as a final assignment for the Enterprise Web Programming course.
                It demonstrates proficiency in modern web development practices including:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Full-stack development with Next.js 15</li>
                <li>Database management with Prisma ORM</li>
                <li>RESTful API design and implementation</li>
                <li>Responsive UI/UX design with Tailwind CSS</li>
                <li>Image upload and file handling</li>
                <li>CRUD operations implementation</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/25">
            <Link href="/products">
              Explore Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
