import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  AreaChart, Area
} from 'recharts';
import { 
  CheckCircle2, 
  ArrowRight, 
  Send, 
  Bot, 
  Loader2, 
  AlertTriangle, 
  ShieldCheck, 
  Play, 
  FileCode,
  Filter,
  Wand2,
  Image as ImageIcon,
  RefreshCw
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { useAppContext } from '../contexts/AppContext';

// --- Demo Components ---

// 1. Image Generation Component
const SolutionImageGenerator: React.FC<{ defaultPrompt: string, title: string, bgImage?: string }> = ({ defaultPrompt, title, bgImage }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState(defaultPrompt);
  const { content } = useAppContext();

  const generateImage = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }]
        },
      });

      let foundImage = false;
      if (response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
         for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
               const base64EncodeString = part.inlineData.data;
               setImageUrl(`data:image/png;base64,${base64EncodeString}`);
               foundImage = true;
               break;
            }
         }
      }

      if (!foundImage) {
         console.error("No image data returned");
      }
      
    } catch (e) {
      console.error("Generation failed", e);
    } finally {
      setLoading(false);
    }
  };

  // Optional: Auto-generate on first view if no image (can be enabled if desired, currently manual to save tokens/load)
  // useEffect(() => { generateImage(); }, []);

  return (
    <div className="flex flex-col h-full w-full relative group">
      <div className="bg-slate-900/80 backdrop-blur-md p-3 flex items-center justify-between border-b border-white/10 z-20 absolute top-0 w-full rounded-t-2xl">
        <div className="flex items-center space-x-2 text-white">
          <Wand2 className="w-4 h-4 text-brand-accent" />
          <span className="text-xs font-bold uppercase tracking-wider">Nano Banana Gen</span>
        </div>
        <button 
          onClick={generateImage}
          disabled={loading}
          className="text-xs bg-brand-primary hover:bg-brand-primary/80 text-white px-3 py-1.5 rounded transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-primary/20"
        >
          {loading ? (
             <><Loader2 className="w-3 h-3 animate-spin mr-1" /> {content.solutions.generating}</>
          ) : (
             <><RefreshCw className="w-3 h-3 mr-1" /> {imageUrl ? 'Regenerate' : content.solutions.generate}</>
          )}
        </button>
      </div>
      
      <div className="flex-1 relative overflow-hidden flex items-center justify-center min-h-[400px] bg-slate-900">
        {/* Background / Placeholder */}
        {!imageUrl && (
          <div className="absolute inset-0 z-0">
             {bgImage ? (
               <img src={bgImage} alt="Placeholder" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" />
             ) : (
               <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950"></div>
             )}
             <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center p-6">
          {imageUrl ? (
            <img src={imageUrl} alt="Generated Content" className="w-full h-full object-contain rounded-lg shadow-2xl" />
          ) : (
            <div className="text-center max-w-md">
               <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/20 shadow-xl ring-1 ring-white/10">
                 <ImageIcon className="w-8 h-8 text-white/80" />
               </div>
               <h3 className="text-white text-xl font-bold mb-3">{title}</h3>
               <p className="text-white/60 text-sm mb-6 bg-black/30 p-4 rounded-xl border border-white/5 font-mono">
                 "{prompt}"
               </p>
               <button 
                 onClick={generateImage}
                 className="bg-brand-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-xl shadow-blue-600/30 flex items-center mx-auto"
               >
                 <Play className="w-4 h-4 mr-2" /> Start Generation
               </button>
            </div>
          )}
        </div>
      </div>

      {/* Prompt Editor */}
      <div className="p-4 bg-slate-900/90 backdrop-blur-md border-t border-white/10 z-20 absolute bottom-0 w-full rounded-b-2xl translate-y-full group-hover:translate-y-0 transition-transform duration-300">
         <div className="relative">
           <input 
             type="text" 
             value={prompt}
             onChange={(e) => setPrompt(e.target.value)}
             className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-xs text-white/90 focus:outline-none focus:border-brand-primary placeholder-white/30"
             placeholder="Edit generation prompt..."
           />
         </div>
      </div>
    </div>
  );
};

// 2. Smart Data Query Demo
const SmartDataDemo: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<'none' | 'chart'>('none');
  const { language } = useAppContext();

  const handleSearch = (q?: string) => {
    const text = q || query;
    if (!text.trim()) return;
    
    setQuery(text);
    setLoading(true);
    setResult('none');
    
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      setResult('chart');
    }, 1500);
  };

  const salesData = [
    { month: 'Jan', value: 4000 },
    { month: 'Feb', value: 3000 },
    { month: 'Mar', value: 2000 },
    { month: 'Apr', value: 2780 },
    { month: 'May', value: 1890 },
    { month: 'Jun', value: 2390 },
    { month: 'Jul', value: 3490 },
  ];

  return (
    <div className="flex flex-col h-full text-sm">
      <div className="bg-slate-100 dark:bg-slate-900/50 p-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between rounded-t-2xl">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5 text-brand-primary dark:text-brand-accent" />
          <span className="font-semibold text-slate-800 dark:text-white">
            {language === 'zh' ? '智能数据助手' : 'Data Assistant'}
          </span>
        </div>
        <span className="text-xs px-2 py-1 bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 rounded-full flex items-center">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
          Online
        </span>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto min-h-[300px]">
        {/* User Input Display (if result exists) */}
        {result === 'chart' && !loading && (
           <div className="flex justify-end">
             <div className="bg-brand-primary text-white px-4 py-2 rounded-2xl rounded-tr-none max-w-[80%]">
               {query}
             </div>
           </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-start">
             <div className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-gray-300 px-4 py-3 rounded-2xl rounded-tl-none flex items-center space-x-2">
               <Loader2 className="w-4 h-4 animate-spin" />
               <span>{language === 'zh' ? '正在分析全库数据...' : 'Analyzing database...'}</span>
             </div>
          </div>
        )}

        {/* Result Chart */}
        {!loading && result === 'chart' && (
          <div className="flex justify-start w-full">
            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none w-full border border-slate-200 dark:border-white/5">
              <p className="text-slate-600 dark:text-gray-400 mb-4 text-xs">
                {language === 'zh' ? '根据您的查询，已生成2023年上半年销售趋势图：' : 'Generated sales trend chart based on your query:'}
              </p>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" vertical={false} opacity={0.3} />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                    <Area type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Initial Empty State / Suggestions */}
        {result === 'none' && !loading && (
          <div className="mt-8 text-center">
            <p className="text-slate-500 dark:text-gray-500 mb-4">
              {language === 'zh' ? '您可以这样问我：' : 'Try asking me:'}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <button 
                onClick={() => handleSearch(language === 'zh' ? "展示2023上半年销售趋势" : "Show sales trend 2023 H1")}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-full text-brand-primary dark:text-brand-accent transition-colors text-xs"
              >
                {language === 'zh' ? "展示2023上半年销售趋势" : "Show sales trend 2023 H1"}
              </button>
              <button 
                 onClick={() => handleSearch(language === 'zh' ? "分析华东地区用户增长率" : "Analyze user growth in East Region")}
                 className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-full text-brand-primary dark:text-brand-accent transition-colors text-xs"
              >
                {language === 'zh' ? "分析华东地区用户增长率" : "User growth East Region"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-100 dark:bg-slate-900/50 border-t border-slate-200 dark:border-white/10 rounded-b-2xl">
        <div className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder={language === 'zh' ? "输入您的问题..." : "Type your question..."}
            className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg pl-4 pr-10 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors text-sm"
          />
          <button 
            onClick={() => handleSearch()}
            disabled={loading || !query}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 bg-brand-primary text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Ad Monitor Dashboard Demo
const AdMonitorDemo: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'campaignA' | 'campaignB'>('all');
  const { language } = useAppContext();

  const dataMap = {
    all: [
      { time: '09:00', safe: 98, risk: 2 },
      { time: '10:00', safe: 95, risk: 5 },
      { time: '11:00', safe: 99, risk: 1 },
      { time: '12:00', safe: 97, risk: 3 },
      { time: '13:00', safe: 96, risk: 4 },
      { time: '14:00', safe: 99, risk: 1 },
    ],
    campaignA: [
      { time: '09:00', safe: 99, risk: 1 },
      { time: '10:00', safe: 100, risk: 0 },
      { time: '11:00', safe: 99, risk: 1 },
      { time: '12:00', safe: 98, risk: 2 },
      { time: '13:00', safe: 99, risk: 1 },
      { time: '14:00', safe: 100, risk: 0 },
    ],
    campaignB: [
      { time: '09:00', safe: 92, risk: 8 },
      { time: '10:00', safe: 90, risk: 10 },
      { time: '11:00', safe: 94, risk: 6 },
      { time: '12:00', safe: 88, risk: 12 },
      { time: '13:00', safe: 91, risk: 9 },
      { time: '14:00', safe: 93, risk: 7 },
    ]
  };

  const logs = {
    all: [
      { id: 1, time: '14:02:35', msg: 'Monitor A03 Normal', status: 'ok' },
      { id: 2, time: '14:01:12', msg: 'Monitor B12 Comp. Ad', status: 'warning' },
      { id: 3, time: '13:58:45', msg: 'Monitor A03 Black Screen', status: 'error' },
    ],
    campaignA: [
      { id: 1, time: '14:02:35', msg: 'Monitor A01 Normal', status: 'ok' },
      { id: 2, time: '14:00:10', msg: 'Monitor A02 Normal', status: 'ok' },
    ],
    campaignB: [
      { id: 1, time: '14:01:12', msg: 'Monitor B12 Comp. Ad', status: 'warning' },
      { id: 2, time: '13:58:45', msg: 'Monitor B05 Violation', status: 'error' },
    ]
  };

  const currentData = dataMap[filter];
  const currentLogs = logs[filter];
  const avgSafe = Math.round(currentData.reduce((acc, cur) => acc + cur.safe, 0) / currentData.length);

  return (
    <div className="flex flex-col h-full bg-slate-100 dark:bg-slate-900/50 rounded-2xl overflow-hidden">
      {/* Dashboard Header */}
      <div className="p-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-green-500" />
          <span className="font-bold text-slate-800 dark:text-white">
             {language === 'zh' ? '监播控制台' : 'Monitor Dashboard'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value as any)}
            className="bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-white border border-slate-300 dark:border-slate-700 rounded px-2 py-1 focus:outline-none focus:border-brand-primary"
          >
            <option value="all">{language === 'zh' ? '全部计划' : 'All Campaigns'}</option>
            <option value="campaignA">Campaign A</option>
            <option value="campaignB">Campaign B</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-2 p-4">
        <div className="bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="text-slate-500 dark:text-gray-400 text-xs mb-1">
             {language === 'zh' ? '平均合规率' : 'Compliance'}
          </div>
          <div className={`text-xl font-bold ${avgSafe >= 95 ? 'text-green-500' : 'text-yellow-500'}`}>{avgSafe}%</div>
        </div>
        <div className="bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="text-slate-500 dark:text-gray-400 text-xs mb-1">
             {language === 'zh' ? '风险事件' : 'Risks'}
          </div>
          <div className="text-xl font-bold text-red-500">{filter === 'campaignB' ? '12' : filter === 'campaignA' ? '0' : '15'}</div>
        </div>
        <div className="bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
          <div className="text-slate-500 dark:text-gray-400 text-xs mb-1">
             {language === 'zh' ? '监播点位' : 'Monitors'}
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-white">1,240</div>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 px-4 min-h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={currentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" vertical={false} opacity={0.3} />
            <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[80, 100]} />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: '#334155', color: '#fff' }} />
            <Line type="monotone" dataKey="safe" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Logs */}
      <div className="p-4 border-t border-slate-200 dark:border-white/10">
        <h4 className="text-xs text-slate-500 dark:text-gray-500 uppercase font-semibold mb-2">
           {language === 'zh' ? '实时日志' : 'Live Logs'}
        </h4>
        <div className="space-y-2">
          {currentLogs.map((log) => (
            <div key={log.id} className="flex items-center text-xs bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
              <span className="text-slate-400 dark:text-gray-500 w-16">{log.time}</span>
              <span className="flex-1 text-slate-700 dark:text-gray-300 truncate">{log.msg}</span>
              {log.status === 'ok' && <span className="text-green-500 px-2">OK</span>}
              {log.status === 'warning' && <span className="text-yellow-500 px-2">WARN</span>}
              {log.status === 'error' && <span className="text-red-500 px-2">ERR</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. Code Audit Demo
const CodeAuditDemo: React.FC = () => {
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const { language } = useAppContext();

  const startScan = () => {
    setScanning(true);
    setScanned(false);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 2000);
  };

  const codeString = `function getUserProfile(userId) {
  // Database Connection
  const db = connectToDatabase();
  
  // Vulnerable Query
  const query = "SELECT * FROM users WHERE id = " + userId;
  
  return db.execute(query);
}`;

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] font-mono text-sm relative overflow-hidden rounded-2xl">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 bg-[#252526] border-b border-[#3e3e42]">
        <div className="flex items-center space-x-2 text-gray-400">
           <FileCode className="w-4 h-4" />
           <span className="text-xs">user_service.js</span>
        </div>
        <button 
          onClick={startScan}
          disabled={scanning}
          className={`flex items-center px-3 py-1.5 rounded text-xs font-semibold transition-all ${
            scanning ? 'bg-gray-600 text-gray-300 cursor-not-allowed' : 'bg-brand-primary text-white hover:bg-blue-600'
          }`}
        >
          {scanning ? (
            <><Loader2 className="w-3 h-3 animate-spin mr-2" /> {language === 'zh' ? '扫描中...' : 'Scanning...'}</>
          ) : (
            <><Play className="w-3 h-3 mr-2" /> {language === 'zh' ? '开始审计' : 'Start Audit'}</>
          )}
        </button>
      </div>

      {/* Editor Area */}
      <div className="flex-1 p-4 relative overflow-auto">
        {/* Scanning Overlay Line */}
        {scanning && (
          <div className="absolute left-0 top-0 w-full h-1 bg-brand-accent shadow-[0_0_15px_rgba(6,182,212,0.8)] animate-[scan_2s_ease-in-out_infinite] z-10"></div>
        )}

        <div className="flex">
           {/* Line Numbers */}
           <div className="flex flex-col text-gray-600 pr-4 select-none text-right min-w-[2rem]">
             {codeString.split('\n').map((_, i) => <div key={i}>{i + 1}</div>)}
           </div>
           
           {/* Code Content */}
           <div className="flex-1 whitespace-pre text-gray-300">
             {codeString.split('\n').map((line, i) => (
               <div key={i} className={`relative px-1 ${scanned && i === 5 ? 'bg-red-900/30' : ''}`}>
                 {line}
                 {scanned && i === 5 && (
                   <span className="absolute right-0 top-1/2 -translate-y-1/2 text-red-500 flex items-center pr-2 text-xs font-bold animate-pulse">
                     <AlertTriangle className="w-3 h-3 mr-1" /> High Risk
                   </span>
                 )}
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Analysis Panel (Bottom) */}
      <div className={`transition-all duration-500 bg-[#252526] border-t border-red-500/30 ${scanned ? 'h-32' : 'h-0 overflow-hidden'}`}>
        <div className="p-3">
          <div className="flex items-start space-x-3">
            <div className="mt-1">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-1">
                {language === 'zh' ? '检测到 SQL 注入漏洞' : 'SQL Injection Detected'}
              </h4>
              <p className="text-gray-400 text-xs mb-2">
                {language === 'zh' ? '第 6 行代码直接拼接用户输入，可能导致数据库被非法入侵。' : 'Line 6 directly concatenates user input, risking DB intrusion.'}
              </p>
              <div className="flex space-x-2">
                <button className="text-xs bg-green-600/20 text-green-400 border border-green-600/30 px-2 py-1 rounded hover:bg-green-600/30 transition-colors">
                  {language === 'zh' ? '自动修复' : 'Auto Fix'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Main Component ---

const Solutions: React.FC = () => {
  const { content } = useAppContext();
  // Navigation Refs
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const scrollToSection = (id: string) => {
    const el = sectionRefs.current[id];
    if (el) {
      const offset = 80; // navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-white dark:bg-slate-950 transition-colors">
       <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      
      {/* Sub-nav for sections (Sticky) */}
      <div className="sticky top-20 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-white/5 py-4 overflow-x-auto no-scrollbar shadow-sm dark:shadow-none transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-2 md:space-x-8 min-w-max">
          {content.data.services.map((service) => (
            <button
              key={service.id}
              onClick={() => scrollToSection(service.id)}
              className="text-sm font-medium text-slate-600 dark:text-gray-400 hover:text-brand-primary dark:hover:text-brand-accent whitespace-nowrap transition-colors"
            >
              {service.title}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-32">
        {content.data.services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={service.id} 
              id={service.id}
              ref={(el) => { sectionRefs.current[service.id] = el; }}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              {/* Content Side */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-brand-primary/10 dark:bg-brand-primary/20 rounded-lg">
                    <service.icon className="w-8 h-8 text-brand-primary dark:text-brand-accent" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{service.title}</h2>
                </div>
                <p className="text-xl text-brand-primary font-medium">{service.description}</p>
                
                {/* Tech Architecture Diagram (Simplified visual) */}
                {service.id !== 'ai-platform' && (
                  <div className="py-4">
                    <h4 className="text-sm text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-3">
                      {content.solutions.arch}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.techStack?.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded text-xs text-slate-600 dark:text-gray-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <h4 className="text-sm text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-2">
                    {content.solutions.features}
                  </h4>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-slate-700 dark:text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center px-6 py-3 bg-brand-primary hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    {content.solutions.apply} <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Visual/Demo Side */}
              <div className="flex-1 w-full">
                <div className="glass-card rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl relative overflow-hidden min-h-[24rem] flex flex-col">
                  {/* Glowing background effect */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 dark:bg-brand-primary/10 rounded-full blur-3xl -z-10"></div>
                  
                  {/* Render Specific Demo based on ID */}
                  {service.id === 'ai-platform' ? (
                    <SolutionImageGenerator 
                      defaultPrompt="Futuristic system architecture diagram for Enterprise AI Platform, detailed data flow, tech style, blue and white color scheme, high quality" 
                      title="AI Platform Architecture"
                      bgImage={service.demoImage}
                    />
                  ) : service.id === 'smart-data' ? (
                    <SmartDataDemo />
                  ) : service.id === 'ai-ecommerce' ? (
                    <SolutionImageGenerator 
                      defaultPrompt="Mobile App interface design for 'Moments APP', a health and wellness product platform, displaying vitamins and supplements, clean UI, white and green color scheme, similar to iHerb, high quality"
                      title="Moments APP UI"
                      bgImage={service.demoImage}
                    />
                  ) : service.id === 'smart-monitor' ? (
                    <AdMonitorDemo />
                  ) : service.id === 'embodied-ai' ? (
                    <SolutionImageGenerator 
                      defaultPrompt="Unitree Go2 robot dog patrolling at Yibin high-speed railway station, modern architecture background, realistic photography, cinematic lighting, 4k"
                      title="Embodied AI Demo"
                      bgImage={service.demoImage}
                    />
                  ) : service.id === 'code-audit' ? (
                    <CodeAuditDemo />
                  ) : (
                    <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-center overflow-hidden">
                      <div className="absolute inset-0 z-0">
                        <img src={service.demoImage} alt={service.title} className="w-full h-full object-cover opacity-80 transition-transform duration-700 hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-slate-900/40"></div>
                      </div>
                      
                      <div className="relative z-10">
                        <div className="w-20 h-20 bg-white/10 backdrop-blur rounded-full flex items-center justify-center mb-6 animate-pulse-slow mx-auto border border-white/20">
                          <service.icon className="w-10 h-10 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">{content.solutions.demo}</h4>
                        <div className="mt-8 grid grid-cols-3 gap-2 w-full max-w-xs opacity-50 mx-auto">
                          <div className="h-1 rounded bg-white"></div>
                          <div className="h-1 rounded bg-white/50"></div>
                          <div className="h-1 rounded bg-white/30"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Solutions;