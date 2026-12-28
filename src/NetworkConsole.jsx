import { useState, useRef } from 'react';
import { FiActivity, FiArrowRight, FiArrowUpRight, FiBriefcase, FiCloud, FiCpu, FiGlobe, FiHome, FiLayers, FiMonitor, FiMove, FiServer, FiShield, FiTerminal, FiWifi, FiAward, FiGrid, FiX, FiBox } from 'react-icons/fi';
import map from './assets/brand/saudi-map.svg';
import skyline from './assets/console/riyadh.webp';
import racks from './assets/console/racks.webp';
import switchPhoto from './assets/console/switch.webp';

const nodeInfo = {
 overview: {title:'Hybrid Enterprise Network Infrastructure', intro:'A multi-site enterprise lab connecting headquarters and branches with an AWS environment. Built to study resilience, routing, security and automation.', tags:['OSPF','HSRP','IKEv2','IPsec'], cli:'HQ-EDGE01# show ip route\n\nO  10.20.0.0/16 [110/20]\n   via 10.255.0.2\nO  10.30.0.0/16 [110/20]\n   via 10.255.0.6\nS* 0.0.0.0/0 via 203.0.113.1', note:'IPsec integration is in progress.'},
 hq: {title:'HQ · Headquarters', intro:'Centralized enterprise core and distribution, with segmented VLANs and redundant gateways. The HQ connects the branches and the cloud-facing edge.', tags:['VLAN','802.1Q','HSRP','OSPF'], cli:'HQ-CR01# show ip ospf neighbor\n\nNeighbor ID       State\n10.255.0.2        FULL/-\n10.255.0.6        FULL/-', note:'Layer 2 / Layer 3 connectivity and gateway failover were tested in the lab.'},
 edge: {title:'WAN Edge · Cisco CSR1000v', intro:'The enterprise edge separates the on-premises network from the internet underlay. A route-based site-to-site VPN is being integrated with the AWS firewall.', tags:['IOS XE','IKEv2','VTI','NAT-T'], cli:'HQ-EDGE01# show ip interface brief\n\nInterface          Status\nGigabitEthernet1   up\nGigabitEthernet2   up\nTunnel0            planned', note:'Illustrative interface inventory; tunnel validation is ongoing.'},
 cloud: {title:'AWS · Cloud environment', intro:'AWS VPC with public and private subnets and FortiGate-VM. The cloud edge enables the planned secure route-based overlay from the enterprise lab.', tags:['VPC','ENI','FortiGate','Route tables'], cli:'FGT-AWS # get router info routing-table all\n\nS* 0.0.0.0/0  via port1\nC  10.100.0.0/24  port2\n\nVPN routes: integration in progress', note:'Illustrative routing output; not a live cloud session.'},
 branch1: {title:'Branch 01 · Enterprise LAN', intro:'Multi-area OSPF connects the branch to headquarters. Access switches, VLAN segmentation and local routed interfaces support endpoint connectivity.', tags:['OSPF','VLAN','DHCP','STP'], cli:'BR1-R01# show ip ospf neighbor\n\nNeighbor ID       State\n10.255.0.1        FULL/-\n\nInter-site reachability tested.', note:'Representative output of the branch routing design.'},
 branch2: {title:'Branch 02 · Enterprise LAN', intro:'A second remote site extends the enterprise design. Independent VLANs and dynamic routing allow branch-to-branch communication across the backbone.', tags:['OSPF','SVI','LACP','DHCP'], cli:'BR2-R01# show ip route ospf\n\nO IA 10.20.0.0/16 [110/30]\n     via 10.255.0.1', note:'Representative output; addresses are illustrative.'}
};
const sideLinks=[['home','Engineering Console',FiHome],['work','Projects',FiLayers],['experience','Experience',FiBriefcase],['expertise','Expertise',FiGrid],['achievements','Achievements',FiAward]];
function LinkPaths(){
 const paths=[
  {d:'M162 176 V207 Q162 228 183 228 H300 V242',tone:'blue'},
  {d:'M330 247 H411 Q444 247 444 217 V130 Q444 106 468 106 H490',tone:'green'},
  {d:'M300 280 V326 H155 Q130 326 130 352 V367',tone:'blue'},
  {d:'M300 280 V326 H445 Q470 326 470 352 V367',tone:'blue'},
 ];
 return <svg className="network-links" viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 {paths.map(({d,tone},i)=><g key={i}><path className={'network-path '+tone} d={d}/><path className={'network-path-glow '+tone} d={d}/><circle r="3.3" className={'packet '+tone}><animateMotion dur={(2.5+i*.45)+'s'} repeatCount="indefinite" path={d}/></circle></g>)}
 </svg>
}
function SiteNode({id,label,image,children,active,onChoose}){
 return <button className={'net-node '+id+(active?' selected':'')} aria-pressed={active} onClick={()=>onChoose(id)}><span className="node-label"><FiServer/>{label}</span><img src={image} alt=""/><span className="node-glyphs">{children}</span></button>
}
export default function NetworkConsole({onExplore,activeSection}){
 const [node,setNode]=useState('overview');
 const [depth,setDepth]=useState(false);
 const canvas=useRef(null);
 function resetTilt(){canvas.current?.style.removeProperty('--tilt-x');canvas.current?.style.removeProperty('--tilt-y')}
 function tilt(e){
   if(!depth||e.pointerType==='touch'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const r=e.currentTarget.getBoundingClientRect();
   canvas.current?.style.setProperty('--tilt-x',((.5-(e.clientY-r.top)/r.height)*8).toFixed(2)+'deg');
   canvas.current?.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*12).toFixed(2)+'deg');
 }
 const detail=nodeInfo[node];
 return <section id="home" className="console-hero" aria-label="Engineering console">
 <div className="console-shell">
 <div className="riyadh-backdrop" style={{backgroundImage:'url('+skyline+')'}} aria-hidden="true"/>
 <aside className="console-sidebar"><nav aria-label="Engineering console navigation">{sideLinks.map(([id,label,Icon])=><a key={id} href={'#'+id} className={activeSection===id||(id==='home'&&!activeSection)?'active':''}><Icon/><span>{label}</span></a>)}</nav></aside>
 <div className="console-intro"><p className="intro-name"><span/>Rayan Albalawi</p><h1>Networks.<br/><span>Designed to</span><br/><strong>connect.</strong></h1><p className="intro-role">Network &amp; Infrastructure Engineer</p><p className="intro-description">Designing, building, and troubleshooting secure, resilient enterprise networks.</p><button className="btn console-cta" onClick={onExplore}><FiTerminal/><span>Explore lab</span><FiArrowRight/></button></div>
 <div className={'network-stage'+(depth?' depth-mode':'')} onPointerMove={tilt} onPointerLeave={resetTilt}>
 <div className="network-caption"><span><i/> Logical lab topology</span><div className="topology-actions"><button className="depth-toggle" aria-pressed={depth} onClick={()=>{resetTilt();setDepth(v=>!v)}}><FiBox/> {depth?'2D view':'3D view'}</button><button onClick={()=>setNode('overview')} className="reset-topology" aria-label="Reset topology to overview">Overview <FiArrowUpRight/></button></div></div>
 <div className="network-canvas" ref={canvas}><div className="depth-grid" aria-hidden="true"/>
 <img src={map} className="map-texture" alt="" aria-hidden="true"/>
 <LinkPaths/>
 <SiteNode id="hq" label="HQ (Headquarters)" image={racks} active={node==='hq'} onChoose={setNode}><span><FiServer/>Servers</span><span><FiCpu/>Core</span><span><FiGrid/>Distribution</span></SiteNode>
 <button className={'cloud-node '+(node==='cloud'?'selected':'')} onClick={()=>setNode('cloud')} aria-pressed={node==='cloud'}><div className="cloud-symbol"><FiCloud/><span>AWS</span></div><span className="cloud-label"><FiShield/> FortiGate-VM</span></button>
 <button className={'edge-node '+(node==='edge'?'selected':'')} onClick={()=>setNode('edge')} aria-pressed={node==='edge'}><div className="router-symbol"><FiMove/></div><span><FiActivity/> WAN EDGE</span></button>
 <SiteNode id="branch1" label="Branch 01" image={switchPhoto} active={node==='branch1'} onChoose={setNode}><span><FiGrid/>Access</span><span><FiWifi/>WLAN</span><span><FiMonitor/>Users</span></SiteNode>
 <SiteNode id="branch2" label="Branch 02" image={switchPhoto} active={node==='branch2'} onChoose={setNode}><span><FiGrid/>Access</span><span><FiWifi/>WLAN</span><span><FiMonitor/>Users</span></SiteNode>
 </div>
 <div className="network-legend"><span><i className="green"/>Cloud overlay (planned)</span><span><i className="blue"/>Enterprise network</span><span className="simulated"><FiActivity/>Illustrative traffic</span></div>
 </div>
 <aside className="network-inspector" aria-label="Selected network component details" aria-live="polite">
 <div className="inspector-title"><span className="inspector-icon"><FiLayers/></span><h2>{detail.title}</h2>{node!=='overview'&&<button className="clear-node" onClick={()=>setNode('overview')} aria-label="Return to lab overview"><FiX/></button>}</div>
 <section className="inspector-section"><h3>{node==='overview'?'Lab overview':'Component overview'}</h3><p>{detail.intro}</p></section>
 <section className="inspector-section"><h3>Key technologies</h3><div className="network-tags">{detail.tags.map(t=><span key={t}>{t}</span>)}</div></section>
 <section className="inspector-section cli-section"><h3>Lab example <span>(CLI)</span></h3><div className="cli-window"><div className="cli-bar"><span/><span/><span/><small>Illustrative output</small></div><pre>{detail.cli}</pre></div><p className="inspector-note">{detail.note}</p></section>
 <button className="inspector-link" onClick={onExplore}>View case study <FiArrowUpRight/></button>
 </aside>
 </div>
 </section>
}
