import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

const Contact: React.FC = () => {
  const { content, language } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    interest: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  return (
    <div className="pt-20 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="bg-white dark:bg-slate-900 py-16 shadow-sm dark:shadow-none transition-colors">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">{content.contact.title}</h1>
          <p className="text-slate-600 dark:text-gray-400">{content.contact.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Form */}
          <div className="glass-card p-8 rounded-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                  <Send className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{content.contact.form.success}</h3>
                <p className="text-slate-600 dark:text-gray-400">{content.contact.form.wait}</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-brand-primary hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {content.contact.form.sendNew}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-gray-400 mb-2">{content.contact.form.name}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-gray-400 mb-2">{content.contact.form.company}</label>
                    <input
                      type="text"
                      name="company"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-gray-400 mb-2">{content.contact.form.phone}</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-gray-400 mb-2">{content.contact.form.email}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-gray-400 mb-2">{content.contact.form.interest}</label>
                  <select
                    name="interest"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors appearance-none"
                    value={formData.interest}
                    onChange={handleChange}
                  >
                    <option value="">{content.contact.form.interestPlaceholder}</option>
                    {content.data.services.map(service => (
                      <option key={service.id} value={service.title}>{service.title}</option>
                    ))}
                    <option value="other">{content.contact.form.other}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-gray-400 mb-2">{content.contact.form.message}</label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-primary hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-all duration-300 transform hover:translate-y-[-2px] shadow-lg shadow-blue-600/30"
                >
                  {content.contact.form.submit}
                </button>
              </form>
            )}
          </div>

          {/* Info & Map */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-slate-200 dark:bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-primary dark:text-brand-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {language === 'zh' ? '总部办公地址' : 'HQ Address'}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400">{content.contact.info.address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-slate-200 dark:bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-primary dark:text-brand-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{content.contact.form.phone}</h3>
                  <p className="text-slate-600 dark:text-gray-400">{content.contact.info.phone}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-slate-200 dark:bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-primary dark:text-brand-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{content.contact.form.email}</h3>
                  <p className="text-slate-600 dark:text-gray-400">{content.contact.info.email}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-80 bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative border border-slate-300 dark:border-white/10">
              <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                 <div className="text-center px-4">
                   <MapPin className="w-12 h-12 text-slate-400 dark:text-gray-600 mx-auto mb-2" />
                   <p className="text-slate-500 dark:text-gray-500 text-sm">
                      {language === 'zh' ? '成都市天府新区万安街道和韵南路 233 号' : 'No. 233 Heyun South Road, Wan\'an Street, Chengdu'}
                   </p>
                   <p className="text-slate-400 dark:text-gray-600 text-xs mt-1">
                      {language === 'zh' ? '(地图组件加载中...)' : '(Map Loading...)'}
                   </p>
                 </div>
              </div>
              <div className="absolute bottom-4 right-4 bg-white/50 dark:bg-white/10 backdrop-blur px-3 py-1 rounded text-xs text-slate-900 dark:text-white font-bold">
                {language === 'zh' ? '全悉光年' : 'LightYear AI'}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;