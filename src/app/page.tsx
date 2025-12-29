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
    <div className="min-h-screen bg-[#1a1f36]">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f36] via-[#1a1f36] to-[#0f1729]">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(to right, #0066ff 1px, transparent 1px), linear-gradient(to bottom, #0066ff 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }} />
          </div>
        </div>

        <div className="container relative mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Stop Wrestling With Software That
            <br />
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
              Doesn't Fit Your Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-gray-300 sm:text-xl"
          >
            <span className="text-[#00d4ff] font-semibold">Custom applications</span> built for{' '}
            <span className="text-[#00d4ff] font-semibold">YOUR workflow</span>, starting at
            <br />
            <span className="text-2xl font-bold text-white">$299/month</span> with our unique App Leasing model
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
              className="bg-[#0066ff] hover:bg-[#0052cc] text-white text-lg px-8 py-6 h-auto"
            >
              <Link href="/consultation">Book Free Consultation</Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-4 text-sm text-gray-400"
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
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
                    <AlertTriangle className="h-8 w-8 text-red-400" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-white">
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
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
                    <LinkIcon className="h-8 w-8 text-red-400" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-white">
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
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20">
                    <Wrench className="h-8 w-8 text-red-400" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-white">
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
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold text-[#1a1f36] lg:text-5xl">
            How We're <span className="text-[#0066ff]">Different</span>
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
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0066ff]/10">
                <Package className="h-10 w-10 text-[#0066ff]" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#1a1f36]">
                <span className="text-[#0066ff]">$299</span>/mo
              </h3>
              <p className="mt-2 text-sm font-semibold text-[#1a1f36]">App Leasing</p>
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
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0066ff]/10">
                <Puzzle className="h-10 w-10 text-[#0066ff]" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#1a1f36]">100% Customized</h3>
              <p className="mt-2 text-sm font-semibold text-[#1a1f36]">Built for YOUR exact workflow</p>
              <p className="mt-2 text-sm text-gray-600">
                for YOUR exact workflow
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
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0066ff]/10">
                <Building className="h-10 w-10 text-[#0066ff]" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#1a1f36]">Small Business Focus</h3>
              <p className="mt-2 text-sm font-semibold text-[#1a1f36]">No enterprise bloat</p>
              <p className="mt-2 text-sm text-gray-600">
                - No enterprise bloat
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Real Estate Tools Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold text-[#1a1f36] lg:text-5xl">
            Real Estate Tools <span className="text-[#0066ff]">We've Built</span>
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
              className="border-[#0066ff] text-[#0066ff] hover:bg-[#0066ff] hover:text-white"
            >
              <Link href="/real-estate-tools">See All Real Estate Solutions</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-bold text-[#1a1f36] lg:text-5xl">
            <span className="text-[#0066ff]">Pricing</span>
          </h2>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Starter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="relative border-2 border-gray-200 hover:border-[#0066ff] transition-all">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#1a1f36]">Starter</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-[#1a1f36]">$299</span>
                    <span className="text-gray-600">/mo</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom mobile app</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">3 user accounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Monthly iterations</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    className="mt-8 w-full border-2 border-[#0066ff] bg-transparent text-[#0066ff] hover:bg-[#0066ff] hover:text-white"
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
              <Card className="relative border-4 border-[#0066ff] shadow-xl scale-105">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#0066ff] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#1a1f36]">Growth</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-[#1a1f36]">$599</span>
                    <span className="text-gray-600">/mo</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom web platform</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Unlimited user accounts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Prioritized support</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Bi-weekly iterations</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    className="mt-8 w-full bg-[#0066ff] hover:bg-[#0052cc] text-white"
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
              <Card className="relative border-2 border-gray-200 hover:border-[#0066ff] transition-all">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#1a1f36]">Enterprise</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-[#1a1f36]">$999</span>
                    <span className="text-gray-600">/mo</span>
                  </div>
                  <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Full ecosystem (Web+App)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Dedicated project manager</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">24/7 support</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Custom integrations</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    className="mt-8 w-full border-2 border-[#0066ff] bg-transparent text-[#0066ff] hover:bg-[#0066ff] hover:text-white"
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
      <section className="bg-gradient-to-br from-[#1a1f36] to-[#0f1729] py-20 px-4">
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
            className="mt-6 text-lg text-gray-300"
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
              className="bg-[#0066ff] hover:bg-[#0052cc] text-white text-lg px-8 py-6 h-auto"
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
