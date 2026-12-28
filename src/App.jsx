import { useState, useEffect, useRef } from 'react';
import { FiArrowUpRight, FiArrowRight, FiMenu, FiX, FiGithub, FiLinkedin, FiMail, FiMapPin, FiServer, FiShield, FiTerminal, FiGrid, FiLayers, FiCheckCircle, FiActivity, FiCpu, FiAward, FiChevronRight, FiLink2, FiCloud, FiGlobe, FiCopy, FiClock, FiTool, FiBriefcase } from 'react-icons/fi';
import logo from './assets/brand/mark.svg';
import wordmark from './assets/brand/wordmark.svg';
import NetworkConsole from './NetworkConsole';
import fieldImage from './assets/console/field.webp';
import rackImage from './assets/console/racks.webp';
import rootiqImage from './assets/console/fiber.webp';
import hospitalImage from './assets/console/hospital.webp';
import { contacts, projects, experience, skills, achievements, leadership } from './portfolioData';
import './App.css';
import './Motion.css';

const imageFiles = import.meta.glob('../assets/images/*', { eager: true, query: '?url', import: 'default' });
const photo = filename => imageFiles['../assets/images/' + filename];
const sections = [{id:'work',label:'Projects'},{id:'experience',label:'Experience'},{id:'expertise',label:'Expertise'},{id:'achievements',label:'Achievements'}];
const allFilters = ['All','Infrastructure','Innovation','Academic'];
const pIcon = {network:FiGrid,server:FiServer,shield:FiShield,terminal:FiTerminal};

function Architecture({compact=false}) {
  return <div className={'architecture '+(compact?' compact':'')} aria-label="Conceptual hybrid enterprise architecture">
    <div className="arch-head"><span><FiLayers/> Architecture overview</span><span className="arch-meta">Logical view</span></div>
    <div className="arch-cloud"><div className="arch-node cloud"><FiCloud/><div><b>AWS VPC</b><span>Cloud workloads</span></div></div><div className="arch-node fw"><FiShield/><div><b>FortiGate-VM</b><span>Cloud edge</span></div></div></div>
    <div className="arch-tunnel"><span></span><small>IPsec overlay · planned / validation</small><span></span></div>
    <div className="arch-line"></div><div className="arch-node edge"><FiGlobe/><div><b>Enterprise Edge</b><span>CSR1000v</span></div></div>
    <div className="arch-line"></div>
    <div className="arch-branchline"></div>
    <div className="arch-sites">{[['HQ','Core / Distribution'],['Branch 01','LAN / Routing'],['Branch 02','LAN / Routing']].map(([name,detail])=><div key={name}><div className="arch-line"/><div className="arch-node site"><FiServer/><div><b>{name}</b><span>{detail}</span></div></div></div>)}</div>
    <div className="arch-footer"><span><i/> On-premises network</span><span><i/> Cloud integration</span></div>
  </div>;
}
function ProjectVisual({project}) {
  if(project.id==='rootiq') return <img className="project-photo" src={rootiqImage} alt="Illustrative enterprise network cabling" loading="lazy"/>;
  if(project.id==='phc') return <img className="project-photo" src={hospitalImage} alt="Illustrative healthcare building" loading="lazy"/>;
  if(project.image) return <img className="project-photo" src={photo(project.image)} alt={project.title+' project photo'} loading="lazy"/>;
  const Icon=project.category==='Academic'?FiCpu:FiAward;
  return <div className="project-graphic plain"><Icon/><span>{project.title}</span></div>;
}

// Progressive enhancement: visible by default; animate once as cards enter view.
function useCardMotion(deps){
  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(motion.matches||!('IntersectionObserver' in window))return;
    const cards=[...document.querySelectorAll('.selected-project,.project-card,.skill-card,.award-card,.leader-card,.education-panel,.field-feature,.work-scope,.contact-links>a')];
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.classList.add('card-arrived');
        observer.unobserve(entry.target);
      }
    },{threshold:0.08});
    cards.forEach((card,i)=>{
      if(card.classList.contains('card-arrived'))return;
      card.style.setProperty('--reveal-delay',Math.min(i%3,2)*65+'ms');
      observer.observe(card);
    });
    return()=>observer.disconnect();
  },deps);
}
function cardTilt(e){
  if(e.pointerType!=='mouse'||!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;
  const card=e.target.closest('.selected-project,.project-card,.skill-card,.award-card,.leader-card');
  if(!card)return;
  const r=card.getBoundingClientRect();
  card.style.setProperty('--card-rx',((.5-(e.clientY-r.top)/r.height)*6).toFixed(2)+'deg');
  card.style.setProperty('--card-ry',(((e.clientX-r.left)/r.width-.5)*8).toFixed(2)+'deg');
}
function clearCardTilt(e){
  const card=e.target.closest('.selected-project,.project-card,.skill-card,.award-card,.leader-card');
  if(card&&(!e.relatedTarget||!card.contains(e.relatedTarget))){
    card.style.removeProperty('--card-rx');card.style.removeProperty('--card-ry');
  }
}
function App(){
  const [filter,setFilter] = useState('All');
  const [showArchive,setShowArchive] = useState(false);
  const [selected,setSelected] = useState(null);
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState('');
  const [copied,setCopied] = useState(false);
  useCardMotion([filter,showArchive]);
  const dialog=useRef(null), opener=useRef(null), copyTimer=useRef(null);
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(e.target.id)}, {rootMargin:'-20% 0px -55% 0px',threshold:0});
    ['home',...sections.map(x=>x.id),'contact'].forEach(id=>{const n=document.getElementById(id);if(n)observer.observe(n)});
    return()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(selected){dialog.current?.showModal();document.body.classList.add('modal-open')}
    else {dialog.current?.close();document.body.classList.remove('modal-open')}
    return()=>document.body.classList.remove('modal-open');
  },[selected]);
  useEffect(()=>()=>clearTimeout(copyTimer.current),[]);
  function openProject(p,e){opener.current=e?.currentTarget;setSelected(p)}
  function closeProject(){setSelected(null);requestAnimationFrame(()=>opener.current?.focus())}
  async function copyEmail(){
    try{await navigator.clipboard.writeText(contacts.email);setCopied(true);clearTimeout(copyTimer.current);copyTimer.current=setTimeout(()=>setCopied(false),2200)}
    catch {window.location.href='mailto:'+contacts.email}
  }
  const shown=projects.filter(p=>p.id!=='hybrid' && (filter==='All'||p.category===filter));
  const visible=showArchive||filter!=='All'?shown:shown.filter(p=>!['rootiq','phc'].includes(p.id)).slice(0,4);
  const featuredProjects=[{p:projects.find(p=>p.id==='rootiq'),image:rootiqImage,icon:FiServer},{p:projects.find(p=>p.id==='phc'),image:hospitalImage,icon:FiActivity},{p:projects[0],image:rackImage,icon:FiCloud}];
  return <div className="site" onPointerMove={cardTilt} onPointerOut={clearCardTilt}>
    <a href="#main-content" className="skip">Skip to main content</a>
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#home" aria-label="Rayan KSA home"><img className="brand-symbol" src={logo} alt=""/><img className="brand-wordmark" src={wordmark} alt="RAYAN KSA — Saudi Mind. Global Vision."/></a>
        <nav aria-label="Main navigation" className={menu?'navlinks open':'navlinks'}>
          {sections.map(s=><a href={'#'+s.id} key={s.id} className={active===s.id?'active':''} onClick={()=>setMenu(false)}>{s.label}</a>)}<a href="#contact" className="mobile-contact" onClick={()=>setMenu(false)}>Contact</a>
        </nav>
        <div className="nav-actions"><a className="header-contact" href="#contact" onClick={()=>setMenu(false)}><FiMail/> Contact</a><button className="menu-button" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<FiX/>:<FiMenu/>}</button></div>
      </div>
    </header>
    <main id="main-content">
      <NetworkConsole onExplore={e=>openProject(projects[0],e)} activeSection={active}/>
      <section id="work" className="section wrap work-section">
        <div className="selected-heading"><h2>Selected projects</h2><p>Real engineering work focused on enterprise networking and infrastructure.</p></div>
        <div className="selected-projects">{featuredProjects.map(({p,image,icon:Icon})=><button key={p.id} className="selected-project" onClick={e=>openProject(p,e)} style={{'--project-image':'url('+image+')'}}><span className="selected-image"/><span className="selected-content"><Icon/><strong>{p.id==='hybrid'?'Hybrid Cloud':p.title}</strong><span>{p.sub}</span></span><span className="project-arrow"><FiArrowRight/></span></button>)}</div>
        <div className="section-heading project-section-heading"><div><h2>Project archive</h2></div><p>Explore infrastructure, innovation and academic projects.</p></div>
        <div className="projects-toolbar"><h3>Filter projects</h3><div className="filters" role="group" aria-label="Filter projects">{allFilters.map(f=><button key={f} className={filter===f?'chosen':''} aria-pressed={filter===f} onClick={()=>{setFilter(f);setShowArchive(false)}}>{f}</button>)}</div></div>
        <div className="project-grid">{visible.map(p=><article className="project-card" key={p.id}><ProjectVisual project={p}/><div className="project-body"><div className="project-label"><span>{p.category}</span><span>{p.status}</span></div><h3>{p.title}</h3><p>{p.sub}</p><div className="tags">{p.tags.slice(0,4).map(t=><span key={t}>{t}</span>)}</div><button className="text-link" onClick={e=>openProject(p,e)}>View project <FiArrowUpRight/></button></div></article>)}</div>
        {filter==='All'&&shown.length>4&&<button className="archive-btn" onClick={()=>setShowArchive(!showArchive)}>{showArchive?'Show fewer projects':'View all '+shown.length+' projects'} <FiChevronRight/></button>}
      </section>
      <section id="experience" className="section experience-section">
        <div className="wrap">
        <div className="section-heading"><div><h2>Experience<span>.</span></h2></div><p>Field engineering, infrastructure operations and technical education.</p></div>
        <article className="field-feature">
          <img className="field-image" src={fieldImage} alt="Illustration of a night-shift network technician troubleshooting data-center equipment" loading="lazy"/>
          <div className="field-copy"><span className="field-overline"><FiClock/> 24/7 on-call operations</span><h3>When the network<br/>can't go down.</h3><p className="field-role">Network Technician <span>· MIS</span></p><p className="field-context">Al Moammar Information Systems<br/>Al Jouf Health Cluster · Feb 2026 – Present</p><p>Supporting critical healthcare infrastructure across seven hospital data centers, responding to incidents and restoring connectivity in the field — whenever the call comes.</p><div className="field-tags"><span><FiTool/> Incident response</span><span><FiServer/> Data center operations</span><span><FiActivity/> Troubleshooting</span></div></div>
          <span className="field-illustration">Illustrative field operations image</span>
        </article>
        <div className="work-scope" aria-label="Regional infrastructure inventory"><div><FiClock/><strong>24/7</strong><span>On-call availability</span></div><div><FiServer/><strong>7</strong><span>Hospital data centers</span></div><div><FiGrid/><strong>100+</strong><span>Regional switches</span></div><div><FiGlobe/><strong>30+</strong><span>Regional routers</span></div><div><FiShield/><strong>14</strong><span>Regional firewalls</span></div></div>
        <div className="experience-layout"><div className="timeline"><article className="timeline-item current-role"><div className="timeline-dot"/><span className="timeline-date">{experience[0].date}</span><h3>Field responsibilities</h3><p className="company">{experience[0].company}</p><ul>{experience[0].points.map(p=><li key={p}>{p}</li>)}<li>Respond to urgent network incidents on an on-call basis, including remote-site visits and cross-vendor troubleshooting.</li></ul></article>{experience.slice(1).map(x=><article className="timeline-item" key={x.title}><div className="timeline-dot"/><span className="timeline-date">{x.date}</span><h3>{x.title}</h3><p className="company">{x.company}</p><span className="context">{x.context}</span><ul>{x.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div>
        <aside className="education-panel"><div className="panel-icon"><FiAward/></div><span className="eyebrow">Education</span><h3>B.Sc. Information<br/>Technology</h3><p>University of Tabuk<br/>Graduated Jan 2026</p><div className="gpa"><b>4.28<span>/5.00</span></b><span>GPA · Second Class Honors</span></div><div className="edu-rule"/><h4>Certifications</h4><div className="cert"><div><strong>CCNA</strong><span>Cisco · 200-301</span></div><FiCheckCircle/></div><div className="cert"><div><strong>Fortinet NSE 3</strong><span>Fortinet</span></div><FiCheckCircle/></div><div className="cert"><div><strong>AWS &amp; MCIT</strong><span>Cloud training program</span></div><FiCheckCircle/></div><div className="edu-rule"/><h4>Currently studying</h4><div className="learning"><span>CCNP ENCOR</span><span>Fortinet NSE 4</span></div></aside></div></div>
      </section>
      <section id="expertise" className="section wrap">
        <div className="section-heading"><div><span className="eyebrow">Technical capability</span><h2>Expertise.</h2></div><p>Production experience and ongoing hands-on technical development.</p></div>
        <div className="skill-grid">{skills.map(s=>{const Icon=pIcon[s.icon];return <article className="skill-card" key={s.title}><div className="skill-top"><Icon/><span>{s.level}</span></div><h3>{s.title}</h3><div className="skill-tags">{s.items.map(it=><span key={it}>{it}</span>)}</div></article>})}</div>
      </section>
      <section id="achievements" className="section achievements-section"><div className="wrap">
        <div className="section-heading"><div><span className="eyebrow">Milestones & recognition</span><h2>Achievements.</h2></div><p>Competition results, community leadership and technical knowledge sharing.</p></div>
        <div className="award-grid">{achievements.map(a=><button className="award-card" key={a.title} onClick={e=>openProject(projects.find(p=>p.id===a.project),e)}><div className="award-head"><FiAward/><span>{a.year}</span></div><b className="award-result">{a.result}</b><h3>{a.title}</h3><span>{a.caption}</span><FiArrowUpRight className="award-arrow"/></button>)}</div>
        <h3 className="leadership-title">Leadership & knowledge sharing</h3><div className="leadership-grid">{leadership.map(l=><article className="leader-card" key={l.title}><img src={photo(l.image)} alt={l.title+' event photo'} loading="lazy"/><div><h3>{l.title}</h3><p>{l.body}</p></div></article>)}</div>
      </div></section>
      <section id="contact" className="section wrap contact"><div className="contact-main"><span className="eyebrow">Get in touch</span><h2>Let's build<br/><span>what connects.</span></h2><p>Open to networking and infrastructure engineering opportunities in Riyadh, and conversations about enterprise networks, cloud and automation.</p><div className="contact-email"><a href={'mailto:'+contacts.email}><FiMail/> {contacts.email}</a><button aria-label="Copy email address" onClick={copyEmail}><FiCopy/>{copied?'Copied':'Copy'}</button></div></div><div className="contact-links"><a href={contacts.linkedin} target="_blank" rel="noreferrer"><FiLinkedin/><div><b>LinkedIn</b><span>Professional network</span></div><FiArrowUpRight/></a><a href={contacts.github} target="_blank" rel="noreferrer"><FiGithub/><div><b>GitHub</b><span>Projects and repositories</span></div><FiArrowUpRight/></a><a href={'tel:'+contacts.phone}><FiLink2/><div><b>Phone</b><span>+966 53 625 0994</span></div><FiArrowUpRight/></a></div></section>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home"><img className="brand-symbol" src={logo} alt=""/><img className="brand-wordmark" src={wordmark} alt="RAYAN KSA"/></a><div>SAUDI MIND. GLOBAL VISION.</div><span>© {new Date().getFullYear()} Rayan Albalawi</span></div></footer>
    <dialog ref={dialog} className="project-dialog" onCancel={e=>{e.preventDefault();closeProject()}} onClick={e=>{if(e.target===dialog.current)closeProject()}} aria-labelledby="dialog-title">
      {selected&&<div className="dialog-content"><div className="dialog-top"><span>{selected.category} · {selected.date}</span><button onClick={closeProject} aria-label="Close project"><FiX/></button></div><span className="status"><i/> {selected.status}</span><h2 id="dialog-title">{selected.title}</h2><p className="dialog-sub">{selected.sub}</p>{selected.id==='hybrid'?<Architecture compact/>:selected.image?<img src={photo(selected.image)} alt={selected.title+' project photo'} className="dialog-photo"/>:null}<p>{selected.description}</p><h3>What I worked on</h3><ul>{selected.highlights.map(h=><li key={h}>{h}</li>)}</ul><h3>Outcome</h3><p>{selected.outcome}</p><div className="tags">{selected.tags.map(t=><span key={t}>{t}</span>)}</div><button className="btn secondary" onClick={closeProject}>Back to portfolio <FiArrowRight/></button></div>}
    </dialog>
  </div>
}
export default App;
