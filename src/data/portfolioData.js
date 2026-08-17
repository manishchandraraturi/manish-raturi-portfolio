export const portfolioData = {
  personal: {
    fullName: "Manish Chandra Raturi",
    primaryDesignation: "AI & ML Engineering Student",
    secondaryPositioning: "Machine Learning | Software Engineering | Android | IoT",
    location: "Bengaluru, India",
    email: "manish.aiml24@cmrit.ac.in",
    github: "https://github.com/manishchandraraturi",
    linkedin: "https://www.linkedin.com/in/manish-raturi-9bb028388/",
    logoInitials: "MR",
    profilePhoto: "/assets/profile.png",
    heroIntro: "AI & ML Engineering student at CMR Institute of Technology, Bengaluru, focused on building practical intelligent systems across machine learning, Android, IoT, and software engineering. I enjoy turning real-world problems into working prototypes through data, automation, embedded systems, and modern application development. My work spans accident detection, IoT security, railway fault detection, and sentiment analysis, alongside hands-on hackathon and industry-simulation experience. I am continuously building, experimenting, and expanding my technical capabilities."
  },
  
  about: {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    institution: "CMR Institute of Technology, Bengaluru",
    cgpa: "8.91 / 10",
    expectedGraduation: "May 2028",
    bio: [
      "I am an Artificial Intelligence & Machine Learning engineering student at CMR Institute of Technology, Bengaluru. Passionate about computer science fundamentals and practical system design, I focus on applying machine learning algorithms, mobile app development, and embedded hardware to address real-world challenges.",
      "My technical journey combines academic rigor with hands-on prototyping. I have built functional applications ranging from sensor-driven Android emergency detection systems to machine learning anomaly detectors and embedded IoT safety modules, alongside participating in national-level hackathons.",
      "I am dedicated to continuous learning, building robust software, and exploring how intelligent algorithms can seamlessly interface with physical devices and modern digital platforms."
    ],
    focusAreas: [
      { title: "AI & Machine Learning", icon: "Brain", desc: "Supervised models, anomaly detection, NLP & sentiment prediction" },
      { title: "Android Development", icon: "Smartphone", desc: "Kotlin, Jetpack Compose, sensor fusion & mobile interfaces" },
      { title: "IoT & Embedded Systems", icon: "Cpu", desc: "Arduino, sensor networks, real-time hardware telemetry" },
      { title: "Software Engineering", icon: "Code", desc: "Clean architecture, data structures, algorithms & database design" },
      { title: "Data & Analytics", icon: "BarChart3", desc: "Exploratory data analysis, feature engineering & insight extraction" }
    ],
    currentFocus: "Building practical AI/ML and software systems while strengthening my engineering skills through projects, hackathons, and hands-on learning.",
    futureDirection: "Continue developing intelligent, reliable and useful technology that connects AI with real-world applications.",
    defenceAspirant: "Driven by a strong aspiration to serve in the Indian Armed Forces and carry forward a deep respect for the defence community. If given the opportunity, I would dedicate myself to serving the nation directly; otherwise, I aim to contribute through the technology and intelligent systems I build."
  },

  education: {
    degree: "B.E. — Artificial Intelligence & Machine Learning",
    institution: "CMR Institute of Technology, Bengaluru",
    status: "Currently Pursuing",
    expectedGraduation: "May 2028",
    cgpa: "8.91 / 10",
    highlights: [
      "Focusing on Machine Learning Core, Data Structures & Algorithms, and Database Management Systems",
      "Participating in institutional hackathons, technical challenges, and industry simulations",
      "Applying theoretical concepts through hands-on project engineering and hardware-software integration"
    ]
  },

  experience: {
    internships: [
      {
        company: "Zynfos Solutions",
        role: "Advanced Node.js & Express Intern",
        type: "Internship",
        mode: "Remote",
        period: "13 August 2026 – 12 September 2026",
        status: "Selected / Offered",
        description: "Selected for an advanced backend engineering internship focused on Node.js runtime environments, Express server development, and asynchronous API architecture.",
        buttonText: "View Offer Letter",
        documentUrl: "/assets/experience/internships/zynfos-offer-letter.pdf"
      },
      {
        company: "InAmigos Foundation",
        role: "AI & Machine Learning Intern",
        type: "Internship",
        platform: "Internshala",
        period: "17 August 2026",
        status: "Selected",
        description: "Selected through Internshala for an AI & Machine Learning internship exploring applied model logic, machine learning pipelines, and predictive algorithms.",
        buttonText: "View Certificate of Selection",
        documentUrl: "/assets/experience/internships/inamigos-certificate-of-selection.pdf"
      }
    ],
    virtualExperience: [
      {
        company: "Deloitte",
        title: "Data Analytics Job Simulation",
        type: "Virtual Experience",
        issuer: "Forage",
        completed: "February 22, 2026",
        status: "Completed",
        description: "Completed a virtual data analytics job simulation focused on data analysis and forensic technology.",
        skills: ["Data Analysis", "Forensic Technology"],
        buttonText: "Show credential",
        documentUrl: "/assets/experience/virtualexperience/deloitte.pdf",
        disabled: false
      },
      {
        company: "Tata",
        title: "GenAI Powered Data Analytics Job Simulation",
        type: "Virtual Experience",
        issuer: "Forage",
        completed: "August 14, 2026",
        status: "Completed",
        description: "Completed a virtual job simulation focused on GenAI-powered data analytics, risk profiling, AI prediction, data storytelling, and AI-driven collections strategy.",
        skills: [
          "Exploratory Data Analysis",
          "Risk Profiling",
          "Predicting Delinquency with AI",
          "Data Storytelling",
          "AI-driven Collections Strategy"
        ],
        buttonText: "Show credential",
        documentUrl: "/assets/experience/virtualexperience/tata.pdf",
        disabled: false
      },
      {
        company: "Walmart Global Tech",
        title: "Advanced Software Engineering Job Simulation",
        type: "Virtual Experience",
        issuer: "Forage",
        completed: "August 11, 2026",
        status: "Completed",
        description: "Completed a virtual software engineering simulation focused on advanced data structures, software architecture, database design, and data munging.",
        skills: [
          "Advanced Data Structures",
          "Software Architecture",
          "Relational Database Design",
          "Data Munging"
        ],
        buttonText: "Show credential",
        documentUrl: "/assets/experience/virtualexperience/walmart.pdf",
        disabled: false
      },
      {
        company: "Mastercard",
        title: "Cybersecurity Job Simulation",
        type: "Virtual Experience",
        status: "Upcoming / In Progress",
        description: "Engaging in a virtual cybersecurity job simulation examining security threat landscapes, authentication protocols, and enterprise data protection.",
        skills: ["Cybersecurity Fundamentals", "Threat Analysis", "Security Architecture"],
        buttonText: "Show credential",
        documentUrl: null,
        disabled: true
      }
    ]
  },

  projects: [
    {
      id: "vahakvigil",
      number: "01",
      title: "VahakVigil",
      type: "Android Application / AI-powered Accident Detection & Emergency Response",
      featured: true,
      summary: "An Android application designed to detect motorcycle accidents using real-time sensor processing and location services to support rapid emergency response.",
      description: "VahakVigil leverages mobile device telemetry—including accelerometer, gyroscope, GPS, magnetometer, barometer, and proximity sensors—to monitor rider dynamics. Built with modern Android architecture (Kotlin & Jetpack Compose) and powered by Firebase backends for secure user authentication, Firestore real-time data storage, and Google Maps SDK integration for precise emergency spatial mapping.",
      highlights: [
        "Real-time sensor data acquisition and anomaly evaluation",
        "Multi-sensor fusion combining accelerometer, gyroscope, and GPS positioning",
        "Automated emergency trigger workflow with location transmission",
        "Modern reactive UI built with Jetpack Compose and Google Maps SDK integration"
      ],
      technologies: [
        "Kotlin", "Android Studio", "Jetpack Compose", "Firebase", "Firebase Authentication", 
        "Firebase Firestore", "Google Maps SDK", "Accelerometer", "Gyroscope", "GPS"
      ],
      metrics: null
    },
    {
      id: "iot-security",
      number: "02",
      title: "Autonomous Self-Healing IoT Security System",
      type: "IoT Security / Machine Learning",
      featured: false,
      summary: "An automated security framework utilizing Isolation Forest anomaly detection to monitor IoT device telemetry and enforce containment policies.",
      description: "Designed an intelligent cybersecurity system for Internet of Things networks that analyzes live device telemetry streams to detect rogue or compromised nodes. Employs machine learning model logic combined with dynamic trust scoring to automatically isolate anomalous nodes within defined verification windows.",
      highlights: [
        "Isolation Forest algorithm for unsupervised anomaly detection in telemetry",
        "Dynamic trust scoring engine that continuously evaluates device behavior",
        "Automated containment protocols executing policy-driven security responses",
        "Multi-feature telemetry ingestion for network anomaly monitoring"
      ],
      technologies: [
        "Python", "Machine Learning", "Isolation Forest", "Feature Engineering", "IoT Telemetry", "Anomaly Detection"
      ],
      metrics: [
        { label: "Detection Accuracy", value: "94%" },
        { label: "Simulated Devices", value: "50" },
        { label: "Telemetry Features", value: "12" },
        { label: "Verification Window", value: "75s" }
      ]
    },
    {
      id: "railrakshak",
      number: "03",
      title: "RailRakshak",
      type: "Embedded / IoT Railway Safety System",
      featured: false,
      summary: "An embedded hardware prototype built to detect railway track cracks, alignment faults, and track obstacles for enhanced rail safety.",
      description: "RailRakshak is an IoT-enabled safety prototype designed to inspect railway tracks autonomously. Operating on an Arduino microcontroller architecture, it integrates infrared (IR) sensors and ultrasonic range detection to identify physical track discontinuities and unexpected obstructions, displaying status updates on an onboard LCD interface.",
      highlights: [
        "Autonomous track fault and discontinuity scanning using IR sensor arrays",
        "Obstacle distance detection implemented via ultrasonic sensing modules",
        "Real-time status display and local audio-visual feedback using LCD technology",
        "Microcontroller hardware programming using Embedded C / C++"
      ],
      technologies: [
        "Arduino", "Embedded C", "IR Sensors", "Ultrasonic Sensors", "LCD Display", "IoT Hardware"
      ],
      metrics: null
    },
    {
      id: "stock-sentiment",
      number: "04",
      title: "AI Stock Sentiment Predictor",
      type: "Machine Learning / NLP",
      featured: false,
      summary: "A machine learning and natural language processing pipeline designed to classify textual financial news and predict market sentiment dynamics.",
      description: "Engineered a Natural Language Processing system that processes financial news articles, social posts, and market commentary to evaluate sentiment trajectory. The pipeline performs tokenization, text cleaning, feature extraction, and model classification to transform raw textual data into structured predictive indicators.",
      highlights: [
        "NLP text preprocessing pipeline including tokenization, stop-word removal, and vectorization",
        "Supervised machine learning classifiers trained on financial sentiment corpora",
        "Structured output generation mapping text inputs to bullish/bearish market sentiment",
        "Data manipulation and statistical analysis using Pandas and NumPy"
      ],
      technologies: [
        "Python", "NLP", "Machine Learning", "Scikit-learn", "Pandas", "NumPy"
      ],
      metrics: null
    }
  ],

  skills: [
    {
      category: "Programming Languages",
      icon: "Code2",
      items: ["Python", "Java", "C", "SQL", "Kotlin"]
    },
    {
      category: "AI / Machine Learning / Data",
      icon: "Brain",
      items: ["Machine Learning", "NLP", "Scikit-learn", "NumPy", "Pandas", "Feature Engineering", "Isolation Forest", "Data Analysis"]
    },
    {
      category: "Android / Mobile / Cloud",
      icon: "Smartphone",
      items: ["Android Studio", "Jetpack Compose", "Firebase", "Firebase Authentication", "Firebase Firestore", "Google Maps SDK"]
    },
    {
      category: "Web & Database",
      icon: "Globe",
      items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MySQL", "MongoDB"]
    },
    {
      category: "Embedded & IoT",
      icon: "Cpu",
      items: ["Arduino", "Embedded C", "IoT", "Sensor-based systems"]
    },
    {
      category: "Developer Tools",
      icon: "Wrench",
      items: ["Git", "GitHub", "VS Code", "Figma", "Notion"]
    }
  ],

  certifications: [
    {
      title: "Oracle Agentic AI",
      provider: "Oracle",
      category: "AI & ML",
      type: "image",
      file: "/assets/certificates/Oracle Agentic AI.png"
    },
    {
      title: "Machine Learning & Image Processing",
      provider: "NASSCOM",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/ML & Image processing Nasscom.pdf"
    },
    {
      title: "Career Essentials in Generative AI",
      provider: "Microsoft & LinkedIn",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/Career Essentials in Generative AI by Microsoft and LinkedIn.pdf"
    },
    {
      title: "Building Generative AI Apps to Talk to Your Data",
      provider: "GeeksforGeeks",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/Generative apps GFG.pdf"
    },
    {
      title: "Deloitte Data Analytics Job Simulation",
      provider: "Deloitte / Forage",
      category: "Data & Analytics",
      type: "pdf",
      file: "/assets/certificates/Deloitte Data Analytics.pdf"
    },
    {
      title: "Advanced Software Engineering Job Simulation",
      provider: "Walmart / Forage",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/Advanced software engg simulation WALMART.pdf"
    },
    {
      title: "Data Structures & Algorithms in Python",
      provider: "Udemy",
      category: "Software & Cloud",
      type: "image",
      file: "/assets/certificates/DSA Python Udemy.jpg"
    },
    {
      title: "IBM Python for Data Science",
      provider: "IBM",
      category: "Data & Analytics",
      type: "image",
      file: "/assets/certificates/IBM Python for DS.png"
    },
    {
      title: "IBM Relational Database",
      provider: "IBM",
      category: "Data & Analytics",
      type: "image",
      file: "/assets/certificates/IBM Relational DB.png"
    },
    {
      title: "Google Cloud AI Principles",
      provider: "Google Cloud",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/Google Cloud AI principle with cloud.pdf"
    },
    {
      title: "Introduction to Large Language Models",
      provider: "Google Cloud / Simplilearn",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/intro to LLM google cloud simpli learn.pdf"
    },
    {
      title: "AI and GPT for Cyber Security",
      provider: "Udemy",
      category: "Cyber & IoT",
      type: "image",
      file: "/assets/certificates/AI and GPT for cyber security Udemy .jpg"
    },
    {
      title: "Artificial Intelligence Primer Certification",
      provider: "TCS iON",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/Artificial Intelligence Primer Certification.pdf"
    },
    {
      title: "TCS iON Career Edge — Young Professional",
      provider: "TCS iON",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/Tcs ion Young Professionals.pdf"
    },
    {
      title: "Python Essentials",
      provider: "Cisco Networking Academy",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/Python Essential 1 Cisco  .pdf"
    },
    {
      title: "Web Development Course",
      provider: "Online Learning",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/Web Development course.pdf"
    },
    {
      title: "YUVA AI For All",
      provider: "TCS iON / IndiaAI",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/YUVA AI For All TCS Ion.pdf"
    },
    {
      title: "Business Analytics (COE)",
      provider: "Centre of Excellence",
      category: "Data & Analytics",
      type: "pdf",
      file: "/assets/certificates/Buiness Analytics (COE).pdf"
    },
    {
      title: "CS107 C++ Programming",
      provider: "Saylor Academy",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/CS107 C++ programming Saylor university.pdf"
    },
    {
      title: "Cisco Cybersecurity",
      provider: "Cisco Networking Academy",
      category: "Cyber & IoT",
      type: "pdf",
      file: "/assets/certificates/Cisco Cyber Security .pdf"
    },
    {
      title: "Claude Code 101",
      provider: "Anthropic / Learning",
      category: "AI & ML",
      type: "pdf",
      file: "/assets/certificates/Claude Code 101 .pdf"
    },
    {
      title: "Digital Marketing",
      provider: "HubSpot Academy",
      category: "Software & Cloud",
      type: "image",
      file: "/assets/certificates/Digital Marketing HubSpot.png"
    },
    {
      title: "Effective Leadership",
      provider: "HP LIFE",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/Effective Leadership HP.pdf"
    },
    {
      title: "Google Analytics Certification",
      provider: "Google",
      category: "Data & Analytics",
      type: "image",
      file: "/assets/certificates/Google Analytics certification.png"
    },
    {
      title: "Big Data Fundamentals",
      provider: "HCL",
      category: "Data & Analytics",
      type: "image",
      file: "/assets/certificates/HCL Big Data.png"
    },
    {
      title: "LinkedIn Content and Creative",
      provider: "LinkedIn Learning",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/LinkedIn content and creative .pdf"
    },
    {
      title: "AWS DevOps",
      provider: "Simplilearn",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/Simpli learn AWS devops.pdf"
    },
    {
      title: "TCS iON IT Primer",
      provider: "TCS iON",
      category: "Software & Cloud",
      type: "pdf",
      file: "/assets/certificates/TCS iON IT Primer.pdf"
    }
  ],

  achievements: [
    {
      title: "FORGE-X: Deeptech Product Challenge 2026",
      organization: "CMR Institute of Technology, Bengaluru",
      status: "Accepted & Highly Appreciated by Jury",
      description: "Accepted for participation in the 24-hour national-level hackathon at CMRIT. Submitted project proposal was highly appreciated by the panel of jury members for originality, technical depth, and potential impact.",
      evidenceImage: "/assets/achievements/forge_x_selection.png",
      badge: "National Hackathon Selection"
    },
    {
      title: "Social Hackathon 2026",
      organization: "CMR Institute of Technology, Bengaluru",
      status: "Shortlisted for Round 2",
      description: "Successfully shortlisted for Round 2 of the Social Hackathon 2026 hosted at CMR Institute of Technology.",
      evidenceImage: "/assets/achievements/social_hackathon_round2.png",
      badge: "Hackathon Shortlist"
    },
    {
      title: "Eclipse National Hackathon",
      organization: "National Competition",
      status: "Advanced Past Initial Stage",
      description: "Advanced past the initial evaluation stage of the national-level hackathon competition.",
      evidenceImage: null,
      badge: "National Hackathon Advancement"
    },
    {
      title: "Smart India Hackathon 2025 (Internal)",
      organization: "CMR Institute of Technology / SIH 2025",
      status: "Developed & Presented RailRakshak",
      description: "Developed and presented RailRakshak (IoT Railway Track Safety & Fault Detection System) during the institutional Smart India Hackathon internal evaluation stage.",
      evidenceImage: "/assets/achievements/Internal SIH 25 participation.pdf",
      badge: "Internal Hackathon Presenter"
    }
  ],

  stats: [
    { value: "4", label: "Featured Engineering Projects" },
    { value: "8.91", label: "Academic CGPA (out of 10)" },
    { value: "15+", label: "Learning & Certification Credentials" },
    { value: "Multiple", label: "National Hackathon Experiences" }
  ]
};
