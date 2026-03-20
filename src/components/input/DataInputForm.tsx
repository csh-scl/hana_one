import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap, Code2, Building2, Award,
  BookOpen, Briefcase, Github, Users
} from 'lucide-react';
import { mockUser } from '@/data/mockUser';
import AcademicSection from './sections/AcademicSection';
import ProjectSection from './sections/ProjectSection';
import InternSection from './sections/InternSection';
import CertificateSection from './sections/CertificateSection';
import EducationSection from './sections/EducationSection';
import PortfolioSection from './sections/PortfolioSection';
import GithubSection from './sections/GithubSection';
import ActivitySection from './sections/ActivitySection';

const tabs = [
  { id: 'academic', label: '학점', icon: GraduationCap },
  { id: 'project', label: '프로젝트', icon: Code2 },
  { id: 'intern', label: '인턴', icon: Building2 },
  { id: 'certificate', label: '자격증', icon: Award },
  { id: 'education', label: '교육', icon: BookOpen },
  { id: 'portfolio', label: '포트폴리오', icon: Briefcase },
  { id: 'github', label: 'GitHub', icon: Github },
  { id: 'activity', label: '대외활동', icon: Users },
];

const sections: Record<string, React.ReactNode> = {
  academic: <AcademicSection data={mockUser} />,
  project: <ProjectSection data={mockUser} />,
  intern: <InternSection data={mockUser} />,
  certificate: <CertificateSection data={mockUser} />,
  education: <EducationSection data={mockUser} />,
  portfolio: <PortfolioSection data={mockUser} />,
  github: <GithubSection data={mockUser} />,
  activity: <ActivitySection data={mockUser} />,
};

export default function DataInputForm() {
  const [activeTab, setActiveTab] = useState('academic');

  return (
    <div className="flex gap-5">
      {/* Sidebar */}
      <div className="w-48 flex-shrink-0 hidden lg:block">
        <nav className="bg-white rounded-xl border border-slate-200 p-2 sticky top-24">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-hana-500 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {!isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-hana-300" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile tabs */}
      <div className="lg:hidden flex gap-1.5 overflow-x-auto pb-3 mb-1 w-full absolute left-0 px-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-hana-500 text-white'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.15 }}
          >
            {sections[activeTab]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
