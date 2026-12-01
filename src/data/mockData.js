// SVREC Student Achievement Portal - Professional Dummy Data
// Realistic Indian engineering college data for showcase purposes

export const students = [
  {
    id: 1,
    name: "Arjun Reddy",
    studentId: "20CS101",
    department: "Computer Science & Engineering",
    year: "Final Year",
    batch: "2020-2024",
    image: "https://ui-avatars.com/api/?name=Arjun+Reddy&background=1e3a8a&color=fff&size=200&bold=true",
    email: "arjun.reddy@svrec.edu.in",
    phone: "+91 9876543210",
    cgpa: "9.2",
    about: "Passionate full-stack developer focused on cloud-native applications and ML. National hackathon winner with Google internship experience. Committed to building tech that creates real-world impact.",
    skills: ["Python", "JavaScript", "React", "Node.js", "AWS", "Docker", "Kubernetes", "TensorFlow", "PostgreSQL", "GraphQL", "Git", "Linux"]
  },
  {
    id: 2,
    name: "Priya Sharma",
    studentId: "20CS102",
    department: "Computer Science & Engineering",
    year: "Final Year",
    batch: "2020-2024",
    image: "https://ui-avatars.com/api/?name=Priya+Sharma&background=3b82f6&color=fff&size=200&bold=true",
    email: "priya.sharma@svrec.edu.in",
    phone: "+91 9876543211",
    cgpa: "9.4",
    about: "Research-oriented developer with expertise in ML and data engineering. IEEE best paper awardee and Google Cloud certified professional. Passionate about AI applications in healthcare.",
    skills: ["Python", "TensorFlow", "PyTorch", "Google Cloud", "BigQuery", "Spark", "R", "SQL", "Tableau", "Scikit-learn", "Pandas", "Jupyter"]
  },
  {
    id: 3,
    name: "Rahul Kumar Varma",
    studentId: "20EC101",
    department: "Electronics & Communication Engg",
    year: "Final Year",
    batch: "2020-2024",
    image: "https://ui-avatars.com/api/?name=Rahul+Varma&background=f59e0b&color=fff&size=200&bold=true",
    email: "rahul.varma@svrec.edu.in",
    phone: "+91 9876543212",
    cgpa: "9.1",
    about: "Competitive programmer and IoT innovator. AICTE gold medallist and Codeforces Candidate Master. Combines hardware and software expertise for smart system solutions.",
    skills: ["C++", "Java", "Arduino", "Raspberry Pi", "IoT", "Embedded Systems", "Spring Boot", "MySQL", "MQTT", "REST APIs", "Git", "Linux"]
  },
  {
    id: 4,
    name: "Sneha Reddy",
    studentId: "21CS103",
    department: "Computer Science & Engineering",
    year: "Pre-Final Year",
    batch: "2021-2025",
    image: "https://ui-avatars.com/api/?name=Sneha+Reddy&background=1e3a8a&color=fff&size=200&bold=true",
    email: "sneha.reddy@svrec.edu.in",
    phone: "+91 9876543213",
    cgpa: "9.3",
    about: "Blockchain and AI enthusiast with a flair for hackathons. Azure AI certified and HackerRank Gold badge holder. Believes technology can transform supply chains and smart cities.",
    skills: ["Solidity", "Ethereum", "Python", "Azure", "Smart Contracts", "React", "JavaScript", "Web3.js", "Node.js", "MongoDB", "Docker", "Figma"]
  },
  {
    id: 5,
    name: "Vikram Sai",
    studentId: "20ME101",
    department: "Mechanical Engineering",
    year: "Final Year",
    batch: "2020-2024",
    image: "https://ui-avatars.com/api/?name=Vikram+Sai&background=3b82f6&color=fff&size=200&bold=true",
    email: "vikram.sai@svrec.edu.in",
    phone: "+91 9876543214",
    cgpa: "8.9",
    about: "Mechanical engineer turned innovator with interests in sustainable energy and automation. TECHNEX award winner at IIT BHU. Bridges the gap between mechanical design and IoT.",
    skills: ["MATLAB", "SolidWorks", "AutoCAD", "Arduino", "IoT", "Python", "C++", "3D Printing", "Ansys", "PLC Programming", "Raspberry Pi", "CATIA"]
  },
  {
    id: 6,
    name: "Ananya Rao",
    studentId: "21CS104",
    department: "Computer Science & Engineering",
    year: "Pre-Final Year",
    batch: "2021-2025",
    image: "https://ui-avatars.com/api/?name=Ananya+Rao&background=f59e0b&color=fff&size=200&bold=true",
    email: "ananya.rao@svrec.edu.in",
    phone: "+91 9876543215",
    cgpa: "9.5",
    about: "Top-rated competitive programmer and AI developer. Microsoft Imagine Cup finalist with expertise in building intelligent applications. Highest CGPA holder with a passion for ML research.",
    skills: ["Python", "TensorFlow", "React", "Node.js", "AWS", "C++", "Java", "Flutter", "Firebase", "Kubernetes", "FastAPI", "Docker"]
  },
  {
    id: 7,
    name: "Karthik Varma",
    studentId: "20IT101",
    department: "Information Technology",
    year: "Final Year",
    batch: "2020-2024",
    image: "https://ui-avatars.com/api/?name=Karthik+Varma&background=1e3a8a&color=fff&size=200&bold=true",
    email: "karthik.varma@svrec.edu.in",
    phone: "+91 9876543216",
    cgpa: "9.0",
    about: "Database specialist and full-stack developer with expertise in distributed systems. TechGig Code Gladiators national winner. Loves building scalable backend architectures.",
    skills: ["Java", "MongoDB", "PostgreSQL", "Spring Boot", "Redis", "Kafka", "Microservices", "Docker", "Kubernetes", "React", "TypeScript", "AWS"]
  },
  {
    id: 8,
    name: "Neha Patel",
    studentId: "21EC102",
    department: "Electronics & Communication Engg",
    year: "Pre-Final Year",
    batch: "2021-2025",
    image: "https://ui-avatars.com/api/?name=Neha+Patel&background=3b82f6&color=fff&size=200&bold=true",
    email: "neha.patel@svrec.edu.in",
    phone: "+91 9876543217",
    cgpa: "9.2",
    about: "Embedded systems engineer with a heart for accessibility tech. TECHNOZION best project winner for her assistive device for visually impaired users. GitHub Foundation certified.",
    skills: ["C", "C++", "Embedded C", "ARM Cortex", "FPGA", "Python", "Signal Processing", "PCB Design", "Arduino", "Keil", "MATLAB", "Git"]
  }
];

export const achievements = [
  {
    id: 1,
    studentId: 1,
    studentName: "Arjun Reddy",
    title: "Winner - Smart India Hackathon 2024",
    category: "National Hackathon",
    organization: "Ministry of Education, Govt. of India",
    date: "March 2024",
    year: "2024",
    level: "National",
    description: "First prize for developing an AI-powered education platform that improves learning outcomes for rural students",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Priya Sharma",
    title: "Best Research Paper - IEEE ICACCI 2024",
    category: "Research Publication",
    organization: "IEEE",
    date: "February 2024",
    year: "2024",
    level: "International",
    description: "Best paper award for research on Machine Learning applications in Healthcare Diagnostics",
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    studentId: 3,
    studentName: "Rahul Kumar Varma",
    title: "Gold Medal - National Innovation Contest",
    category: "Innovation Challenge",
    organization: "AICTE",
    date: "January 2024",
    year: "2024",
    level: "National",
    description: "Gold medal for innovative IoT solution for smart agriculture and precision farming",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    studentId: 4,
    studentName: "Sneha Reddy",
    title: "Runner Up - HackNITR 2024",
    category: "Technical Competition",
    organization: "NIT Rourkela",
    date: "December 2023",
    year: "2023",
    level: "National",
    description: "Second place in inter-NIT hackathon for developing a blockchain-based supply chain solution",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop"
  },
  {
    id: 5,
    studentId: 5,
    studentName: "Vikram Sai",
    title: "Best Innovation Award - TECHNEX IIT BHU",
    category: "Engineering Innovation",
    organization: "IIT (BHU) Varanasi",
    date: "November 2023",
    year: "2023",
    level: "National",
    description: "Best innovation award for sustainable energy harvesting device for rural electrification",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop"
  },
  {
    id: 6,
    studentId: 6,
    studentName: "Ananya Rao",
    title: "Microsoft Imagine Cup India Finalist",
    category: "Global Competition",
    organization: "Microsoft",
    date: "October 2023",
    year: "2023",
    level: "International",
    description: "Top 10 finalist in Microsoft Imagine Cup India for AI-powered mental health support platform",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop"
  },
  {
    id: 7,
    studentId: 7,
    studentName: "Karthik Varma",
    title: "Winner - Code Gladiators 2024",
    category: "Coding Competition",
    organization: "TechGig",
    date: "September 2023",
    year: "2023",
    level: "National",
    description: "National winner in India's largest coding competition with 3 lakh+ participants",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop"
  },
  {
    id: 8,
    studentId: 8,
    studentName: "Neha Patel",
    title: "Best Project Award - TECHNOZION NIT Warangal",
    category: "Technical Exhibition",
    organization: "NIT Warangal",
    date: "August 2023",
    year: "2023",
    level: "National",
    description: "Best project award for developing an assistive technology device for visually impaired individuals",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop"
  }
];

export const certifications = [
  {
    id: 1,
    studentId: 1,
    studentName: "Arjun Reddy",
    certificationName: "AWS Certified Solutions Architect - Associate",
    issuingOrganization: "Amazon Web Services (AWS)",
    category: "Cloud Computing",
    issueDate: "January 2024",
    expiryDate: "January 2027",
    credentialId: "AWS-SAA-2024-AR-789456",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Priya Sharma",
    certificationName: "Google Cloud Professional Data Engineer",
    issuingOrganization: "Google Cloud",
    category: "Data Engineering",
    issueDate: "December 2023",
    expiryDate: "December 2025",
    credentialId: "GCP-PDE-2023-PS-456123",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    studentId: 3,
    studentName: "Rahul Kumar Varma",
    certificationName: "Oracle Certified Professional: Java SE 17 Developer",
    issuingOrganization: "Oracle Corporation",
    category: "Software Development",
    issueDate: "November 2023",
    credentialId: "OCP-JAVA17-RKV-123789",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    studentId: 4,
    studentName: "Sneha Reddy",
    certificationName: "Microsoft Certified: Azure AI Engineer Associate",
    issuingOrganization: "Microsoft",
    category: "Artificial Intelligence",
    issueDate: "October 2023",
    expiryDate: "October 2024",
    credentialId: "MSFT-AI-SR-789123",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    studentId: 5,
    studentName: "Vikram Sai",
    certificationName: "Cisco Certified Network Associate (CCNA)",
    issuingOrganization: "Cisco Systems",
    category: "Networking",
    issueDate: "September 2023",
    expiryDate: "September 2026",
    credentialId: "CCNA-VS-456789",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    studentId: 6,
    studentName: "Ananya Rao",
    certificationName: "TensorFlow Developer Certificate",
    issuingOrganization: "Google",
    category: "Machine Learning",
    issueDate: "August 2023",
    credentialId: "TF-DEV-AR-123456",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    studentId: 7,
    studentName: "Karthik Varma",
    certificationName: "MongoDB Certified Developer Associate",
    issuingOrganization: "MongoDB University",
    category: "Database Technology",
    issueDate: "July 2023",
    expiryDate: "July 2026",
    credentialId: "MONGO-DEV-KV-789012",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    studentId: 8,
    studentName: "Neha Patel",
    certificationName: "GitHub Foundations Certification",
    issuingOrganization: "GitHub",
    category: "Software Development",
    issueDate: "June 2023",
    credentialId: "GH-FOUND-NP-345678",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop"
  }
];

export const codingRanks = [
  {
    id: 1,
    studentId: 1,
    studentName: "Arjun Reddy",
    platform: "LeetCode",
    username: "arjun_codes",
    problemsSolved: 847,
    rating: 2134,
    rank: "Guardian",
    percentile: "Top 5%",
    contests: 45,
    badges: 12,
    profileLink: "https://leetcode.com/arjun_codes"
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Priya Sharma",
    platform: "CodeChef",
    username: "priya_competitive",
    problemsSolved: 623,
    rating: 2087,
    rank: "6 Star",
    percentile: "Top 3%",
    contests: 67,
    badges: 15,
    profileLink: "https://codechef.com/users/priya_competitive"
  },
  {
    id: 3,
    studentId: 3,
    studentName: "Rahul Kumar Varma",
    platform: "Codeforces",
    username: "rahul_cf",
    problemsSolved: 512,
    rating: 1876,
    rank: "Candidate Master",
    percentile: "Top 7%",
    contests: 89,
    badges: 8,
    profileLink: "https://codeforces.com/profile/rahul_cf"
  },
  {
    id: 4,
    studentId: 4,
    studentName: "Sneha Reddy",
    platform: "HackerRank",
    username: "sneha_dev",
    problemsSolved: 734,
    rating: 2045,
    rank: "Gold Badge",
    percentile: "Top 6%",
    contests: 34,
    badges: 18,
    profileLink: "https://hackerrank.com/sneha_dev"
  },
  {
    id: 5,
    studentId: 5,
    studentName: "Vikram Sai",
    platform: "GeeksforGeeks",
    username: "vikram_gfg",
    problemsSolved: 589,
    rating: 1923,
    rank: "5 Star",
    percentile: "Top 8%",
    contests: 42,
    badges: 11,
    profileLink: "https://auth.geeksforgeeks.org/user/vikram_gfg"
  },
  {
    id: 6,
    studentId: 6,
    studentName: "Ananya Rao",
    platform: "LeetCode",
    username: "ananya_algo",
    problemsSolved: 921,
    rating: 2198,
    rank: "Guardian",
    percentile: "Top 4%",
    contests: 52,
    badges: 14,
    profileLink: "https://leetcode.com/ananya_algo"
  },
  {
    id: 7,
    studentId: 7,
    studentName: "Karthik Varma",
    platform: "CodeChef",
    username: "karthik_cp",
    problemsSolved: 745,
    rating: 2156,
    rank: "6 Star",
    percentile: "Top 2%",
    contests: 78,
    badges: 16,
    profileLink: "https://codechef.com/users/karthik_cp"
  },
  {
    id: 8,
    studentId: 8,
    studentName: "Neha Patel",
    platform: "HackerRank",
    username: "neha_algorithms",
    problemsSolved: 698,
    rating: 1987,
    rank: "Gold Badge",
    percentile: "Top 7%",
    contests: 39,
    badges: 13,
    profileLink: "https://hackerrank.com/neha_algorithms"
  }
];

export const placements = [
  {
    id: 1,
    studentId: 1,
    studentName: "Arjun Reddy",
    company: "Microsoft India",
    role: "Software Development Engineer",
    package: "₹44 LPA",
    packageValue: 44,
    placementYear: "2024",
    department: "CSE",
    offerType: "Full-time",
    location: "Hyderabad",
    logo: "https://ui-avatars.com/api/?name=Microsoft&background=00a4ef&color=fff&size=100"
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Priya Sharma",
    company: "Google India",
    role: "Software Engineer",
    package: "₹52 LPA",
    packageValue: 52,
    placementYear: "2024",
    department: "CSE",
    offerType: "Full-time",
    location: "Bangalore",
    logo: "https://ui-avatars.com/api/?name=Google&background=4285f4&color=fff&size=100"
  },
  {
    id: 3,
    studentId: 3,
    studentName: "Rahul Kumar Varma",
    company: "Amazon Development Centre",
    role: "SDE-1",
    package: "₹40 LPA",
    packageValue: 40,
    placementYear: "2024",
    department: "ECE",
    offerType: "Full-time",
    location: "Hyderabad",
    logo: "https://ui-avatars.com/api/?name=Amazon&background=ff9900&color=fff&size=100"
  },
  {
    id: 4,
    studentId: 4,
    studentName: "Sneha Reddy",
    company: "Goldman Sachs",
    role: "Technology Analyst",
    package: "₹35 LPA",
    packageValue: 35,
    placementYear: "2024",
    department: "CSE",
    offerType: "Full-time",
    location: "Bangalore",
    logo: "https://ui-avatars.com/api/?name=Goldman&background=0066cc&color=fff&size=100"
  },
  {
    id: 5,
    studentId: 5,
    studentName: "Vikram Sai",
    company: "Oracle India",
    role: "Applications Engineer",
    package: "₹18 LPA",
    packageValue: 18,
    placementYear: "2024",
    department: "ME",
    offerType: "Full-time",
    location: "Hyderabad",
    logo: "https://ui-avatars.com/api/?name=Oracle&background=f80000&color=fff&size=100"
  },
  {
    id: 6,
    studentId: 6,
    studentName: "Ananya Rao",
    company: "Adobe Systems",
    role: "Software Engineer",
    package: "₹38 LPA",
    packageValue: 38,
    placementYear: "2024",
    department: "CSE",
    offerType: "Full-time",
    location: "Noida",
    logo: "https://ui-avatars.com/api/?name=Adobe&background=ff0000&color=fff&size=100"
  },
  {
    id: 7,
    studentId: 7,
    studentName: "Karthik Varma",
    company: "Infosys Digital",
    role: "Senior Systems Engineer",
    package: "₹9.5 LPA",
    packageValue: 9.5,
    placementYear: "2024",
    department: "IT",
    offerType: "Full-time",
    location: "Hyderabad",
    logo: "https://ui-avatars.com/api/?name=Infosys&background=007cc3&color=fff&size=100"
  },
  {
    id: 8,
    studentId: 8,
    studentName: "Neha Patel",
    company: "TCS Digital",
    role: "Digital Engineer",
    package: "₹7.8 LPA",
    packageValue: 7.8,
    placementYear: "2024",
    department: "ECE",
    offerType: "Full-time",
    location: "Hyderabad",
    logo: "https://ui-avatars.com/api/?name=TCS&background=2a2a86&color=fff&size=100"
  }
];

export const internships = [
  {
    id: 1,
    studentId: 1,
    studentName: "Arjun Reddy",
    company: "Google India",
    role: "Software Engineering Intern",
    duration: "3 months",
    internshipType: "Summer Internship",
    startDate: "May 2023",
    endDate: "August 2023",
    status: "Completed",
    stipend: "₹1,20,000/month",
    location: "Bangalore",
    department: "Computer Science & Engineering",
    year: "Final Year",
    technologies: ["Python", "TensorFlow", "Google Cloud", "Kubernetes", "BigQuery"],
    responsibilities: [
      "Developed ML pipeline for recommendation system serving 10M+ users",
      "Optimized model inference latency by 35% using TensorFlow Serving",
      "Collaborated with senior engineers on distributed training infrastructure",
      "Wrote comprehensive unit and integration tests"
    ],
    experience: "An intensive 3-month journey at Google Bangalore working on ML infrastructure with world-class engineers. Gained deep experience with Google-scale distributed systems.",
    outcome: "Received Pre-Placement Offer (PPO) from Google India. Internal technical document adopted by the team."
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Priya Sharma",
    company: "Microsoft India",
    role: "Software Development Intern",
    duration: "3 months",
    internshipType: "Summer Internship",
    startDate: "June 2023",
    endDate: "September 2023",
    status: "Completed",
    stipend: "₹1,00,000/month",
    location: "Hyderabad",
    department: "Computer Science & Engineering",
    year: "Final Year",
    technologies: ["C#", ".NET Core", "Azure", "TypeScript", "React", "SQL Server"],
    responsibilities: [
      "Built REST APIs for the Azure DevOps analytics platform used by 500K+ developers",
      "Implemented real-time dashboards using React and SignalR WebSockets",
      "Participated in design reviews and sprint planning with the product team",
      "Deployed microservices to Azure Kubernetes Service with CI/CD pipelines"
    ],
    experience: "Three months at Microsoft Hyderabad immersed in enterprise-scale cloud development. Worked alongside some of the brightest engineers shaping the future of developer tooling.",
    outcome: "Internship extended by one month due to exceptional performance. Feature shipped to production and used globally."
  },
  {
    id: 3,
    studentId: 3,
    studentName: "Rahul Kumar Varma",
    company: "Amazon Development Centre",
    role: "SDE Intern",
    duration: "2 months",
    internshipType: "Summer Internship",
    startDate: "June 2023",
    endDate: "August 2023",
    status: "Completed",
    stipend: "₹95,000/month",
    location: "Hyderabad",
    department: "Electronics & Communication Engg",
    year: "Final Year",
    technologies: ["Java", "AWS Lambda", "DynamoDB", "SQS", "CloudFormation", "Python"],
    responsibilities: [
      "Designed and implemented a serverless order-tracking microservice on AWS Lambda",
      "Reduced DynamoDB query latency by 40% through optimized index design",
      "Wrote infrastructure-as-code templates using CloudFormation",
      "Presented intern project to VP Engineering — received 'Exceeds Bar' rating"
    ],
    experience: "An exhilarating two months at Amazon Hyderabad, working at the intersection of e-commerce and cloud infrastructure. Experienced Amazon's famous leadership principles first-hand in daily standups and design reviews.",
    outcome: "Received Return Offer (full-time SDE-1). Microservice code merged into the main codebase and deployed to production."
  },
  {
    id: 4,
    studentId: 4,
    studentName: "Sneha Reddy",
    company: "Goldman Sachs",
    role: "Technology Analyst Intern",
    duration: "3 months",
    internshipType: "Summer Internship",
    startDate: "May 2023",
    endDate: "August 2023",
    status: "Completed",
    stipend: "₹85,000/month",
    location: "Bangalore",
    department: "Computer Science & Engineering",
    year: "Pre-Final Year",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Kafka", "Python"],
    responsibilities: [
      "Built a real-time trade reconciliation dashboard using React and Kafka Streams",
      "Developed RESTful microservices for the equity derivatives risk engine",
      "Automated regression test suite, reducing QA cycle time by 50%",
      "Conducted code reviews and mentored two junior interns"
    ],
    experience: "Three months at Goldman Sachs Bangalore exploring the fascinating world of fintech engineering. Worked on systems that process billions of dollars in trades daily, with a team obsessed with correctness and performance.",
    outcome: "One of only 3 interns to receive a return offer in the Bangalore cohort. Automation framework adopted as the team standard."
  },
  {
    id: 5,
    studentId: 5,
    studentName: "Vikram Sai",
    company: "Bosch India",
    role: "Mechanical Engineering Intern",
    duration: "4 months",
    internshipType: "Industrial Internship",
    startDate: "May 2023",
    endDate: "September 2023",
    status: "Completed",
    stipend: "₹30,000/month",
    location: "Bangalore",
    department: "Mechanical Engineering",
    year: "Final Year",
    technologies: ["CATIA V5", "MATLAB", "Simulink", "SolidWorks", "Python", "ANSYS"],
    responsibilities: [
      "Designed and simulated thermal management components for EV battery packs in CATIA",
      "Developed MATLAB/Simulink models to validate heat dissipation algorithms",
      "Conducted ANSYS FEA analysis reducing prototype iterations by 30%",
      "Collaborated with cross-functional teams on EV powertrain integration"
    ],
    experience: "Four months at Bosch Bangalore's eMobility division, working on next-generation electric vehicle battery systems. Gained hands-on experience with the full mechanical design cycle from concept to validation.",
    outcome: "Thermal design proposal adopted for the next-gen EV battery module. Filed one internal patent application with the team."
  },
  {
    id: 6,
    studentId: 6,
    studentName: "Ananya Rao",
    company: "Adobe Systems",
    role: "Software Engineering Intern",
    duration: "3 months",
    internshipType: "Summer Internship",
    startDate: "June 2023",
    endDate: "August 2023",
    status: "Completed",
    stipend: "₹90,000/month",
    location: "Noida",
    department: "Computer Science & Engineering",
    year: "Pre-Final Year",
    technologies: ["JavaScript", "React", "Node.js", "GraphQL", "Adobe Firefly API", "Docker"],
    responsibilities: [
      "Integrated Adobe Firefly generative AI APIs into the Creative Cloud web editor",
      "Built a GraphQL data layer reducing API round-trips by 60%",
      "Developed accessible UI components following WCAG 2.1 AA guidelines",
      "Shipped a feature used in the beta release of Adobe Express"
    ],
    experience: "Three months at Adobe Noida working on the Creative Cloud platform that powers millions of creators worldwide. Got to merge a passion for design with deep engineering, shipping AI-powered features to real users.",
    outcome: "Feature shipped in Adobe Express public beta with 200K+ active users. Recognized as 'Most Impactful Intern' in the Noida cohort."
  },
  {
    id: 7,
    studentId: 7,
    studentName: "Karthik Varma",
    company: "Oracle India",
    role: "Applications Development Intern",
    duration: "3 months",
    internshipType: "Summer Internship",
    startDate: "June 2023",
    endDate: "September 2023",
    status: "Completed",
    stipend: "₹45,000/month",
    location: "Hyderabad",
    department: "Information Technology",
    year: "Final Year",
    technologies: ["Java", "Oracle DB", "PL/SQL", "Oracle APEX", "REST APIs", "Git"],
    responsibilities: [
      "Developed APEX-based internal HR portal used by 1,200 Oracle India employees",
      "Optimized 15 complex PL/SQL stored procedures, cutting execution time by 45%",
      "Created REST API integrations between Oracle HCM Cloud and third-party payroll systems",
      "Documented API contracts and database schemas for the engineering wiki"
    ],
    experience: "Three months at Oracle Hyderabad working deep in enterprise database and cloud application development. Developed a strong foundation in enterprise-grade engineering practices and Oracle's cloud ecosystem.",
    outcome: "HR portal went live in production during the internship tenure. Received a full-time offer for the Applications Engineer role."
  },
  {
    id: 8,
    studentId: 8,
    studentName: "Neha Patel",
    company: "Texas Instruments",
    role: "Embedded Systems Intern",
    duration: "3 months",
    internshipType: "Summer Internship",
    startDate: "June 2023",
    endDate: "August 2023",
    status: "Completed",
    stipend: "₹50,000/month",
    location: "Bangalore",
    department: "Electronics & Communication Engg",
    year: "Pre-Final Year",
    technologies: ["C", "C++", "RTOS", "ARM Cortex-M", "CCS IDE", "Python", "I2C/SPI"],
    responsibilities: [
      "Developed low-power firmware for TI's CC2652 IoT SoC targeting smart-home devices",
      "Implemented I2C/SPI driver stack for sensor interfacing, reducing code size by 20%",
      "Wrote Python automation scripts for hardware-in-the-loop (HIL) testing",
      "Collaborated with hardware engineers to resolve signal integrity issues on prototype boards"
    ],
    experience: "Three months at Texas Instruments Bangalore working on embedded firmware for IoT devices that will ship in millions of smart-home products. Bridged the gap between hardware and software in a world-class semiconductor environment.",
    outcome: "Firmware driver contributed to TI's official CC2652 SDK repository. Received strong recommendation letter from the engineering director."
  }
];

export const leaderboard = [
  {
    id: 1,
    rank: 1,
    studentId: 2,
    studentName: "Priya Sharma",
    profileImage: "https://ui-avatars.com/api/?name=Priya+Sharma&background=3b82f6&color=fff&size=150&bold=true",
    totalPoints: 2956,
    achievementsCount: 15,
    codingScore: 2087,
    certifications: 8,
    department: "CSE",
    year: "Final Year",
    cgpa: "9.4"
  },
  {
    id: 2,
    rank: 2,
    studentId: 6,
    studentName: "Ananya Rao",
    profileImage: "https://ui-avatars.com/api/?name=Ananya+Rao&background=f59e0b&color=fff&size=150&bold=true",
    totalPoints: 2923,
    achievementsCount: 14,
    codingScore: 2198,
    certifications: 7,
    department: "CSE",
    year: "Pre-Final Year",
    cgpa: "9.5"
  },
  {
    id: 3,
    rank: 3,
    studentId: 1,
    studentName: "Arjun Reddy",
    profileImage: "https://ui-avatars.com/api/?name=Arjun+Reddy&background=1e3a8a&color=fff&size=150&bold=true",
    totalPoints: 2874,
    achievementsCount: 13,
    codingScore: 2134,
    certifications: 6,
    department: "CSE",
    year: "Final Year",
    cgpa: "9.2"
  },
  {
    id: 4,
    rank: 4,
    studentId: 7,
    studentName: "Karthik Varma",
    profileImage: "https://ui-avatars.com/api/?name=Karthik+Varma&background=1e3a8a&color=fff&size=150&bold=true",
    totalPoints: 2756,
    achievementsCount: 12,
    codingScore: 2156,
    certifications: 5,
    department: "IT",
    year: "Final Year",
    cgpa: "9.0"
  },
  {
    id: 5,
    rank: 5,
    studentId: 4,
    studentName: "Sneha Reddy",
    profileImage: "https://ui-avatars.com/api/?name=Sneha+Reddy&background=3b82f6&color=fff&size=150&bold=true",
    totalPoints: 2698,
    achievementsCount: 11,
    codingScore: 2045,
    certifications: 5,
    department: "CSE",
    year: "Pre-Final Year",
    cgpa: "9.3"
  },
  {
    id: 6,
    rank: 6,
    studentId: 3,
    studentName: "Rahul Kumar Varma",
    profileImage: "https://ui-avatars.com/api/?name=Rahul+Varma&background=f59e0b&color=fff&size=150&bold=true",
    totalPoints: 2545,
    achievementsCount: 10,
    codingScore: 1876,
    certifications: 4,
    department: "ECE",
    year: "Final Year",
    cgpa: "9.1"
  },
  {
    id: 7,
    rank: 7,
    studentId: 8,
    studentName: "Neha Patel",
    profileImage: "https://ui-avatars.com/api/?name=Neha+Patel&background=1e3a8a&color=fff&size=150&bold=true",
    totalPoints: 2423,
    achievementsCount: 9,
    codingScore: 1987,
    certifications: 4,
    department: "ECE",
    year: "Pre-Final Year",
    cgpa: "9.2"
  },
  {
    id: 8,
    rank: 8,
    studentId: 5,
    studentName: "Vikram Sai",
    profileImage: "https://ui-avatars.com/api/?name=Vikram+Sai&background=3b82f6&color=fff&size=150&bold=true",
    totalPoints: 2198,
    achievementsCount: 8,
    codingScore: 1923,
    certifications: 3,
    department: "ME",
    year: "Final Year",
    cgpa: "8.9"
  }
];

export const gallery = [
  {
    id: 1,
    title: "Smart India Hackathon 2024 Grand Finale",
    eventName: "Smart India Hackathon",
    date: "March 2024",
    category: "National Hackathon",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "IEEE International Conference - Best Paper Award",
    eventName: "IEEE ICACCI 2024",
    date: "February 2024",
    category: "Research Conference",
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "National Innovation Contest - Gold Medal Ceremony",
    eventName: "AICTE Innovation Challenge",
    date: "January 2024",
    category: "Innovation Award",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "Campus Placement Drive 2024",
    eventName: "SVREC Placement Season",
    date: "December 2023",
    category: "Placement Drive",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop"
  },
  {
    id: 5,
    title: "Technical Symposium TECHNOZION",
    eventName: "Annual Tech Fest",
    date: "November 2023",
    category: "Technical Event",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop"
  },
  {
    id: 6,
    title: "Coding Competition Winners",
    eventName: "Code Gladiators Finals",
    date: "October 2023",
    category: "Coding Competition",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop"
  },
  {
    id: 7,
    title: "Industry Expert Session - AI & ML",
    eventName: "Tech Talk Series",
    date: "September 2023",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop"
  },
  {
    id: 8,
    title: "Project Exhibition & Demo Day",
    eventName: "Final Year Projects",
    date: "August 2023",
    category: "Exhibition",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop"
  }
];

// DEMO DATA ONLY - Not actual SVREC placement statistics
export const companyPlacements = [
  {
    id: 1,
    companyName: "Google",
    shortName: "Google",
    tier: "product",
    brandColor: "#4285F4",
    logoInitial: "G",
    studentsSelected: 3,
    highestPackage: "₹52 LPA",
    averagePackage: "₹48 LPA",
    roles: ["Software Engineer", "Data Analyst", "Product Engineer"],
    placementYear: "2024",
    location: "Bangalore"
  },
  {
    id: 2,
    companyName: "Microsoft",
    shortName: "Microsoft",
    tier: "product",
    brandColor: "#00A4EF",
    logoInitial: "M",
    studentsSelected: 4,
    highestPackage: "₹44 LPA",
    averagePackage: "₹38 LPA",
    roles: ["Software Development Engineer", "Cloud Engineer", "Data Scientist"],
    placementYear: "2024",
    location: "Hyderabad"
  },
  {
    id: 3,
    companyName: "Amazon",
    shortName: "Amazon",
    tier: "product",
    brandColor: "#FF9900",
    logoInitial: "A",
    studentsSelected: 5,
    highestPackage: "₹40 LPA",
    averagePackage: "₹35 LPA",
    roles: ["SDE-1", "Cloud Architect", "Solutions Engineer"],
    placementYear: "2024",
    location: "Hyderabad"
  },
  {
    id: 4,
    companyName: "Infosys",
    shortName: "Infosys",
    tier: "service",
    brandColor: "#007CC3",
    logoInitial: "I",
    studentsSelected: 18,
    highestPackage: "₹11 LPA",
    averagePackage: "₹6.5 LPA",
    roles: ["Systems Engineer", "Digital Specialist", "Associate Consultant"],
    placementYear: "2024",
    location: "Multiple"
  },
  {
    id: 5,
    companyName: "TCS",
    shortName: "TCS",
    tier: "service",
    brandColor: "#2A2A86",
    logoInitial: "T",
    studentsSelected: 22,
    highestPackage: "₹9 LPA",
    averagePackage: "₹7 LPA",
    roles: ["Digital Engineer", "Systems Analyst", "Assistant Systems Engineer"],
    placementYear: "2024",
    location: "Multiple"
  },
  {
    id: 6,
    companyName: "Deloitte",
    shortName: "Deloitte",
    tier: "service",
    brandColor: "#86BC25",
    logoInitial: "D",
    studentsSelected: 8,
    highestPackage: "₹18 LPA",
    averagePackage: "₹14 LPA",
    roles: ["Technology Analyst", "Consultant", "Software Engineer"],
    placementYear: "2024",
    location: "Bangalore"
  },
  {
    id: 7,
    companyName: "Accenture",
    shortName: "Accenture",
    tier: "service",
    brandColor: "#A100FF",
    logoInitial: "Ac",
    studentsSelected: 12,
    highestPackage: "₹14 LPA",
    averagePackage: "₹10 LPA",
    roles: ["Software Engineer", "Associate Software Engineer", "Technology Analyst"],
    placementYear: "2024",
    location: "Multiple"
  },
  {
    id: 8,
    companyName: "Wipro",
    shortName: "Wipro",
    tier: "service",
    brandColor: "#341F97",
    logoInitial: "W",
    studentsSelected: 15,
    highestPackage: "₹12 LPA",
    averagePackage: "₹8.5 LPA",
    roles: ["Project Engineer", "Technology Analyst", "Software Developer"],
    placementYear: "2024",
    location: "Multiple"
  },
  {
    id: 9,
    companyName: "Goldman Sachs",
    shortName: "Goldman",
    tier: "product",
    brandColor: "#0066CC",
    logoInitial: "GS",
    studentsSelected: 2,
    highestPackage: "₹35 LPA",
    averagePackage: "₹30 LPA",
    roles: ["Technology Analyst", "Quantitative Analyst"],
    placementYear: "2024",
    location: "Bangalore"
  },
  {
    id: 10,
    companyName: "Oracle",
    shortName: "Oracle",
    tier: "product",
    brandColor: "#F80000",
    logoInitial: "O",
    studentsSelected: 3,
    highestPackage: "₹22 LPA",
    averagePackage: "₹18 LPA",
    roles: ["Applications Engineer", "Cloud Engineer", "Database Administrator"],
    placementYear: "2024",
    location: "Hyderabad"
  }
];

// Helper functions
export const getStudentById = (id) => {
  return students.find(student => student.id === id);
};

export const getAchievementsByStudentId = (studentId) => {
  return achievements.filter(achievement => achievement.studentId === studentId);
};

export const getCertificationsByStudentId = (studentId) => {
  return certifications.filter(certification => certification.studentId === studentId);
};

export const getCodingRanksByStudentId = (studentId) => {
  return codingRanks.filter(rank => rank.studentId === studentId);
};

export const getPlacementsByStudentId = (studentId) => {
  return placements.filter(placement => placement.studentId === studentId);
};

export const getInternshipsByStudentId = (studentId) => {
  return internships.filter(internship => internship.studentId === studentId);
};

// ============================================================
// CERTIFICATION CATEGORIES — for Certifications page interaction
// ============================================================
export const certificationCategories = [
  {
    id: "aws",
    name: "AWS Certification",
    fullName: "AWS Certified Solutions Architect – Associate",
    provider: "Amazon Web Services",
    brandColor: "#FF9900",
    logoText: "AWS",
    description: "Cloud infrastructure & architecture on Amazon Web Services",
    level: "Associate",
    students: [
      { studentId: 1, name: "Arjun Reddy", department: "Computer Science & Engineering", year: "Final Year", certName: "AWS Solutions Architect – Associate", credentialId: "AWS-SAA-2024-AR-789456" },
      { studentId: 3, name: "Rahul Kumar Varma", department: "Electronics & Communication Engg", year: "Final Year", certName: "AWS Cloud Practitioner", credentialId: "AWS-CP-2023-RKV-112233" },
      { studentId: 6, name: "Ananya Rao", department: "Computer Science & Engineering", year: "Pre-Final Year", certName: "AWS Certified Developer – Associate", credentialId: "AWS-DEV-2023-AR-445566" }
    ]
  },
  {
    id: "mongodb",
    name: "MongoDB Certification",
    fullName: "MongoDB Certified Developer Associate",
    provider: "MongoDB University",
    brandColor: "#00ED64",
    logoText: "MDB",
    description: "NoSQL database design and development with MongoDB",
    level: "Associate",
    students: [
      { studentId: 7, name: "Karthik Varma", department: "Information Technology", year: "Final Year", certName: "MongoDB Developer Associate", credentialId: "MONGO-DEV-KV-789012" },
      { studentId: 4, name: "Sneha Reddy", department: "Computer Science & Engineering", year: "Pre-Final Year", certName: "MongoDB Developer Associate", credentialId: "MONGO-DEV-SR-334455" },
      { studentId: 2, name: "Priya Sharma", department: "Computer Science & Engineering", year: "Final Year", certName: "MongoDB Data Modelling", credentialId: "MONGO-DM-PS-667788" }
    ]
  },
  {
    id: "github",
    name: "GitHub Certification",
    fullName: "GitHub Foundations Certification",
    provider: "GitHub",
    brandColor: "#24292F",
    logoText: "GH",
    description: "Version control, collaboration and GitHub Actions workflows",
    level: "Foundations",
    students: [
      { studentId: 8, name: "Neha Patel", department: "Electronics & Communication Engg", year: "Pre-Final Year", certName: "GitHub Foundations", credentialId: "GH-FOUND-NP-345678" },
      { studentId: 5, name: "Vikram Sai", department: "Mechanical Engineering", year: "Final Year", certName: "GitHub Foundations", credentialId: "GH-FOUND-VS-998877" },
      { studentId: 1, name: "Arjun Reddy", department: "Computer Science & Engineering", year: "Final Year", certName: "GitHub Actions", credentialId: "GH-ACT-AR-554433" }
    ]
  },
  {
    id: "azure",
    name: "Microsoft Azure Fundamentals",
    fullName: "Microsoft Certified: Azure AI Engineer Associate",
    provider: "Microsoft",
    brandColor: "#0078D4",
    logoText: "Az",
    description: "Cloud computing and AI services on Microsoft Azure platform",
    level: "Associate",
    students: [
      { studentId: 4, name: "Sneha Reddy", department: "Computer Science & Engineering", year: "Pre-Final Year", certName: "Azure AI Engineer Associate", credentialId: "MSFT-AI-SR-789123" },
      { studentId: 2, name: "Priya Sharma", department: "Computer Science & Engineering", year: "Final Year", certName: "Azure Fundamentals (AZ-900)", credentialId: "MSFT-AZ900-PS-221100" },
      { studentId: 6, name: "Ananya Rao", department: "Computer Science & Engineering", year: "Pre-Final Year", certName: "Azure Data Fundamentals (DP-900)", credentialId: "MSFT-DP900-AR-332244" }
    ]
  }
];

// ============================================================
// CODING PLATFORMS — for CodingRanks page interaction
// ============================================================
export const codingPlatforms = [
  {
    id: "leetcode",
    name: "LeetCode",
    brandColor: "#FFA116",
    logoText: "LC",
    description: "Data structures, algorithms & interview preparation",
    students: []
  },
  {
    id: "codechef",
    name: "CodeChef",
    brandColor: "#5B4638",
    logoText: "CC",
    description: "Competitive programming contests & practice problems",
    students: []
  },
  {
    id: "codeforces",
    name: "Codeforces",
    brandColor: "#1F8DD6",
    logoText: "CF",
    description: "Algorithm contests rated by difficulty",
    students: []
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    brandColor: "#00EA64",
    logoText: "HR",
    description: "Skill assessments and coding challenges",
    students: []
  },
  {
    id: "geeksforgeeks",
    name: "GeeksforGeeks",
    brandColor: "#2F8D46",
    logoText: "GfG",
    description: "Computer science concepts and interview problems",
    students: []
  }
];

// ============================================================
// STUDENT DIRECTORY — for Students page (searchable directory)
// ============================================================
export const studentDirectory = [
  { id: 1, name: "Arjun Reddy", year: "Final Year", branch: "CSE", technologies: ["React", "Node.js", "AWS", "Python", "Docker"], profileId: 1 },
  { id: 2, name: "Priya Sharma", year: "Final Year", branch: "CSE", technologies: ["Python", "TensorFlow", "Google Cloud", "SQL", "Spark"], profileId: 2 },
  { id: 3, name: "Rahul Kumar Varma", year: "Final Year", branch: "ECE", technologies: ["C++", "IoT", "Java", "Arduino", "MQTT"], profileId: 3 },
  { id: 4, name: "Sneha Reddy", year: "Pre-Final Year", branch: "CSE", technologies: ["React", "MongoDB", "Azure", "Solidity", "Python"], profileId: 4 },
  { id: 5, name: "Vikram Sai", year: "Final Year", branch: "ME", technologies: ["MATLAB", "SolidWorks", "AutoCAD", "Python", "Arduino"], profileId: 5 },
  { id: 6, name: "Ananya Rao", year: "Pre-Final Year", branch: "CSE", technologies: ["Python", "TensorFlow", "React", "AWS", "Flutter"], profileId: 6 },
  { id: 7, name: "Karthik Varma", year: "Final Year", branch: "IT", technologies: ["Java", "MongoDB", "Spring Boot", "Kafka", "Docker"], profileId: 7 },
  { id: 8, name: "Neha Patel", year: "Pre-Final Year", branch: "ECE", technologies: ["C", "Embedded C", "Python", "FPGA", "Arduino"], profileId: 8 },
  { id: 9, name: "Deepak Reddy", year: "Second Year", branch: "CSE", technologies: ["JavaScript", "React", "HTML", "CSS", "Git"], profileId: null },
  { id: 10, name: "Meera Krishnan", year: "Third Year", branch: "CSE", technologies: ["Python", "Data Science", "SQL", "Tableau", "R"], profileId: null },
  { id: 11, name: "Sanjay Patel", year: "Third Year", branch: "ECE", technologies: ["Verilog", "VHDL", "C", "MATLAB", "PCB Design"], profileId: null },
  { id: 12, name: "Kavitha Nair", year: "Second Year", branch: "IT", technologies: ["Java", "Spring", "MySQL", "React", "Git"], profileId: null },
  { id: 13, name: "Aditya Kumar", year: "Final Year", branch: "CSE", technologies: ["Node.js", "MongoDB", "React", "GraphQL", "AWS"], profileId: null },
  { id: 14, name: "Pooja Reddy", year: "Pre-Final Year", branch: "CSE", technologies: ["Python", "ML", "TensorFlow", "Flask", "Docker"], profileId: null },
  { id: 15, name: "Suresh Babu", year: "Final Year", branch: "ME", technologies: ["AutoCAD", "SolidWorks", "MATLAB", "Python", "Ansys"], profileId: null }
];

// ============================================================
// STUDENT PROJECTS — for Student Profile page
// ============================================================
export const studentProjects = [
  {
    id: 1, studentId: 1, name: "AI-Powered Rural Education Platform",
    description: "An adaptive learning platform using ML to personalize education content for rural students. Won Smart India Hackathon 2024.",
    technologies: ["Python", "TensorFlow", "React", "Node.js", "MongoDB", "AWS"],
    githubUrl: "https://github.com/arjun-reddy/edu-ai-platform",
    liveUrl: "https://edu-ai-sih.vercel.app",
    status: "Completed"
  },
  {
    id: 2, studentId: 1, name: "Cloud-Native Microservices Dashboard",
    description: "Real-time monitoring dashboard for Kubernetes microservices with automated alerting and cost optimization.",
    technologies: ["React", "Node.js", "Docker", "Kubernetes", "Prometheus", "GraphQL"],
    githubUrl: "https://github.com/arjun-reddy/k8s-dashboard",
    liveUrl: null,
    status: "In Progress"
  },
  {
    id: 3, studentId: 2, name: "Healthcare ML Diagnostics System",
    description: "Machine learning pipeline for early disease detection from medical imaging data. Published at IEEE ICACCI 2024.",
    technologies: ["Python", "PyTorch", "TensorFlow", "FastAPI", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/priya-sharma/health-ml",
    liveUrl: "https://health-ml-demo.vercel.app",
    status: "Completed"
  },
  {
    id: 4, studentId: 2, name: "BigQuery Analytics Pipeline",
    description: "Automated data pipeline for processing 10TB+ daily healthcare datasets with real-time insights dashboard.",
    technologies: ["Python", "Google Cloud", "BigQuery", "Spark", "Airflow", "Tableau"],
    githubUrl: "https://github.com/priya-sharma/bq-pipeline",
    liveUrl: null,
    status: "Completed"
  },
  {
    id: 5, studentId: 3, name: "Smart Agriculture IoT System",
    description: "AICTE Gold Medal project — IoT sensor network for precision farming with real-time crop monitoring and automated irrigation.",
    technologies: ["C++", "Arduino", "Raspberry Pi", "MQTT", "Python", "React"],
    githubUrl: "https://github.com/rahul-varma/smart-agri",
    liveUrl: "https://smart-agri.netlify.app",
    status: "Completed"
  },
  {
    id: 6, studentId: 4, name: "Blockchain Supply Chain Tracker",
    description: "Decentralized supply chain transparency platform using Ethereum smart contracts. Runner-up at HackNITR 2024.",
    technologies: ["Solidity", "Web3.js", "React", "Node.js", "MongoDB", "IPFS"],
    githubUrl: "https://github.com/sneha-reddy/supply-chain-dapp",
    liveUrl: "https://supply-chain-dapp.vercel.app",
    status: "Completed"
  },
  {
    id: 7, studentId: 5, name: "EV Battery Thermal Management System",
    description: "MATLAB/Simulink simulation model for optimizing EV battery thermal management. Internal patent filed at Bosch.",
    technologies: ["MATLAB", "Simulink", "ANSYS", "Python", "CATIA"],
    githubUrl: null,
    liveUrl: null,
    status: "Completed"
  },
  {
    id: 8, studentId: 6, name: "Adobe Firefly AI Integration",
    description: "Generative AI features for Adobe Creative Cloud editor. Shipped in Adobe Express public beta with 200K+ users.",
    technologies: ["JavaScript", "React", "Node.js", "GraphQL", "Adobe Firefly API"],
    githubUrl: "https://github.com/ananya-rao/adobe-ai-integration",
    liveUrl: "https://express.adobe.com",
    status: "Production"
  },
  {
    id: 9, studentId: 7, name: "Oracle HR Portal",
    description: "APEX-based internal HR management system serving 1,200+ Oracle India employees. Went live during internship.",
    technologies: ["Oracle APEX", "PL/SQL", "Oracle DB", "REST APIs", "Java"],
    githubUrl: null,
    liveUrl: null,
    status: "Production"
  },
  {
    id: 10, studentId: 8, name: "Assistive Technology for Visually Impaired",
    description: "TECHNOZION best project — Embedded device combining ultrasonic sensors and haptic feedback for navigation aid.",
    technologies: ["C", "Embedded C", "ARM Cortex", "PCB Design", "Python"],
    githubUrl: "https://github.com/neha-patel/assistive-nav",
    liveUrl: null,
    status: "Completed"
  }
];

export const getProjectsByStudentId = (studentId) => {
  return studentProjects.filter(p => p.studentId === studentId);
};
