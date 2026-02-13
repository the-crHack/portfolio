import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowLeft, GraduationCap, Briefcase, Code } from 'lucide-react';
import './App.css';

// Journey milestones - telling Naveen's story
const journey = [
  {
    id: 'iit-start',
    type: 'education',
    year: '2019',
    title: 'The Beginning',
    subtitle: 'IIT Hyderabad',
    institution: 'Indian Institute of Technology, Hyderabad',
    degree: 'Bachelor of Technology in Computer Science',
    duration: 'Jul 2019 – May 2023',
    cgpa: '8.17/10.0',
    logo: '/iith-logo.png',
    story: 'My journey into computer science began at one of India\'s premier institutes. At IIT Hyderabad, I immersed myself in the fundamentals of algorithms, data structures, and system design. This foundation would prove invaluable in the challenges ahead.',
    highlights: [
      'Built strong foundations in algorithms, data structures, and system design',
      'Developed problem-solving skills through rigorous coursework',
      'Collaborated on academic projects that sparked my passion for building scalable systems'
    ],
    projects: [
      {
        id: 'publication-system',
        title: 'Publication Management System',
        tags: ['JAVA', 'DSPACE', 'ANGULAR'],
        image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80',
        description: 'I built a comprehensive system to manage over 5,000 research publications for the institute. The challenge was handling diverse metadata formats and ensuring data integrity across multiple sources.',
        achievements: [
          'Integrated ORCID authentication for secure author verification',
          'Designed automated metadata ingestion pipelines',
          'Reduced manual data entry errors by over 50% through REST API integrations'
        ],
        tech: ['Java', 'DSpace', 'Angular', 'TypeScript', 'REST APIs']
      },
      {
        id: 'rdt-udp',
        title: 'Reliable Data Transfer Protocol',
        tags: ['PYTHON', 'NETWORKING', 'SYSTEMS'],
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80',
        description: 'I dove deep into networking fundamentals, implementing a custom reliable data transfer protocol over UDP. This project was about understanding how the internet actually works at a low level.',
        achievements: [
          'Implemented packet loss detection, checksums, and retransmission logic',
          'Achieved 3.4× higher throughput than TCP under packet loss conditions',
          'Built multi-threaded client-server architecture for parallel transmission'
        ],
        tech: ['Python', 'UDP Sockets', 'Multi-threading', 'Network Protocols']
      },
      {
        id: 'network-anomaly',
        title: 'Network Anomaly Detection',
        tags: ['MACHINE LEARNING', 'CYBERSECURITY', 'PYTHON'],
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80',
        description: 'Developed a high-throughput machine learning pipeline to identify malicious network traffic. Optimized feature selection to reduce data dimensionality by 68% without compromising detection accuracy.',
        achievements: [
          'Engineered ML-based detection system using Random Forest models on CICIDS 2017 dataset',
          'Conducted statistical analysis to prune input space from 88 to 28 features, lowering inference latency',
          'Evaluated performance across diverse intrusion types (DDoS, Brute Force) using Precision-Recall curves'
        ],
        tech: ['Python', 'Random Forest', 'Feature Engineering', 'Scikit-learn', 'Network Security']
      },
      {
        id: 'av-reconstruction',
        title: 'Adverse Weather Frame Restoration for Autonomous Vehicles',
        tags: ['COMPUTER VISION', 'DEEP LEARNING', 'VAE'],
        image: '/weather-11.png',
        description: 'Engineered a Variational Autoencoder (VAE) system to reconstruct clear driving frames from weather-degraded footage, achieving a 92% Structural Similarity Index (SSIM).',
        achievements: [
          'Designed image interpolation system using VAEs for high-fidelity frame generation from rain, fog, or snow',
          'Performed deep analysis of learned latent representations for smooth transitions and temporal consistency',
          'Trained on 10,000+ environmental samples for real-time image enhancement in safety-critical AV systems'
        ],
        tech: ['Python', 'PyTorch', 'VAE', 'Computer Vision', 'Image Processing', 'Autonomous Vehicles']
      }
    ]
  },
  {
    id: 'medtronic',
    type: 'experience',
    year: '2022',
    title: 'First Industry Experience',
    subtitle: 'Medtronic Internship',
    company: 'Medtronic',
    role: 'Software Development Intern',
    duration: 'May 2022 – July 2022',
    location: 'Hyderabad, India',
    logo: '/medtronic-logo.svg',
    tags: ['PYTHON', 'AZURE', 'DEVOPS', 'AUTOMATION'],
    story: 'During my third year at IIT, I joined Medtronic as an intern. This was my first taste of real-world software engineering at scale. I was tasked with solving a critical problem: thousands of support tickets were being manually transferred between systems, creating bottlenecks and delays.',
    challenge: 'The support team was drowning in manual work, processing over 10,000 tickets monthly between ServiceNow and Azure DevOps. Each ticket required manual data entry, validation, and routing.',
    solution: 'I built an intelligent automation pipeline using Python and Azure Functions. The system would listen for ticket webhooks in real-time, extract and validate metadata, then automatically create corresponding work items in Azure DevOps.',
    impact: [
      'Automated 10,000+ monthly ticket transfers, eliminating manual intervention',
      'Reduced issue routing delays by 30% through event-driven architecture',
      'Improved cross-team escalation efficiency by 70% with Azure Cosmos DB state tracking'
    ],
    tech: ['Python', 'Azure Functions', 'Azure DevOps', 'ServiceNow', 'Azure Cosmos DB', 'Event-Driven Architecture', 'REST APIs', 'Webhooks'],
    learnings: 'This internship taught me the power of automation and event-driven systems. I learned that the best solutions don\'t just solve problems—they eliminate entire categories of work.'
  },
  {
    id: 'jio',
    type: 'experience',
    year: '2023',
    title: 'Building at Scale',
    subtitle: 'Jio Platforms',
    company: 'Jio Platforms Ltd',
    role: 'Software Development Engineer',
    duration: 'Aug 2023 – Aug 2025',
    location: 'Mumbai, India',
    logo: '/jio-logo.svg',
    tags: ['JAVA', 'MICROSERVICES', 'DISTRIBUTED SYSTEMS'],
    story: 'After graduating, I joined Jio Platforms—one of India\'s largest telecom companies with over 400 million subscribers. The scale was unlike anything I\'d experienced. Every decision had to account for millions of users, peak traffic loads, and zero tolerance for downtime.',
    challenge: 'Jio was paying an external vendor over $1M annually for their subscriber onboarding platform. The system was a black box—difficult to customize, slow to adapt to business needs, and expensive. My team was tasked with building a replacement from scratch.',
    solution: 'Over two years, I architected and built a complete in-house onboarding platform using Java microservices. This wasn\'t just about replacing a vendor—it was about reimagining how subscriber onboarding could work.',
    keyProjects: [
      {
        name: 'Microservices Architecture',
        description: 'I designed and built 10+ Java microservices that handled the entire lifecycle of SIM activations—from initial customer acquisition to final activation. Each service was independently scalable and fault-tolerant.',
        impact: 'Saved $1M+ annually while gaining complete control over the platform'
      },
      {
        name: 'Asynchronous CAF Parser',
        description: 'Customer Acquisition Forms contained critical data that needed validation. I built a multi-threaded parser using ActiveMQ that moved heavy validation logic off the critical path.',
        impact: 'Reduced end-to-end activation latency by 35%, ensuring smooth onboarding even during peak hours'
      },
      {
        name: 'Configurable Workflow Engine',
        description: 'Business rules changed constantly—different plans, regions, and scenarios. I redesigned the workflow engine to be completely configurable, with rules stored in the database and evaluated at runtime using a scripting engine.',
        impact: 'Reduced development overhead for business logic updates by 40%'
      },
      {
        name: 'Real-time Integration Layer',
        description: 'I integrated E-KYC and Credit Bureau APIs for instant verification, implementing circuit breakers and fallback patterns to ensure the system remained functional even when external services went down.',
        impact: 'Maintained 99.9% uptime despite external dependencies'
      }
    ],
    tech: ['Java', 'Spring Boot', 'Microservices', 'ActiveMQ', 'Kafka', 'REST APIs', 'PostgreSQL', 'Oracle SQL', 'Redis', 'JUnit', 'Mockito', 'Git', 'Maven', 'CI/CD'],
    learnings: 'At Jio, I learned what it truly means to build at scale. It\'s not just about making something work—it\'s about making it work for millions of users, under unpredictable load, with zero downtime. I learned to think in terms of distributed systems, fault tolerance, and operational excellence.'
  },
  {
    id: 'umass',
    type: 'education',
    year: '2025',
    title: 'The Next Chapter',
    subtitle: 'UMass Amherst',
    institution: 'University of Massachusetts, Amherst',
    degree: 'Master of Science in Computer Science',
    duration: 'Sep 2025 - May 2027 (Expected)',
    location: 'Amherst, USA',
    logo: '/umass-logo.svg',
    story: 'After two years of building production systems at scale, I realized I wanted to go deeper. I wanted to understand not just how to build systems, but why they work the way they do. So I came to UMass Amherst to pursue my Master\'s in Computer Science.',
    vision: 'My time at UMass is about pushing boundaries. I\'m exploring AI, distributed systems, and modern web technologies. I\'m learning to think bigger—not just about building systems, but about building systems that make a difference.',
    projects: [
      {
        id: 'medical-soap',
        title: 'Medical SOAP Note Synthesis',
        tags: ['NLP', 'T5-LARGE', 'KNOWLEDGE GRAPHS'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        description: 'Built a high-precision pipeline using T5-Large and Knowledge Graphs to automate structured SOAP note generation from doctor-patient dialogues. Reduced hallucination rates from 55% to 21% while improving medical grounding.',
        achievements: [
          'Fine-tuned T5-Large model using LoRA on domain-specific medical datasets for A100 GPUs',
          'Integrated Medical Ontology embeddings into prompt context, decreasing clinical hallucinations by 34%',
          'Implemented multi-faceted evaluation using BERTScore (0.71 to 0.87), ROUGE, and LLM-as-a-judge metrics'
        ],
        tech: ['Python', 'T5-Large', 'LoRA', 'Knowledge Graphs', 'BERTScore', 'Medical NLP', 'PyTorch']
      },
      {
        id: 'unitrade',
        title: 'UniTrade - Campus Marketplace',
        tags: ['NEXT.JS', 'WEBSOCKET', 'AI'],
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
        description: 'Built a campus-exclusive full-stack marketplace serving university students, implementing JWT-based authentication and role-based access control. Designed scalable RESTful APIs and a normalized PostgreSQL schema for bidding, messaging, and admin moderation.',
        achievements: [
          'Implemented JWT-based authentication with role-based access control for secure transactions',
          'Built real-time auction engine using WebSockets (Socket.IO) with live bidding and instant notifications',
          'Integrated Google Gemini for AI-powered semantic search to enhance product discovery'
        ],
        tech: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Socket.IO', 'Google Gemini', 'JWT']
      }
    ]
  }
];

// Animated word component
const AnimatedWord = ({ word, isActive }: { word: string; isActive: boolean }) => {
  return (
    <div className={`flex justify-end transition-all duration-700 ${isActive ? 'opacity-100' : 'opacity-0 absolute'}`}>
      {word.split('').map((letter, i) => (
        <span
          key={i}
          className={`text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter ${
            i < word.length / 2 ? 'letter-light' : 'letter-dim'
          }`}
          style={{
            animationDelay: `${i * 50}ms`,
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </div>
  );
};

// Hero Section
const HeroSection = ({ 
  onMilestoneClick,
  onViewChange 
}: { 
  onMilestoneClick: (id: string) => void;
  onViewChange: (view: 'home' | 'experience' | 'projects') => void;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  
  const words = [
    'BUILDER',
    'ENGINEER',
    'PROBLEM SOLVER',
    'INNOVATOR',
    'STORYTELLER'
  ];

  const quotes = [
    '"The best way to predict the future is to invent it."',
    '"Code is poetry written in logic."',
    '"Every system tells a story."',
    '"Scale is not just about size, it\'s about impact."'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md">
        <h1 className="text-lg font-medium tracking-tight">Naveen Jarpla</h1>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <button 
            onClick={() => onViewChange('experience')}
            className="hover:text-foreground transition-colors"
          >
            Experience
          </button>
          <button 
            onClick={() => onViewChange('projects')}
            className="hover:text-foreground transition-colors"
          >
            Projects
          </button>
          <a href="#journey" className="hover:text-foreground transition-colors">My Journey</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
      </nav>

      {/* Vertical Quote - Left Side */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
        <p className="vertical-text text-xs text-muted-foreground tracking-wider max-h-[300px] overflow-hidden">
          {quotes[currentWordIndex % quotes.length]}
        </p>
      </div>

      {/* Main Content - Animated Words */}
      <div className="min-h-screen flex items-center justify-end pr-6 sm:pr-12 md:pr-20 lg:pr-32">
        <div className="relative h-[400px] sm:h-[500px] flex flex-col justify-center items-end">
          {words.map((word, index) => (
            <div
              key={word}
              className={`absolute transition-all duration-1000 ${
                index === currentWordIndex
                  ? 'opacity-100 translate-y-0'
                  : index < currentWordIndex
                  ? 'opacity-0 -translate-y-10'
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <AnimatedWord word={word} isActive={index === currentWordIndex} />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="w-6 h-10 border-2 border-border rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-foreground rounded-full animate-bounce" />
        </div>
      </div>

      {/* Journey Timeline */}
      <section id="journey" className="min-h-screen py-32 px-6 sm:px-12 md:px-20 lg:px-32">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-8">My Journey</h2>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-light leading-relaxed mb-20">
            From <span className="font-semibold">IIT Hyderabad</span> to building systems at <span className="font-semibold">scale</span>, 
            to pursuing <span className="font-semibold">innovation</span> at <span className="font-semibold">UMass Amherst</span>.
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            {/* Milestones */}
            <div className="space-y-24">
              {journey.map((milestone, index) => (
                <div
                  key={milestone.id}
                  className="relative group cursor-pointer"
                  onClick={() => onMilestoneClick(milestone.id)}
                >
                  {/* Year marker */}
                  <div className="absolute left-0 md:left-8 -translate-x-1/2 w-16 h-16 bg-background border-4 border-primary rounded-full flex items-center justify-center font-bold text-sm z-10 group-hover:scale-110 transition-transform">
                    {milestone.year}
                  </div>

                  {/* Content */}
                  <div className="ml-24 md:ml-32">
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                      {/* Logo */}
                      <div className="w-32 h-32 bg-white rounded-xl shadow-lg p-4 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img 
                          src={milestone.logo} 
                          alt={milestone.subtitle} 
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Story */}
                      <div className="flex-1 space-y-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            {milestone.type === 'education' && <GraduationCap className="w-5 h-5 text-primary" />}
                            {milestone.type === 'experience' && <Briefcase className="w-5 h-5 text-primary" />}
                            {milestone.type === 'project' && <Code className="w-5 h-5 text-primary" />}
                            <span className="text-xs text-muted-foreground uppercase tracking-wider">
                              {milestone.type}
                            </span>
                          </div>
                          <h3 className="text-3xl sm:text-4xl font-bold mb-2">{milestone.title}</h3>
                          <p className="text-xl text-primary mb-3">{milestone.subtitle}</p>
                          {milestone.duration && (
                            <p className="text-sm text-muted-foreground">{milestone.duration}</p>
                          )}
                        </div>

                        {milestone.tags && (
                          <div className="flex flex-wrap gap-2">
                            {milestone.tags.map((tag) => (
                              <span key={tag} className="tag-pill">{tag}</span>
                            ))}
                          </div>
                        )}

                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {milestone.story}
                        </p>

                        <button className="link-arrow">
                          Read the full story <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-[50vh] py-32 px-6 sm:px-12 md:px-20 lg:px-32 bg-secondary/20">
        <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-16">Let's Connect</h2>
        <div className="space-y-8">
          <p className="text-2xl sm:text-3xl text-muted-foreground max-w-3xl">
            I'm always excited to discuss technology, system design, or potential collaborations.
          </p>
          <a 
            href="mailto:jarplanaveen01@gmail.com" 
            className="block text-3xl sm:text-4xl lg:text-5xl font-bold hover:text-muted-foreground transition-colors"
          >
            jarplanaveen01@gmail.com
          </a>
          <div className="flex gap-8 text-lg">
            <a href="https://linkedin.com/in/naveen9j" target="_blank" rel="noopener noreferrer" className="link-arrow">
              LinkedIn <ArrowUpRight className="w-5 h-5" />
            </a>
            <a href="https://github.com/the-crHack" target="_blank" rel="noopener noreferrer" className="link-arrow">
              GitHub <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 sm:px-12 md:px-20 lg:px-32 border-t border-border">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2025 Naveen Jarpla. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};

// Milestone Detail Page - The full story
const MilestoneDetail = ({ milestoneId, onBack }: { milestoneId: string; onBack: () => void }) => {
  const milestone = journey.find(m => m.id === milestoneId);
  
  if (!milestone) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md">
        <h1 className="text-lg font-medium tracking-tight">Naveen Jarpla</h1>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to journey
        </button>
      </header>

      {/* Content */}
      <div className="pt-32 pb-20 px-6 sm:px-12 md:px-20 lg:px-32">
        <div className="max-w-4xl mx-auto">
          {/* Header with Logo */}
          <div className="flex flex-col md:flex-row gap-8 items-start mb-16 animate-fade-in-up">
            <div className="w-40 h-40 bg-white rounded-2xl shadow-xl p-6 flex items-center justify-center flex-shrink-0">
              <img 
                src={milestone.logo} 
                alt={milestone.subtitle} 
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                {milestone.type === 'education' && <GraduationCap className="w-6 h-6 text-primary" />}
                {milestone.type === 'experience' && <Briefcase className="w-6 h-6 text-primary" />}
                {milestone.type === 'project' && <Code className="w-6 h-6 text-primary" />}
                <span className="text-sm text-muted-foreground uppercase tracking-wider">
                  {milestone.type} • {milestone.year}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {milestone.title}
              </h1>
              <p className="text-2xl text-primary">{milestone.subtitle}</p>
              {milestone.duration && (
                <p className="text-muted-foreground">{milestone.duration}</p>
              )}
              {milestone.location && (
                <p className="text-muted-foreground">{milestone.location}</p>
              )}
            </div>
          </div>

          {/* Story */}
          <div className="prose prose-lg max-w-none space-y-8 animate-fade-in-up stagger-1">
            <p className="text-xl text-muted-foreground leading-relaxed">
              {milestone.story}
            </p>

            {/* Education specific */}
            {milestone.type === 'education' && milestone.degree && (
              <div className="bg-secondary/30 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">{milestone.degree}</h3>
                {milestone.cgpa && (
                  <p className="text-muted-foreground">CGPA: {milestone.cgpa}</p>
                )}
                {milestone.highlights && (
                  <ul className="mt-6 space-y-3">
                    {milestone.highlights.map((highlight, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Education Projects */}
            {milestone.type === 'education' && milestone.projects && (
              <div className="space-y-12 mt-12">
                <h3 className="text-2xl font-semibold">Academic Projects</h3>
                {milestone.projects.map((project, index) => (
                  <div key={project.id} className="space-y-6">
                    {/* Project Image */}
                    {project.image && (
                      <div className="project-image-container rounded-xl overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-[400px] object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="bg-secondary/30 p-8 rounded-xl">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag: string) => (
                          <span key={tag} className="tag-pill">{tag}</span>
                        ))}
                      </div>
                      <h4 className="text-2xl font-semibold mb-4">{project.title}</h4>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                      <div className="space-y-3">
                        <p className="text-sm font-medium text-primary">Key Achievements</p>
                        <ul className="space-y-2">
                          {project.achievements.map((achievement: string, idx: number) => (
                            <li key={idx} className="flex gap-3">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground text-sm">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {project.tech && (
                        <div className="mt-6">
                          <p className="text-sm font-medium text-primary mb-3">Technologies</p>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech: string) => (
                              <span key={tech} className="tag-pill text-xs">{tech}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Experience specific */}
            {milestone.type === 'experience' && (
              <>
                {milestone.challenge && (
                  <div className="bg-red-500/10 border-l-4 border-red-500 p-6 rounded-r-xl">
                    <h3 className="text-xl font-semibold mb-3 text-red-600 dark:text-red-400">The Challenge</h3>
                    <p className="text-muted-foreground leading-relaxed">{milestone.challenge}</p>
                  </div>
                )}

                {milestone.solution && (
                  <div className="bg-blue-500/10 border-l-4 border-blue-500 p-6 rounded-r-xl">
                    <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">The Solution</h3>
                    <p className="text-muted-foreground leading-relaxed">{milestone.solution}</p>
                  </div>
                )}

                {milestone.keyProjects && (
                  <div className="space-y-8 mt-12">
                    <h3 className="text-2xl font-semibold">What I Built</h3>
                    {milestone.keyProjects.map((project, index) => (
                      <div key={index} className="bg-secondary/30 p-8 rounded-xl">
                        <h4 className="text-xl font-semibold mb-3">{project.name}</h4>
                        <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                        <div className="bg-green-500/10 border-l-4 border-green-500 p-4 rounded-r-lg">
                          <p className="text-sm font-medium text-green-600 dark:text-green-400 mb-1">Impact</p>
                          <p className="text-muted-foreground">{project.impact}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {milestone.impact && (
                  <div className="bg-green-500/10 border-l-4 border-green-500 p-6 rounded-r-xl">
                    <h3 className="text-xl font-semibold mb-4 text-green-600 dark:text-green-400">The Impact</h3>
                    <ul className="space-y-3">
                      {milestone.impact.map((item, index) => (
                        <li key={index} className="flex gap-3">
                          <span className="text-green-600 dark:text-green-400 mt-1">✓</span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {milestone.learnings && (
                  <div className="bg-purple-500/10 border-l-4 border-purple-500 p-6 rounded-r-xl">
                    <h3 className="text-xl font-semibold mb-3 text-purple-600 dark:text-purple-400">What I Learned</h3>
                    <p className="text-muted-foreground leading-relaxed">{milestone.learnings}</p>
                  </div>
                )}
              </>
            )}

            {/* Project specific */}
            {milestone.type === 'project' && milestone.projects && (
              <div className="space-y-12 mt-12">
                {milestone.projects.map((project, index) => (
                  <div key={project.id} className="space-y-6">
                    {/* Project Image */}
                    {project.image && (
                      <div className="project-image-container rounded-xl overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-[400px] object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="bg-secondary/30 p-8 rounded-xl">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <span key={tag} className="tag-pill">{tag}</span>
                        ))}
                      </div>
                      <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                      <div className="space-y-3">
                        <p className="text-sm font-medium text-primary">Key Achievements</p>
                        <ul className="space-y-2">
                          {project.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex gap-3">
                              <span className="text-primary mt-1">•</span>
                              <span className="text-muted-foreground text-sm">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* UMass current work */}
            {milestone.currentWork && (
              <div className="space-y-8 mt-12">
                <h3 className="text-2xl font-semibold">Current Work</h3>
                
                {/* Project Image */}
                {milestone.currentWork.image && (
                  <div className="project-image-container rounded-xl overflow-hidden">
                    <img
                      src={milestone.currentWork.image}
                      alt={milestone.currentWork.title}
                      className="w-full h-[400px] object-cover"
                    />
                  </div>
                )}
                
                <div className="bg-secondary/30 p-8 rounded-xl">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {milestone.currentWork.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                  <h4 className="text-2xl font-semibold mb-4">{milestone.currentWork.title}</h4>
                  <p className="text-muted-foreground mb-8 leading-relaxed">{milestone.currentWork.description}</p>
                  
                  <div className="space-y-6">
                    {milestone.currentWork.features.map((feature, index) => (
                      <div key={index} className="border-l-2 border-primary pl-6">
                        <h5 className="font-semibold mb-2">{feature.name}</h5>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {milestone.vision && (
              <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 p-8 rounded-xl border-l-4 border-primary">
                <h3 className="text-xl font-semibold mb-3">Looking Forward</h3>
                <p className="text-muted-foreground leading-relaxed">{milestone.vision}</p>
              </div>
            )}

            {/* Technologies */}
            {milestone.tech && (
              <div className="mt-12">
                <h3 className="text-xl font-semibold mb-6">Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {milestone.tech.map((tech) => (
                    <span key={tech} className="tag-pill">{tech}</span>
                  ))}
                </div>
              </div>
            )}
            {milestone.currentWork?.tech && (
              <div className="mt-12">
                <h3 className="text-xl font-semibold mb-6">Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {milestone.currentWork.tech.map((tech) => (
                    <span key={tech} className="tag-pill">{tech}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back Navigation */}
      <div className="py-16 px-6 sm:px-12 md:px-20 lg:px-32 border-t border-border">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors mx-auto"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-lg">Back to my journey</span>
        </button>
      </div>
    </div>
  );
};

// Experience List Page
const ExperienceList = ({ onMilestoneClick, onBack }: { onMilestoneClick: (id: string) => void; onBack: () => void }) => {
  const experiences = journey.filter(m => m.type === 'experience');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md">
        <h1 className="text-lg font-medium tracking-tight">Naveen Jarpla</h1>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </button>
      </header>

      {/* Content */}
      <div className="pt-32 pb-20 px-6 sm:px-12 md:px-20 lg:px-32">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-8">Professional Experience</h2>
          <p className="text-4xl sm:text-5xl font-light leading-relaxed mb-20">
            My journey through <span className="font-semibold">industry</span>, building systems at <span className="font-semibold">scale</span>.
          </p>

          {/* Experience Cards */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className="group cursor-pointer"
                onClick={() => onMilestoneClick(exp.id)}
              >
                <div className="flex flex-col lg:flex-row gap-8 items-start bg-secondary/20 p-8 rounded-2xl hover:bg-secondary/40 transition-all duration-300 hover:scale-[1.02]">
                  {/* Company Logo */}
                  <div className="w-32 h-32 bg-white rounded-xl shadow-lg p-4 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <img 
                      src={exp.logo} 
                      alt={exp.company} 
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Experience Info */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Briefcase className="w-5 h-5 text-primary" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          {exp.year}
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold mb-2">{exp.role}</h3>
                      <p className="text-xl text-primary mb-2">{exp.company}</p>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span>{exp.duration}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {exp.tags && (
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="tag-pill">{tag}</span>
                        ))}
                      </div>
                    )}

                    <p className="text-muted-foreground leading-relaxed line-clamp-3">
                      {exp.story}
                    </p>

                    <button className="link-arrow">
                      Read full story <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Projects List Page
const ProjectsList = ({ onMilestoneClick, onBack }: { onMilestoneClick: (id: string) => void; onBack: () => void }) => {
  const projectMilestones = journey.filter(m => m.type === 'project');
  
  // Flatten all projects into a single array
  const allProjects: Array<{project: any, milestone: any}> = [];
  projectMilestones.forEach(milestone => {
    if (milestone.projects) {
      milestone.projects.forEach(project => {
        allProjects.push({ project, milestone });
      });
    }
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md">
        <h1 className="text-lg font-medium tracking-tight">Naveen Jarpla</h1>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </button>
      </header>

      {/* Content */}
      <div className="pt-32 pb-20 px-6 sm:px-12 md:px-20 lg:px-32">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-sm text-muted-foreground uppercase tracking-wider mb-8">Projects</h2>
          <p className="text-4xl sm:text-5xl font-light leading-relaxed mb-20">
            Building <span className="font-semibold">innovative solutions</span> from academic research to <span className="font-semibold">real-world applications</span>.
          </p>

          {/* Projects Alternating Layout */}
          <div className="space-y-24">
            {allProjects.map(({ project, milestone }, index) => (
              <div
                key={project.id}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center group cursor-pointer`}
                onClick={() => onMilestoneClick(milestone.id)}
              >
                {/* Project Image */}
                {project.image && (
                  <div className="w-full lg:w-1/2 project-image-container rounded-2xl overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                
                {/* Project Info */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="flex items-center gap-3">
                    <Code className="w-5 h-5 text-primary" />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {milestone.subtitle}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                  
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold">{project.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <button className="link-arrow">
                    View project details <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [currentView, setCurrentView] = useState<'home' | 'milestone' | 'experience' | 'projects'>('home');
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);

  const handleMilestoneClick = (milestoneId: string) => {
    setSelectedMilestone(milestoneId);
    setCurrentView('milestone');
    window.scrollTo(0, 0);
  };

  const handleViewChange = (view: 'home' | 'experience' | 'projects') => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentView('home');
    setSelectedMilestone(null);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {currentView === 'home' && (
        <HeroSection 
          onMilestoneClick={handleMilestoneClick}
          onViewChange={handleViewChange}
        />
      )}
      {currentView === 'experience' && (
        <ExperienceList 
          onMilestoneClick={handleMilestoneClick}
          onBack={handleBack}
        />
      )}
      {currentView === 'projects' && (
        <ProjectsList 
          onMilestoneClick={handleMilestoneClick}
          onBack={handleBack}
        />
      )}
      {currentView === 'milestone' && (
        <MilestoneDetail milestoneId={selectedMilestone!} onBack={handleBack} />
      )}
    </>
  );
}

export default App;
