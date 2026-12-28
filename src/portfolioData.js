export const contacts = {
  email: 'rayanbl8640@gmail.com',
  linkedin: 'https://linkedin.com/in/rayan-albalawi-z935r',
  github: 'https://github.com/Z935R',
  phone: '+966536250994'
};

export const projects = [
  {
    id: 'hybrid', category: 'Infrastructure', title: 'Hybrid Enterprise Network Infrastructure',
    sub: 'A multi-site enterprise lab, engineered from the ground up.',
    status: 'In progress', date: '2026', role: 'Design & implementation',
    tags: ['Cisco IOS XE', 'OSPF', 'HSRP', 'FortiGate', 'AWS', 'EVE-NG'],
    description: 'An enterprise infrastructure lab integrating a centralized headquarters, two branches and an AWS environment. It is designed to explore real-world architecture, resilience, routing, security and observability across on-premises and cloud networks.',
    highlights: ['Designed a multi-site enterprise topology with VLAN segmentation and a redundant gateway layer.', 'Implemented Layer 2 and Layer 3 connectivity, HSRP and multi-area OSPF; verified inter-site reachability and failover.', 'Built an AWS VPC and FortiGate-VM environment; hybrid VPN routing and monitoring are being integrated and validated.', 'Automated baseline device configuration and worked on configuration backup and Zabbix monitoring.'],
    outcome: 'Ongoing lab project. Publication of the sanitized configurations, architecture documentation and validation results will follow completion.'
  },
  {
    id:'rootiq', category:'Infrastructure', title:'RootIQ',
    sub:'Network discovery, inventory and topology visualization.',
    status:'2nd place · 2026', date:'Oct 2026', role:'Network engineering & prototype',
    tags:['CDP / LLDP','FastAPI','PostgreSQL','React','EVE-NG'],
    description:'A network visibility prototype built in an EVE-NG environment, connecting device discovery and inventory data with an interactive topology visualization.',
    highlights:['CDP and LLDP discovery across network devices.','VLAN inventory and automatic topology mapping.','Per-VLAN connectivity checks and a web interface using FastAPI, PostgreSQL and React.'],
    outcome:'Second place in a company hackathon in October 2026.'
  },
  {
    id:'phc', category:'Infrastructure', title:'Healthcare Network Redesign',
    sub:'From recurring connectivity failures to a segmented network.',
    status:'Completed', date:'2026', role:'Network redesign & troubleshooting',
    tags:['Juniper','VLANs','SVI','Trunks','DHCP','Layer 1'],
    description:'A primary healthcare center network was affected by switching loops, overlapping static addresses and recurring DHCP conflicts. The redesign replaced unmanaged switching with a managed switch and a structured addressing and segmentation approach.',
    highlights:['Traced and re-terminated cabling where needed.','Implemented VLAN segmentation, trunks and routed interfaces.','Corrected address overlaps and eliminated the recurring DHCP conflicts.'],
    outcome:'Restored stable network connectivity for approximately 30 users. No production addresses or internal topology are published.'
  },
  {
    id:'ayn', category:'Innovation', title:'Ayn | Data Quality AI',
    sub:'A prototype for detecting and improving data quality.',
    status:'2nd place', date:'2026', role:'Hackathon team project', tags:['Data Quality','AI','Analytics'],
    description:'A data-quality validation concept designed to identify and surface issues in datasets through an AI-assisted workflow.',
    highlights:['Focused on data-quality checks and a practical validation experience.','Collaborated on a hackathon prototype and pitch.'],
    outcome:'Second place with Team Ayn.'
  },
  {
    id:'nazeer', category:'Innovation', title:'Nazeer | Smart Safety Helmet',
    sub:'A connected safety concept for the field.',
    status:'4th place', date:'2026', role:'Hackathon team project', tags:['IoT','Sensors','Safety'],
    description:'A smart safety helmet concept using environmental sensing, a cooling system and a monitoring dashboard to support workplace safety.',
    highlights:['Integrated sensing and a connected monitoring concept.','Developed a prototype around practical field safety conditions.'],
    outcome:'Fourth place in the Emergency & Safety Sciences hackathon.'
  },
  {
    id:'mri', category:'Academic', title:'Brain MRI Diagnosis System',
    sub:'Graduation project exploring CNN-based medical image analysis.',
    status:'Graduation project', date:'Academic', role:'Team leader & deep learning lead', tags:['Python','CNN','Deep Learning'], image:'GP.jpg',
    description:'An academic prototype exploring convolutional neural networks for brain MRI image analysis. It is a learning and research project, not a clinically validated diagnostic system.',
    highlights:['Led the project team and worked on deep learning algorithms.','Explored medical image processing and model evaluation.'],
    outcome:'Completed as a university graduation project.'
  },
  {
    id:'icu', category:'Innovation', title:'ICU Smart Monitoring', sub:'Predictive monitoring prototype for intensive care.',
    status:'National top 10', date:'Academic', role:'Technical lead', tags:['AI','IoT','Healthcare'], image:'SSCP.jpg',
    description:'A hackathon concept for collecting monitoring data and exploring predictive analytics in intensive care settings.',
    highlights:['Designed the technical concept around device data collection and monitoring.'], outcome:'Top 10 nationally at the SSCP hackathon.'
  },
  {
    id:'response', category:'Innovation', title:'Emergency Response System', sub:'A routing concept for emergency response optimization.',
    status:'1st place · Tabuk', date:'Academic', role:'Team leader', tags:['Algorithms','AI','Optimization'], image:'Sdaia.jpg',
    description:'An academic hackathon prototype exploring route optimization to reduce ambulance response time.',
    highlights:['Built a concept around route optimization and decision support.'], outcome:'First place at the university-level SDAIA hackathon.'
  },
  {
    id:'hydrogen', category:'Innovation', title:'Green Hydrogen', sub:'A connected clean-energy prototype.',
    status:'NEOMathon 2025', date:'2025', role:'Technical lead', tags:['IoT','Raspberry Pi','Analytics'], image:'Green H.jpg',
    description:'An exploratory hardware and software concept for using water in a clean-energy workflow, supported by sensors and a monitoring dashboard.',
    highlights:['Integrated sensor readings with a web dashboard.'], outcome:'Presented at NEOMathon 2025.'
  },
  {
    id:'munsif', category:'Innovation', title:'Munsif | منصف', sub:'A prototype for accounting-sector user journeys.',
    status:'1st place · Tabuk', date:'Academic', role:'Technical lead & UX designer', tags:['UX','Prototype','FinTech'], image:'SOCPA.jpg',
    description:'A hackathon project exploring challenges in the accounting sector with a focus on user experience and prototyping.',
    highlights:['Designed user journeys and technical prototype concepts.'], outcome:'First place at Tabuk University; qualified for finals in Riyadh.'
  },
  {
    id:'find-tabuk', category:'Academic', title:'Find Tabuk', sub:'A tourism information platform for the Tabuk region.',
    status:'Project', date:'Academic', role:'Technical project', tags:['React','Vite','Supabase'], image:'F1.jpg',
    description:'A web platform providing regional tourism information, built using React, Vite and Supabase.',
    highlights:['Developed a responsive web interface and database-backed features.'], outcome:'Portfolio project.'
  },
  {
    id:'pharmacy', category:'Academic', title:'Pharmacy Assistant App', sub:'An HCI and database course project.',
    status:'Course project', date:'Academic', role:'Developer & UX designer', tags:['HCI','Database','UX'],
    description:'A course prototype of a medicine information interface, focused on data retrieval and user experience.',
    highlights:['Designed a searchable database and user-facing interfaces.'], outcome:'Academic prototype; not a clinical product.'
  },
  {
    id:'dbms', category:'Academic', title:'Database Management System', sub:'Relational database design and implementation.',
    status:'Course project', date:'Academic', role:'Team leader', tags:['MySQL','ERD','SQL'],
    description:'An academic database project covering requirements, entity-relationship modeling and relational implementation.',
    highlights:['Designed ERDs and implemented a MySQL database.'], outcome:'Academic project.'
  }
];

export const experience = [
  {date:'Feb 2026 — Present', title:'Network Technician', company:'Al Moammar Information Systems (MIS)', context:'Al Jouf Health Cluster · Healthcare infrastructure',
   points:['Provide field network support and incident response for seven hospital data centers across the region.', 'Troubleshoot and maintain multi-vendor switching, routing, VLANs, DHCP, OSPF, STP, LACP and connectivity.', 'Perform hardware replacement, fiber and rack work, preventive maintenance, and incident documentation.']},
  {date:'Co-op training · 2 months', title:'Infrastructure Support', company:'Al Jouf Health Cluster', context:'Digital health infrastructure',
   points:['Supported data center and network infrastructure operations, end-user connectivity and technical support.','Participated in Shahm activation and training, and assisted with network projects.']},
  {date:'Training & community', title:'Enterprise Networks Trainer', company:'Technical education', context:'Hands-on networking bootcamps',
   points:['Delivered practical enterprise networking sessions covering switching, routing, addressing and troubleshooting using Cisco CLI and EVE-NG.','Created learning exercises and network lab scenarios.'], image:'potcamp.jpg'}
];

export const skills = [
  {title:'Enterprise networking', level:'Production', icon:'network', items:['VLAN / 802.1Q','STP / RSTP','LACP / EtherChannel','Inter-VLAN routing','OSPF','DHCP / relay','CDP / LLDP','IPv4 addressing']},
  {title:'Infrastructure operations', level:'Production', icon:'server', items:['Cisco Catalyst','Juniper EX','Fiber / SFP','Rack & hardware','Incident response','RCA & reporting']},
  {title:'Security & cloud', level:'Hands-on labs', icon:'shield', items:['FortiGate','IPsec / IKEv2','AWS VPC / EC2','Firewall policies','ACLs','NAT']},
  {title:'Systems & automation', level:'Production + labs', icon:'terminal', items:['Python / Netmiko','Windows Server / AD','Virtualization','Zabbix','SNMP','Linux','EVE-NG']}
];

export const achievements = [
  {title:'RootIQ', result:'2nd', caption:'Company hackathon', year:'2026', project:'rootiq'},
  {title:'Ayn', result:'2nd', caption:'Data Quality AI', year:'2026', project:'ayn'},
  {title:'Nazeer', result:'4th', caption:'Emergency & Safety Sciences', year:'2026', project:'nazeer'},
  {title:'Emergency Response System', result:'1st', caption:'SDAIA university hackathon', year:'Academic', project:'response', image:'Sdaia.jpg'},
  {title:'Munsif', result:'1st', caption:'Tabuk University / Riyadh finals', year:'Academic', project:'munsif', image:'SOCPA.jpg'},
  {title:'ICU Smart Monitoring', result:'Top 10', caption:'National SSCP hackathon', year:'Academic', project:'icu', image:'SSCP.jpg'}
];

export const leadership = [
  {title:'Technical training & talks', body:'Enterprise networking workshops, practical CLI sessions and technical student talks.', image:'speak1.jpg'},
  {title:'IEEE Student Branch', body:'Vice-Chair; supported student branch activities for a full year.', image:'IEEE.jpg'},
  {title:'IT Community — University of Tabuk', body:'Vice President; first place among 53 university communities, three community awards and an individual educational content award.', image:'IT-co1.jpg'}
];
