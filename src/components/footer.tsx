import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1a1f36] text-gray-300">
      <div className="container mx-auto px-4 py-12 lg:px-8 inline-flex">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services#mobile" className="hover:text-white transition-colors">
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link href="/services#web" className="hover:text-white transition-colors">
                  Web Platforms
                </Link>
              </li>
              <li>
                <Link href="/services#workflow" className="hover:text-white transition-colors">
                  Workflow Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Industries</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/industries#automotive" className="hover:text-white transition-colors">
                  Automotive
                </Link>
              </li>
              <li>
                <Link href="/industries#construction" className="hover:text-white transition-colors">
                  Construction
                </Link>
              </li>
              <li>
                <Link href="/industries#medical" className="hover:text-white transition-colors">
                  Medical
                </Link>
              </li>
              <li>
                <Link href="/industries#tech" className="hover:text-white transition-colors">
                  Tech
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:hello@activstrategies.com" className="hover:text-white transition-colors">
                  hello@activstrategies.com
                </a>
              </li>
              <li className="flex gap-4 pt-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#0066ff] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#0066ff] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Developer */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Developer</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Activ Strategies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
