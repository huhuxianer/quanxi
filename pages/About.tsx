import React, { useEffect, useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Users, Building2, GraduationCap, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const TeamPhotoGen = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { language } = useAppContext();

  useEffect(() => {
    const generateImage = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = "A wide cinematic shot of a large professional team of a modern AI technology company in Chengdu, young asian engineers and data scientists standing together in a futuristic office atrium with glass walls and tech decorations, warm smiles, smart casual business attire, soft natural lighting mixed with blue ambient tech lights, high resolution, photorealistic, 8k";
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: prompt }]
          },
        });

        if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
              break;
            }
          }
        }
      } catch (error) {
        console.error("Team photo generation failed", error);
      } finally {
        setLoading(false);
      }
    };

    generateImage();
  }, []);

  return (
    <div className="mt-32 mb-12">
      <div className="flex items-center justify-center space-x-2 mb-8">
        <Sparkles className="w-6 h-6 text-brand-primary animate-pulse" />
        <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white">
          {language === 'zh' ? '全悉团队风采' : 'Our Team'}
        </h2>
      </div>
      
      <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden glass-card shadow-2xl border border-white/20 group">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900/50">
             <Loader2 className="w-12 h-12 text-brand-primary animate-spin mb-4" />
             <p className="text-slate-500 dark:text-gray-400 font-medium animate-pulse">
               {language === 'zh' ? 'AI 正在生成团队合影...' : 'AI is generating team photo...'}
             </p>
          </div>
        ) : imageUrl ? (
          <>
            <img 
              src={imageUrl} 
              alt="LightYear Team" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-8 left-8 right-8 text-center md:text-left">
              <p className="text-white/90 text-lg md:text-xl font-light italic">
                {language === 'zh' ? '"汇聚顶尖智慧，共创无限未来"' : '"Gathering top wisdom, creating infinite future"'}
              </p>
            </div>
             <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center space-x-2">
                <Sparkles className="w-3 h-3 text-brand-accent" />
                <span className="text-xs text-white/80 uppercase tracking-wider">AI Generated</span>
             </div>
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
            <p className="text-white/50">Unable to load team photo.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const About: React.FC = () => {
  const { content } = useAppContext();
  
  return (
    <div className="pt-20 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 py-20 transition-colors shadow-sm dark:shadow-none">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">{content.about.title}</h1>
          <p className="text-xl text-slate-600 dark:text-gray-400">
            {content.about.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="glass-card p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-brand-primary mb-4">{content.about.mission}</h2>
            <p className="text-slate-700 dark:text-gray-300 leading-relaxed">
              {content.about.missionDesc}
            </p>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-cyan-600 dark:text-brand-accent mb-4">{content.about.vision}</h2>
            <p className="text-slate-700 dark:text-gray-300 leading-relaxed">
              {content.about.visionDesc}
            </p>
          </div>
        </div>

        {/* Core Strengths (Updated Content) */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-16">{content.about.teamTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Background */}
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-primary/5 rounded-2xl transform group-hover:rotate-1 transition-transform"></div>
              <div className="relative glass-card p-8 rounded-2xl h-full border-t-4 border-brand-primary">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 text-brand-primary">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">精英团队</h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                  {content.about.teamDesc}
                </p>
              </div>
            </div>

            {/* R&D Scale */}
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-accent/5 rounded-2xl transform group-hover:-rotate-1 transition-transform"></div>
              <div className="relative glass-card p-8 rounded-2xl h-full border-t-4 border-brand-accent">
                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center mb-6 text-brand-accent">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">研发规模</h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                  {content.about.rdCenter}
                </p>
              </div>
            </div>

             {/* Partnerships */}
             <div className="relative group">
              <div className="absolute inset-0 bg-purple-500/5 rounded-2xl transform group-hover:rotate-1 transition-transform"></div>
              <div className="relative glass-card p-8 rounded-2xl h-full border-t-4 border-purple-500">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 text-purple-500">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">产学研合作</h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                  {content.about.cooperation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-brand-primary/0 via-brand-primary/50 to-brand-primary/0"></div>
          
          <div className="space-y-16">
            {content.data.timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`flex items-center justify-between ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-5/12"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-brand-primary rounded-full border-4 border-slate-50 dark:border-slate-950 z-10"></div>
                  <div className="w-5/12 glass-card p-6 rounded-xl hover:border-brand-primary/30 transition-colors">
                    <span className="text-2xl font-bold text-brand-primary dark:text-brand-accent block mb-2">{item.year}</span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-slate-600 dark:text-gray-400 text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Generated Team Photo */}
        <TeamPhotoGen />

      </div>
    </div>
  );
};

export default About;