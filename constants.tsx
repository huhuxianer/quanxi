import React from 'react';
import { 
  BrainCircuit, 
  Database, 
  ShoppingCart, 
  MonitorPlay, 
  Bot, 
  Code2, 
  Users, 
  HardDrive, 
  Target,
  BarChart3
} from 'lucide-react';
import { AppContent, BusinessService, NewsItem, StatItem, TimelineItem } from './types';

export const COMPANY_NAME = "全悉光年";
export const COMPANY_NAME_EN = "LightYear AI";
export const COMPANY_FULL_NAME = "全悉光年(四川)科技有限公司";
export const COMPANY_FULL_NAME_EN = "All-Knowing Light Year (Sichuan) Tech Co., Ltd.";

// --- DATA: SERVICES ---
const SERVICES_ZH: BusinessService[] = [
  {
    id: 'ai-platform',
    title: 'AI中台',
    description: '构建企业专属智能大脑，统一管理模型、数据与算力资源。',
    icon: BrainCircuit,
    features: ['模型全生命周期管理', '异构算力调度', '低代码应用编排', '私有化部署'],
    techStack: ['Data Layer', 'Model Ops', 'Service Layer', 'Application'],
    demoImage: 'https://images.unsplash.com/photo-1558494949-ef2480841080?q=80&w=2070&auto=format&fit=crop' 
  },
  {
    id: 'smart-data',
    title: '智能问数',
    description: '基于大模型的智能数据分析助手，让数据查询像聊天一样简单。',
    icon: Database,
    features: ['NL2SQL自然语言查询', '多维数据自动关联', '智能报表生成', '权限精细控制'],
    techStack: ['Vector DB', 'LLM Agent', 'Semantic Parsing', 'Visualization'],
    demoImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'ai-ecommerce',
    title: 'AI电商运营',
    description: '自动化营销内容生成与投放优化，提升电商转化率。',
    icon: ShoppingCart,
    features: ['智能文案/图片生成', '全渠道自动投放', '竞品数据分析', '用户画像精准定位'],
    chartType: 'bar',
    demoImage: 'https://images.unsplash.com/photo-1512428559087-560fa5ce7d02?q=80&w=2070&auto=format&fit=crop' 
  },
  {
    id: 'smart-monitor',
    title: '智慧广告监播',
    description: '利用计算机视觉技术，实现广告投放过程的实时监测与合规审核。',
    icon: MonitorPlay,
    features: ['画面内容识别', '品牌曝光统计', '违规内容预警', '投放效果归因'],
    chartType: 'line',
    demoImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'embodied-ai',
    title: '具身智能',
    description: '赋予机器人环境感知与决策能力，实现物理世界的智能交互。',
    icon: Bot,
    features: ['SLAM导航', '物体抓取算法', '人机协作交互', '复杂环境适应'],
    demoImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'code-audit',
    title: '代码AI审核',
    description: '智能分析代码质量，自动检测漏洞与规范性问题。',
    icon: Code2,
    features: ['安全漏洞扫描', '代码规范检测', '自动化重构建议', '技术债务评估'],
    chartType: 'radar',
    demoImage: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop'
  }
];

const SERVICES_EN: BusinessService[] = [
  {
    id: 'ai-platform',
    title: 'AI Platform',
    description: 'Build your enterprise exclusive smart brain, managing models, data, and compute resources unified.',
    icon: BrainCircuit,
    features: ['Model Lifecycle Management', 'Heterogeneous Compute Scheduling', 'Low-code Orchestration', 'Private Deployment'],
    techStack: ['Data Layer', 'Model Ops', 'Service Layer', 'Application'],
    demoImage: 'https://images.unsplash.com/photo-1558494949-ef2480841080?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'smart-data',
    title: 'Smart Data',
    description: 'LLM-based data analysis assistant making data querying as simple as chatting.',
    icon: Database,
    features: ['NL2SQL Natural Language Query', 'Multi-dim Data Association', 'Smart Reporting', 'Granular Access Control'],
    techStack: ['Vector DB', 'LLM Agent', 'Semantic Parsing', 'Visualization'],
    demoImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'ai-ecommerce',
    title: 'AI E-Commerce',
    description: 'Automated marketing content generation and ad optimization to boost conversion rates.',
    icon: ShoppingCart,
    features: ['Smart Copy/Image Generation', 'Omni-channel Auto Placement', 'Competitor Analysis', 'Precise User Targeting'],
    chartType: 'bar',
    demoImage: 'https://images.unsplash.com/photo-1512428559087-560fa5ce7d02?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'smart-monitor',
    title: 'Smart Ad Monitor',
    description: 'Leveraging CV technology for real-time monitoring and compliance auditing of ad placements.',
    icon: MonitorPlay,
    features: ['Visual Content Recognition', 'Brand Exposure Stats', 'Violation Alerts', 'Effect Attribution'],
    chartType: 'line',
    demoImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'embodied-ai',
    title: 'Embodied AI',
    description: 'Empowering robots with environmental perception and decision-making for physical interaction.',
    icon: Bot,
    features: ['SLAM Navigation', 'Object Grasping Algo', 'HRI', 'Complex Env Adaptation'],
    demoImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'code-audit',
    title: 'Code AI Audit',
    description: 'Intelligent code quality analysis, automatically detecting vulnerabilities and issues.',
    icon: Code2,
    features: ['Security Scanning', 'Code Standard Detection', 'Auto Refactoring', 'Tech Debt Assessment'],
    chartType: 'radar',
    demoImage: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop'
  }
];

// --- DATA: STATS ---
const STATS_ZH: StatItem[] = [
  { label: '服务企业', value: '500+', icon: Users },
  { label: '日处理数据', value: '10TB+', icon: HardDrive },
  { label: '算法准确率', value: '99.8%', icon: Target },
  { label: '累计节省工时', value: '200W+', icon: BarChart3 },
];

const STATS_EN: StatItem[] = [
  { label: 'Clients Served', value: '500+', icon: Users },
  { label: 'Daily Data', value: '10TB+', icon: HardDrive },
  { label: 'Accuracy', value: '99.8%', icon: Target },
  { label: 'Hours Saved', value: '200W+', icon: BarChart3 },
];

// --- DATA: NEWS (Sorted: Most Recent First) ---
const NEWS_ZH: NewsItem[] = [
  {
    id: 1,
    title: '全悉光年与中全通达成全面深度合作，共创运维行业“智改数转”',
    summary: '2025年9月20日，双方签署战略合作协议，将共同致力于运维行业的数字化转型，依托AI驱动技术实现系统智能化升级。',
    date: '2025-09-20',
    image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?q=80&w=2070&auto=format&fit=crop' // Base Station Image
  },
  {
    id: 2,
    title: '全悉光年正式宣布核心六大业务板块',
    summary: '2025年9月5日，公司发布战略规划，确立以AI中台、智能问数、AI电商、智慧监播、具身智能及代码审核为核心的业务布局。',
    date: '2025-09-05',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: '全悉光年（四川）科技有限公司在蓉正式成立',
    summary: '2025年8月1日，由北京大学校友宋天河先生领衔创立的全悉光年入驻成都天府新区，开启AI商业化落地新征程。',
    date: '2025-08-01',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  }
];

const NEWS_EN: NewsItem[] = [
  {
    id: 1,
    title: 'LightYear AI Reaches Deep Cooperation with Zhongquantong',
    summary: 'On Sept 20, 2025, both parties signed a strategic agreement to co-create "Digital Transformation" in the O&M industry via AI-driven tech.',
    date: '2025-09-20',
    image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'LightYear AI Announces Six Core Business Blocks',
    summary: 'On Sept 5, 2025, the company released its strategic layout focusing on AI Platform, Smart Data, E-commerce, Monitoring, Robotics, and Code Audit.',
    date: '2025-09-05',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'LightYear AI (Sichuan) Tech Co., Ltd. Officially Founded',
    summary: 'On August 1, 2025, LightYear AI was founded by Mr. Song Tianhe (PKU Alumni) in Tianfu New Area, Chengdu.',
    date: '2025-08-01',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  }
];

// --- DATA: TIMELINE ---
const TIMELINE_ZH: TimelineItem[] = [
  { year: '2025-08', title: '公司成立', description: '全悉光年成立于成都天府新区创新创业中心，由宋天河先生（北京大学校友）创立。' },
  { year: '2025-09', title: '业务布局', description: '确立以AI中台、具身智能为核心的六大业务板块，启动首批行业大模型研发。' },
  { year: '2025-Q4', title: '产学研合作', description: '与多所国内顶尖高校建立战略合作，共建AI联合实验室与实训基地。' },
  { year: '2026+', title: '未来愿景', description: '致力成为国内领先的软件 and 信息技术服务商，推动产业智能化深度变革。' }
];

const TIMELINE_EN: TimelineItem[] = [
  { year: '2025-08', title: 'Founded', description: 'LightYear AI founded in Tianfu New Area, Chengdu, by Mr. Song Tianhe (Peking University Alumni).' },
  { year: '2025-09', title: 'Strategic Layout', description: 'Established six core business blocks focusing on AI platform and embodied intelligence.' },
  { year: '2025-Q4', title: 'Academia-Industry', description: 'Strategic cooperation with top domestic universities to build AI joint labs.' },
  { year: '2026+', title: 'Future Vision', description: 'Aiming to be a leading software and IT service provider in China.' }
];

export const CONTENT: Record<'zh' | 'en', AppContent> = {
  zh: {
    nav: {
      items: [
        { name: '首页', path: '/' },
        { name: '解决方案', path: '/solutions' },
        { name: '关于我们', path: '/about' },
        { name: '新闻资讯', path: '/news' },
        { name: '联系我们', path: '/contact' },
      ]
    },
    footer: {
      desc: '全悉光年致力于为企业提供最前沿的AI技术解决方案，驱动商业智能升级，共创未来价值。',
      quickLinks: '快速链接',
      coreBusiness: '核心业务',
      contact: '联系方式',
      rights: '版权所有',
    },
    home: {
      hero: {
        badge: 'AI 2.0 时代已来',
        title1: '全悉光年',
        title2: '驱动商业智能未来',
        subtitle: '赋能企业数字化转型，提供从底层算力到上层应用的全栈式 AI 解决方案。',
        btnSolution: '探索解决方案',
        btnContact: '联系我们'
      },
      intro: {
        title1: '技术为本，',
        title2: '落地为王',
        desc: '全悉光年(四川)科技有限公司（成立于2025年8月）专注于人工智能与软件技术的商业化落地。由北京大学校友宋天河先生领衔，致力于将深度学习、自然语言处理和计算机视觉技术转化为可实际应用的企业级产品。'
      },
      services: {
        title: '核心业务全景',
        subtitle: '覆盖六大核心领域，为企业构建全链路智能生态',
        learnMore: '了解详情'
      },
      clients: '他们都在使用全悉光年的技术',
      clientList: ['五粮液家园', '普拉斯', '普什模具', '成都电信', '资阳电信'],
      news: {
        title: '最新动态',
        subtitle: '关注我们，获取行业前沿资讯',
        more: '查看更多'
      },
      cta: {
        title: '准备好开启智能化转型了吗？',
        desc: '联系我们的专家顾问，获取专属解决方案咨询与演示。',
        btn: '立即咨询'
      }
    },
    solutions: {
      arch: '核心架构',
      features: '主要功能',
      demo: '演示',
      apply: '申请演示',
      generate: 'AI 生成演示图',
      generating: '正在生成中...'
    },
    about: {
      title: '关于我们',
      subtitle: '全悉光年致力于成为人工智能与软件技术落地应用的领航者。',
      mission: '企业使命',
      missionDesc: '让AI技术走出实验室，成为驱动每个企业高效运转的核心引擎。我们专注于软件开发、信息系统集成及人工智能应用研发，降低技术门槛，释放商业价值。',
      vision: '愿景',
      visionDesc: '构建万物互联的智能世界，做最懂商业场景的AI技术服务商。',
      teamTitle: '核心实力',
      teamDesc: '法定代表人宋天河先生毕业于北京大学。团队核心成员来自IBM、华为等国际IT企业，以及腾讯、字节跳动等一线互联网公司，具备深厚的行业积淀与跨学科算法研发能力。',
      rdCenter: '公司总部位于成都市天府新区创新创业中心，在宜宾设有研发基地，拥有超过200人的专业信息化团队。',
      cooperation: '与四川大学、电子科技大学等高校及华为等科技企业深度合作，形成产、学、研、用一体化布局，专注于电力、工业及互联网数据服务。'
    },
    news: {
      title: '新闻资讯',
      subtitle: '洞察行业趋势，了解全悉光年最新动态。',
      readMore: '阅读全文'
    },
    contact: {
      title: '联系我们',
      subtitle: '期待与您合作，共创商业价值。',
      form: {
        success: '提交成功！',
        wait: '我们的顾问将在24小时内与您联系。',
        sendNew: '发送新的消息',
        name: '姓名',
        company: '公司名称',
        phone: '联系电话',
        email: '电子邮箱',
        interest: '感兴趣的业务',
        interestPlaceholder: '请选择...',
        other: '其他合作',
        message: '具体需求',
        submit: '提交咨询'
      },
      info: {
        address: "四川省成都市天府新区万安街道和韵南路233号创新创业中心1楼106号",
        phone: "400-888-6666",
        email: "contact@quanxilightyear.com"
      }
    },
    data: {
      services: SERVICES_ZH,
      stats: STATS_ZH,
      news: NEWS_ZH,
      timeline: TIMELINE_ZH,
      contact: {
         address: "四川省成都市天府新区万安街道和韵南路233号创新创业中心1楼106号",
         phone: "400-888-6666",
         email: "contact@quanxilightyear.com"
      }
    }
  },
  en: {
    nav: {
      items: [
        { name: 'Home', path: '/' },
        { name: 'Solutions', path: '/solutions' },
        { name: 'About', path: '/about' },
        { name: 'News', path: '/news' },
        { name: 'Contact', path: '/contact' },
      ]
    },
    footer: {
      desc: 'LightYear is dedicated to providing cutting-edge AI and software solutions, driving business intelligence upgrades.',
      quickLinks: 'Quick Links',
      coreBusiness: 'Core Business',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
    home: {
      hero: {
        badge: 'The Era of AI 2.0',
        title1: 'LightYear',
        title2: 'Driving Future Intelligence',
        subtitle: 'Empowering digital transformation with full-stack AI solutions from core algorithms to software applications.',
        btnSolution: 'Explore Solutions',
        btnContact: 'Contact Us'
      },
      intro: {
        title1: 'Tech Driven,',
        title2: 'Result Oriented',
        desc: 'LightYear AI (Founded in Aug 2025) led by Mr. Song Tianhe (Peking University Alumni), focuses on the commercialization of AI and software technologies.'
      },
      services: {
        title: 'Core Business',
        subtitle: 'Covering 6 core areas to build a full-link smart ecosystem.',
        learnMore: 'Learn More'
      },
      clients: 'TRUSTED BY INNOVATIVE COMPANIES',
      clientList: ['Wuliangye Home', 'PLUS', 'Push Mold', 'Chengdu Telecom', 'Ziyang Telecom'],
      news: {
        title: 'Latest News',
        subtitle: 'Stay updated with industry trends and LightYear dynamics',
        more: 'View More'
      },
      cta: {
        title: 'Ready for Intelligent Transformation?',
        desc: 'Contact our consultants for exclusive solution consulting and demos.',
        btn: 'Get in Touch'
      }
    },
    solutions: {
      arch: 'Architecture',
      features: 'Key Features',
      demo: 'Demo',
      apply: 'Request Demo',
      generate: 'Generate Visualization',
      generating: 'Generating...'
    },
    about: {
      title: 'About Us',
      subtitle: 'Leader in commercial implementation of AI and software technologies.',
      mission: 'Mission',
      missionDesc: 'Make AI the core engine of efficiency. We focus on software development, AI app R&D, and system integration.',
      vision: 'Vision',
      visionDesc: 'Build an intelligent world of IoT, be the AI service provider that best understands business scenarios.',
      teamTitle: 'Core Strength',
      teamDesc: 'Founded by Mr. Song Tianhe (PKU Alumni). Core members come from global IT leaders like IBM and Huawei, with deep expertise in algorithms.',
      rdCenter: 'Headquartered in Tianfu New Area, Chengdu, with R&D bases in Yibin and a professional team of 200+.',
      cooperation: 'Deep cooperation with top universities and tech giants, forming an integrated layout for Industrial IoT and Data Services.'
    },
    news: {
      title: 'News & Insights',
      subtitle: 'Insights into industry trends and latest company updates.',
      readMore: 'Read More'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Look forward to cooperating with you.',
      form: {
        success: 'Submitted Successfully!',
        wait: 'Our consultant will contact you within 24 hours.',
        sendNew: 'Send New Message',
        name: 'Name',
        company: 'Company',
        phone: 'Phone',
        email: 'Email',
        interest: 'Interested Business',
        interestPlaceholder: 'Please select...',
        other: 'Other',
        message: 'Specific Requirements',
        submit: 'Submit'
      },
      info: {
        address: "Room 106, 1F, Innovation Center, No. 233 Heyun South Road, Tianfu New Area, Chengdu",
        phone: "+86 400-888-6666",
        email: "contact@quanxilightyear.com"
      }
    },
    data: {
      services: SERVICES_EN,
      stats: STATS_EN,
      news: NEWS_EN,
      timeline: TIMELINE_EN,
      contact: {
         address: "Room 106, 1F, Innovation Center, No. 233 Heyun South Road, Tianfu New Area, Chengdu",
         phone: "+86 400-888-6666",
         email: "contact@quanxilightyear.com"
      }
    }
  }
};