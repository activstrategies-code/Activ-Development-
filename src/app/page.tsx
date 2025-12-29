'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { AlertTriangle, Link as LinkIcon, Wrench, Package, Puzzle, Building, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/30">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(to right, rgb(59 130 246 / 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgb(59 130 246 / 0.1) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }} />
          </div>
        </div>

        <div className="container relative mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
          >
            Stop Wrestling With Software That
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Doesn't Fit Your Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-gray-700 sm:text-xl"
          >
            <span className="text-blue-600 font-semibold">Custom applications</span> built for{' '}
            <span className="text-blue-600 font-semibold">YOUR workflow</span>, starting at
            <br />
            <span className="text-2xl font-bold text-gray-900">$299/month</span> with our unique App Leasing model
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10"
          >
            <Button
              asChild
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto shadow-lg shadow-blue-600/25"
            >
              <Link href="/consultation">Book Free Consultation</Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-4 text-sm text-gray-600"
          >
            Join 47+ small businesses who chose customization over compromise
          </motion.p>
        </div>

        {/* Pain Points Cards */}
        <div className="container relative mx-auto mt-16 max-w-5xl">
          <div className="grid gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Card className="bg-white border-2 border-red-200 hover:border-red-300 hover:shadow-lg transition-all">
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                    <AlertTriangle className="h-8 w-8 text-red-600" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-900">
                    Paying for features
                    <br />
                    you never use
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <Card className="bg-white border-2 border-red-200 hover:border-red-300 hover:shadow-lg transition-all">
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                    <LinkIcon className="h-8 w-8 text-red-600" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-900">
                    Training staff on complex
                    <br />
                    enterprise software
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <Card className="bg-white border-2 border-red-200 hover:border-red-300 hover:shadow-lg transition-all">
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                    <Wrench className="h-8 w-8 text-red-600" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-900">
                    Workflow doesn't
                    <br />
                    match your process
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We're Different Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold text-gray-900 lg:text-5xl">
            How We're <span className="text-blue-600">Different</span>
          </h2>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* App Leasing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-100">
                <Package className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                <span className="text-blue-600">$299</span>/mo
              </h3>
              <p className="mt-2 text-sm font-semibold text-gray-900">App Leasing</p>
              <p className="mt-2 text-sm text-gray-600">
                Own it later or walk away
              </p>
            </motion.div>

            {/* 100% Customized */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-100">
                <Puzzle className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">100% Customized</h3>
              <p className="mt-2 text-sm font-semibold text-gray-900">Built for YOUR exact workflow</p>
              <p className="mt-2 text-sm text-gray-600">
                No feature bloat or unnecessary complexity
              </p>
            </motion.div>

            {/* Small Business Focus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-100">
                <Building className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Small Business Focus</h3>
              <p className="mt-2 text-sm font-semibold text-gray-900">No enterprise bloat</p>
              <p className="mt-2 text-sm text-gray-600">
                Simple, powerful tools that work
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Real Estate Tools Section */}
      <section className="bg-gradient-to-b from-blue-50/30 to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold text-gray-900 lg:text-5xl">
            Real Estate Tools <span className="text-blue-600">We've Built</span>
          </h2>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center"
            >
              <div className="relative">
                <Image
                  src="/images/generated/real-estate-property-card-app.png"
                  alt="Property Listing App"
                  width={300}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <Image
                  src="/images/generated/real-estate-crm-dashboard-app.png"
                  alt="CRM Dashboard App"
                  width={300}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-center"
            >
              <div className="relative">
                <Image
                  src="/images/generated/real-estate-inspection-checklist-app.png"
                  alt="Inspection Checklist App"
                  width={300}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <Link href="/real-estate-tools">See All Real Estate Solutions</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold text-gray-900 lg:text-5xl">
            <span className="text-blue-600">Pricing</span>
          </h2>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Starter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="relative border-2 border-gray-300 hover:border-blue-600 hover:shadow-lg transition-all bg-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">$299</span>
                    <span className="text-gray-600">/mo</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom mobile app</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">3 user accounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Monthly iterations</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-8 w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                  >
                    <Link href="/consultation">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Growth (Popular) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="relative border-4 border-blue-600 shadow-2xl scale-105 bg-white">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900">Growth</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">$599</span>
                    <span className="text-gray-600">/mo</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom web platform</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Unlimited user accounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Prioritized support</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Bi-weekly iterations</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25"
                  >
                    <Link href="/consultation">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Enterprise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="relative border-2 border-gray-300 hover:border-blue-600 hover:shadow-lg transition-all bg-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900">Enterprise</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">$999</span>
                    <span className="text-gray-600">/mo</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Full ecosystem (Web+App)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Dedicated project manager</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">24/7 support</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom integrations</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-8 w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                  >
                    <Link href="/consultation">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-500 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-white lg:text-5xl"
          >
            Ready to build software that actually fits your business?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-blue-50"
          >
            Book a free consultation and discover how our App Leasing model
            <br />
            makes custom software affordable for small businesses
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10"
          >
            <Button
              asChild
              size="lg"
              className="bg-white hover:bg-gray-50 text-blue-600 text-lg px-8 py-6 h-auto shadow-lg"
            >
              <Link href="/consultation">Book Free Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
