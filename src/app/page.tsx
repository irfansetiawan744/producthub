'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Package, Zap, Shield, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const features = [
    {
      icon: Package,
      title: 'Product Management',
      description: 'Easily add, edit, and organize your products with our intuitive interface.',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Built with Next.js for optimal performance and blazing-fast page loads.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Shield,
      title: 'Secure Storage',
      description: 'Your product data is safely stored with enterprise-grade security.',
      color: 'from-violet-500 to-purple-600',
    },
    {
      icon: BarChart3,
      title: 'Analytics Ready',
      description: 'Track your inventory and product performance with built-in analytics.',
      color: 'from-rose-500 to-pink-600',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-medium w-fit">
                <span className="animate-pulse h-2 w-2 rounded-full bg-emerald-500" />
                Product Management Made Simple
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Manage Your Products with{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Ease & Style
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                A modern, intuitive product management system that helps you organize, track, and showcase your products effortlessly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Button asChild size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/25 text-lg px-8">
                  <Link href="/products">
                    View Products
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg px-8 border-border/50">
                  <Link href="/products/new">
                    Add New Product
                  </Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-8 pt-8 border-t border-border/50">
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">100%</div>
                  <div className="text-sm text-muted-foreground">Free to Use</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Fast</div>
                  <div className="text-sm text-muted-foreground">Performance</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Secure</div>
                  <div className="text-sm text-muted-foreground">Data Storage</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl blur-3xl" />
              <div className="relative rounded-3xl overflow-hidden border border-border/50 shadow-2xl">
                <Image
                  src="/hero-image.png"
                  alt="Product Management Dashboard"
                  width={672}
                  height={384}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Succeed
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our product management system comes packed with features designed to make your life easier.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group border-border/50 bg-card hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300">
                <CardContent className="p-6">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${feature.color} shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 p-8 md:p-12 lg:p-16">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            <div className="relative text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
                Start managing your products today with our intuitive and powerful system.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-lg px-8 bg-white text-emerald-600 hover:bg-white/90">
                <Link href="/products/new">
                  Create Your First Product
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
                <Package className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-lg">ProductHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} ProductHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
