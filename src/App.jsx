import { useState, useEffect, useRef } from 'react';
import { FiArrowUpRight, FiArrowRight, FiMenu, FiX, FiGithub, FiLinkedin, FiMail, FiMapPin, FiServer, FiShield, FiTerminal, FiGrid, FiLayers, FiCheckCircle, FiActivity, FiCpu, FiAward, FiChevronRight, FiLink2, FiCloud, FiGlobe, FiCopy } from 'react-icons/fi';
import logo from './assets/brand/mark.svg';
import fullLogo from './assets/brand/full.svg';
import { contacts, projects, experience, skills, achievements, leadership } from './portfolioData';
import './App.css';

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
  if(project.image) return <img className="project-photo" src={photo(project.image)} alt={project.title+' project photo'} loading="lazy"/>;
  if(project.id==='rootiq') return <div className="project-graphic discovery"><div className="discovery-center"><FiGrid/><span>RootIQ</span></div><div className="discovery-network"><span>CDP</span><span>LLDP</span><span>VLAN</span></div><div className="discovery-bottom"><i/><i/><i/><i/><i/><i/></div></div>;
  if(project.id==='phc') return <div className="project-graphic phc"><div className="graphic-heading"><FiActivity/> NETWORK STABILITY</div><div className="network-before"><span>Loops</span><span>Conflicts</span></div><FiArrowRight className="transform-arrow"/><div className="network-after"><FiCheckCircle/> Segmented LAN</div></div>;
  const Icon=project.category==='Academic'?FiCpu:FiAward;
  return <div className="project-graphic plain"><Icon/><span>{project.title}</span></div>;
}

function App(){
  const [filter,setFilter] = useState('All');
  const [showArchive,setShowArchive] = useState(false);
  const [selected,setSelected] = useState(null);
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState('');
  const [copied,setCopied] = useState(false);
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
  const visible=showArchive||filter!=='All'?shown:shown.slice(0,4);
  return <div className="site">
    <a href="#main-content" className="skip">Skip to main content</a>
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#home" aria-label="Rayan KSA home"><img src={logo} alt=""/><span>RAYAN<span className="brand-accent"> KSA</span></span></a>
        <nav aria-label="Main navigation" className={menu?'navlinks open':'navlinks'}>
          {sections.map(s=><a href={'#'+s.id} key={s.id} className={active===s.id?'active':''} onClick={()=>setMenu(false)}>{s.label}</a>)}
        </nav>
        <div className="nav-actions"><a className="header-contact" href="#contact" onClick={()=>setMenu(false)}>Get in touch <FiArrowUpRight/></a><button className="menu-button" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<FiX/>:<FiMenu/>}</button></div>
      </div>
    </header>
    <main id="main-content">
      <section id="home" className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="hero-context"><span className="presence-dot"/> Network & Infrastructure</div>
            <h1>Rayan<br/> <span>Albalawi.</span></h1>
            <p className="hero-role">Network & Infrastructure Engineer</p>
            <p className="hero-text">I design, operate and troubleshoot network infrastructure — from hospital data centers to multi-site enterprise and hybrid cloud environments.</p>
            <div className="hero-actions"><a href="#work" className="btn primary">Explore my work <FiArrowRight/></a><a href="#contact" className="btn secondary">Contact me <FiArrowUpRight/></a></div>
            <div className="hero-meta"><span><FiMapPin/> Saudi Arabia</span><span className="meta-divider"/><span>CCNA certified</span><a href={contacts.github} target="_blank" rel="noreferrer" aria-label="Github"><FiGithub/></a><a href={contacts.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin/></a></div>
          </div>
          <div className="hero-identity"><div className="identity-inner"><img src={fullLogo} alt="RAYAN KSA — Saudi Mind. Global Vision."/><div className="identity-rule"/><span>عقل سعودي، ورؤية عالمية</span></div><div className="identity-corner top"/><div className="identity-corner bottom"/></div>
        </div>
        <div className="wrap metrics" aria-label="Professional experience scope">
          <div><b>7</b><span>Hospital data centers</span></div><div><b>100<span>+</span></b><span>Switches in regional inventory</span></div><div><b>30<span>+</span></b><span>Routers in regional inventory</span></div><div><b>14</b><span>Firewalls in regional inventory</span></div>
        </div>
      </section>
      <section id="work" className="section wrap">
        <div className="section-heading"><div><span className="eyebrow">Selected engineering work</span><h2>Projects.</h2></div><p>Hands-on infrastructure, network automation and ideas tested in real labs.</p></div>
        <article className="featured">
          <div className="feature-copy"><div className="feature-flags"><span className="status"><i/> In progress</span><span>2026</span></div><h3>Hybrid Enterprise<br/>Network Infrastructure</h3><p>Designing a resilient, multi-site enterprise network and extending it into AWS through a secure hybrid cloud architecture.</p>
          <div className="feature-list"><span><FiCheckCircle/> Layer 2 / Layer 3 design</span><span><FiCheckCircle/> HSRP and multi-area OSPF</span><span><FiActivity/> AWS / FortiGate integration</span><span><FiTerminal/> Monitoring and automation</span></div>
          <div className="tags">{projects[0].tags.map(t=><span key={t}>{t}</span>)}</div><button onClick={e=>openProject(projects[0],e)} className="text-link">Explore case study <FiArrowUpRight/></button></div><Architecture/>
        </article>
        <div className="projects-toolbar"><h3>More projects</h3><div className="filters" role="group" aria-label="Filter projects">{allFilters.map(f=><button key={f} className={filter===f?'chosen':''} aria-pressed={filter===f} onClick={()=>{setFilter(f);setShowArchive(false)}}>{f}</button>)}</div></div>
        <div className="project-grid">{visible.map(p=><article className="project-card" key={p.id}><ProjectVisual project={p}/><div className="project-body"><div className="project-label"><span>{p.category}</span><span>{p.status}</span></div><h3>{p.title}</h3><p>{p.sub}</p><div className="tags">{p.tags.slice(0,4).map(t=><span key={t}>{t}</span>)}</div><button className="text-link" onClick={e=>openProject(p,e)}>View project <FiArrowUpRight/></button></div></article>)}</div>
        {filter==='All'&&shown.length>4&&<button className="archive-btn" onClick={()=>setShowArchive(!showArchive)}>{showArchive?'Show fewer projects':'View all '+shown.length+' projects'} <FiChevronRight/></button>}
      </section>
      <section id="experience" className="section experience-section">
        <div className="wrap"><div className="section-heading"><div><span className="eyebrow">Professional journey</span><h2>Experience.</h2></div><p>Field engineering, infrastructure operations and technical education.</p></div>
        <div className="experience-layout"><div className="timeline">{experience.map((x,i)=><article className="timeline-item" key={x.title}><div className="timeline-dot"/><span className="timeline-date">{x.date}</span><h3>{x.title}</h3><p className="company">{x.company}</p><span className="context">{x.context}</span><ul>{x.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div>
        <aside className="education-panel"><div className="panel-icon"><FiAward/></div><span className="eyebrow">Education</span><h3>B.Sc. Information<br/>Technology</h3><p>University of Tabuk<br/>Graduated Jan 2026</p><div className="gpa"><b>4.28<span>/5.00</span></b><span>GPA · Second Class Honors</span></div><div className="edu-rule"/><h4>Certifications</h4><div className="cert"><div><strong>CCNA</strong><span>Cisco · 200-301</span></div><FiCheckCircle/></div><div className="cert"><div><strong>Fortinet NSE 3</strong><span>Fortinet</span></div><FiCheckCircle/></div><div className="cert"><div><strong>AWS & MCIT</strong><span>Cloud training program</span></div><FiCheckCircle/></div><div className="edu-rule"/><h4>Currently studying</h4><div className="learning"><span>CCNP ENCOR</span><span>Fortinet NSE 4</span></div></aside></div></div>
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
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home"><img src={logo} alt=""/><span>RAYAN<span className="brand-accent"> KSA</span></span></a><div>SAUDI MIND. GLOBAL VISION.</div><span>© {new Date().getFullYear()} Rayan Albalawi</span></div></footer>
    <dialog ref={dialog} className="project-dialog" onCancel={e=>{e.preventDefault();closeProject()}} onClick={e=>{if(e.target===dialog.current)closeProject()}} aria-labelledby="dialog-title">
      {selected&&<div className="dialog-content"><div className="dialog-top"><span>{selected.category} · {selected.date}</span><button onClick={closeProject} aria-label="Close project"><FiX/></button></div><span className="status"><i/> {selected.status}</span><h2 id="dialog-title">{selected.title}</h2><p className="dialog-sub">{selected.sub}</p>{selected.id==='hybrid'?<Architecture compact/>:selected.image?<img src={photo(selected.image)} alt={selected.title+' project photo'} className="dialog-photo"/>:null}<p>{selected.description}</p><h3>What I worked on</h3><ul>{selected.highlights.map(h=><li key={h}>{h}</li>)}</ul><h3>Outcome</h3><p>{selected.outcome}</p><div className="tags">{selected.tags.map(t=><span key={t}>{t}</span>)}</div><button className="btn secondary" onClick={closeProject}>Back to portfolio <FiArrowRight/></button></div>}
    </dialog>
  </div>
}
export default App;
