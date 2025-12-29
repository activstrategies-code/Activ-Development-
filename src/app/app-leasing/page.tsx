'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { DollarSign, TrendingUp, Shield, Package, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AppLeasingPage() {
  return (
    <div className="min-h-screen bg-[#1a1f36]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0066ff]/20"
          >
            <Package className="h-10 w-10 text-[#00d4ff]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-4xl font-bold text-white lg:text-5xl"
          >
            <span className="text-[#00d4ff]">App Leasing</span>
            <br />
            The Smart Way to Own Custom Software
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto"
          >
            Get custom software for as little as <span className="text-2xl font-bold text-white">$299/month</span>.
            <br />
            Own it later, or walk away. No massive upfront costs.
          </motion.p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl">
            How <span className="text-[#0066ff]">App Leasing</span> Works
          </h2>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                <CardContent className="p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0066ff]/10">
                    <DollarSign className="h-7 w-7 text-[#0066ff]" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#1a1f36]">Pay Monthly</h3>
                  <p className="mt-3 text-sm text-gray-600">
                    Start with affordable monthly payments instead of a huge upfront investment.
                    We build your custom software and you pay as you go.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                <CardContent className="p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0066ff]/10">
                    <TrendingUp className="h-7 w-7 text-[#0066ff]" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#1a1f36]">Own It Later</h3>
                  <p className="mt-3 text-sm text-gray-600">
                    After 12-24 months (depending on your plan), you can buy the software outright
                    for a reduced price and stop monthly payments.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                <CardContent className="p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0066ff]/10">
                    <Shield className="h-7 w-7 text-[#0066ff]" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#1a1f36]">Or Walk Away</h3>
                  <p className="mt-3 text-sm text-gray-600">
                    If your needs change or the software isn't working out, simply cancel.
                    No long-term contracts or penalties.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl mb-16">
            App Leasing vs. <span className="text-[#0066ff]">Traditional Development</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Traditional Development */}
            <Card className="border-2 border-red-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-[#1a1f36] mb-6">Traditional Development</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">$15,000 - $100,000+ upfront</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">6-12 months before launch</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Stuck with what you paid for</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Maintenance costs extra</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">High risk if requirements change</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* App Leasing */}
            <Card className="border-4 border-[#0066ff] shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-[#0066ff] mb-6">App Leasing</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Start at $299/month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Launch in 4-8 weeks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Cancel anytime if needs change</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Updates & support included</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-[#0066ff] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Option to own after 12-24 months</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl mb-4">
            Perfect for <span className="text-[#0066ff]">Small Businesses</span>
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Our App Leasing model makes custom software accessible to businesses that couldn't afford traditional development costs.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Cash Flow Friendly',
                description: 'Preserve capital for other business needs',
              },
              {
                title: 'Test & Validate',
                description: 'Make sure it works before committing long-term',
              },
              {
                title: 'Stay Flexible',
                description: 'Adapt as your business evolves',
              },
              {
                title: 'No Surprises',
                description: 'Predictable monthly costs you can budget for',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-[#1a1f36]">{benefit.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#1a1f36] to-[#0f1729] py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">
            Ready to get started with App Leasing?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Book a free consultation to discuss your project and get a custom quote
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-[#0066ff] hover:bg-[#0052cc] text-white"
          >
            <Link href="/consultation">Book Free Consultation</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
