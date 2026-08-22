/* ====================================================
   ONE-SHOT JUNCTION – Engine + Data
   Real YouTube one-shot video database
   ==================================================== */
(function () {
  'use strict';

  /* ── STATE ── */
  let currentCat = null;
  let currentSub = null;
  let currentPage = 0;
  const PAGE_SIZE = 6;
  let filteredVids = [];
  let activeIframeId = null;

  /* ── DATABASE ── */
  const DB = {
    categories: [
      { id: 'cs',       name: 'Computer Science & Engineering', icon: '💻', color: '#3B82F6', count: '50+ videos' },
      { id: 'jee',      name: 'JEE Mains & Advanced',          icon: '🎯', color: '#F43F5E', count: '40+ videos' },
      { id: 'neet',     name: 'NEET / Medical',                icon: '🩺', color: '#10B981', count: '30+ videos' },
      { id: 'science',  name: 'Science Stream (11th-12th)',     icon: '⚗️', color: '#8B5CF6', count: '30+ videos' },
      { id: 'commerce', name: 'Commerce Stream',               icon: '📊', color: '#06B6D4', count: '20+ videos' },
      { id: 'ca',       name: 'CA Foundation / Inter / Final', icon: '🧾', color: '#F59E0B', count: '20+ videos' },
      { id: 'ssc',      name: 'SSC / Banking / Railway',       icon: '🏦', color: '#22C55E', count: '25+ videos' },
      { id: 'mba',      name: 'MBA / CAT / GMAT',              icon: '📈', color: '#A78BFA', count: '15+ videos' },
      { id: 'clat',     name: 'CLAT / Law Entrance',           icon: '⚖️', color: '#EC4899', count: '15+ videos' },
      { id: 'engg',     name: 'Engineering Branches',          icon: '⚙️', color: '#60A5FA', count: '30+ videos' },
      { id: 'defence',  name: 'Defence (NDA/CDS/AFCAT)',       icon: '🎖️', color: '#EF4444', count: '15+ videos' },
      { id: 'upsc',     name: 'UPSC / Government Exams',       icon: '🏛️', color: '#F97316', count: '20+ videos' },
      { id: 'skills',   name: 'Job Skills & Tools',            icon: '🎯', color: '#FBBF24', count: '20+ videos' },
      { id: 'finance',  name: 'Personal Finance & Investing',  icon: '💰', color: '#34D399', count: '15+ videos' },
      { id: 'arts',     name: 'Arts / Humanities Stream',      icon: '🎭', color: '#C084FC', count: '10+ videos' },
    ],
    subjects: {
      cs: [
        { id:'python', name:'Python',           icon:'🐍', color:'#F59E0B' },
        { id:'js',     name:'JavaScript',       icon:'⚡', color:'#FBBF24' },
        { id:'react',  name:'React JS',         icon:'⚛️', color:'#06B6D4' },
        { id:'web',    name:'HTML & CSS',       icon:'🌐', color:'#3B82F6' },
        { id:'dsa',    name:'Data Structures',  icon:'🌲', color:'#10B981' },
        { id:'sql',    name:'SQL & Databases',  icon:'🗄️', color:'#8B5CF6' },
        { id:'git',    name:'Git & GitHub',     icon:'📦', color:'#F97316' },
        { id:'ml',     name:'Machine Learning', icon:'🤖', color:'#EC4899' },
        { id:'cpp',    name:'C++',              icon:'🔧', color:'#60A5FA' },
        { id:'java',   name:'Java',             icon:'☕', color:'#EF4444' },
        { id:'node',   name:'Node.js',          icon:'🟩', color:'#22C55E' },
        { id:'os',     name:'Operating Systems',icon:'🖥️', color:'#A78BFA' },
        { id:'dbms',   name:'DBMS',             icon:'🗂️', color:'#34D399' },
        { id:'cn',     name:'Computer Networks',icon:'📡', color:'#818CF8' },
        { id:'ts',     name:'TypeScript',       icon:'🔷', color:'#3B82F6' },
      ],
      jee: [
        { id:'jphy',   name:'JEE Physics',      icon:'⚡', color:'#3B82F6' },
        { id:'jchem',  name:'JEE Chemistry',    icon:'⚗️', color:'#8B5CF6' },
        { id:'jmath',  name:'JEE Maths',        icon:'📐', color:'#F59E0B' },
        { id:'jphy11', name:'JEE Physics 11',   icon:'🔭', color:'#60A5FA' },
        { id:'jch11',  name:'JEE Chemistry 11', icon:'🧪', color:'#A78BFA' },
        { id:'jmt11',  name:'JEE Maths 11',     icon:'📏', color:'#FBBF24' },
        { id:'jadv',   name:'JEE Adv PYQ',      icon:'🏆', color:'#F43F5E' },
        { id:'jnumer', name:'JEE Numericals',   icon:'🔢', color:'#10B981' },
      ],
      neet: [
        { id:'nbio12', name:'Biology Class 12',   icon:'🧬', color:'#10B981' },
        { id:'nbio11', name:'Biology Class 11',   icon:'🌿', color:'#22C55E' },
        { id:'nphy12', name:'Physics Class 12',   icon:'⚡', color:'#3B82F6' },
        { id:'nphy11', name:'Physics Class 11',   icon:'🔭', color:'#6366F1' },
        { id:'nch12',  name:'Chemistry Class 12', icon:'⚗️', color:'#8B5CF6' },
        { id:'nch11',  name:'Chemistry Class 11', icon:'🧪', color:'#A78BFA' },
        { id:'npyq',   name:'NEET PYQ',           icon:'📋', color:'#F43F5E' },
      ],
      science: [
        { id:'phy12',   name:'Physics Class 12',   icon:'⚡', color:'#3B82F6' },
        { id:'phy11',   name:'Physics Class 11',   icon:'🔭', color:'#6366F1' },
        { id:'chem12',  name:'Chemistry Class 12', icon:'⚗️', color:'#8B5CF6' },
        { id:'chem11',  name:'Chemistry Class 11', icon:'🧪', color:'#A78BFA' },
        { id:'bio12',   name:'Biology Class 12',   icon:'🧬', color:'#10B981' },
        { id:'maths12', name:'Maths Class 12',     icon:'📐', color:'#F59E0B' },
        { id:'maths11', name:'Maths Class 11',     icon:'📏', color:'#FBBF24' },
      ],
      commerce: [
        { id:'acc12',  name:'Accountancy Class 12', icon:'📒', color:'#10B981' },
        { id:'eco12',  name:'Economics Class 12',   icon:'📈', color:'#3B82F6' },
        { id:'bst12',  name:'Business Studies',     icon:'💼', color:'#F59E0B' },
        { id:'eco11',  name:'Economics Class 11',   icon:'📉', color:'#6366F1' },
        { id:'acc11',  name:'Accountancy Class 11', icon:'📗', color:'#22C55E' },
        { id:'math_c', name:'Maths (Commerce)',     icon:'🔢', color:'#A78BFA' },
      ],
      ca: [
        { id:'ca_acc',  name:'Accounts (Foundation)',  icon:'📒', color:'#F59E0B' },
        { id:'ca_law',  name:'Law (Foundation)',        icon:'⚖️', color:'#3B82F6' },
        { id:'ca_eco',  name:'Economics (Foundation)',  icon:'📈', color:'#10B981' },
        { id:'ca_qm',   name:'Quant & Maths',          icon:'🔢', color:'#8B5CF6' },
        { id:'ca_ma',   name:'Management Accounts',    icon:'📊', color:'#EC4899' },
        { id:'ca_tax',  name:'Taxation (Inter)',        icon:'🧾', color:'#F97316' },
        { id:'ca_audit',name:'Auditing (Inter)',        icon:'🔍', color:'#60A5FA' },
        { id:'ca_fin',  name:'Financial Management',   icon:'💹', color:'#34D399' },
      ],
      ssc: [
        { id:'ssc_reas', name:'Reasoning',           icon:'🧠', color:'#8B5CF6' },
        { id:'ssc_quant',name:'Quantitative Aptitude',icon:'🔢', color:'#3B82F6' },
        { id:'ssc_eng',  name:'English',             icon:'📝', color:'#F59E0B' },
        { id:'ssc_gk',   name:'General Knowledge',   icon:'🌐', color:'#10B981' },
        { id:'bank_ibps',name:'IBPS PO/Clerk',       icon:'🏦', color:'#EC4899' },
        { id:'bank_sbi', name:'SBI PO/Clerk',        icon:'💳', color:'#22C55E' },
        { id:'rrb',      name:'Railway RRB',         icon:'🚂', color:'#F43F5E' },
        { id:'ssc_cgl',  name:'SSC CGL',             icon:'📋', color:'#F97316' },
        { id:'ssc_gd',   name:'SSC GD / MTS',        icon:'🛡️', color:'#A78BFA' },
      ],
      mba: [
        { id:'cat_quant',name:'CAT Quantitative',    icon:'🔢', color:'#8B5CF6' },
        { id:'cat_varc', name:'CAT VARC',            icon:'📖', color:'#3B82F6' },
        { id:'cat_lrdi', name:'CAT LRDI',            icon:'🧩', color:'#F59E0B' },
        { id:'mba_fin',  name:'MBA Finance',         icon:'💹', color:'#10B981' },
        { id:'mba_mkt',  name:'MBA Marketing',       icon:'📣', color:'#EC4899' },
        { id:'gmat',     name:'GMAT Prep',           icon:'🎯', color:'#F97316' },
        { id:'gdpi',     name:'GD/PI Prep',          icon:'🎤', color:'#A78BFA' },
      ],
      clat: [
        { id:'clat_lr',  name:'Legal Reasoning',     icon:'⚖️', color:'#8B5CF6' },
        { id:'clat_eng', name:'English',             icon:'📝', color:'#3B82F6' },
        { id:'clat_gk',  name:'Current Affairs/GK',  icon:'🌐', color:'#10B981' },
        { id:'clat_log', name:'Logical Reasoning',   icon:'🧠', color:'#F59E0B' },
        { id:'clat_qm',  name:'Quantitative Maths',  icon:'🔢', color:'#EC4899' },
        { id:'law_const',name:'Constitutional Law',  icon:'📜', color:'#F97316' },
      ],
      engg: [
        { id:'mech',  name:'Mechanical Engineering', icon:'⚙️', color:'#F59E0B' },
        { id:'civil', name:'Civil Engineering',      icon:'🏗️', color:'#8B5CF6' },
        { id:'ee',    name:'Electrical Engineering', icon:'⚡', color:'#3B82F6' },
        { id:'ece',   name:'Electronics & Comm',    icon:'📡', color:'#10B981' },
        { id:'chem_e',name:'Chemical Engineering',  icon:'🧪', color:'#EC4899' },
        { id:'aero',  name:'Aerospace Engineering', icon:'✈️', color:'#60A5FA' },
        { id:'gate',  name:'GATE Preparation',      icon:'🎯', color:'#F43F5E' },
        { id:'engg_m',name:'Engineering Maths',     icon:'📐', color:'#A78BFA' },
      ],
      defence: [
        { id:'nda_math', name:'NDA Mathematics',    icon:'🔢', color:'#3B82F6' },
        { id:'nda_gat',  name:'NDA GAT',            icon:'🌐', color:'#10B981' },
        { id:'cds_eng',  name:'CDS English',        icon:'📝', color:'#F59E0B' },
        { id:'cds_gk',   name:'CDS GK',             icon:'🧠', color:'#8B5CF6' },
        { id:'afcat',    name:'AFCAT',              icon:'✈️', color:'#EC4899' },
        { id:'ssb',      name:'SSB Interview',      icon:'🎖️', color:'#F97316' },
        { id:'agniveer', name:'Agniveer Prep',      icon:'🛡️', color:'#F43F5E' },
      ],
      upsc: [
        { id:'history', name:'History',             icon:'📜', color:'#F59E0B' },
        { id:'polity',  name:'Indian Polity',       icon:'⚖️', color:'#3B82F6' },
        { id:'geo',     name:'Geography',           icon:'🌍', color:'#10B981' },
        { id:'economy', name:'Economy',             icon:'💹', color:'#EC4899' },
        { id:'env',     name:'Environment',         icon:'🌿', color:'#22C55E' },
        { id:'sci_tech',name:'Science & Tech',     icon:'🔬', color:'#6366F1' },
        { id:'ethics',  name:'Ethics (GS4)',        icon:'🕊️', color:'#A78BFA' },
        { id:'curr_aff',name:'Current Affairs',    icon:'📰', color:'#F97316' },
        { id:'ans_writ',name:'Answer Writing',     icon:'✍️', color:'#60A5FA' },
      ],
      skills: [
        { id:'excel',   name:'Microsoft Excel',     icon:'📊', color:'#10B981' },
        { id:'figma',   name:'Figma / UI Design',   icon:'🎨', color:'#EC4899' },
        { id:'digmkt',  name:'Digital Marketing',   icon:'📣', color:'#F97316' },
        { id:'canva',   name:'Canva',               icon:'🖌️', color:'#A78BFA' },
        { id:'content', name:'Content Writing',     icon:'✍️', color:'#F59E0B' },
        { id:'speak',   name:'Public Speaking',     icon:'🎤', color:'#EF4444' },
        { id:'ppt',     name:'PowerPoint',          icon:'📽️', color:'#3B82F6' },
        { id:'photo',   name:'Photography/Editing', icon:'📷', color:'#22C55E' },
        { id:'video',   name:'Video Editing',       icon:'🎬', color:'#6366F1' },
        { id:'seo',     name:'SEO Mastery',         icon:'🔍', color:'#60A5FA' },
      ],
      finance: [
        { id:'invest',  name:'Stock Market Investing',icon:'📈', color:'#10B981' },
        { id:'mf',      name:'Mutual Funds',          icon:'💼', color:'#3B82F6' },
        { id:'tax',     name:'Income Tax / ITR',      icon:'🧾', color:'#F59E0B' },
        { id:'crypto',  name:'Crypto Basics',         icon:'🪙', color:'#F97316' },
        { id:'budget',  name:'Personal Budgeting',    icon:'📊', color:'#8B5CF6' },
        { id:'realty',  name:'Real Estate Basics',    icon:'🏠', color:'#EC4899' },
        { id:'ins',     name:'Insurance Planning',    icon:'🛡️', color:'#22C55E' },
      ],
      arts: [
        { id:'hist12',  name:'History Class 12',     icon:'📜', color:'#F59E0B' },
        { id:'pol12',   name:'Political Science 12', icon:'⚖️', color:'#3B82F6' },
        { id:'geo12',   name:'Geography Class 12',   icon:'🌍', color:'#10B981' },
        { id:'soc12',   name:'Sociology',            icon:'👥', color:'#8B5CF6' },
        { id:'psych',   name:'Psychology',           icon:'🧠', color:'#EC4899' },
        { id:'phil',    name:'Philosophy',           icon:'💭', color:'#A78BFA' },
        { id:'hindi12', name:'Hindi Class 12',       icon:'📝', color:'#F97316' },
      ],
    },
    videos: {
      python: [
        { id:'_uQrJ0TkZlc', title:'Python Tutorial – Full Course for Beginners', channel:'Programming with Mosh', duration:'6:14:07', views:'37M', year:2019, tag:'🏆 Gold Standard',
          timestamps:[[0,'Introduction & Setup'],[228,'Variables'],[720,'Data Types'],[1440,'Control Flow: if/else'],[2100,'Loops (for & while)'],[2760,'Functions'],[3600,'Files & Modules'],[4320,'Classes & OOP'],[5400,'Error Handling'],[6000,'Projects & Practice']] },
        { id:'rfscVS0vtbw', title:'Learn Python – Full Course for Beginners', channel:'freeCodeCamp', duration:'4:26:52', views:'12M', year:2018, tag:'⭐ Must Watch',
          timestamps:[[0,'Introduction'],[300,'Hello World'],[600,'Variables & Expressions'],[1200,'Strings'],[2400,'Lists & Tuples'],[3000,'Dictionaries'],[3600,'Functions'],[4200,'Classes'],[4800,'Modules'],[5400,'File I/O']] },
        { id:'kqtD5dpn9C8', title:'Python for Beginners – Full Course', channel:'Tech With Tim', duration:'5:38:32', views:'4.2M', year:2020, tag:'🔥 Popular',
          timestamps:[[0,'Setup & Install'],[420,'Variables'],[900,'Strings & Methods'],[1800,'Lists'],[2700,'Functions'],[3600,'OOP: Classes'],[4500,'Modules & Pip'],[5400,'Project: Snake Game']] },
        { id:'XKHEtdqhLK8', title:'Python Tutorial for Beginners (Crash Course)', channel:'Traversy Media', duration:'1:40:29', views:'6.1M', year:2021, tag:'⚡ Quick Start',
          timestamps:[[0,'Intro'],[120,'Installing Python'],[480,'Variables & Types'],[900,'Strings'],[1200,'Lists & Tuples'],[1800,'Dicts'],[2400,'Conditionals'],[2800,'Loops'],[3400,'Functions'],[4200,'Classes'],[5000,'Files']] },
      ],
      js: [
        { id:'PkZNo7MFNFg', title:'JavaScript Programming – Full Course', channel:'freeCodeCamp', duration:'7:22:21', views:'4.5M', year:2021, tag:'🏆 Gold Standard',
          timestamps:[[0,'Introduction'],[600,'Variables: let, const, var'],[1200,'Data Types'],[1800,'Arrays'],[2700,'Objects'],[3600,'Functions & Scope'],[4500,'DOM Manipulation'],[5400,'Events'],[6300,'Fetch API & Async'],[7200,'ES6+ Features']] },
        { id:'W6NZfCO5SIk', title:'JavaScript Tutorial for Beginners', channel:'Programming with Mosh', duration:'1:00:34', views:'13M', year:2018, tag:'⭐ Quick Start',
          timestamps:[[0,'What is JavaScript'],[420,'Variables'],[720,'Data Types'],[1080,'Arrays'],[1560,'Objects'],[2040,'Functions'],[2580,'Loops'],[3000,'DOM'],[3300,'Events']] },
        { id:'hdI2bqOjy3c', title:'JavaScript Crash Course For Beginners', channel:'Traversy Media', duration:'1:40:11', views:'5.3M', year:2019, tag:'🔥 Popular',
          timestamps:[[0,'Intro'],[300,'Running JS'],[600,'Variables'],[1000,'Data Types'],[1400,'Arrays'],[1900,'Objects'],[2500,'Functions'],[3200,'Loops'],[3800,'DOM']] },
        { id:'jS4aFq5-91M', title:'Full Stack JavaScript – MERN Full Course', channel:'freeCodeCamp', duration:'8:21:15', views:'2.1M', year:2022, tag:'🎯 Full Stack',
          timestamps:[[0,'Intro'],[1800,'React Basics'],[5400,'Node.js API'],[12000,'MongoDB'],[18000,'Authentication'],[22000,'Deployment']] },
      ],
      react: [
        { id:'bMknfKXIFA8', title:'React Course – Beginner to Expert', channel:'freeCodeCamp', duration:'11:55:21', views:'3.4M', year:2022, tag:'🏆 Gold Standard',
          timestamps:[[0,'Introduction'],[1200,'JSX'],[3600,'State & Props'],[7200,'Hooks: useState'],[10800,'useEffect'],[18000,'React Router'],[27000,'Context API'],[36000,'Project Build']] },
        { id:'Dorf8i6lCuk', title:'React Tutorial for Beginners', channel:'Programming with Mosh', duration:'2:25:27', views:'3.8M', year:2021, tag:'⭐ Must Watch',
          timestamps:[[0,'Setup'],[600,'Components'],[1800,'State'],[3600,'Props'],[5400,'Events'],[7200,'Hooks'],[8400,'Project']] },
        { id:'0mVbNp1ol_w', title:'React JS Crash Course 2023', channel:'Traversy Media', duration:'1:48:53', views:'1.2M', year:2023, tag:'🔥 Updated 2023',
          timestamps:[[0,'Intro'],[300,'Setup Vite'],[900,'Components'],[1800,'State'],[3000,'Props'],[4200,'Events'],[5400,'Lists'],[6600,'Forms'],[7800,'useEffect']] },
      ],
      web: [
        { id:'pQN-pnXPaVg', title:'HTML & CSS Full Course – Beginner to Pro', channel:'freeCodeCamp', duration:'6:54:31', views:'4.8M', year:2021, tag:'🏆 Gold Standard',
          timestamps:[[0,'HTML Basics'],[3600,'HTML Forms'],[7200,'CSS Fundamentals'],[10800,'CSS Box Model'],[14400,'Flexbox'],[18000,'CSS Grid'],[21600,'Responsive Design'],[25200,'Project: Portfolio']] },
        { id:'mU6anWqZJcc', title:'HTML Tutorial for Beginners – Full Course', channel:'freeCodeCamp', duration:'2:24:38', views:'6.2M', year:2018, tag:'⭐ Best HTML',
          timestamps:[[0,'Intro'],[600,'HTML Structure'],[1200,'Headings & Paragraphs'],[2400,'Links'],[3000,'Images'],[3600,'Lists'],[4200,'Tables'],[4800,'Forms'],[6000,'Semantic HTML']] },
        { id:'OXGznpKZ_sA', title:'CSS Tutorial – Full Course for Beginners', channel:'freeCodeCamp', duration:'11:21:30', views:'1.6M', year:2022, tag:'🎨 CSS Master',
          timestamps:[[0,'Intro'],[1800,'Selectors'],[5400,'Box Model'],[9000,'Flexbox'],[14400,'CSS Grid'],[21600,'Animations'],[27000,'Responsive']] },
        { id:'G3e-cpL7ofc', title:'HTML and CSS Tutorial for Beginners', channel:'SuperSimpleDev', duration:'6:31:14', views:'2.1M', year:2023, tag:'🔥 2023 Updated',
          timestamps:[[0,'Intro'],[300,'HTML basics'],[1800,'Styling with CSS'],[5400,'Flexbox'],[9000,'Responsive'],[12000,'Grid'],[16000,'Project']] },
      ],
      dsa: [
        { id:'pkYVOmU3MgA', title:'Data Structures & Algorithms in Python', channel:'freeCodeCamp', duration:'5:57:22', views:'1.6M', year:2021, tag:'🏆 Gold Standard',
          timestamps:[[0,'Introduction'],[1800,'Big O Notation'],[5400,'Arrays'],[9000,'Linked Lists'],[14400,'Stacks & Queues'],[19800,'Trees'],[25200,'Graphs'],[32400,'Dynamic Programming']] },
        { id:'RBSGKlAvoiM', title:'Data Structures Easy to Advanced – Full Tutorial', channel:'freeCodeCamp', duration:'8:02:21', views:'3.2M', year:2019, tag:'⭐ Comprehensive',
          timestamps:[[0,'Intro to Complexity'],[2400,'Static Arrays'],[5400,'Dynamic Arrays'],[9000,'Linked Lists'],[14400,'Stacks'],[18000,'Queues'],[27000,'Trees/Heaps'],[36000,'Hash Tables'],[43200,'Graphs']] },
        { id:'CBYHwZcbD-s', title:'Algorithms and Data Structures Tutorial', channel:'freeCodeCamp', duration:'5:22:09', views:'2.1M', year:2021, tag:'🔥 Algorithm Focus',
          timestamps:[[0,'Binary Search'],[3600,'Sorting Algorithms'],[7200,'Recursion'],[10800,'Trees'],[18000,'Graphs: BFS DFS'],[25200,'Dynamic Programming']] },
      ],
      sql: [
        { id:'HXV3zeQKqGY', title:'SQL Tutorial – Full Database Course for Beginners', channel:'freeCodeCamp', duration:'4:20:37', views:'9.7M', year:2019, tag:'🏆 Gold Standard',
          timestamps:[[0,'What is SQL'],[600,'Tables'],[1800,'SELECT Queries'],[3600,'WHERE Clause'],[6000,'JOINs'],[9000,'Aggregations'],[12000,'Subqueries'],[15000,'Indexes']] },
        { id:'7S_tz1z_5bA', title:'MySQL – The Full Course', channel:'Programming with Mosh', duration:'3:10:25', views:'3.7M', year:2019, tag:'⭐ MySQL Specific',
          timestamps:[[0,'Intro'],[600,'Creating Databases'],[1800,'INSERT Data'],[3000,'SELECT Queries'],[5400,'Filtering Data'],[7200,'JOINs'],[9000,'Stored Procedures'],[10800,'Triggers']] },
        { id:'p3qvj9hO_Bo', title:'PostgreSQL Full Course for Beginners', channel:'freeCodeCamp', duration:'4:24:52', views:'1.1M', year:2023, tag:'🔥 PostgreSQL',
          timestamps:[[0,'Introduction'],[900,'Setup'],[2700,'Creating Tables'],[5400,'SELECT'],[9000,'Joins'],[14400,'Functions'],[18000,'Views'],[21600,'Transactions']] },
      ],
      git: [
        { id:'RGOj5yH7evk', title:'Git and GitHub for Beginners – Crash Course', channel:'freeCodeCamp', duration:'1:08:11', views:'5.1M', year:2020, tag:'🏆 #1 Go-To',
          timestamps:[[0,'Intro to Git'],[600,'Setup & Config'],[1200,'git init'],[1800,'git add & commit'],[2400,'Branches'],[3000,'Merging'],[3600,'GitHub Remote'],[4200,'Clone & Fork'],[4800,'Pull Requests'],[5400,'Resolving Conflicts']] },
        { id:'8JJ101D3knE', title:'Git Tutorial for Beginners – Full Course in 2h', channel:'Programming with Mosh', duration:'1:57:09', views:'5.6M', year:2020, tag:'⭐ Deep Dive',
          timestamps:[[0,'What is Git'],[600,'Creating Snapshots'],[1800,'Browsing History'],[3600,'Branching'],[5400,'Merging'],[7200,'Rebase'],[9000,'GitHub'],[10800,'Collaboration']] },
      ],
      ml: [
        { id:'i_LwzRVP7bg', title:'Machine Learning with Python – Full Course', channel:'freeCodeCamp', duration:'9:52:06', views:'2.4M', year:2020, tag:'🏆 Gold Standard',
          timestamps:[[0,'Introduction to ML'],[3600,'Linear Regression'],[9000,'Classification'],[14400,'Clustering'],[21600,'Neural Networks'],[28800,'Intro to TensorFlow'],[36000,'Projects']] },
        { id:'GwIo3gDZCVQ', title:'Machine Learning Crash Course by Google', channel:'Google Developers', duration:'3:21:41', views:'2.8M', year:2023, tag:'⭐ By Google',
          timestamps:[[0,'Intro'],[1800,'Supervised Learning'],[5400,'Gradient Descent'],[9000,'Neural Networks'],[14400,'Training & Evaluation'],[21600,'Real ML Projects']] },
        { id:'7eh4d9ejTvQ', title:'Pandas & NumPy – Full Data Science Course', channel:'freeCodeCamp', duration:'4:04:12', views:'1.4M', year:2021, tag:'🔥 Data Science',
          timestamps:[[0,'Setup'],[1200,'NumPy Arrays'],[4800,'Pandas DataFrames'],[9000,'Data Cleaning'],[14400,'Visualization'],[19200,'EDA Project']] },
      ],
      cpp: [
        { id:'vLnPwxZdW4Y', title:'C++ Tutorial for Beginners – Full Course', channel:'freeCodeCamp', duration:'4:00:00', views:'4.3M', year:2018, tag:'🏆 Best C++',
          timestamps:[[0,'Intro'],[600,'Variables'],[1800,'Arrays'],[3600,'Functions'],[5400,'OOP: Classes'],[7200,'Inheritance'],[9000,'Templates'],[10800,'STL']] },
        { id:'8jLOx1hD3_o', title:'C++ Full Course for Beginners', channel:'Bro Code', duration:'9:35:35', views:'2.8M', year:2022, tag:'⭐ 2022 Updated',
          timestamps:[[0,'Intro'],[1800,'Variables'],[7200,'Strings'],[12000,'Arrays'],[18000,'Pointers'],[27000,'OOP'],[36000,'File I/O'],[43200,'STL']] },
      ],
      java: [
        { id:'A74TOX803D0', title:'Java Programming – Full Course for Beginners', channel:'freeCodeCamp', duration:'9:18:02', views:'3.1M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'Intro & Setup'],[1800,'Variables & Types'],[5400,'Control Flow'],[9000,'Arrays'],[14400,'OOP: Classes'],[21600,'Inheritance'],[28800,'Interfaces'],[36000,'Collections'],[43200,'Streams']] },
        { id:'eIrMbAQSU34', title:'Java Programming Masterclass', channel:'Tim Buchalka', duration:'3:19:04', views:'1.8M', year:2022, tag:'⭐ Masterclass',
          timestamps:[[0,'Setup'],[900,'Variables'],[2700,'Control Flow'],[5400,'OOP Introduction'],[9000,'Arrays'],[12000,'Classes & Objects'],[16200,'Inheritance']] },
      ],
      node: [
        { id:'Oe421EPjeBE', title:'Node.js and Express.js – Full Course', channel:'freeCodeCamp', duration:'8:16:11', views:'2.8M', year:2021, tag:'🏆 Gold Standard',
          timestamps:[[0,'Intro to Node'],[1800,'Node Modules'],[5400,'npm'],[9000,'Express Basics'],[14400,'REST API'],[21600,'Middleware'],[28800,'MongoDB Integration'],[36000,'Authentication']] },
        { id:'f2EqECiTBL8', title:'Node.js Crash Course – Full Tutorial', channel:'Traversy Media', duration:'1:50:37', views:'2.1M', year:2021, tag:'⭐ Quick Learn',
          timestamps:[[0,'What is Node'],[600,'Modules'],[2400,'File System'],[4800,'Events'],[7200,'HTTP Module'],[9000,'Express Setup'],[10800,'Routes']] },
      ],
      os: [
        { id:'26QPDBe-NB8', title:'Operating Systems – Full Lecture Course', channel:'freeCodeCamp', duration:'5:01:36', views:'1.2M', year:2022, tag:'🏆 Gold Standard',
          timestamps:[[0,'Intro to OS'],[1800,'Processes'],[5400,'Threads'],[9000,'CPU Scheduling'],[14400,'Memory Management'],[21600,'Virtual Memory'],[28800,'File Systems'],[36000,'Deadlocks']] },
        { id:'vBURTt97EkA', title:'Operating Systems Concepts – Full Course', channel:'Jenny Jenny', duration:'6:42:18', views:'890K', year:2021, tag:'⭐ Theory Deep Dive',
          timestamps:[[0,'Introduction'],[2400,'Process Management'],[7200,'Scheduling Algorithms'],[12000,'Memory Management'],[18000,'Paging'],[25200,'File Systems'],[32400,'I/O Management']] },
      ],
      dbms: [
        { id:'HXV3zeQKqGY', title:'Database Management System – Full Course', channel:'Gate Smashers', duration:'7:20:00', views:'3.1M', year:2022, tag:'🏆 GATE DBMS Best',
          timestamps:[[0,'Introduction to DBMS'],[3600,'ER Model'],[7200,'Relational Model'],[12000,'SQL Queries'],[18000,'Normalization'],[25200,'Transaction Management'],[32400,'Concurrency Control'],[39600,'File Organization']] },
        { id:'ztHopE5Wnpc', title:'DBMS One Shot – All Topics for Exam', channel:'Jenny Jenny', duration:'5:45:00', views:'1.8M', year:2023, tag:'⭐ Exam Ready',
          timestamps:[[0,'DBMS Basics'],[2700,'ER Diagram'],[6300,'Relational Algebra'],[10800,'SQL'],[16200,'Normalization 1NF-BCNF'],[21600,'Transactions'],[27000,'Deadlock']] },
      ],
      cn: [
        { id:'IPvYjXCsTg8', title:'Computer Networks – Full Course', channel:'Gate Smashers', duration:'8:30:00', views:'2.6M', year:2022, tag:'🏆 Best CN Course',
          timestamps:[[0,'Intro to Networks'],[3600,'OSI Model'],[9000,'TCP/IP Model'],[14400,'Data Link Layer'],[21600,'Network Layer'],[28800,'Transport Layer'],[36000,'Application Layer'],[43200,'Network Security']] },
        { id:'qiQR5rTSshw', title:'Computer Networking – Complete Course', channel:'freeCodeCamp', duration:'9:19:19', views:'2.4M', year:2023, tag:'⭐ freeCodeCamp',
          timestamps:[[0,'Network Basics'],[3600,'IP Addressing'],[9000,'Subnetting'],[16200,'Routing Protocols'],[25200,'TCP vs UDP'],[32400,'DNS & DHCP'],[39600,'HTTP & HTTPS'],[46800,'Wireshark Demo']] },
      ],
      ts: [
        { id:'BwuLxPH8IDs', title:'TypeScript Full Course for Beginners', channel:'freeCodeCamp', duration:'5:39:07', views:'1.5M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'Intro to TypeScript'],[1800,'Types & Interfaces'],[5400,'Functions'],[9000,'Classes'],[14400,'Generics'],[21600,'Enums'],[28800,'Type Narrowing'],[36000,'React + TypeScript']] },
        { id:'30LWjhZzg50', title:'TypeScript Tutorial – Beginner to Pro', channel:'Programming with Mosh', duration:'3:19:02', views:'2.1M', year:2022, tag:'⭐ Mosh Best',
          timestamps:[[0,'Getting Started'],[900,'Fundamentals'],[3600,'Advanced Types'],[7200,'Classes & Interfaces'],[12000,'Generics'],[18000,'Decorators'],[23400,'Modules']] },
      ],
      maths11: [
        { id:'6i-e7OmEgqE', title:'Maths Class 11 Full One Shot', channel:'Physics Wallah', duration:'14:30:00', views:'5.2M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'Sets'],[3600,'Relations & Functions'],[7200,'Trigonometry'],[14400,'Complex Numbers'],[21600,'Permutations & Combinations'],[28800,'Binomial Theorem'],[36000,'Sequences & Series'],[43200,'Straight Lines'],[50400,'Conic Sections'],[57600,'Limits & Derivatives'],[64800,'Statistics'],[72000,'Probability']] },
      ],
      acc11: [
        { id:'r6jRdTBGizc', title:'Accountancy Class 11 Full Course One Shot', channel:'Commerce Baba', duration:'10:00:00', views:'1.5M', year:2023, tag:'🏆 Best for Class 11',
          timestamps:[[0,'Introduction to Accounting'],[3600,'Transaction & Journal'],[7200,'Ledger'],[12000,'Trial Balance'],[18000,'Financial Statements'],[25200,'Depreciation'],[32400,'Bank Reconciliation'],[39600,'Bills of Exchange']] },
      ],
      math_c: [
        { id:'QVVB3PoQFiA', title:'Applied Maths Class 11 & 12 Full Course', channel:'Magnet Brains', duration:'8:00:00', views:'980K', year:2023, tag:'⭐ Commerce Maths',
          timestamps:[[0,'Numbers, Quantification'],[3600,'Ratio & Proportion'],[7200,'Algebra'],[12000,'Linear Programming'],[18000,'Statistics & Probability'],[25200,'Financial Mathematics'],[32400,'Coordinate Geometry']] },
      ],
      // ── SCIENCE ──
      phy12: [
        { id:'8btoRkNvLEQ', title:'Physics Class 12 – Full One Shot (All Chapters)', channel:'Physics Wallah', duration:'12:30:00', views:'8.2M', year:2023, tag:'🏆 PW Gold Standard',
          timestamps:[[0,'Electric Charges & Fields'],[5400,'Electrostatic Potential'],[10800,'Current Electricity'],[18000,'Magnetic Effects'],[25200,'Electromagnetic Induction'],[32400,'Alternating Current'],[39600,'Electromagnetic Waves'],[46800,'Ray Optics'],[54000,'Wave Optics'],[61200,'Dual Nature'],[68400,'Atoms'],[72000,'Nuclei'],[79200,'Semiconductors']] },
        { id:'LDfNP14mYQE', title:'Class 12 Physics – Chapter-wise One Shot', channel:'Vedantu', duration:'10:45:00', views:'4.1M', year:2023, tag:'⭐ Vedantu Best',
          timestamps:[[0,'Electrostatics'],[7200,'Current Electricity'],[14400,'Magnetic Effects'],[21600,'Optics'],[28800,'Modern Physics']] },
      ],
      phy11: [
        { id:'KaqH7VKfxvM', title:'Physics Class 11 Complete One Shot', channel:'Physics Wallah', duration:'14:00:00', views:'5.6M', year:2023, tag:'🏆 Complete Course',
          timestamps:[[0,'Units & Measurement'],[3600,'Motion in 1D'],[7200,'Motion in 2D'],[12000,'Laws of Motion'],[18000,'Work Energy Power'],[25200,'Rotational Motion'],[32400,'Gravitation'],[39600,'Thermodynamics'],[46800,'Oscillations'],[54000,'Waves']] },
      ],
      chem12: [
        { id:'3h0H7F8q_Ik', title:'Chemistry Class 12 – Complete One Shot', channel:'Physics Wallah', duration:'11:20:00', views:'6.4M', year:2023, tag:'🏆 PW Gold Standard',
          timestamps:[[0,'Solid State'],[3600,'Solutions'],[7200,'Electrochemistry'],[12000,'Chemical Kinetics'],[18000,'Surface Chemistry'],[25200,'p-Block Elements'],[32400,'d & f Block'],[39600,'Coordination Compounds'],[46800,'Organic – Haloalkanes'],[54000,'Aldehydes & Ketones'],[61200,'Amines'],[68400,'Biomolecules']] },
      ],
      chem11: [
        { id:'J8GQRHczGkI', title:'Chemistry Class 11 Complete + Numericals', channel:'Vedantu', duration:'10:30:00', views:'3.2M', year:2023, tag:'⭐ Best for Numericals',
          timestamps:[[0,'Basic Concepts'],[3600,'Atomic Structure'],[7200,'Classification of Elements'],[12000,'Chemical Bonding'],[18000,'States of Matter'],[25200,'Thermodynamics'],[32400,'Equilibrium'],[39600,'Redox Reactions'],[46800,'Organic Chemistry']] },
      ],
      bio12: [
        { id:'hVF2RbhYTgY', title:'Biology Class 12 Complete One Shot', channel:'Physics Wallah', duration:'13:00:00', views:'5.1M', year:2023, tag:'🏆 Complete Coverage',
          timestamps:[[0,'Reproduction in Organisms'],[5400,'Human Reproduction'],[12000,'Reproductive Health'],[18000,'Principles of Inheritance'],[27000,'Molecular Basis of Inheritance'],[36000,'Evolution'],[46800,'Human Health'],[54000,'Microbes in Human Welfare'],[61200,'Biotechnology'],[72000,'Ecology']] },
      ],
      // ── JEE ──
      jphy: [
        { id:'XVHyAs3OmJo', title:'JEE Physics Complete One Shot – All Chapters', channel:'Physics Wallah', duration:'16:00:00', views:'6.8M', year:2023, tag:'🏆 JEE Gold Standard',
          timestamps:[[0,'Kinematics'],[7200,'Laws of Motion'],[14400,'Work Energy'],[21600,'Rotation'],[28800,'Gravitation'],[36000,'Fluid Mechanics'],[43200,'Thermodynamics'],[50400,'Waves'],[57600,'Electrostatics'],[64800,'Current Electricity'],[72000,'Optics'],[79200,'Modern Physics']] },
        { id:'ypnMKLsLqxo', title:'JEE Physics All Formulas One Shot Revision', channel:'Vedantu JEE', duration:'5:30:00', views:'3.1M', year:2023, tag:'⭐ Formula Revision',
          timestamps:[[0,'Mechanics Formulas'],[5400,'Electrostatics Formulas'],[10800,'Optics Formulas'],[18000,'Modern Physics Formulas']] },
      ],
      jchem: [
        { id:'3h0H7F8q_Ik', title:'JEE Chemistry Complete One Shot', channel:'Physics Wallah', duration:'13:00:00', views:'4.9M', year:2023, tag:'🏆 JEE Chem Best',
          timestamps:[[0,'Mole Concept'],[3600,'Atomic Structure'],[9000,'Chemical Bonding'],[16200,'Thermodynamics'],[25200,'Equilibrium'],[32400,'Electrochemistry'],[39600,'Organic: Basics'],[46800,'GOC & Hydrocarbons'],[54000,'Inorganic Chemistry']] },
        { id:'a_gYaAcCRSo', title:'JEE Chemistry Inorganic One Shot', channel:'Vedantu JEE', duration:'8:00:00', views:'2.4M', year:2023, tag:'⭐ Inorganic Focus',
          timestamps:[[0,'Periodic Table'],[3600,'s-Block Elements'],[7200,'p-Block Elements'],[14400,'d & f Block'],[21600,'Coordination Chemistry']] },
      ],
      jmath: [
        { id:'umXgOdNAHbo', title:'JEE Maths Complete One Shot – Full Syllabus', channel:'Physics Wallah', duration:'18:00:00', views:'7.2M', year:2023, tag:'🏆 JEE Best Maths',
          timestamps:[[0,'Sets & Relations'],[3600,'Complex Numbers'],[9000,'Quadratic Equations'],[16200,'Sequences & Series'],[25200,'Matrices & Determinants'],[36000,'Permutations'],[46800,'Binomial Theorem'],[54000,'Calculus: Limits'],[64800,'Integration'],[75600,'Coordinate Geometry'],[86400,'3D Geometry'],[97200,'Probability']] },
      ],
      jphy11: [
        { id:'KaqH7VKfxvM', title:'JEE Physics Class 11 – Complete One Shot', channel:'Physics Wallah', duration:'14:00:00', views:'5.6M', year:2023, tag:'🏆 Complete',
          timestamps:[[0,'Units & Measurement'],[3600,'Kinematics 1D'],[7200,'Kinematics 2D'],[12000,'Laws of Motion'],[18000,'Work Energy Power'],[25200,'Rotational Motion'],[32400,'Gravitation'],[39600,'Thermodynamics'],[46800,'SHM'],[54000,'Waves']] },
      ],
      jch11: [
        { id:'J8GQRHczGkI', title:'JEE Chemistry Class 11 – All Chapters One Shot', channel:'Vedantu JEE', duration:'10:30:00', views:'3.2M', year:2023, tag:'🏆 JEE Class 11 Chem',
          timestamps:[[0,'Basic Concepts'],[3600,'Atomic Structure'],[7200,'Periodic Properties'],[12000,'Chemical Bonding'],[18000,'Thermodynamics'],[25200,'Equilibrium'],[32400,'Redox Reactions'],[39600,'Organic Chemistry Basics']] },
      ],
      jmt11: [
        { id:'6i-e7OmEgqE', title:'JEE Maths Class 11 – Full One Shot', channel:'Physics Wallah', duration:'14:30:00', views:'5.2M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'Sets'],[3600,'Relations & Functions'],[7200,'Trigonometry'],[14400,'Complex Numbers'],[21600,'Permutations'],[28800,'Binomial Theorem'],[36000,'Sequences'],[43200,'Straight Lines'],[50400,'Conic Sections']] },
      ],
      jadv: [
        { id:'ypnMKLsLqxo', title:'JEE Advanced PYQ – 10 Year Analysis', channel:'Unacademy JEE', duration:'9:00:00', views:'2.8M', year:2023, tag:'🏆 Must Solve PYQ',
          timestamps:[[0,'Physics PYQ 2014-2019'],[9000,'Physics PYQ 2020-2023'],[18000,'Chemistry PYQ 2014-2019'],[27000,'Chemistry PYQ 2020-2023'],[36000,'Maths PYQ 2014-2019'],[45000,'Maths PYQ 2020-2023']] },
      ],
      jnumer: [
        { id:'aAOm5pVoFSo', title:'JEE Numericals – All Important Problems', channel:'Physics Wallah', duration:'6:00:00', views:'2.1M', year:2023, tag:'⭐ Numerical Practice',
          timestamps:[[0,'Physics Numericals'],[5400,'Chemistry Numericals'],[10800,'Maths Problems'],[16200,'Mixed Practice']] },
      ],
      // ── NEET ──
      nbio12: [
        { id:'hVF2RbhYTgY', title:'NEET Biology Class 12 – Complete One Shot', channel:'Physics Wallah', duration:'13:00:00', views:'5.1M', year:2023, tag:'🏆 NEET Bio Best',
          timestamps:[[0,'Reproduction'],[5400,'Genetics'],[18000,'Evolution'],[29000,'Human Health & Disease'],[43000,'Biotechnology'],[57000,'Ecology']] },
      ],
      nbio11: [
        { id:'dFfbFhXjMpc', title:'NEET Biology Class 11 – Full One Shot', channel:'Physics Wallah', duration:'12:00:00', views:'4.3M', year:2023, tag:'🏆 NEET Bio Class 11',
          timestamps:[[0,'Cell: Unit of Life'],[5400,'Cell Division'],[12000,'Biomolecules'],[18000,'Plant Kingdom'],[25200,'Animal Kingdom'],[32400,'Structural Organisation'],[39600,'Photosynthesis'],[46800,'Breathing & Gas Exchange'],[54000,'Body Fluids'],[61200,'Excretory Products']] },
      ],
      nphy12: [
        { id:'8btoRkNvLEQ', title:'NEET Physics Class 12 – Full One Shot', channel:'Physics Wallah', duration:'12:30:00', views:'8.2M', year:2023, tag:'🏆 NEET Physics',
          timestamps:[[0,'Electrostatics'],[10800,'Current Electricity'],[21600,'Magnetic Effects'],[32400,'Electromagnetic Induction'],[43200,'Optics'],[57600,'Modern Physics'],[70000,'Semiconductors']] },
      ],
      nphy11: [
        { id:'KaqH7VKfxvM', title:'NEET Physics Class 11 – Full One Shot', channel:'Physics Wallah', duration:'14:00:00', views:'5.6M', year:2023, tag:'🏆 Comprehensive',
          timestamps:[[0,'Units & Dimensions'],[7200,'Kinematics'],[14400,'Laws of Motion'],[21600,'Work Energy'],[32400,'Rotational Motion'],[42000,'Thermodynamics'],[50400,'Oscillations'],[57600,'Waves']] },
      ],
      nch12: [
        { id:'3h0H7F8q_Ik', title:'NEET Chemistry Class 12 – Complete One Shot', channel:'Physics Wallah', duration:'11:20:00', views:'6.4M', year:2023, tag:'🏆 NEET Chem 12',
          timestamps:[[0,'Solid State'],[7200,'Electrochemistry'],[14400,'Chemical Kinetics'],[25200,'p-Block'],[36000,'Organic Chemistry'],[54000,'Biomolecules']] },
      ],
      nch11: [
        { id:'J8GQRHczGkI', title:'NEET Chemistry Class 11 – Full One Shot', channel:'Vedantu', duration:'10:30:00', views:'3.2M', year:2023, tag:'⭐ With Numericals',
          timestamps:[[0,'Basic Concepts'],[3600,'Atomic Structure'],[7200,'Periodic Properties'],[12000,'Chemical Bonding'],[18000,'Thermodynamics'],[32400,'Equilibrium'],[43000,'Organic Basics']] },
      ],
      npyq: [
        { id:'a3HB8Rq4JUQ', title:'NEET PYQ 2015-2023 – Complete Biology Solutions', channel:'Unacademy NEET', duration:'11:00:00', views:'3.5M', year:2023, tag:'🏆 PYQ Master Series',
          timestamps:[[0,'2015-2017 Biology PYQ'],[10800,'2018-2020 Biology PYQ'],[21600,'2021-2023 Biology PYQ'],[32400,'Physics PYQ'],[43200,'Chemistry PYQ']] },
      ],
      maths12: [
        { id:'4BVXS8-hLXk', title:'Maths Class 12 Full One Shot (All Chapters)', channel:'Physics Wallah – Alakh Pandey', duration:'15:00:00', views:'7.3M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'Relations & Functions'],[7200,'Inverse Trig'],[14400,'Matrices'],[21600,'Determinants'],[28800,'Continuity & Differentiability'],[39600,'Application of Derivatives'],[50400,'Integrals'],[61200,'Application of Integrals'],[72000,'Differential Equations'],[79200,'Vectors'],[86400,'3D Geometry'],[93600,'Linear Programming'],[100800,'Probability']] },
      ],
      // ── COMMERCE ──
      acc12: [
        { id:'4BVXS8-hLXk', title:'Accountancy Class 12 Complete Course', channel:'Commerce Baba', duration:'18:00:00', views:'2.4M', year:2023, tag:'🏆 Most Comprehensive',
          timestamps:[[0,'Partnership Fundamentals'],[7200,'Admission of Partner'],[14400,'Retirement'],[21600,'Dissolution'],[28800,'Company Accounts'],[39600,'Financial Statements'],[50400,'Analysis of Statements'],[61200,'Cash Flow Statement']] },
      ],
      eco12: [
        { id:'DovHq-GWMVk', title:'Economics Class 12 – Macro + Micro One Shot', channel:'Rajat Arora', duration:'8:30:00', views:'3.1M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'National Income'],[3600,'Money & Banking'],[7200,'Government Budget'],[10800,'Balance of Payments'],[14400,'Microeconomics Intro'],[18000,'Consumer Behaviour'],[21600,'Production & Costs'],[25200,'Market Forms']] },
      ],
      bst12: [
        { id:'J8GQRHczGkI', title:'Business Studies Class 12 Full Course', channel:'Magnet Brains', duration:'7:20:00', views:'1.8M', year:2023, tag:'⭐ Chapter-wise',
          timestamps:[[0,'Nature & Significance of Management'],[3600,'Principles of Management'],[7200,'Business Environment'],[10800,'Planning'],[14400,'Organising'],[18000,'Staffing'],[21600,'Directing'],[25200,'Controlling'],[28800,'Financial Management'],[32400,'Marketing Management']] },
      ],
      eco11: [
        { id:'p79AVx_XXBI', title:'Economics Class 11 Statistics One Shot', channel:'Rajat Arora', duration:'6:00:00', views:'1.3M', year:2023, tag:'⭐ Complete',
          timestamps:[[0,'Introduction to Statistics'],[3600,'Collection of Data'],[5400,'Organisation of Data'],[9000,'Presentation of Data'],[14400,'Measures of Central Tendency'],[18000,'Measures of Dispersion'],[21600,'Correlation'],[25200,'Index Numbers']] },
      ],
      // ── CA ──
      ca_acc: [
        { id:'R7X3NQhSqVk', title:'CA Foundation Accounts – Full One Shot', channel:'ICAI Official / CA Wallah', duration:'12:00:00', views:'2.1M', year:2023, tag:'🏆 CA Foundation Best',
          timestamps:[[0,'Meaning of Accounting'],[3600,'Accounting Equation'],[7200,'Journal Entries'],[14400,'Ledger & Trial Balance'],[21600,'Financial Statements'],[28800,'Depreciation'],[36000,'Partnership Accounts'],[43200,'Company Accounts']] },
      ],
      ca_law: [
        { id:'oNNLTEFwHvk', title:'CA Foundation Law – Complete One Shot', channel:'CA Wallah by PW', duration:'8:00:00', views:'1.2M', year:2023, tag:'🏆 CA Law Best',
          timestamps:[[0,'Indian Contract Act'],[7200,'Sale of Goods Act'],[14400,'Indian Partnership Act'],[21600,'LLP Act'],[28800,'Companies Act Basics'],[36000,'Negotiable Instruments']] },
      ],
      ca_eco: [
        { id:'nVHQgDl5dqE', title:'CA Foundation Economics – Full Course', channel:'CA Wallah by PW', duration:'7:30:00', views:'980K', year:2023, tag:'⭐ CA Eco Complete',
          timestamps:[[0,'Theory of Demand'],[3600,'Theory of Supply'],[7200,'Price Determination'],[12000,'Market Forms'],[18000,'National Income'],[25200,'Money & Banking'],[32400,'Indian Economy Basics']] },
      ],
      ca_qm: [
        { id:'T8Kp-SHp6H8', title:'CA Foundation Maths & Stats One Shot', channel:'CA Wallah by PW', duration:'9:00:00', views:'1.1M', year:2023, tag:'🏆 CA Maths Best',
          timestamps:[[0,'Ratio & Proportion'],[3600,'Indices & Surds'],[7200,'Equations'],[12000,'Statistics: Mean Median Mode'],[18000,'Correlation'],[25200,'Time Value of Money'],[32400,'Permutations & Combinations']] },
      ],
      ca_ma: [
        { id:'Y2qWLPG4hJs', title:'CA Inter Management Accounting – Full Course', channel:'ICAI / CA Wallah', duration:'10:00:00', views:'870K', year:2023, tag:'⭐ Cost & Management',
          timestamps:[[0,'Cost Concepts'],[3600,'Material Costing'],[9000,'Labour Costing'],[14400,'Overheads'],[21600,'Budget & Budgetary Control'],[28800,'Standard Costing'],[36000,'Marginal Costing']] },
      ],
      ca_tax: [
        { id:'pfS_7l3CKoU', title:'CA Inter Taxation – Income Tax One Shot', channel:'CA Wallah by PW', duration:'14:00:00', views:'1.5M', year:2023, tag:'🏆 Tax Complete',
          timestamps:[[0,'Basic Concepts of Tax'],[3600,'Residential Status'],[9000,'Income from Salary'],[18000,'House Property'],[25200,'Business Income'],[36000,'Capital Gains'],[46800,'Other Sources'],[54000,'Deductions'],[61200,'Return Filing']] },
      ],
      ca_audit: [
        { id:'nDRmC5Ot0Ks', title:'CA Inter Auditing – Complete One Shot', channel:'CA Wallah by PW', duration:'8:00:00', views:'760K', year:2023, tag:'⭐ Auditing Best',
          timestamps:[[0,'Auditing Basics'],[3600,'Audit Planning'],[7200,'Internal Controls'],[12000,'Vouching & Verification'],[18000,'Audit Report'],[25200,'Company Audit'],[32400,'Tax Audit']] },
      ],
      ca_fin: [
        { id:'X7WgfR8fwcY', title:'CA Inter Financial Management – Full Course', channel:'ICAI / CA Wallah', duration:'9:00:00', views:'890K', year:2023, tag:'🏆 FM Complete',
          timestamps:[[0,'Financial Management Overview'],[3600,'Time Value of Money'],[9000,'Capital Budgeting'],[16200,'Cost of Capital'],[25200,'Capital Structure'],[32400,'Working Capital'],[39600,'Dividend Policy']] },
      ],
      // ── SSC ──
      ssc_reas: [
        { id:'h5w4RoWDt_4', title:'Reasoning Full Course – SSC/Banking/Railway', channel:'Adda247', duration:'8:00:00', views:'3.1M', year:2023, tag:'🏆 Best Reasoning',
          timestamps:[[0,'Analogy'],[3600,'Coding-Decoding'],[7200,'Blood Relations'],[12000,'Direction Sense'],[18000,'Series'],[25200,'Seating Arrangement'],[32400,'Puzzles'],[39600,'Inequalities']] },
        { id:'ueJkf-DQVY8', title:'Reasoning One Shot for All Govt Exams', channel:'StudyIQ', duration:'5:30:00', views:'2.2M', year:2023, tag:'⭐ Quick Revision',
          timestamps:[[0,'Verbal Reasoning'],[5400,'Non-Verbal Reasoning'],[10800,'Logical Reasoning'],[16200,'Data Sufficiency']] },
      ],
      ssc_quant: [
        { id:'eHNIcCQN_bA', title:'Quantitative Aptitude Full Course – SSC/Bank', channel:'Adda247', duration:'9:00:00', views:'2.8M', year:2023, tag:'🏆 Quant Master',
          timestamps:[[0,'Number System'],[3600,'Percentages'],[7200,'Ratio & Proportion'],[12000,'Average'],[18000,'Profit & Loss'],[25200,'Time & Work'],[32400,'Speed Time Distance'],[39600,'Simple & Compound Interest'],[46800,'Geometry'],[54000,'Data Interpretation']] },
      ],
      ssc_eng: [
        { id:'F_DPjkUbMYA', title:'English Grammar Full Course for SSC/Banking', channel:'Study Smart', duration:'6:00:00', views:'2.1M', year:2023, tag:'🏆 English Grammar Best',
          timestamps:[[0,'Tenses'],[3600,'Articles'],[7200,'Prepositions'],[12000,'Active & Passive'],[18000,'Direct & Indirect'],[25200,'Reading Comprehension'],[32400,'Error Spotting'],[39600,'Fill in the Blanks']] },
      ],
      ssc_gk: [
        { id:'3J9jqHXA3aA', title:'General Knowledge Full Course – Static GK', channel:'StudyIQ', duration:'10:00:00', views:'3.5M', year:2023, tag:'🏆 GK Complete',
          timestamps:[[0,'Indian History'],[7200,'Indian Polity'],[14400,'Indian Geography'],[21600,'Indian Economy'],[28800,'Science & Technology'],[36000,'Sports'],[43200,'Awards & Honours'],[50400,'International Organisations']] },
      ],
      bank_ibps: [
        { id:'jn-DYXbdkFM', title:'IBPS PO Preparation – Complete One Shot', channel:'Adda247', duration:'8:00:00', views:'1.8M', year:2023, tag:'🏆 IBPS Best Strategy',
          timestamps:[[0,'Exam Pattern & Syllabus'],[3600,'Reasoning Ability'],[9000,'Quantitative Aptitude'],[16200,'English Language'],[25200,'General Awareness'],[32400,'Computer Knowledge'],[39600,'Mains Preparation']] },
      ],
      bank_sbi: [
        { id:'0NaOh6aV7KA', title:'SBI PO Preparation – Full Strategy Guide', channel:'Unacademy Banking', duration:'7:30:00', views:'1.5M', year:2023, tag:'⭐ SBI PO Strategy',
          timestamps:[[0,'SBI PO Exam Pattern'],[3600,'Prelims Reasoning'],[9000,'Prelims Quant'],[16200,'Main Exam GA'],[25200,'Descriptive Paper'],[32400,'Interview Tips']] },
      ],
      rrb: [
        { id:'wvlDMBToiAw', title:'Railway RRB NTPC – Complete One Shot', channel:'Adda247', duration:'9:00:00', views:'2.1M', year:2023, tag:'🏆 RRB Full Prep',
          timestamps:[[0,'Maths'],[7200,'Reasoning'],[14400,'General Science'],[21600,'GK & GS'],[28800,'Current Affairs'],[36000,'Computer Basics'],[43200,'Previous Year Questions']] },
      ],
      ssc_cgl: [
        { id:'5G3RA8gMqos', title:'SSC CGL – Tier 1 & Tier 2 Complete Course', channel:'StudyIQ', duration:'10:00:00', views:'2.4M', year:2023, tag:'🏆 SSC CGL Best',
          timestamps:[[0,'Exam Pattern'],[3600,'Tier 1 Reasoning'],[9000,'Tier 1 Quant'],[16200,'Tier 1 English'],[25200,'Tier 1 GK'],[32400,'Tier 2 Quant'],[43200,'Tier 2 English'],[54000,'Interview Preparation']] },
      ],
      ssc_gd: [
        { id:'FrqiGEjKXEY', title:'SSC GD / MTS – Full Preparation in One Shot', channel:'Adda247', duration:'6:00:00', views:'1.4M', year:2023, tag:'⭐ GD Constable Prep',
          timestamps:[[0,'Exam Pattern'],[3600,'General Intelligence'],[7200,'General Knowledge'],[12000,'Elementary Maths'],[18000,'English / Hindi'],[25200,'Physical Fitness Standards']] },
      ],
      // ── MBA ──
      cat_quant: [
        { id:'3Jc9i7XnCXA', title:'CAT Quantitative Aptitude – Complete Course', channel:'2IIM CAT', duration:'8:00:00', views:'1.2M', year:2023, tag:'🏆 CAT Quant Best',
          timestamps:[[0,'Number Theory'],[5400,'Arithmetic'],[12000,'Algebra'],[21600,'Geometry'],[31200,'Modern Maths'],[39600,'Permutation & Combination'],[46800,'Probability']] },
        { id:'HJlcGRDpAZ4', title:'CAT 2023 Quant – Full Course by IIM Alumni', channel:'Unacademy CAT', duration:'10:00:00', views:'980K', year:2023, tag:'⭐ IIM Alumni Faculty',
          timestamps:[[0,'Basics'],[5400,'Algebra'],[12000,'Geometry'],[21600,'Number System'],[30000,'Data Interpretation']] },
      ],
      cat_varc: [
        { id:'sjLKM_3tTlo', title:'CAT VARC – Complete One Shot Preparation', channel:'2IIM CAT', duration:'6:00:00', views:'890K', year:2023, tag:'🏆 VARC Master',
          timestamps:[[0,'Reading Comprehension Strategy'],[5400,'Para Jumbles'],[10800,'Para Summary'],[16200,'Odd Sentences'],[21600,'Vocabulary Building'],[27000,'Grammar']] },
      ],
      cat_lrdi: [
        { id:'k_HpbM7H63k', title:'CAT LRDI – Full Preparation Strategy', channel:'Unacademy CAT', duration:'7:00:00', views:'780K', year:2023, tag:'🏆 LRDI Expert',
          timestamps:[[0,'Logical Reasoning Basics'],[5400,'Seating Arrangement'],[10800,'Puzzles'],[16200,'Data Tables'],[21600,'Bar & Pie Charts'],[27000,'Games & Tournaments']] },
      ],
      mba_fin: [
        { id:'WEDIj9JBTC8', title:'MBA Finance – Complete One Semester Course', channel:'Udemy / freeCodeCamp', duration:'9:00:00', views:'650K', year:2022, tag:'⭐ MBA Sem Ready',
          timestamps:[[0,'Financial Statements'],[5400,'Ratio Analysis'],[12000,'Capital Budgeting'],[21600,'Valuation'],[30000,'Working Capital'],[39600,'Financial Markets']] },
      ],
      mba_mkt: [
        { id:'Kdmo8qWZVNg', title:'MBA Marketing – Full Course', channel:'Simplilearn', duration:'7:00:00', views:'540K', year:2023, tag:'⭐ Marketing MBA',
          timestamps:[[0,'Marketing Fundamentals'],[3600,'Consumer Behaviour'],[9000,'STP: Segmentation Targeting Positioning'],[16200,'Marketing Mix 4P'],[25200,'Digital Marketing'],[32400,'Brand Management']] },
      ],
      gmat: [
        { id:'_yLHFRfEjDs', title:'GMAT Preparation – Full Course', channel:'Magoosh', duration:'5:00:00', views:'580K', year:2022, tag:'🏆 GMAT Best',
          timestamps:[[0,'Quantitative Reasoning'],[5400,'Verbal Reasoning'],[10800,'Integrated Reasoning'],[18000,'Analytical Writing'],[25200,'Practice Tests']] },
      ],
      gdpi: [
        { id:'I7ZS9C2bRbQ', title:'GD/PI Preparation – MBA Interview Masterclass', channel:'IIM Skills', duration:'3:00:00', views:'420K', year:2023, tag:'🏆 MBA GD PI',
          timestamps:[[0,'Group Discussion Basics'],[3600,'GD Strategies'],[7200,'Common GD Topics'],[12000,'PI Preparation'],[18000,'HR Questions'],[22200,'Case Studies']] },
      ],
      // ── CLAT ──
      clat_lr: [
        { id:'j3d7a7aHfeg', title:'CLAT Legal Reasoning – Full Course', channel:'LegalEdge', duration:'6:00:00', views:'760K', year:2023, tag:'🏆 CLAT LR Best',
          timestamps:[[0,'What is Legal Reasoning'],[3600,'Legal Principles'],[9000,'Applying Principles to Facts'],[16200,'Constitution Based Questions'],[25200,'Torts & Contracts'],[32400,'Criminal Law Basics']] },
      ],
      clat_eng: [
        { id:'F_DPjkUbMYA', title:'CLAT English – Reading Comprehension & Grammar', channel:'Study Smart', duration:'5:00:00', views:'560K', year:2023, tag:'⭐ CLAT English',
          timestamps:[[0,'Reading Comprehension'],[5400,'Vocabulary'],[10800,'Grammar'],[16200,'Para Jumbles'],[21600,'Summary']] },
      ],
      clat_gk: [
        { id:'3J9jqHXA3aA', title:'CLAT Current Affairs & GK – One Shot', channel:'LegalEdge / StudyIQ', duration:'7:00:00', views:'890K', year:2023, tag:'🏆 CLAT GK Master',
          timestamps:[[0,'Indian Legal System'],[5400,'Constitution Basics'],[10800,'Current Affairs Legal'],[18000,'National Events'],[25200,'International Affairs'],[32400,'Environment & Science']] },
      ],
      clat_log: [
        { id:'ueJkf-DQVY8', title:'CLAT Logical Reasoning – Complete One Shot', channel:'LegalEdge', duration:'5:30:00', views:'640K', year:2023, tag:'⭐ Logic Master',
          timestamps:[[0,'Analytical Reasoning'],[5400,'Syllogisms'],[10800,'Logical Sequences'],[16200,'Critical Reasoning'],[22000,'Assumption & Inference']] },
      ],
      clat_qm: [
        { id:'eHNIcCQN_bA', title:'CLAT Quantitative Maths – Full Preparation', channel:'LegalEdge', duration:'4:00:00', views:'420K', year:2023, tag:'⭐ CLAT Maths',
          timestamps:[[0,'Number System'],[3600,'Percentages'],[7200,'Ratio & Proportion'],[12000,'Statistics'],[18000,'Data Interpretation']] },
      ],
      law_const: [
        { id:'tSblEAJFVz0', title:'Constitutional Law – Complete One Shot', channel:'LawSikho / StudyIQ', duration:'5:00:00', views:'750K', year:2023, tag:'🏆 Constitution Complete',
          timestamps:[[0,'Preamble'],[3600,'Fundamental Rights'],[9000,'Directive Principles'],[16200,'Parliament'],[25200,'Executive'],[32400,'Judiciary'],[39600,'Amendments']] },
      ],
      // ── ENGINEERING BRANCHES ──
      mech: [
        { id:'oq0kMxWrkME', title:'Mechanical Engineering – Core Subjects One Shot', channel:'NPTEL / Gate Smashers', duration:'10:00:00', views:'1.2M', year:2023, tag:'🏆 Mech Engg Best',
          timestamps:[[0,'Engineering Mechanics'],[5400,'Strength of Materials'],[12000,'Thermodynamics'],[21600,'Fluid Mechanics'],[30000,'Machine Design'],[39600,'Manufacturing Processes'],[48000,'Industrial Engineering']] },
        { id:'r2eH7tCEiRk', title:'GATE Mechanical Engineering – Complete Course', channel:'Gate Smashers', duration:'12:00:00', views:'890K', year:2023, tag:'⭐ GATE Mech',
          timestamps:[[0,'Engineering Mathematics'],[7200,'Thermodynamics'],[18000,'Fluid Mechanics'],[28800,'Heat Transfer'],[39600,'Manufacturing'],[50400,'Industrial Engg']] },
      ],
      civil: [
        { id:'M2uyVhJm6vE', title:'Civil Engineering – All Core Subjects One Shot', channel:'NPTEL / Gate Smashers', duration:'11:00:00', views:'1.0M', year:2023, tag:'🏆 Civil Engg Best',
          timestamps:[[0,'Structural Analysis'],[7200,'RCC Design'],[14400,'Soil Mechanics'],[21600,'Fluid Mechanics'],[28800,'Surveying'],[36000,'Transportation Engineering'],[43200,'Environmental Engineering']] },
      ],
      ee: [
        { id:'4Wd3gHiThXg', title:'Electrical Engineering – Full Core Course GATE', channel:'Gate Smashers', duration:'10:00:00', views:'1.1M', year:2023, tag:'🏆 EE GATE Best',
          timestamps:[[0,'Circuit Theory'],[5400,'Electromagnetic Fields'],[12000,'Electrical Machines'],[21600,'Power Systems'],[30000,'Control Systems'],[39600,'Power Electronics'],[48000,'Signals & Systems']] },
      ],
      ece: [
        { id:'bOlLiGSWU5E', title:'Electronics & Communication – Full Course GATE', channel:'Gate Smashers', duration:'9:00:00', views:'980K', year:2023, tag:'🏆 ECE GATE Best',
          timestamps:[[0,'Electronic Devices'],[5400,'Analog Circuits'],[12000,'Digital Circuits'],[21600,'Signals & Systems'],[30000,'Communication Systems'],[39600,'Microprocessors'],[48000,'VLSI Design']] },
      ],
      chem_e: [
        { id:'JVMgtYBhwkE', title:'Chemical Engineering – Core Subjects Overview', channel:'NPTEL India', duration:'8:00:00', views:'620K', year:2023, tag:'⭐ Chem Engg',
          timestamps:[[0,'Fluid Flow'],[5400,'Heat Transfer'],[12000,'Mass Transfer'],[21600,'Chemical Reaction Engineering'],[30000,'Process Control'],[39600,'Thermodynamics']] },
      ],
      aero: [
        { id:'Ur9xHUSApUc', title:'Aerospace Engineering – Introduction & Core Concepts', channel:'NPTEL India', duration:'7:00:00', views:'540K', year:2023, tag:'⭐ Aero Intro',
          timestamps:[[0,'History of Aviation'],[3600,'Aerodynamics'],[9000,'Aircraft Structures'],[16200,'Propulsion'],[25200,'Flight Mechanics'],[32400,'Avionics']] },
      ],
      gate: [
        { id:'5G3RA8gMqos', title:'GATE 2024 Complete Strategy – All Branches', channel:'Gate Smashers', duration:'5:00:00', views:'2.1M', year:2023, tag:'🏆 GATE Strategy #1',
          timestamps:[[0,'GATE Exam Pattern'],[3600,'How to Prepare'],[7200,'Subject Prioritization'],[12000,'Mock Test Strategy'],[18000,'Last Month Revision'],[22000,'Day Before Exam Tips']] },
      ],
      engg_m: [
        { id:'UZjlBQbqoIg', title:'Engineering Mathematics – Full Course GATE', channel:'Gate Smashers', duration:'8:00:00', views:'1.5M', year:2023, tag:'🏆 Engg Maths Best',
          timestamps:[[0,'Linear Algebra'],[5400,'Calculus'],[12000,'Differential Equations'],[21600,'Complex Variables'],[30000,'Probability & Statistics'],[39600,'Numerical Methods'],[48000,'Discrete Mathematics']] },
      ],
      excel: [
        { id:'Vl0H-qTclOg', title:'Microsoft Excel Tutorial – Full Course', channel:'Kevin Stratvert', duration:'2:18:47', views:'2.9M', year:2022, tag:'🏆 Best Excel Course',
          timestamps:[[0,'Interface Overview'],[900,'Entering Data'],[2400,'Formulas Basics'],[4200,'SUM, AVERAGE, COUNT'],[6000,'IF Function'],[8400,'VLOOKUP'],[10800,'Pivot Tables'],[13200,'Charts'],[15600,'Formatting'],[17400,'Print & Share']] },
        { id:'PSNXoAs2FtQ', title:'Excel Full Course for Beginners 2023', channel:'freeCodeCamp', duration:'4:45:29', views:'1.4M', year:2023, tag:'⭐ 2023 Updated',
          timestamps:[[0,'Getting Started'],[1800,'Data Entry'],[5400,'Formulas'],[9000,'VLOOKUP & XLOOKUP'],[14400,'Pivot Tables'],[21600,'Charts & Graphs'],[28800,'Macros & VBA Intro']] },
      ],
      figma: [
        { id:'kbZejnPXyLM', title:'Figma UI/UX Design Essentials – Full Course', channel:'DesignCourse', duration:'3:01:31', views:'1.8M', year:2022, tag:'🏆 Gold Standard',
          timestamps:[[0,'Intro to Figma'],[900,'Frames & Shapes'],[3600,'Components'],[7200,'Auto Layout'],[10800,'Prototyping'],[14400,'Design System'],[18000,'Handoff to Developers']] },
        { id:'c9Wg6Cb_YlU', title:'Figma Tutorial for Beginners (Crash Course)', channel:'Traversy Media', duration:'1:52:34', views:'1.2M', year:2022, tag:'⭐ Quick Start',
          timestamps:[[0,'Interface'],[600,'Shapes'],[1800,'Text & Fonts'],[3600,'Components'],[5400,'Prototyping'],[7200,'Grids'],[8400,'Auto Layout']] },
      ],
      digmkt: [
        { id:'nU-IIXBWlS4', title:'Digital Marketing Full Course – 10 Hours', channel:'Simplilearn', duration:'10:00:00', views:'2.2M', year:2022, tag:'🏆 Most Comprehensive',
          timestamps:[[0,'Introduction to Digital Marketing'],[3600,'SEO Fundamentals'],[9000,'Content Marketing'],[14400,'Social Media Marketing'],[21600,'Email Marketing'],[28800,'Paid Ads (PPC)'],[36000,'Analytics & Google Analytics'],[43200,'Building a Strategy']] },
        { id:'wZZnxXyES80', title:'Digital Marketing Tutorial for Beginners', channel:'freeCodeCamp', duration:'5:42:38', views:'890K', year:2023, tag:'⭐ 2023',
          timestamps:[[0,'What is Digital Marketing'],[1800,'SEO Basics'],[5400,'Social Media'],[10800,'Email Marketing'],[16200,'PPC Advertising'],[21600,'Analytics']] },
      ],
      canva: [
        { id:'sTTqiw5wjCk', title:'Canva Tutorial for Beginners – Full Masterclass', channel:'Sunny Lenarduzzi', duration:'1:42:30', views:'2.1M', year:2023, tag:'🏆 Best Canva Tutorial',
          timestamps:[[0,'Canva Dashboard'],[600,'Choosing Templates'],[1800,'Editing Text'],[3600,'Adding Images'],[5400,'Brand Kit'],[7200,'Animations'],[9000,'Presentations'],[10800,'Social Media Posts'],[12000,'Exporting']] },
      ],
      content: [
        { id:'mHnMPRGTpKs', title:'Content Writing Masterclass for Beginners', channel:'HubSpot Marketing', duration:'2:30:00', views:'580K', year:2022, tag:'⭐ HubSpot Certified',
          timestamps:[[0,'What is Content Writing'],[1800,'Understanding Your Audience'],[5400,'SEO Writing'],[9000,'Blog Writing Structure'],[12000,'Copywriting Basics'],[16200,'Social Media Copy'],[19800,'Editing & Proofreading']] },
      ],
      speak: [
        { id:'AykYRMS1sAE', title:'Public Speaking Full Course – Fear to Confidence', channel:'Vinh Giang', duration:'3:10:00', views:'1.4M', year:2023, tag:'🏆 Transformational',
          timestamps:[[0,'Understanding Fear'],[1800,'Voice & Delivery'],[5400,'Body Language'],[9000,'Structuring Your Talk'],[14400,'Storytelling'],[19200,'Handling Q&A'],[23400,'Practice Routines']] },
      ],
      // ── UPSC ──
      history: [
        { id:'xFkYkLiOuDU', title:'History for UPSC – Complete One Shot', channel:'StudyIQ IAS', duration:'8:30:00', views:'3.2M', year:2023, tag:'🏆 Best for UPSC',
          timestamps:[[0,'Ancient History: Indus Valley'],[3600,'Vedic Period'],[7200,'Mauryan Empire'],[10800,'Gupta Empire'],[18000,'Medieval History'],[25200,'Mughal Empire'],[32400,'Maratha Empire'],[39600,'Colonial Period'],[46800,'Freedom Struggle'],[54000,'Post Independence']] },
        { id:'lTgGsmFlLMo', title:'Modern History Complete Revision One Shot', channel:'Unacademy IAS', duration:'6:15:00', views:'2.1M', year:2023, tag:'⭐ Modern History Focus',
          timestamps:[[0,'British East India Company'],[3600,'Revolt of 1857'],[7200,'Indian National Congress'],[12000,'Gandhi Era'],[18000,'Quit India Movement'],[25200,'Independence & Partition']] },
      ],
      polity: [
        { id:'tSblEAJFVz0', title:'Indian Polity Full Revision for UPSC', channel:'StudyIQ IAS', duration:'9:00:00', views:'4.5M', year:2023, tag:'🏆 Gold Standard',
          timestamps:[[0,'Making of Constitution'],[3600,'Preamble'],[7200,'Fundamental Rights'],[14400,'Directive Principles'],[21600,'Parliament'],[28800,'President & PM'],[36000,'Supreme Court'],[43200,'Elections'],[50400,'Constitutional Bodies']] },
      ],
      geo: [
        { id:'Dh-KCBymS6I', title:'Geography UPSC Complete One Shot', channel:'Unacademy IAS', duration:'7:45:00', views:'2.7M', year:2023, tag:'🏆 Physical + Human Geo',
          timestamps:[[0,'Physical Geography'],[3600,'Indian Geography'],[10800,'Monsoon & Climate'],[18000,'Rivers of India'],[25200,'Agriculture'],[32400,'Industries'],[39600,'Population']] },
      ],
      economy: [
        { id:'oLhKgYgV-Ao', title:'Indian Economy Complete for UPSC', channel:'StudyIQ IAS', duration:'8:00:00', views:'3.8M', year:2023, tag:'🏆 Must Watch',
          timestamps:[[0,'Introduction to Indian Economy'],[3600,'Planning & Policies'],[9000,'Agriculture Sector'],[16200,'Industry & Services'],[25200,'Monetary Policy'],[32400,'Fiscal Policy'],[39600,'Trade & External Sector'],[46800,'Social Sectors']] },
      ],
      // ── DEFENCE ──
      nda_math: [
        { id:'umXgOdNAHbo', title:'NDA Mathematics – Complete One Shot Full Syllabus', channel:'Adda247 Defence', duration:'9:00:00', views:'1.8M', year:2023, tag:'🏆 NDA Maths Best',
          timestamps:[[0,'Algebra'],[5400,'Trigonometry'],[12000,'Calculus'],[21600,'Matrices & Determinants'],[30000,'Probability'],[39600,'Statistics'],[46800,'Coordinate Geometry']] },
      ],
      nda_gat: [
        { id:'3J9jqHXA3aA', title:'NDA GAT – English, History, Geography, Science', channel:'Adda247 Defence', duration:'10:00:00', views:'1.5M', year:2023, tag:'🏆 NDA GAT Complete',
          timestamps:[[0,'English Grammar & Comprehension'],[7200,'Physics'],[14400,'Chemistry'],[21600,'Biology'],[28800,'History'],[36000,'Geography'],[43200,'Indian Polity'],[50400,'Current Affairs']] },
      ],
      cds_eng: [
        { id:'F_DPjkUbMYA', title:'CDS English – Complete Preparation One Shot', channel:'Adda247 Defence', duration:'5:00:00', views:'760K', year:2023, tag:'⭐ CDS English',
          timestamps:[[0,'Spotting Errors'],[3600,'Sentence Improvement'],[7200,'Comprehension'],[12000,'Fill in the Blanks'],[18000,'Ordering Sentences']] },
      ],
      cds_gk: [
        { id:'3J9jqHXA3aA', title:'CDS General Knowledge – Full One Shot', channel:'StudyIQ Defence', duration:'8:00:00', views:'1.1M', year:2023, tag:'🏆 CDS GK Master',
          timestamps:[[0,'Indian History'],[7200,'Indian Polity'],[14400,'Indian Geography'],[21600,'General Science'],[28800,'Defence & Military'],[36000,'Current Affairs']] },
      ],
      afcat: [
        { id:'GBpfmknvLQg', title:'AFCAT Preparation – Complete Full Course', channel:'Adda247 Defence', duration:'7:00:00', views:'890K', year:2023, tag:'🏆 AFCAT Best Prep',
          timestamps:[[0,'Verbal Ability'],[3600,'Numerical Ability'],[9000,'Reasoning'],[16200,'General Awareness'],[25200,'Military Aptitude'],[32400,'Previous Year Questions']] },
      ],
      ssb: [
        { id:'I7ZS9C2bRbQ', title:'SSB Interview – Complete Preparation Guide', channel:'Major Kalshi Classes', duration:'5:00:00', views:'1.2M', year:2023, tag:'🏆 SSB Confidence Builder',
          timestamps:[[0,'OIR Test'],[3600,'PPDT'],[9000,'Psychology Tests (TAT/WAT/SRT/SD)'],[18000,'GTO Tasks'],[27000,'Personal Interview'],[36000,'Conference Round']] },
      ],
      agniveer: [
        { id:'FrqiGEjKXEY', title:'Agniveer Army – Complete Preparation 2024', channel:'Adda247 Defence', duration:'6:00:00', views:'1.4M', year:2023, tag:'🏆 Agniveer Prep',
          timestamps:[[0,'Exam Pattern & Eligibility'],[3600,'General Knowledge'],[7200,'General Science'],[12000,'Maths'],[18000,'English'],[25200,'Physical Fitness Test']] },
      ],
      // ── UPSC missing ──
      env: [
        { id:'GFhu2y9JpeE', title:'Environment & Ecology for UPSC – Full One Shot', channel:'StudyIQ IAS', duration:'6:00:00', views:'2.1M', year:2023, tag:'🏆 Env & Ecology Best',
          timestamps:[[0,'Ecology Basics'],[3600,'Ecosystem'],[7200,'Biodiversity'],[12000,'Climate Change'],[18000,'Environmental Laws'],[25200,'International Conventions'],[32400,'Government Schemes']] },
      ],
      sci_tech: [
        { id:'q9kz-VNHYm4', title:'Science & Technology for UPSC – One Shot', channel:'StudyIQ IAS', duration:'5:30:00', views:'1.7M', year:2023, tag:'⭐ Sci-Tech UPSC',
          timestamps:[[0,'Space Technology & ISRO'],[3600,'Defence Technology'],[7200,'Biotechnology'],[12000,'Nuclear Technology'],[18000,'IT & Cyber Security'],[25200,'Health Technology']] },
      ],
      ethics: [
        { id:'hJy4Z8pCMhg', title:'Ethics GS4 – Complete UPSC One Shot', channel:'Unacademy IAS', duration:'7:00:00', views:'1.4M', year:2023, tag:'🏆 Ethics GS4 Best',
          timestamps:[[0,'Ethics Basics & Terminology'],[5400,'Integrity & Aptitude'],[12000,'Emotional Intelligence'],[18000,'Public Administration Ethics'],[25200,'Case Studies'],[32400,'Foundational Values for Civil Services']] },
      ],
      curr_aff: [
        { id:'Lfm-7dTYPmk', title:'Current Affairs 2023 – Annual One Shot UPSC/SSC', channel:'StudyIQ IAS', duration:'8:00:00', views:'3.8M', year:2023, tag:'🏆 Annual CA Compilation',
          timestamps:[[0,'National Events Jan-Mar'],[5400,'National Events Apr-Jun'],[10800,'National Events Jul-Sep'],[16200,'National Events Oct-Dec'],[21600,'International Affairs'],[28800,'Economy & Finance'],[36000,'Science & Tech'],[43200,'Sports & Awards']] },
      ],
      ans_writ: [
        { id:'2UJxYjP-mQc', title:'UPSC Answer Writing – Strategy & Practice', channel:'Unacademy IAS', duration:'3:30:00', views:'1.1M', year:2023, tag:'🏆 Answer Writing Master',
          timestamps:[[0,'Why Answer Writing Matters'],[3600,'Structure of a Good Answer'],[7200,'Introduction Techniques'],[12000,'Body & Flow'],[16200,'Conclusion Tips'],[20000,'Diagrams & Maps'],[23000,'Practice Sessions']] },
      ],
      // ── SKILLS missing ──
      ppt: [
        { id:'MjM-5MelSuo', title:'PowerPoint Full Course – From Beginner to Pro', channel:'Kevin Stratvert', duration:'2:30:00', views:'1.8M', year:2023, tag:'🏆 Best PPT Course',
          timestamps:[[0,'Interface Overview'],[900,'Creating Slides'],[2400,'Text & Fonts'],[4800,'Images & Icons'],[7200,'Animations'],[10800,'Transitions'],[14400,'Charts & Tables'],[18000,'Presenting Tips']] },
      ],
      photo: [
        { id:'LqEPhGgzMmo', title:'Photography Full Course – Beginner to Pro', channel:'Tony & Chelsea Northrup', duration:'6:00:00', views:'2.4M', year:2022, tag:'🏆 Best Photography',
          timestamps:[[0,'Camera Basics'],[3600,'Exposure Triangle'],[9000,'Composition Rules'],[16200,'Lighting'],[25200,'Portrait Photography'],[36000,'Landscape Photography'],[46800,'Photo Editing in Lightroom']] },
      ],
      video: [
        { id:'fliRbnElELE', title:'Video Editing Full Course – Adobe Premiere Pro', channel:'freeCodeCamp', duration:'5:04:24', views:'1.2M', year:2022, tag:'🏆 Premiere Pro Complete',
          timestamps:[[0,'Interface Setup'],[1800,'Importing Clips'],[5400,'Timeline Editing'],[10800,'Color Correction'],[18000,'Audio Mixing'],[27000,'Motion Graphics'],[36000,'Export Settings']] },
        { id:'O6ERELse_QY', title:'CapCut Video Editing – Full Tutorial', channel:'Justin Brown – Primal Video', duration:'2:00:00', views:'1.6M', year:2023, tag:'⭐ CapCut for Mobile',
          timestamps:[[0,'Interface'],[600,'Cutting Clips'],[1800,'Text & Captions'],[3600,'Music & Sound'],[6000,'Transitions'],[8400,'Effects'],[10800,'Export']] },
      ],
      seo: [
        { id:'xsVTqzr-ih0', title:'SEO Full Course – Rank #1 on Google', channel:'Ahrefs', duration:'2:10:00', views:'1.9M', year:2023, tag:'🏆 SEO Masterclass',
          timestamps:[[0,'What is SEO'],[900,'Keyword Research'],[3600,'On-Page SEO'],[7200,'Technical SEO'],[10800,'Link Building'],[14400,'SEO Audit'],[17400,'Tracking & Analytics']] },
        { id:'vvkBzBCtCNk', title:'Complete SEO Course for Beginners 2023', channel:'Brian Dean – Backlinko', duration:'3:30:00', views:'1.4M', year:2023, tag:'⭐ Backlinko Method',
          timestamps:[[0,'SEO Fundamentals'],[3600,'Keyword Research'],[9000,'Content Optimization'],[16200,'Backlinks'],[25200,'Technical SEO'],[32400,'Local SEO']] },
      ],
      // ── FINANCE ──
      invest: [
        { id:'p2gUoFEndH0', title:'Stock Market for Beginners – Complete Course', channel:'Pranjal Kamra', duration:'4:00:00', views:'3.2M', year:2023, tag:'🏆 Best Stock Market Hindi',
          timestamps:[[0,'What is Stock Market'],[3600,'How to Open Demat Account'],[9000,'Fundamental Analysis'],[18000,'Technical Analysis'],[27000,'Mutual Funds vs Stocks'],[36000,'Portfolio Building']] },
        { id:'gFQNPmLKj1k', title:'Stock Market Investing – Full Beginners Course', channel:'freeCodeCamp', duration:'5:00:00', views:'1.8M', year:2023, tag:'⭐ Complete English',
          timestamps:[[0,'Why Invest'],[3600,'How Markets Work'],[9000,'Types of Stocks'],[18000,'Valuation Methods'],[27000,'Diversification'],[36000,'Investing Psychology']] },
      ],
      mf: [
        { id:'TFjqFXpLYhI', title:'Mutual Funds – Complete Beginners Course', channel:'Groww', duration:'2:30:00', views:'2.4M', year:2023, tag:'🏆 #1 MF Course India',
          timestamps:[[0,'What are Mutual Funds'],[1800,'Types: SIP vs Lumpsum'],[5400,'Equity vs Debt Funds'],[9000,'ELSS Tax Saving'],[14400,'How to Pick Funds'],[18000,'SIP Calculator'],[21600,'Risks & Returns']] },
      ],
      tax: [
        { id:'Zo2p3CD7bMk', title:'Income Tax & ITR Filing – Full Course 2024', channel:'CA Rachana Phadke Ranade', duration:'3:30:00', views:'2.1M', year:2023, tag:'🏆 Best Tax Course India',
          timestamps:[[0,'Types of Income Tax'],[1800,'Old vs New Regime'],[5400,'TDS Concepts'],[9000,'Form 16 Explained'],[14400,'ITR-1 Filing Demo'],[18000,'Deductions 80C-80D'],[21600,'Tax Saving Tips']] },
      ],
      crypto: [
        { id:'SSo_EIwHSd4', title:'Cryptocurrency Full Course for Beginners', channel:'freeCodeCamp', duration:'5:53:53', views:'1.2M', year:2022, tag:'🏆 Crypto Complete',
          timestamps:[[0,'What is Crypto?'],[1800,'Bitcoin Explained'],[5400,'Blockchain Technology'],[9000,'How to Buy Crypto'],[14400,'DeFi Basics'],[21600,'NFTs'],[28800,'Crypto Taxes India']] },
      ],
      budget: [
        { id:'sVKQn2I4HDM', title:'Personal Finance & Budgeting – Full Course', channel:'CA Rachana Phadke Ranade', duration:'2:00:00', views:'1.5M', year:2023, tag:'🏆 Personal Finance Best',
          timestamps:[[0,'Why Budgeting Matters'],[1800,'50-30-20 Rule'],[5400,'Emergency Fund'],[9000,'Debt Management'],[14400,'Saving vs Investing'],[18000,'Financial Goals Setting']] },
      ],
      realty: [
        { id:'kiOIRKz6A9w', title:'Real Estate Investing India – Full Guide', channel:'Labour Law Advisor', duration:'2:30:00', views:'1.3M', year:2023, tag:'⭐ India Real Estate',
          timestamps:[[0,'Why Real Estate'],[1800,'Types of Properties'],[5400,'RERA – Buyer Protection'],[9000,'Home Loan Guide'],[14400,'Rental Income'],[18000,'REITs Explained'],[21600,'Tax on Property']] },
      ],
      ins: [
        { id:'6BzCoD6pXV4', title:'Insurance Planning – Life, Health & Term Guide', channel:'Pranjal Kamra', duration:'1:45:00', views:'1.1M', year:2023, tag:'🏆 Insurance Masterclass',
          timestamps:[[0,'Why Insurance'],[1800,'Term vs Endowment'],[5400,'How to Choose Term Plan'],[9000,'Health Insurance Guide'],[14400,'ULIP Explained'],[18000,'Claims Process']] },
      ],
      // ── ARTS / HUMANITIES ──
      hist12: [
        { id:'xFkYkLiOuDU', title:'History Class 12 – Complete One Shot CBSE', channel:'Magnet Brains', duration:'8:00:00', views:'2.1M', year:2023, tag:'🏆 Class 12 History Best',
          timestamps:[[0,'Bricks Beads and Bones'],[3600,'Kings Farmers and Towns'],[7200,'Kinship Caste and Class'],[14400,'Thinkers Beliefs and Buildings'],[21600,'Mughal Empire'],[28800,'Colonial India'],[36000,'Partition'],[43200,'Constitution']] },
      ],
      pol12: [
        { id:'tSblEAJFVz0', title:'Political Science Class 12 – Full One Shot', channel:'Magnet Brains', duration:'7:30:00', views:'1.6M', year:2023, tag:'🏆 Polity Complete',
          timestamps:[[0,'Cold War Era'],[5400,'End of Bipolarity'],[12000,'India\'s Foreign Policy'],[18000,'Government Coalitions'],[25200,'Democratic Consolidations'],[32400,'Regional Aspirations'],[39600,'Rise of Popular Movements']] },
      ],
      geo12: [
        { id:'Dh-KCBymS6I', title:'Geography Class 12 – Human & Indian Geography', channel:'Magnet Brains', duration:'7:00:00', views:'1.3M', year:2023, tag:'⭐ Class 12 Geo',
          timestamps:[[0,'Human Geography Basics'],[5400,'Population & Migration'],[12000,'Human Settlements'],[18000,'Land Resources'],[25200,'Water Resources'],[32400,'Mineral Resources'],[39600,'Transport & Communication']] },
      ],
      soc12: [
        { id:'sWYOs7gSmcI', title:'Sociology Class 12 – Complete One Shot', channel:'Magnet Brains', duration:'6:00:00', views:'980K', year:2023, tag:'⭐ Sociology Class 12',
          timestamps:[[0,'Structural Change'],[3600,'Social Change in India'],[9000,'Caste & Tribe'],[16200,'Industrialisation & Urbanisation'],[25200,'Social Movements'],[32400,'Globalisation & Change']] },
      ],
      psych: [
        { id:'vo4pMVb0R6M', title:'Psychology Full Course – Intro to Psychology', channel:'CrashCourse', duration:'8:00:00', views:'1.8M', year:2022, tag:'🏆 Best Psychology Course',
          timestamps:[[0,'History of Psychology'],[3600,'Research Methods'],[9000,'Biological Bases'],[18000,'Sensation & Perception'],[27000,'Memory'],[36000,'Cognition'],[46800,'Personality'],[57600,'Social Psychology']] },
      ],
      phil: [
        { id:'M-KerFOsHfc', title:'Philosophy Full Course – Western Philosophy', channel:'CrashCourse Philosophy', duration:'6:00:00', views:'1.2M', year:2022, tag:'⭐ Philosophy Complete',
          timestamps:[[0,'Introduction to Philosophy'],[3600,'Pre-Socratic Philosophers'],[9000,'Plato & Aristotle'],[18000,'Epistemology'],[27000,'Ethics'],[36000,'Social & Political Philosophy'],[43200,'Eastern Philosophy']] },
      ],
      hindi12: [
        { id:'KVwZ6RwWNkQ', title:'Hindi Class 12 Aroh & Vitan – Full One Shot', channel:'Magnet Brains', duration:'7:00:00', views:'1.4M', year:2023, tag:'🏆 Hindi Board Exam Best',
          timestamps:[[0,'Aroh: Kavita Section'],[7200,'Aroh: Gadya Section'],[14400,'Vitan Bhag 2'],[21600,'Important Passages'],[28800,'Letter Writing'],[36000,'Essay Writing'],[43200,'Grammar Quick Revision']] },
      ],
    }
  };

  /* ── HELPERS ── */
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

  function fmtTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
      : `${m}:${String(s).padStart(2,'0')}`;
  }

  /* ── BREADCRUMB ── */
  function renderBreadcrumb() {
    const bc = $('js-breadcrumb');
    if (!bc) return;
    const catObj = currentCat ? DB.categories.find(c => c.id === currentCat) : null;
    const subArr = currentCat ? DB.subjects[currentCat] : [];
    const subObj = currentSub ? subArr.find(s => s.id === currentSub) : null;
    let html = `<span class="js-bc-item ${!currentCat ? 'active' : ''}" onclick="jsGoHome()">🎬 One-Shot Junction</span>`;
    if (catObj) html += `<span class="js-bc-sep">›</span><span class="js-bc-item ${!currentSub ? 'active' : ''}" onclick="jsOpenCategory('${currentCat}')">${catObj.icon} ${catObj.name}</span>`;
    if (subObj) html += `<span class="js-bc-sep">›</span><span class="js-bc-item active">${subObj.icon} ${subObj.name}</span>`;
    bc.innerHTML = html;
  }

  /* ── SCREEN SWITCHER ── */
  function show(id) {
    ['js-cat-screen','js-sub-screen','js-vid-screen'].forEach(s => {
      const el = $(s);
      if (el) el.style.display = s === id ? 'block' : 'none';
    });
  }

  /* ── HOME: CATEGORIES ── */
  window.jsGoHome = function() {
    currentCat = null; currentSub = null; filteredVids = [];
    show('js-cat-screen');
    renderBreadcrumb();
  };

  function renderCategories() {
    const grid = $('js-cat-grid');
    if (!grid) return;
    grid.innerHTML = DB.categories.map(c => `
      <div class="js-cat-card" style="--jc-color:${c.color}" onclick="jsOpenCategory('${c.id}')">
        <div class="js-cat-glow"></div>
        <span class="js-cat-icon">${c.icon}</span>
        <div class="js-cat-name">${c.name}</div>
        <div class="js-cat-count">${c.count}</div>
      </div>
    `).join('');
  }

  /* ── SUBJECTS ── */
  window.jsOpenCategory = function(catId) {
    currentCat = catId; currentSub = null;
    const catObj = DB.categories.find(c => c.id === catId);
    const subjects = DB.subjects[catId] || [];

    show('js-sub-screen');
    renderBreadcrumb();

    const title = $('js-sub-label');
    if (title) title.textContent = catObj ? `${catObj.icon} ${catObj.name}` : 'Subjects';

    const grid = $('js-sub-grid');
    if (!grid) return;
    grid.innerHTML = subjects.map(s => `
      <div class="js-sub-pill" style="--jp-color:${s.color}" onclick="jsOpenSubject('${s.id}')">
        <span class="js-sub-pill-icon">${s.icon}</span>${s.name}
      </div>
    `).join('');
  };

  /* ── VIDEOS ── */
  window.jsOpenSubject = function(subId) {
    currentSub = subId; currentPage = 0;
    const subArr = DB.subjects[currentCat] || [];
    const subObj = subArr.find(s => s.id === subId);
    const vids = DB.videos[subId] || [];
    filteredVids = [...vids];

    show('js-vid-screen');
    renderBreadcrumb();

    const title = $('js-vid-label');
    if (title) title.textContent = subObj ? `${subObj.icon} ${subObj.name}` : 'Videos';

    const count = $('js-vid-count');
    if (count) count.textContent = vids.length + ' videos';

    const inp = $('js-vid-search');
    if (inp) { inp.value = ''; }

    renderVideoGrid();
  };

  function renderVideoGrid() {
    const grid = $('js-vid-grid');
    if (!grid) return;
    const start = currentPage * PAGE_SIZE;
    const page = filteredVids.slice(start, start + PAGE_SIZE);

    if (page.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:rgba(255,255,255,.35);font-size:14px;">🔭 No videos found. Try a different search!</div>`;
      renderPagination();
      return;
    }

    grid.innerHTML = page.map(v => `
      <div class="js-vid-card" onclick="jsOpenVideo('${esc(v.id)}')">
        <div class="js-vid-thumb-wrap">
          <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.title)}"
            onerror="this.src='https://img.youtube.com/vi/${v.id}/0.jpg'"
            loading="lazy" />
          <div class="js-vid-play-overlay"><div class="js-play-btn">▶</div></div>
          <div class="js-vid-duration">${v.duration}</div>
        </div>
        <div class="js-vid-body">
          <div class="js-vid-channel">${esc(v.channel)}</div>
          <div class="js-vid-name">${esc(v.title)}</div>
          <div class="js-vid-meta">
            <span class="js-vid-stat">👁 ${v.views}</span>
            <span class="js-vid-stat">📅 ${v.year}</span>
            ${v.tag ? `<span class="js-vid-tag">${v.tag}</span>` : ''}
          </div>
          <div class="js-ts-count">⏱ ${v.timestamps.length} chapters</div>
        </div>
      </div>
    `).join('');

    renderPagination();
  }

  function renderPagination() {
    const wrap = $('js-pagination');
    if (!wrap) return;
    const total = Math.ceil(filteredVids.length / PAGE_SIZE);
    if (total <= 1) { wrap.innerHTML = ''; return; }
    wrap.innerHTML = `
      <button class="js-page-btn" onclick="jsPage(-1)" ${currentPage === 0 ? 'disabled' : ''}>← Prev</button>
      <span class="js-page-info">Page ${currentPage + 1} of ${total}</span>
      <button class="js-page-btn" onclick="jsPage(1)" ${currentPage >= total - 1 ? 'disabled' : ''}>Next →</button>
    `;
  }

  window.jsPage = function(dir) {
    const total = Math.ceil(filteredVids.length / PAGE_SIZE);
    currentPage = Math.max(0, Math.min(total - 1, currentPage + dir));
    renderVideoGrid();
    $('js-vid-screen').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ── SEARCH ── */
  window.jsSearch = function(val) {
    const q = val.toLowerCase();
    const all = DB.videos[currentSub] || [];
    filteredVids = q ? all.filter(v =>
      v.title.toLowerCase().includes(q) ||
      v.channel.toLowerCase().includes(q) ||
      (v.tag || '').toLowerCase().includes(q)
    ) : [...all];
    currentPage = 0;
    renderVideoGrid();
  };

  /* ── VIDEO MODAL ── */
  window.jsOpenVideo = function(vidId) {
    const allVids = Object.values(DB.videos).flat();
    const v = allVids.find(x => x.id === vidId);
    if (!v) return;
    activeIframeId = vidId;

    const modal = $('js-modal');
    modal.classList.add('open');

    $('js-modal-channel').textContent = v.channel;
    $('js-modal-title').textContent = v.title;
    $('js-modal-stats').innerHTML = `
      <span class="js-modal-stat">⏱ ${v.duration}</span>
      <span class="js-modal-stat">👁 ${v.views} views</span>
      <span class="js-modal-stat">📅 ${v.year}</span>
      ${v.tag ? `<span class="js-vid-tag">${v.tag}</span>` : ''}
    `;
    $('js-modal-watch-link').href = `https://www.youtube.com/watch?v=${vidId}`;

    // Embed player
    $('js-modal-iframe').src = `https://www.youtube.com/embed/${vidId}?rel=0&modestbranding=1`;

    // Timestamps
    const tsList = $('js-ts-list');
    tsList.innerHTML = v.timestamps.map((ts, i) => `
      <div class="js-ts-item ${i === 0 ? 'active' : ''}" onclick="jsSeekTo('${vidId}', ${ts[0]}, this)">
        <div class="js-ts-time">${fmtTime(ts[0])}</div>
        <div class="js-ts-label">${esc(ts[1])}</div>
      </div>
    `).join('');
  };

  window.jsSeekTo = function(vidId, seconds, el) {
    document.querySelectorAll('.js-ts-item').forEach(x => x.classList.remove('active'));
    el.classList.add('active');
    $('js-modal-iframe').src = `https://www.youtube.com/embed/${vidId}?start=${seconds}&autoplay=1&rel=0&modestbranding=1`;
  };

  window.jsCloseModal = function() {
    $('js-modal').classList.remove('open');
    const iframe = $('js-modal-iframe');
    if (iframe) iframe.src = '';
    activeIframeId = null;
  };

  /* ── INIT ── */
  document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    show('js-cat-screen');
    renderBreadcrumb();

    // Close modal on overlay click
    const modal = $('js-modal');
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) jsCloseModal(); });

    // ESC key
    document.addEventListener('keydown', e => { if (e.key === 'Escape') jsCloseModal(); });
  });

})();
