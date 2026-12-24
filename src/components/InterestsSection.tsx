/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Database, Heart, BookOpen } from 'lucide-react';
import { researchInterests } from '../data';
import { getResearch, hasPortfolioApi } from '../api/portfolioApi';
import type { ResearchInterest } from '../types';

export default function InterestsSection() {
  const [researchItems, setResearchItems] = useState<ResearchInterest[]>(researchInterests);

  useEffect(() => {
    if (!hasPortfolioApi) return;

    getResearch()
      .then(setResearchItems)
      .catch((error) => {
        console.warn('Using static research data because the backend is unavailable.', error);
      });
  }, []);
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-petal-pink" />;
      case 'Database':
        return <Database className="w-5 h-5 text-soft-periwinkle" />;
      case 'Heart':
        return <Heart className="w-5 h-5 text-rose-ink" />;
      default:
        return <BookOpen className="w-5 h-5 text-deep-plum" />;
    }
  };

  return (
    <section id="interests" className="py-16 bg-lilac-mist relative overflow-hidden">
      {/* Editorial floating accent shapes */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-soft-blossom/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-soft-wisteria/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-6">
          
          {/* Left: Philosophy block and magazine callout */}
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-widest text-petal-pink font-semibold block">
              06 / Academic Inquiry
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep-plum leading-tight">
              Research & Future <span className="font-script text-petal-pink text-4xl italic font-normal">Endeavors</span>
            </h2>
            <div className="w-16 h-1 bg-petal-pink rounded-full" />

            <p className="font-sans text-sm sm:text-base text-deep-plum/80 leading-relaxed pt-2">
              I’m interested in questions at the boundary between technical systems and human understanding. Some are active experiments; others are directions I want to investigate more rigorously.
            </p>
          </div>

          {/* Right: Listed specific areas with beautiful icons */}
          <div className="">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {researchItems.map((interest, index) => (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  key={interest.id}
                  className="bg-ivory border border-thistle/45 hover:border-petal-pink/30 p-4 rounded-lg shadow-xs flex gap-3 items-start sticker-shadow-hover"
                >
                  <div className="w-9 h-9 rounded-full bg-soft-wisteria text-rose-ink flex items-center justify-center border border-petal-pink/15 shrink-0">
                    {getIcon(interest.iconName)}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-serif font-bold text-base text-deep-plum">
                      {interest.title}
                    </h4>
                    <p className="font-sans text-xs text-deep-plum/80 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
