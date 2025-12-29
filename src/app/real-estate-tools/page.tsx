'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import {
  Home,
  Users,
  ClipboardCheck,
  Calendar,
  DollarSign,
  MapPin,
  FileText,
  TrendingUp,
  Check,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const realEstateSolutions = [
  {
    icon: Home,
    title: 'Property Listing Management',
    description: 'Custom mobile and web apps for showcasing properties with beautiful galleries, virtual tours, and instant updates.',
    features: [
      'High-resolution photo galleries',
      'Virtual tour integration',
      'Real-time listing updates',
      'Mobile-optimized viewing',
      'Client favorite lists'
    ],
    image: '/images/generated/real-estate-property-card-app.png'
  },
  {
    icon: Users,
    title: 'Client Relationship Management',
    description: 'Track leads, manage client interactions, and nurture relationships with a CRM built specifically for real estate professionals.',
    features: [
      'Lead tracking & scoring',
      'Automated follow-up reminders',
      'Communication history',
      'Deal pipeline visualization',
      'Client preference tracking'
    ],
    image: '/images/generated/real-estate-crm-dashboard-app.png'
  },
  {
    icon: ClipboardCheck,
    title: 'Property Inspection Tools',
    description: 'Digital inspection checklists that make walkthroughs faster and more thorough, with photo documentation built in.',
    features: [
      'Customizable checklists',
      'Photo & video capture',
      'Voice notes',
      'Instant report generation',
      'Cloud synchronization'
    ],
    image: '/images/generated/real-estate-inspection-checklist-app.png'
  },
  {
    icon: Calendar,
    title: 'Showing Scheduler',
    description: 'Streamline property showings with smart scheduling that syncs with your calendar and sends automatic reminders.',
    features: [
      'Calendar integration',
      'Automated client reminders',
      'Route optimization',
      'Availability management',
      'Showing feedback collection'
    ]
  },
  {
    icon: DollarSign,
    title: 'Commission Calculator',
    description: 'Instantly calculate commissions, splits, and fees with customizable formulas for your brokerage.',
    features: [
      'Custom commission structures',
      'Automatic split calculations',
      'Fee tracking',
      'Historical commission reports',
      'Export to accounting software'
    ]
  },
  {
    icon: MapPin,
    title: 'Market Area Mapper',
    description: 'Visualize market data, property locations, and territories on interactive maps.',
    features: [
      'Property location mapping',
      'Market heat maps',
      'Neighborhood insights',
      'School district overlays',
      'Custom territory boundaries'
    ]
  },
  {
    icon: FileText,
    title: 'Document Management',
    description: 'Securely store, organize, and share contracts, disclosures, and closing documents.',
    features: [
      'Secure cloud storage',
      'E-signature integration',
      'Document templates',
      'Version control',
      'Client portal access'
    ]
  },
  {
    icon: TrendingUp,
    title: 'Market Analytics Dashboard',
    description: 'Track market trends, price movements, and inventory levels with real-time data visualization.',
    features: [
      'Price trend analysis',
      'Days on market tracking',
      'Comparative market analysis',
      'Inventory reports',
      'Custom market alerts'
    ]
  }
];

export default function RealEstateToolsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/30 to-white">
      <Navigation />

      {/* Hero Section with Blurred Background Image */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/uploads/6fe1b464-3afa-41b0-b46d-dab98cd1542f.jpg"
            alt="Real Estate Background"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay with strong blur and brightness */}
          <div className="absolute inset-0 bg-white/85 backdrop-blur-2xl" />
          {/* Additional gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-transparent to-white/50" />
        </div>

        <div className="container relative z-10 mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 mb-6"
          >
            <Home className="h-4 w-4" />
            Real Estate Solutions
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
          >
            Custom Software for
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Real Estate Professionals
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-gray-700 sm:text-xl max-w-3xl mx-auto"
          >
            We specialize in building tools that help agents, brokers, and property managers
            work smarter. From mobile apps to web platforms, every solution is customized
            to your exact workflow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto shadow-lg shadow-blue-600/25"
            >
              <Link href="/consultation">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8 py-6 h-auto"
            >
              <Link href="/app-leasing">
                Learn About App Leasing
              </Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-sm text-gray-600"
          >
            Starting at $299/month with our App Leasing model
          </motion.p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 lg:text-5xl">
              Complete Suite of <span className="text-blue-600">Real Estate Tools</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Each solution is fully customized to match your branding, workflow, and business needs.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {realEstateSolutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300 bg-white">
                  <CardContent className="p-8">
                    {/* Icon and Title */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 flex-shrink-0">
                        <solution.icon className="h-7 w-7 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          {solution.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 mb-6">
                      {solution.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-6">
                      {solution.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Optional Image Preview */}
                    {solution.image && (
                      <div className="mt-6 flex justify-center">
                        <div className="relative w-48 h-96">
                          <Image
                            src={solution.image}
                            alt={solution.title}
                            width={192}
                            height={384}
                            className="rounded-2xl shadow-lg"
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Custom Section */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-500 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-white lg:text-5xl">
              Why Custom Real Estate Software?
            </h2>
            <p className="mt-6 text-lg text-blue-50 max-w-3xl mx-auto">
              Off-the-shelf solutions force you to adapt your business to their workflow.
              We build software that adapts to <span className="font-bold text-white">YOUR</span> way of working.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-white mb-2">100%</div>
                  <div className="text-blue-100 font-medium">Customized to Your Workflow</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-white mb-2">$299</div>
                  <div className="text-blue-100 font-medium">Starting Monthly Price</div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-white mb-2">2-4</div>
                  <div className="text-blue-100 font-medium">Weeks to Launch</div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-gray-900 lg:text-5xl"
          >
            Ready to Build Your Custom Real Estate Solution?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-gray-600"
          >
            Book a free consultation to discuss your needs and discover how our
            App Leasing model makes custom software affordable.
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
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 h-auto shadow-lg shadow-blue-600/25"
            >
              <Link href="/consultation">
                Book Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
