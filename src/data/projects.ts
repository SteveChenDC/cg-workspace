export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Agricultural Harvest Prediction System",
    description: "Prize-winning ML solution for predicting agricultural harvest yields using satellite imagery and weather data.",
    longDescription: "Developed a comprehensive machine learning system that combines satellite imagery analysis, weather pattern recognition, and historical yield data to predict agricultural harvest outcomes. The solution achieved 94% accuracy and won first place in the AgTech Innovation Challenge. Implemented using deep learning models for image analysis and time series forecasting for weather pattern prediction.",
    technologies: ["Python", "TensorFlow", "OpenCV", "Satellite API", "PostgreSQL", "Docker", "AWS"],
    category: "Machine Learning",
    image: "/projects/harvest-prediction.jpg",
    demoUrl: "https://harvest-predict-demo.vercel.app",
    githubUrl: "https://github.com/stevechen/harvest-prediction",
    featured: true
  },
  {
    id: "2",
    title: "Retail Computer Vision Platform",
    description: "IoT-based computer vision system for enhancing customer experiences in brick-and-mortar retail.",
    longDescription: "Built an end-to-end computer vision platform deployed on edge devices (Raspberry Pi, Jetson TX2) to analyze customer behavior, optimize store layouts, and provide personalized shopping experiences. The system processes real-time video feeds, detects customer interactions, and provides actionable insights to retail managers through a React-based dashboard.",
    technologies: ["PyTorch", "OpenCV", "Raspberry Pi", "Jetson TX2", "React", "Node.js", "MongoDB", "MQTT"],
    category: "Computer Vision",
    image: "/projects/retail-cv.jpg",
    demoUrl: "https://retail-cv-demo.vercel.app",
    githubUrl: "https://github.com/stevechen/retail-computer-vision",
    featured: true
  },
  {
    id: "3",
    title: "Loyalty Program Recommendation Engine",
    description: "Scalable recommendation system serving millions of users for Canada's largest loyalty program.",
    longDescription: "Designed and implemented a high-performance recommendation engine that processes user behavior data to deliver personalized offers and product recommendations. The system handles millions of daily requests with sub-100ms response times and has increased user engagement by 35%. Built with microservices architecture and deployed on Kubernetes.",
    technologies: ["Python", "Apache Spark", "Kafka", "Redis", "PostgreSQL", "Kubernetes", "AWS", "TensorFlow"],
    category: "Machine Learning",
    image: "/projects/recommendation-engine.jpg",
    featured: true
  },
  {
    id: "4",
    title: "Mine Deposit Location Predictor",
    description: "Prize-winning geological analysis system for predicting mineral deposit locations using geospatial data.",
    longDescription: "Developed a sophisticated machine learning model that analyzes geological surveys, satellite imagery, and historical mining data to predict the likelihood of mineral deposits in unexplored areas. The solution combines geospatial analysis with deep learning to achieve 89% accuracy in deposit prediction, winning the GeoTech Innovation Award.",
    technologies: ["Python", "Scikit-learn", "GDAL", "PostGIS", "Jupyter", "Matplotlib", "Pandas"],
    category: "Machine Learning",
    image: "/projects/mine-prediction.jpg",
    githubUrl: "https://github.com/stevechen/mine-deposit-prediction",
    featured: false
  },
  {
    id: "5",
    title: "GIS Site Safety Management",
    description: "Comprehensive GIS application for managing construction site safety and resource allocation.",
    longDescription: "Built a full-stack GIS application that helps construction companies manage site safety protocols, track equipment locations, and optimize resource allocation. The system integrates with IoT sensors for real-time monitoring and provides predictive analytics for safety risk assessment. Features include interactive maps, real-time dashboards, and automated alert systems.",
    technologies: ["React", "Node.js", "PostGIS", "Leaflet", "Socket.io", "MongoDB", "Docker"],
    category: "Full Stack",
    image: "/projects/gis-safety.jpg",
    demoUrl: "https://gis-safety-demo.vercel.app",
    githubUrl: "https://github.com/stevechen/gis-site-safety",
    featured: false
  },
  {
    id: "6",
    title: "MLOps Pipeline Platform",
    description: "End-to-end MLOps platform for model training, deployment, and monitoring in production.",
    longDescription: "Created a comprehensive MLOps platform that streamlines the machine learning lifecycle from data ingestion to model deployment and monitoring. The platform includes automated model training pipelines, A/B testing capabilities, model versioning, and performance monitoring dashboards. Built with modern DevOps practices and cloud-native technologies.",
    technologies: ["Python", "MLflow", "Kubeflow", "Docker", "Kubernetes", "Prometheus", "Grafana", "AWS"],
    category: "MLOps",
    image: "/projects/mlops-platform.jpg",
    githubUrl: "https://github.com/stevechen/mlops-platform",
    featured: false
  }
];

export const categories = ["All", "Machine Learning", "Computer Vision", "Full Stack", "MLOps"];
