import React from 'react';
import { GitHubIcon } from './icons/GitHubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { MailIcon } from './icons/MailIcon';
import { MapPinIcon } from './icons/MapPinIcon';

const ContactItem: React.FC<{ icon: React.ReactNode; title: string; content: string; href?: string }> = ({ icon, title, content, href }) => {
  const isLink = !!href;
  const Tag = isLink ? 'a' : 'div';

  return (
    <Tag 
      href={href}
      target={isLink ? "_blank" : undefined}
      rel={isLink ? "noopener noreferrer" : undefined}
      className={`group flex items-start gap-4 p-4 rounded-lg transition-colors ${isLink ? 'hover:bg-gray-100' : ''}`}
    >
      <div className="text-indigo-500 mt-1 flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <p className={`text-gray-600 transition-colors ${isLink ? 'group-hover:text-indigo-600' : ''}`}>{content}</p>
      </div>
    </Tag>
  );
};


const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Get In Touch</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Feel free to reach out to me. I'm always open to connecting.</p>
        </div>

        <div className="max-w-lg mx-auto bg-white rounded-xl border border-gray-200 p-6 md:p-8 shadow-lg animate-fadeInUp animation-delay-200">
            <div className="space-y-4">
              <ContactItem 
                icon={<MapPinIcon className="w-6 h-6" />}
                title="Address"
                content="RajputWado, Khambhat, Gujarat, India"
              />
               <hr className="border-gray-200" />
              <ContactItem 
                icon={<MailIcon className="w-6 h-6" />}
                title="Email"
                content="akshay.dhobi@example.com"
                href="mailto:akshay.dhobi@example.com"
              />
               <hr className="border-gray-200" />
              <ContactItem 
                icon={<GitHubIcon className="w-6 h-6" />}
                title="GitHub"
                content="github.com/akshay-dhobi"
                href="https://github.com"
              />
               <hr className="border-gray-200" />
              <ContactItem 
                icon={<LinkedInIcon className="w-6 h-6" />}
                title="LinkedIn"
                content="linkedin.com/in/akshay-dhobi"
                href="https://linkedin.com"
              />
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;