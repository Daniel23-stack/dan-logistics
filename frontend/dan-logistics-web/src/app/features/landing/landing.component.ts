import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <!-- Animated Background -->
      <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute top-1/2 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
        <div class="absolute bottom-20 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 2s"></div>
      </div>

      <!-- Navigation -->
      <nav class="relative z-10 flex items-center justify-between px-6 lg:px-20 py-6">
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
            <!-- Heroicon: cube -->
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6 text-white">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
          </div>
          <span class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">DanLogistics</span>
        </div>
        <div class="hidden md:flex items-center gap-8">
          <a href="#features" class="text-slate-300 hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" class="text-slate-300 hover:text-white transition-colors">How It Works</a>
          <a href="#pricing" class="text-slate-300 hover:text-white transition-colors">Pricing</a>
          <a href="#testimonials" class="text-slate-300 hover:text-white transition-colors">Testimonials</a>
        </div>
        <div class="flex items-center gap-4">
          <a routerLink="/login" class="text-slate-300 hover:text-white transition-colors">Sign In</a>
          <a routerLink="/register" class="btn btn-primary btn-sm">Get Started</a>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="relative z-10 px-6 lg:px-20 pt-20 pb-32">
        <div class="max-w-6xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm mb-8">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Trusted by 500+ businesses worldwide
          </div>
          
          <h1 class="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Logistics Made
            <span class="bg-gradient-to-r from-primary via-cyan-400 to-secondary bg-clip-text text-transparent"> Simple</span>
          </h1>
          
          <p class="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Streamline your supply chain with our powerful logistics platform. 
            Track shipments in real-time, manage inventory effortlessly, and deliver exceptional customer experiences.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a routerLink="/register" class="btn btn-primary btn-lg gap-2 shadow-lg shadow-primary/25">
              Start Free Trial
              <!-- Heroicon: arrow-right -->
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a href="#demo" class="btn btn-outline btn-lg border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-slate-500">
              <!-- Heroicon: play-circle -->
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5 mr-2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
              </svg>
              Watch Demo
            </a>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-slate-700/50">
            @for (stat of stats; track stat.label) {
              <div class="text-center">
                <div class="text-3xl lg:text-4xl font-bold text-white">{{ stat.value }}</div>
                <div class="text-slate-400 mt-1">{{ stat.label }}</div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Trusted By -->
      <section class="relative z-10 py-12 border-y border-slate-700/50 bg-slate-900/50">
        <div class="max-w-6xl mx-auto px-6">
          <p class="text-center text-slate-500 text-sm mb-8">TRUSTED BY INDUSTRY LEADERS</p>
          <div class="flex flex-wrap justify-center items-center gap-12 opacity-50">
            @for (company of companies; track company) {
              <div class="text-2xl font-bold text-slate-400">{{ company }}</div>
            }
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="relative z-10 py-24 px-6 lg:px-20">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p class="text-slate-400 max-w-2xl mx-auto">
              Powerful features to manage your entire logistics operation from a single dashboard
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (feature of features; track feature.title) {
              <div class="group p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
                <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span [innerHTML]="feature.icon" class="w-7 h-7 text-primary"></span>
                </div>
                <h3 class="text-xl font-semibold text-white mb-3">{{ feature.title }}</h3>
                <p class="text-slate-400">{{ feature.description }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section id="how-it-works" class="relative z-10 py-24 px-6 lg:px-20 bg-slate-900/50">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p class="text-slate-400 max-w-2xl mx-auto">
              Get started in minutes with our simple onboarding process
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (step of steps; track step.number; let i = $index) {
              <div class="relative">
                @if (i < steps.length - 1) {
                  <div class="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent"></div>
                }
                <div class="relative text-center">
                  <div class="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-white mb-6 shadow-lg shadow-primary/25">
                    {{ step.number }}
                  </div>
                  <h3 class="text-xl font-semibold text-white mb-3">{{ step.title }}</h3>
                  <p class="text-slate-400">{{ step.description }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Pricing Section -->
      <section id="pricing" class="relative z-10 py-24 px-6 lg:px-20">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p class="text-slate-400 max-w-2xl mx-auto">
              Choose the plan that fits your business needs
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (plan of plans; track plan.name) {
              <div class="relative p-8 rounded-2xl border transition-all duration-300"
                   [class]="plan.featured ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/50 scale-105' : 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600'">
                @if (plan.featured) {
                  <div class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-sm font-medium text-white">
                    Most Popular
                  </div>
                }
                <div class="text-center mb-8">
                  <h3 class="text-xl font-semibold text-white mb-2">{{ plan.name }}</h3>
                  <div class="text-4xl font-bold text-white mb-1">
                    {{ plan.price }}
                    <span class="text-lg text-slate-400 font-normal">/month</span>
                  </div>
                  <p class="text-slate-400 text-sm">{{ plan.description }}</p>
                </div>
                <ul class="space-y-4 mb-8">
                  @for (feature of plan.features; track feature) {
                    <li class="flex items-center gap-3 text-slate-300">
                      <!-- Heroicon: check -->
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="h-5 w-5 text-primary flex-shrink-0">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      {{ feature }}
                    </li>
                  }
                </ul>
                <a routerLink="/register" 
                   class="btn w-full"
                   [class]="plan.featured ? 'btn-primary' : 'btn-outline border-slate-600 hover:bg-slate-700'">
                  Get Started
                </a>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section id="testimonials" class="relative z-10 py-24 px-6 lg:px-20 bg-slate-900/50">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
            <p class="text-slate-400 max-w-2xl mx-auto">
              Join thousands of satisfied businesses using DanLogistics
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (testimonial of testimonials; track testimonial.name) {
              <div class="p-8 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div class="flex gap-1 mb-4">
                  @for (star of [1,2,3,4,5]; track star) {
                    <!-- Heroicon: star (solid) -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5 text-yellow-400">
                      <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd" />
                    </svg>
                  }
                </div>
                <p class="text-slate-300 mb-6 italic">"{{ testimonial.quote }}"</p>
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                    {{ testimonial.name[0] }}
                  </div>
                  <div>
                    <div class="font-semibold text-white">{{ testimonial.name }}</div>
                    <div class="text-sm text-slate-400">{{ testimonial.role }}</div>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="relative z-10 py-24 px-6 lg:px-20">
        <div class="max-w-4xl mx-auto text-center">
          <div class="p-12 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20">
            <h2 class="text-4xl font-bold text-white mb-4">Ready to Transform Your Logistics?</h2>
            <p class="text-slate-300 mb-8 max-w-xl mx-auto">
              Join over 500 businesses that trust DanLogistics to power their supply chain operations.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a routerLink="/register" class="btn btn-primary btn-lg">
                Start Your Free Trial
              </a>
              <a href="mailto:sales&#64;danlogistics.com" class="btn btn-outline btn-lg border-slate-500 text-slate-300">
                Contact Sales
              </a>
            </div>
            <p class="text-slate-400 text-sm mt-6">No credit card required • 14-day free trial • Cancel anytime</p>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="relative z-10 border-t border-slate-700/50 py-16 px-6 lg:px-20">
        <div class="max-w-6xl mx-auto">
          <div class="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div class="flex items-center gap-2 mb-4">
                <div class="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <!-- Heroicon: cube -->
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5 text-white">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                  </svg>
                </div>
                <span class="text-xl font-bold text-white">DanLogistics</span>
              </div>
              <p class="text-slate-400 text-sm">
                Making logistics simple for businesses of all sizes.
              </p>
            </div>
            
            <div>
              <h4 class="font-semibold text-white mb-4">Product</h4>
              <ul class="space-y-2 text-slate-400">
                <li><a href="#features" class="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" class="hover:text-white transition-colors">Pricing</a></li>
                <li><a routerLink="/developers" class="hover:text-white transition-colors">API</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-semibold text-white mb-4">Company</h4>
              <ul class="space-y-2 text-slate-400">
                <li><a href="#" class="hover:text-white transition-colors">About</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-semibold text-white mb-4">Legal</h4>
              <ul class="space-y-2 text-slate-400">
                <li><a href="#" class="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div class="pt-8 border-t border-slate-700/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-slate-400 text-sm">© 2026 DanLogistics. All rights reserved.</p>
            <div class="flex gap-4">
              <a href="#" class="text-slate-400 hover:text-white transition-colors">
                <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" class="text-slate-400 hover:text-white transition-colors">
                <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" class="text-slate-400 hover:text-white transition-colors">
                <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class LandingComponent {
  stats = [
    { value: '500+', label: 'Active Businesses' },
    { value: '2M+', label: 'Shipments Tracked' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '24/7', label: 'Support' },
  ];

  companies = ['TechCorp', 'GlobalShip', 'FastTrack', 'MegaStore', 'QuickDeliver'];

  features = [
    {
      title: 'Real-Time Tracking',
      description: 'Track every shipment in real-time with live GPS updates and instant notifications.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>'
    },
    {
      title: 'Smart Inventory',
      description: 'Automated inventory management with low-stock alerts and demand forecasting.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>'
    },
    {
      title: 'Order Management',
      description: 'Streamline order processing from placement to delivery with automated workflows.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" /></svg>'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Gain insights with powerful analytics and customizable reports.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>'
    },
    {
      title: 'API Integration',
      description: 'Connect with your existing systems through our powerful REST API.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>'
    },
    {
      title: 'Multi-Carrier Support',
      description: 'Connect with all major carriers and compare rates instantly.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>'
    },
  ];

  steps = [
    {
      number: '1',
      title: 'Create Account',
      description: 'Sign up in seconds with just your email. No credit card required.'
    },
    {
      number: '2',
      title: 'Connect Systems',
      description: 'Integrate with your existing tools using our simple API or pre-built connectors.'
    },
    {
      number: '3',
      title: 'Start Shipping',
      description: 'Begin managing your logistics with real-time tracking and automation.'
    },
  ];

  plans = [
    {
      name: 'Starter',
      price: '$49',
      description: 'Perfect for small businesses',
      featured: false,
      features: [
        'Up to 500 shipments/month',
        'Real-time tracking',
        'Basic analytics',
        'Email support',
        '1 user'
      ]
    },
    {
      name: 'Professional',
      price: '$149',
      description: 'For growing businesses',
      featured: true,
      features: [
        'Up to 5,000 shipments/month',
        'Advanced tracking & alerts',
        'Full analytics suite',
        'Priority support',
        '10 users',
        'API access'
      ]
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large operations',
      featured: false,
      features: [
        'Unlimited shipments',
        'Custom integrations',
        'Dedicated account manager',
        '24/7 phone support',
        'Unlimited users',
        'SLA guarantee'
      ]
    },
  ];

  testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Operations Director, TechCorp',
      quote: 'DanLogistics transformed our supply chain. We reduced delivery times by 40% and cut costs significantly.'
    },
    {
      name: 'Michael Chen',
      role: 'CEO, FastTrack Retail',
      quote: 'The real-time tracking and analytics have given us visibility we never had before. Game changer!'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Logistics Manager, GlobalShip',
      quote: 'Finally, a logistics platform that actually works. The integration was seamless and support is fantastic.'
    },
  ];
}

