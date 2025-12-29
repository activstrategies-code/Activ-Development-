'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Smartphone, Globe, Workflow, Database, FileText, Cog } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Smartphone,
    title: 'Mobile Applications',
    description: 'Native and cross-platform mobile apps built for iOS and Android that match your exact workflow requirements.',
    features: [
      'Custom UI/UX design',
      'Offline functionality',
      'Push notifications',
      'Real-time sync',
    ],
  },
  {
    icon: Globe,
    title: 'Web Platforms',
    description: 'Modern, responsive web applications that work seamlessly across all devices and browsers.',
    features: [
      'Progressive Web Apps (PWA)',
      'Responsive design',
      'API integrations',
      'Cloud hosting',
    ],
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Custom tools that automate repetitive tasks and streamline your business processes.',
    features: [
      'Process automation',
      'Task management',
      'Approval workflows',
      'Reporting dashboards',
    ],
  },
  {
    icon: Database,
    title: 'Custom SaaS Tools',
    description: 'Build your own software-as-a-service platform tailored to your industry and customers.',
    features: [
      'Multi-tenant architecture',
      'User management',
      'Billing integration',
      'Analytics & metrics',
    ],
  },
  {
    icon: FileText,
    title: 'Information Collection Sites',
    description: 'Smart forms and data collection tools that integrate with your existing systems.',
    features: [
      'Custom form builders',
      'Data validation',
      'CRM integration',
      'Export & reporting',
    ],
  },
  {
    icon: Cog,
    title: 'System Integrations',
    description: 'Connect your existing tools and create seamless data flow between platforms.',
    features: [
      'API development',
      'Third-party integrations',
      'Data migration',
      'Webhook automation',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#1a1f36]">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-white lg:text-5xl"
          >
            <span className="text-[#00d4ff]">Custom Software</span> Solutions
            <br />
            Built for Your Business
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto"
          >
            From mobile apps to web platforms, we build custom software that adapts to YOUR workflow—not the other way around.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-gradient-to-b from-[#f7f9fc] to-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-[#0066ff] transition-all">
                  <CardContent className="p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0066ff]/10">
                      <service.icon className="h-7 w-7 text-[#0066ff]" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[#1a1f36]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-600">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-[#1a1f36] lg:text-4xl">
            Our <span className="text-[#0066ff]">Development Process</span>
          </h2>

          <div className="mt-16 grid gap-8 md:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0066ff] text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1a1f36]">Discovery</h3>
              <p className="mt-2 text-sm text-gray-600">
                We learn about your workflow and pain points
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0066ff] text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1a1f36]">Design</h3>
              <p className="mt-2 text-sm text-gray-600">
                Create wireframes and prototypes for your approval
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0066ff] text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1a1f36]">Build</h3>
              <p className="mt-2 text-sm text-gray-600">
                Develop your custom solution with regular check-ins
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0066ff] text-2xl font-bold text-white">
                4
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1a1f36]">Launch</h3>
              <p className="mt-2 text-sm text-gray-600">
                Deploy and support with ongoing maintenance
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#1a1f36] to-[#0f1729] py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">
            Ready to discuss your project?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Schedule a free consultation to learn how we can help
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
