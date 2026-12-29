import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Download,
  Award, BadgeCheck, BriefcaseBusiness, Check, Code2, Github, Linkedin, Mail,
  Menu, PanelsTopLeft, Database, Network, Send, ShieldCheck, Sparkles,
  Trophy, Users, UsersRound, Wrench, X, Zap,
} from 'lucide-react';
import './styles.css';

const projects = [
  { number: '01', title: 'AI Image Captioning System', category: 'Artificial intelligence', icon: '◉', tone: 'lavender', description: 'An AI-powered application that generates image captions using BLIP, classifies images using CLIP, and extracts text using Tesseract OCR.', tags: ['Python', 'Tkinter', 'PyTorch', 'Hugging Face Transformers', 'BLIP', 'CLIP', 'Tesseract OCR'], repoUrl: 'https://github.com/aaryamaitra/CODSOFT-AI-Internship' },
  { number: '02', title: 'Rule-Based Chatbot', category: 'Conversational systems', icon: '✳', tone: 'blue', description: 'A Python chatbot that uses regular expressions and predefined responses to handle greetings, basic conversations, date and time queries, and unknown inputs.', tags: ['Python', 'Regular Expressions'], repoUrl: 'https://github.com/aaryamaitra/CODSOFT-AI-Internship' },
  { number: '03', title: 'Tic-Tac-Toe AI', category: 'Game AI', icon: '⌗', tone: 'pink', description: 'An interactive Tic-Tac-Toe game with an AI opponent using Minimax and Alpha-Beta Pruning.', tags: ['Python', 'Tkinter', 'Minimax', 'Alpha-Beta Pruning'], repoUrl: 'https://github.com/aaryamaitra/CODSOFT-AI-Internship' },
  { number: '04', title: 'QR-Based Digital Food Ordering System', category: 'Digital experiences', projectLabel: 'College Group Project', icon: '▦', tone: 'cyan', description: 'A collaborative college project focused on simplifying restaurant ordering through a QR-based digital menu and food-ordering platform.', tags: ['React.js', 'Spring Boot', 'PostgreSQL'], modules: ['Admin', 'Customer', 'Kitchen Staff'], repoUrl: null, showRepoPending: false },
];

const focusAreas = [
  { icon: BrainCircuit, title: 'Artificial intelligence', text: 'Exploring intelligent systems through hands-on projects.' },
  { icon: Code2, title: 'Software development', text: 'Turning ideas into useful, interactive digital experiences.' },
  { icon: Sparkles, title: 'Creative problem solving', text: 'Learning by building, testing, and refining solutions.' },
];

const certifications = [
  {
    title: 'Introduction to Generative AI and Agents',
    issuer: 'Microsoft',
    tone: 'blue',
    image: '/aarya-ai-portfolio/certificates/introduction%20to%20gen%20AI%20and%20Agent%20.jpeg'
  },
  {
    title: 'Introduction to AI Concepts',
    issuer: 'Microsoft',
    tone: 'cyan',
    image: '/aarya-ai-portfolio/certificates/Introduction%20to%20AI%20concepts.jpeg'
  },
  {
    title: 'Introduction to Computer Vision Concepts',
    issuer: 'Microsoft',
    tone: 'lavender',
    image: '/aarya-ai-portfolio/certificates/Introduction%20to%20computer%20vision%20concepts.jpeg'
  },
  {
    title: 'Introduction to Natural Language Processing Concepts',
    issuer: 'Microsoft',
    tone: 'pink',
    image: '/aarya-ai-portfolio/certificates/Introduction%20to%20natural%20language%20processing%20concepts.jpeg'
  },
  {
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata Group · Forage',
    tone: 'lavender',
    image: '/aarya-ai-portfolio/certificates/TATA%20forage%20.Data%20Visualization%20.jpeg'
  },
];

const moreCertifications = [
  {
    title: 'Introduction to AI Speech Concepts',
    issuer: 'Microsoft',
    tone: 'blue',
    image: '/aarya-ai-portfolio/certificates/Introduction%20to%20AI%20speech%20concepts.jpeg'
  },
  {
    title: 'Introduction to AI-Powered Information Extraction Concepts',
    issuer: 'Microsoft',
    tone: 'lavender',
    image: '/aarya-ai-portfolio/certificates/Introduction%20to%20AI-powered%20information%20extraction%20concepts.jpeg'
  },
  {
    title: 'AI Fundamentals',
    issuer: 'Google · Coursera',
    tone: 'cyan',
    image: '/aarya-ai-portfolio/certificates/GOOGLE.%20AI%20fundamentals.jpeg'
  },
];
function CertificateCard({ certificate, index, onPreview, visible = false }) {
  return <button className={`cert-card cert-image-card glass reveal ${certificate.tone} is-loaded ${visible ? 'visible' : ''}`} style={{'--delay':`${(index%3)*70}ms`}} type="button" onClick={() => onPreview(certificate)} aria-label={`View certificate: ${certificate.title}`}>
    <span className="certificate-image-frame">
      <img src={certificate.image} alt={`${certificate.issuer} certificate: ${certificate.title}`} />
    </span>
    <span className="cert-info"><span className="project-category">{certificate.issuer}</span><span className="cert-title">{certificate.title}</span><span className="certificate-view-label">View Certificate <ArrowUpRight size={13} /></span></span>
  </button>;
}

function CertificateLink({ imagePath, onPreview }) {
  return <span className="achievement-certificate-link"><button className="certificate-link-button" type="button" onClick={() => onPreview({ title: 'Smart India Hackathon 2026 – Participation Certificate', issuer: 'Kavikulguru Institute of Technology and Science', image: imagePath })}><BadgeCheck size={14} /> View Participation Certificate <ArrowUpRight size={13} /></button></span>;
}

const achievements = [
  { title: 'Former NCC Cadet', text: 'Was a part of the National Cadet Corps (NCC), where I gained exposure to discipline, teamwork and leadership.', icon: ShieldCheck, tone: 'lavender' },
  { title: 'Inter-college badminton', text: 'Participated in inter-college badminton competitions.', icon: Trophy, tone: 'blue' },
  { title: 'College events', text: 'Participated in college technical symposiums and cultural events.', icon: Users, tone: 'pink' },
  { title: 'Smart India Hackathon (SIH) – Participant', text: 'Participated in the Institute Hackathon 2026 for Smart India Hackathon 2026 at Kavikulguru Institute of Technology and Science on 8–9 September 2026, gaining experience in collaborative problem-solving, teamwork and exploring technology-based solutions.', icon: Trophy, tone: 'cyan', certificateLabel: 'Participation Certificate', certificateImageBase: '/aarya-ai-portfolio/certificates/HACKATHON.SIH.jpeg' },
];

const programmingSkills = [
  { name: 'Python', level: 'Beginner', icon: 'Py' },
  { name: 'Java', level: 'Basic familiarity', icon: 'Ja' },
  { name: 'JavaScript', level: 'Basic familiarity', icon: 'JS' },
  { name: 'C', level: 'Basic', icon: 'C' },
];

const technicalSkillGroups = [
  { title: 'AI / ML', icon: BrainCircuit, skills: ['Image Captioning', 'NLP fundamentals', 'LLM fundamentals', 'OCR', 'CNN fundamentals', 'Basic Embeddings', 'Basic RAG'] },
  { title: 'Web', icon: PanelsTopLeft, skills: ['HTML', 'CSS', 'React.js · Basic', 'Spring Boot · Basic'] },
  { title: 'Databases', icon: Database, skills: ['PostgreSQL', 'MySQL · Basic'] },
  { title: 'Tools', icon: Wrench, skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'OpenAI Codex'] },
  { title: 'Core concepts', icon: Network, skills: ['OOP', 'DBMS', 'REST APIs', 'RBAC', 'SDLC', 'Computer Networks'] },
];

const softSkills = ['Problem Solving', 'Critical Thinking', 'Teamwork', 'Communication', 'Adaptability', 'Leadership', 'Time Management'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [copied, setCopied] = useState(false);
  const [certificatePreview, setCertificatePreview] = useState(null);
  const [showMoreCertifications, setShowMoreCertifications] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.id) setActive(entry.target.id);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -45px 0px' });
    document.querySelectorAll('.reveal, section[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!certificatePreview) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') setCertificatePreview(null); };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [certificatePreview]);

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('aaryamaitra6@gmail.com'); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = 'mailto:aaryamaitra6@gmail.com'; }
  };

  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="header">
      <a href="#home" className="brand" onClick={closeMenu} aria-label="Aarya Maitra, home"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AARYA MAITRA<small>AI ENGINEER</small></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {[['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['experience','Experience'],['certifications','Certifications'],['achievements','Achievements']].map(([id,label]) => <a key={id} href={`#${id}`} onClick={closeMenu} className={active === id ? 'nav-link active' : 'nav-link'}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR AI ENGINEER INTERNSHIPS</div>
          <h1>Building a little<br />closer to <span className="gradient-text">intelligence.</span></h1>
          <p className="hero-lede">Hi, I’m <strong>Aarya Sharad Maitra</strong>.<br />I’m interested in the ideas and engineering behind AI—and in making them useful.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button button-quiet" href="#about">More about me <ArrowDown size={16} /></a><a className="button button-quiet" href="/aarya-ai-portfolio/Aarya_Maitra_Resume.pdf" download="Aarya_Maitra_Resume.pdf" aria-label="Download Resume"><Download size={16} /> Download Resume</a></div>
          <div className="hero-links"><a href="https://github.com/aaryamaitra" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a><span className="link-divider" /><a href="https://linkedin.com/in/aarya-maitra-83665a2a8" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a></div>
        </div>
        <div className="hero-art" aria-label="Decorative abstract neural network illustration">
          <div className="orbital orbital-a" /><div className="orbital orbital-b" /><div className="orbital orbital-c" />
          <div className="core"><div className="core-inner"><BrainCircuit size={66} strokeWidth={1.2} /></div></div>
          <span className="orbit-node node-a" /><span className="orbit-node node-b" /><span className="orbit-node node-c" /><span className="orbit-node node-d" />
          <div className="float-card float-card-top"><span className="float-icon"><Zap size={14} /></span><span>Curiosity → creation</span></div>
          <div className="float-card float-card-bottom"><span className="pulse-bars"><i /><i /><i /><i /></span><span>Learning by building</span></div>
          <div className="art-caption">IDEAS IN MOTION <span>— 01</span></div>
        </div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="about section-shell section-pad" id="about">
        <div className="section-heading reveal"><div><span className="kicker">01 / ABOUT ME</span><h2>Curious by nature.<br /><span className="muted-heading">Builder by practice.</span></h2></div><p className="heading-aside">A little about the person behind the projects.</p></div>
        <div className="about-grid">
          <div className="about-note glass reveal"><div className="note-top"><span className="note-label">A NOTE FROM AARYA</span><span className="note-spark">✳</span></div><p>I’m Aarya Sharad Maitra, an aspiring AI Engineer interested in building practical applications using Artificial Intelligence and Machine Learning.</p><p>I’ve worked on projects involving AI image captioning, chatbots, game logic and full-stack web development. I enjoy exploring new technologies, solving problems and improving my technical skills.</p><p>I’m looking forward to gaining hands-on experience and contributing to real-world projects while growing as an engineer.</p><div className="note-signature">Aarya <span>↗</span></div></div>
          <div className="focus-stack">{focusAreas.map(({icon: Icon,title,text},i) => <div className="focus-card glass reveal" style={{'--delay':`${i * 100}ms`}} key={title}><div className="focus-icon"><Icon size={19} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="focus-arrow" size={16} /></div>)}</div>
        </div>
      </section>

      <section className="skills section-shell section-pad" id="skills">
        <div className="section-heading reveal"><div><span className="kicker">02 / SKILLS</span><h2>Grounded in <span className="gradient-text">the fundamentals.</span></h2></div><p className="heading-aside">A clear view of my current programming proficiency and technical foundations.</p></div>
        <div className="skills-subheading reveal"><div className="skills-sub-icon"><Code2 size={18} /></div><div><span className="project-category">TECHNICAL SKILLS</span><h3>Programming languages</h3></div></div>
        <div className="programming-grid">{programmingSkills.map(({name,level,icon},i)=><article className="programming-card glass reveal" style={{'--delay':`${i*65}ms`}} key={name}><div className="language-icon">{icon}</div><div className="programming-copy"><h4>{name}</h4></div><span className="level-badge">{level}</span></article>)}</div>
        <div className="skills-subheading secondary-subheading reveal"><div className="skills-sub-icon"><BrainCircuit size={18} /></div><div><span className="project-category">TECHNICAL SKILLS</span><h3>Tools, topics & foundations</h3></div></div>
        <div className="skill-grid">{technicalSkillGroups.map(({title,icon:Icon,skills},i)=><article className="skill-card glass reveal" style={{'--delay':`${i*65}ms`}} key={title}><div className="skill-card-top"><span>{String(i+1).padStart(2,'0')} / AREA</span><Icon size={19} /></div><h3>{title}</h3><div className="skill-chip-list">{skills.map(skill=><span className="skill-chip" key={skill}>{skill}</span>)}</div></article>)}</div>
        <div className="soft-skills-card glass reveal"><div className="soft-skills-heading"><div className="skills-sub-icon soft-icon"><UsersRound size={18} /></div><div><span className="project-category">PERSONAL STRENGTHS</span><h3>Soft skills</h3></div></div><div className="soft-skill-list">{softSkills.map(skill=><span className="soft-skill-chip" key={skill}><Sparkles size={12} />{skill}</span>)}</div></div>
      </section>

      <section className="projects section-shell section-pad" id="projects">
        <div className="section-heading reveal"><div><span className="kicker">03 / SELECTED PROJECTS</span><h2>Ideas, <span className="gradient-text">made tangible.</span></h2></div><a className="github-all" href="https://github.com/aaryamaitra" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a></div>
        <div className="project-grid">{projects.map((project,i)=><article className={`project-card glass reveal ${project.tone}`} style={{'--delay':`${i * 85}ms`}} key={project.number}><div className="project-top"><span className="project-number">PROJECT / {project.number}</span>{project.repoUrl?<a className="project-link repo-link" href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><Github size={13} /><span>View on GitHub</span></a>:project.showRepoPending===false?null:<span className="project-link project-link-pending" title="GitHub repository URL not provided" aria-label={`${project.title} GitHub repository URL pending`}><Github size={13} /><span>Repo pending</span></span>}</div><div className="project-visual"><div className="visual-ring ring-one"/><div className="visual-ring ring-two"/><div className="visual-symbol">{project.icon}</div><span className="visual-orbit orbit-left"/><span className="visual-orbit orbit-right"/></div><div className="project-content"><span className="project-category">{project.category}</span>{project.projectLabel&&<span className="project-group-label">{project.projectLabel}</span>}<h3>{project.title}</h3><p>{project.description}</p><span className="project-detail-label">TECHNOLOGIES</span><div className="tag-row">{project.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div>{project.modules&&<><span className="project-detail-label modules-label">MODULES</span><div className="tag-row">{project.modules.map(module=><span className="tag" key={module}>{module}</span>)}</div></>}</div></article>)}</div>
      </section>

      <section className="experience section-shell section-pad" id="experience">
        <div className="section-heading reveal"><div><span className="kicker">04 / EXPERIENCE</span><h2>On the way <span className="muted-heading">to what’s next.</span></h2></div></div>
        <div className="experience-list">
          <div className="experience-panel glass reveal"><div className="experience-mark"><BriefcaseBusiness size={24} /></div><div className="experience-copy"><span className="project-category">VIRTUAL INTERNSHIP · FORAGE</span><h3>Tata Group — Data Visualization</h3><p>Completed the Data Visualization Virtual Internship with Tata Group via Forage.</p><ul className="experience-bullets"><li>Analyzed data to identify business insights.</li><li>Created dashboards to present data visually.</li><li>Communicated insights clearly for business understanding.</li></ul></div><span className="experience-type">Virtual Internship</span></div>
          <div className="experience-panel glass reveal"><div className="experience-mark"><BriefcaseBusiness size={24} /></div><div className="experience-copy"><span className="project-category">CURRENTLY EXPLORING</span><h3>AI Engineer Internship</h3><p>Looking for an opportunity to learn, contribute, and grow alongside an engineering team.</p></div><span className="open-pill"><i /> Open to opportunities</span></div>
        </div>
      </section>

      <section className="certifications section-shell section-pad" id="certifications">
        <div className="section-heading reveal"><div><span className="kicker">05 / CERTIFICATIONS</span><h2>Learning is <span className="gradient-text">ongoing.</span></h2></div><p className="heading-aside">Courses and credentials in AI, data visualisation, and web development.</p></div>
        <div className="cert-grid">{certifications.map((certificate,i)=><CertificateCard key={certificate.title} certificate={certificate} index={i} onPreview={setCertificatePreview} />)}</div>
        <button className="more-certificates-toggle" type="button" aria-expanded={showMoreCertifications} aria-controls="more-certificates" onClick={() => setShowMoreCertifications(!showMoreCertifications)}>{showMoreCertifications ? 'Show fewer certificates' : 'More certificates'} <span>{showMoreCertifications ? '−' : `+${moreCertifications.length}`}</span></button>
        {showMoreCertifications && <div className="cert-grid more-certificates-grid" id="more-certificates">{moreCertifications.map((certificate,i)=><CertificateCard key={certificate.title} certificate={certificate} index={i} onPreview={setCertificatePreview} visible />)}</div>}
      </section>

      <section className="achievements section-shell section-pad" id="achievements">
        <div className="section-heading reveal"><div><span className="kicker">06 / ACHIEVEMENTS & ACTIVITIES</span><h2>Beyond the <span className="gradient-text">build.</span></h2></div><p className="heading-aside">Experiences and activities that are part of my journey.</p></div>
        <div className="achievement-grid">{achievements.map(({title,text,icon:Icon,tone,certificateLabel,certificateImageBase},i)=><article className={`achievement-card glass reveal ${tone}`} style={{'--delay':`${i*70}ms`}} key={title}><div className="achievement-icon"><Icon size={21} /></div><div><span className="achievement-label">{certificateLabel || `ACTIVITY / 0${i+1}`}</span><h3>{title}</h3><p>{text}</p>{certificateImageBase && <CertificateLink imagePath={certificateImageBase} onPreview={setCertificatePreview} />}</div></article>)}</div>
      </section>

      {certificatePreview && <div className="certificate-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCertificatePreview(null); }}><section className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title"><div className="certificate-modal-heading"><div><span className="project-category">{certificatePreview.issuer}</span><h2 id="certificate-modal-title">{certificatePreview.title}</h2></div><button className="certificate-modal-close" type="button" onClick={() => setCertificatePreview(null)} aria-label="Close certificate preview"><X size={20} /></button></div><div className="certificate-modal-image-wrap"><img src={certificatePreview.image} alt={`${certificatePreview.issuer} certificate: ${certificatePreview.title}`} /></div></section></div>}

      <section className="contact section-shell section-pad" id="contact">
        <div className="contact-panel reveal"><div className="contact-glow"/><span className="kicker">07 / CONTACT</span><h2>Have a challenge<br />in <span className="gradient-text">mind?</span></h2><p>I’d love to hear about AI engineering opportunities and interesting problems to solve.</p><a className="button button-primary contact-button" href="mailto:aaryamaitra6@gmail.com">Let’s start a conversation <ArrowUpRight size={17} /></a><div className="contact-socials"><button onClick={copyEmail} className="social-chip" aria-label="Copy email address"><Mail size={16} /> {copied ? 'Email copied!' : 'aaryamaitra6@gmail.com'} {copied ? <Check size={13} /> : <ArrowUpRight size={13} />}</button><a className="social-chip" href="https://github.com/aaryamaitra" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><a className="social-chip" href="https://linkedin.com/in/aarya-maitra-83665a2a8" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a></div><Send className="contact-decoration" size={120} strokeWidth={0.7} /></div>
      </section>
    </main>
    <footer className="footer section-shell"><a href="#home" className="brand footer-brand"><span className="brand-mark">A<span>.</span></span><span className="brand-name">AARYA MAITRA<small>AI ENGINEER</small></span></a><span className="footer-center">Designed with curiosity <span>✳</span></span><span className="footer-copy">© {new Date().getFullYear()} Aarya Sharad Maitra</span></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);


