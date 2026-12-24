/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Braces, Cpu, Database, Layout, Sliders, Sparkles } from 'lucide-react';
import { skillsData } from '../data';
import { getSkills, hasPortfolioApi } from '../api/portfolioApi';
import type { SkillCategory } from '../types';

// Custom technical commentary from Pelin's computer engineering experience
const skillCommentaries: Record<string, { note: string; project: string }> = {
  Java: {
    note: 'I use Java to practice object-oriented programming, backend concepts, and structured application design.',
    project: 'CodeYourTree and coursework'
  },
  Python: {
    note: 'I use Python for data work, machine learning experiments, and research-oriented programming.',
    project: 'Music Genre Detection and AI research work'
  },
  'C / C++': {
    note: 'I use C and C++ for systems programming, data structures, and memory-aware implementation.',
    project: 'Secure SSH Tunneling Simulation Engine'
  },
  'Node.js': {
    note: 'I use Node.js to build server-side functionality and connect applications to APIs and data.',
    project: 'Overengineering Detector'
  },
  Express: {
    note: 'I use Express to organize routes, request handling, and API responses in Node.js applications.',
    project: 'Overengineering Detector'
  },
  'REST APIs': {
    note: 'I design and work with REST APIs to connect frontend interfaces, backend logic, and databases.',
    project: 'Portfolio API and full-stack projects'
  },
  HTML: {
    note: 'I use HTML to structure accessible, semantic web interfaces.',
    project: 'Portfolio and web projects'
  },
  CSS: {
    note: 'I use CSS to create responsive, polished interfaces with attention to layout and visual clarity.',
    project: 'Portfolio and web projects'
  },
  PostgreSQL: {
    note: 'I use PostgreSQL for relational data modeling, queries, and persistent application data.',
    project: 'AuraBoard and CodeYourTree'
  },
  'Microsoft SQL Server': {
    note: 'I use Microsoft SQL Server for relational database design and SQL querying.',
    project: 'Database coursework'
  },
  Pandas: {
    note: 'I use Pandas for cleaning, exploring, and preparing datasets for analysis and machine learning.',
    project: 'Data science coursework and experiments'
  },
  PyTorch: {
    note: 'I use PyTorch to explore neural-network ideas and implement deep-learning experiments.',
    project: 'Generative XAI ADHD-EEG project'
  },
  TensorFlow: {
    note: 'I use TensorFlow for machine-learning workflows and model experimentation.',
    project: 'Music Genre Detection'
  }
};

// Short row labels for the API categories.
const categoryLabels: Record<string, string> = {
  'Protecting Boundaries': 'Protecting Boundaries',
  'Modeling Persistent State': 'Persistent State',
  'Understanding Data Flow': 'Data Flow',
  'Evaluating Data & Models': 'Data & Models',
  'Making Behavior Visible': 'Visible Behavior',
};

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string>('Java');
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(skillsData);

  useEffect(() => {
    if (!hasPortfolioApi) return;

    getSkills()
      .then(setSkillCategories)
      .catch((error) => {
        console.warn('Using static skill data because the backend is unavailable.', error);
      });
  }, []);
  // Get matching icons for category types
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Protecting Boundaries':
        return <Braces className="w-4 h-4 text-petal-pink" />;
      case 'Modeling Persistent State':
        return <Database className="w-4 h-4 text-[#9580D4]" />;
      case 'Making Behavior Visible':
        return <Layout className="w-4 h-4 text-rose-ink" />;
      case 'Understanding Data Flow':
        return <Cpu className="w-4 h-4 text-sky-reflection" />;
      case 'Evaluating Data & Models':
        return <Sparkles className="w-4 h-4 text-bright-lavender" />;
      default:
        return <Sliders className="w-4 h-4 text-deep-plum" />;
    }
  };

  const activeCommentary = skillCommentaries[selectedSkill] || {
    note: 'I use this in projects, coursework, or experiments where its responsibility is visible in the system.',
    project: 'Projects, coursework, and experiments',
  };

  return (
    <section id="skills" className="py-16 bg-soft-wisteria relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* Editorial Section Header */}
        <div className="text-center md:text-left mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-petal-pink font-semibold">
            04 / Tooling & Logic
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep-plum mt-2">
            Technical <span className="font-script text-petal-pink text-4xl italic font-normal">Toolkit</span>
          </h2>
        </div>

        <div className="bg-ivory border border-[#CDB9DD] px-5 md:px-8 py-3 rounded-xl-editorial shadow-sm">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 py-3 border-b border-[#CDB9DD]/35"
            >
              <h3 className="md:w-44 shrink-0 flex items-center gap-2 font-serif font-bold text-sm text-deep-plum">
                {getCategoryIcon(category.category)}
                <span>{categoryLabels[category.category] ?? category.category}</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => {
                  const isSelected = selectedSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSkill(skill.name)}
                      className={`px-3 py-1 rounded-full font-sans text-xs font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-mulberry border-mulberry text-ivory'
                          : 'bg-[#EEE5F7]/30 border-[#CDB9DD]/60 text-deep-plum/85 hover:bg-[#EEE5F7]'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* One-line note for the picked tool */}
          <p aria-live="polite" className="py-3 font-sans text-sm text-deep-plum/80 leading-relaxed">
            <span className="font-serif font-bold text-deep-plum">{selectedSkill}: </span>
            <span className="italic">{activeCommentary.note}</span>
            <span className="block font-mono text-[10px] text-deep-plum/60 mt-1">
              Used in: {activeCommentary.project}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
