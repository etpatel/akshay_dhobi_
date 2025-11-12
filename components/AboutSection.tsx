import React from 'react';
import { AcademicCapIcon } from './icons/AcademicCapIcon';
import { BriefcaseIcon } from './icons/BriefcaseIcon';

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; delay: string }> = ({ icon, title, children, delay }) => {
  return (
    <div className={`bg-gray-50 p-8 rounded-xl border border-gray-200 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transform hover:-translate-y-2 animate-fadeInUp ${delay}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-indigo-100 p-3 rounded-full text-indigo-600">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      </div>
      <div className="text-gray-700 text-lg">
        {children}
      </div>
    </div>
  );
};

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">About Me</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Here's a little bit about my academic journey.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <InfoCard icon={<BriefcaseIcon className="w-8 h-8" />} title="Qualification" delay="animation-delay-200">
            <p>Currently pursuing the final year of my Bachelor of Computer Applications (BCA) degree.</p>
          </InfoCard>
          
          <InfoCard icon={<AcademicCapIcon className="w-8 h-8" />} title="College" delay="animation-delay-400">
            <p>I am a proud student of Shri D. N. Institute of Computer Applications (DNICA).</p>
          </InfoCard>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;