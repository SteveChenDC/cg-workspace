export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Air Miles",
    position: "Lead Data Scientist",
    duration: "2022 - Present",
    location: "Toronto, Canada",
    description: [
      "Lead development of offer and product recommendation systems for Canada's foremost loyalty program",
      "Develop customer lifecycle models to enhance marketing operations and improve collector loyalty",
      "Collaborate with cross-functional teams to implement ML solutions at scale",
      "Mentor junior data scientists and establish best practices for ML model deployment"
    ],
    technologies: ["Python", "TensorFlow", "AWS", "Docker", "Kubernetes", "Apache Spark", "PostgreSQL"]
  },
  {
    id: "2",
    company: "Zero Gravity Labs",
    position: "Senior Computer Vision Engineer",
    duration: "2020 - 2022",
    location: "Toronto, Canada",
    description: [
      "Spearheaded creation of advanced computer vision prototypes and proof-of-concepts",
      "Implemented solutions on IoT devices including Raspberry Pi, Jetson TX2, and tablets",
      "Enhanced customer experiences in brick-and-mortar retail environments",
      "Optimized model performance for edge computing deployment"
    ],
    technologies: ["OpenCV", "PyTorch", "CUDA", "Raspberry Pi", "Jetson TX2", "React", "Node.js"]
  },
  {
    id: "3",
    company: "WecloudData",
    position: "Part-time Instructor & Mentor",
    duration: "2019 - Present",
    location: "Toronto, Canada",
    description: [
      "Teach machine learning, computer vision, and MLOps to aspiring data scientists",
      "Provide mentorship on applied ML for business applications",
      "Develop curriculum for hands-on ML projects and real-world case studies",
      "Guide students through capstone projects and portfolio development"
    ],
    technologies: ["Python", "Scikit-learn", "TensorFlow", "MLflow", "Docker", "AWS", "Git"]
  },
  {
    id: "4",
    company: "Tech Startup",
    position: "Full Stack Developer",
    duration: "2018 - 2020",
    location: "Toronto, Canada",
    description: [
      "Built scalable web applications using modern JavaScript frameworks",
      "Developed RESTful APIs and microservices architecture",
      "Implemented CI/CD pipelines and automated testing",
      "Collaborated with design team to create responsive user interfaces"
    ],
    technologies: ["React", "Node.js", "TypeScript", "MongoDB", "AWS", "Docker", "Jest"]
  }
];
