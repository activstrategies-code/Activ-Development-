'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Target, Users, Zap, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#1a1f36]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-white lg:text-5xl">
              Software Built for <span className="text-[#00d4ff]">YOUR Business</span>
              <br />
              Not the Other Way Around
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
              We're Activ Strategies—a custom software development company on a mission to make
              tailored technology affordable for small businesses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-[#1a1f36] lg:text-4xl">
                Our <span className="text-[#0066ff]">Mission</span>
              </h2>
              <p className="mt-6 text-gray-700 leading-relaxed">
                For too long, small businesses have been forced to choose between expensive custom
                development or settling for off-the-shelf software that doesn't quite fit their needs.
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed">
                We believe every business deserves software that works <em>for them</em>—tools that
                match their unique workflow, not generic solutions that force them to adapt.
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed">
                That's why we created our <span className="font-semibold text-[#0066ff]">App Leasing model</span>:
                to make custom software accessible and affordable, starting at just $299/month.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid gap-6"
            >
              <Card className="border-2 hover:border-[#0066ff] transition-all">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0066ff]/10 flex-shrink-0">
                    <Target className="h-6 w-6 text-[#0066ff]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1f36]">Custom, Not Cookie-Cutter</h3>
                    <p className="mt-2 text-sm text-gray-600">
                      Every project is built specifically for your workflow and requirements
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-[#0066ff] transition-all">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0066ff]/10 flex-shrink-0">
                    <Users className="h-6 w-6 text-[#0066ff]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1f36]">Small Business Focus</h3>
                    <p className="mt-2 text-sm text-gray-600">
                      We understand small business constraints and design solutions accordingly
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-[#0066ff] transition-all">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0066ff]/10 flex-shrink-0">
                    <Zap className="h-6 w-6 text-[#0066ff]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1f36]">Fast & Affordable</h3>
                    <p className="mt-2 text-sm text-gray-600">
                      Launch in weeks, not months, with pricing that actually makes sense
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Believe Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl mb-16">
            What We <span className="text-[#0066ff]">Believe</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                title: 'Software Should Adapt to You',
                description: 'Not the other way around. Your business is unique, and your software should reflect that.',
              },
              {
                title: 'Affordability Matters',
                description: "Custom development shouldn't require a six-figure budget. Our App Leasing model makes it accessible.",
              },
              {
                title: 'Speed to Market is Critical',
                description: 'Small businesses need solutions now, not next year. We deliver working software in weeks.',
              },
              {
                title: 'Transparency Builds Trust',
                description: "No hidden costs, no surprises. You always know what you're getting and what it costs.",
              },
            ].map((belief, index) => (
              <motion.div
                key={belief.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-[#1a1f36]">{belief.title}</h3>
                    <p className="mt-3 text-gray-600">{belief.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl mb-4">
            Industries We <span className="text-[#0066ff]">Serve</span>
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            While we specialize in real estate tools, we've successfully delivered custom solutions across multiple industries
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Real Estate', description: 'Property management, CRM, inspection tools' },
              { name: 'Automotive', description: 'Service tracking, inventory management' },
              { name: 'Construction', description: 'Project management, time tracking' },
              { name: 'Medical', description: 'Patient management, scheduling systems' },
              { name: 'Tech', description: 'Internal tools, automation platforms' },
              { name: 'Retail', description: 'POS systems, inventory tracking' },
              { name: 'Professional Services', description: 'Client portals, project tracking' },
              { name: 'Your Industry', description: 'Custom solutions for any business' },
            ].map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-[#1a1f36]">{industry.name}</h3>
                    <p className="mt-2 text-sm text-gray-600">{industry.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl mb-16">
            Why Choose <span className="text-[#0066ff]">Activ Strategies</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Heart,
                title: 'We Care About Your Success',
                description: "Your success is our success. We're invested in building software that actually solves your problems.",
              },
              {
                icon: Zap,
                title: 'We Move Fast',
                description: 'We know you need solutions yesterday. Our streamlined process gets you up and running quickly.',
              },
              {
                icon: Users,
                title: 'We Speak Your Language',
                description: 'No tech jargon. We communicate clearly and make sure you understand every step of the process.',
              },
            ].map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0066ff]/10">
                  <reason.icon className="h-8 w-8 text-[#0066ff]" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#1a1f36]">{reason.title}</h3>
                <p className="mt-3 text-gray-600">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#1a1f36] to-[#0f1729] py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">
            Ready to work with a partner who gets it?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Let's talk about your workflow challenges and how we can solve them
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
