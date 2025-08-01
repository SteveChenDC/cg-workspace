'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Code, Database, Cloud, Award, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: 'Machine Learning', level: 95, icon: Brain, color: 'bg-blue-500' },
    { name: 'Python', level: 90, icon: Code, color: 'bg-green-500' },
    { name: 'Computer Vision', level: 88, icon: Brain, color: 'bg-purple-500' },
    { name: 'React/TypeScript', level: 85, icon: Code, color: 'bg-cyan-500' },
    { name: 'AWS/Cloud', level: 80, icon: Cloud, color: 'bg-orange-500' },
    { name: 'Data Engineering', level: 82, icon: Database, color: 'bg-red-500' },
  ];

  const achievements = [
    {
      icon: Award,
      title: 'AgTech Innovation Challenge',
      description: 'First place winner for agricultural harvest prediction system',
      year: '2023'
    },
    {
      icon: Award,
      title: 'GeoTech Innovation Award',
      description: 'Prize-winning geological analysis system for mineral deposits',
      year: '2022'
    },
    {
      icon: Users,
      title: 'Team Leadership',
      description: 'Leading data science initiatives at Air Miles serving millions',
      year: '2022-Present'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Passionate Data Scientist & ML Engineer
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                As a Lead Data Scientist at Air Miles, I spearhead the development of recommendation systems 
                and customer lifecycle models that enhance marketing operations for Canada&apos;s largest loyalty program. 
                My work directly impacts millions of users and drives significant business value.
              </p>
              <p>
                Previously at Zero Gravity Labs, I led the creation of advanced computer vision prototypes 
                deployed on IoT devices, revolutionizing customer experiences in retail environments. 
                I&apos;m passionate about bridging the gap between cutting-edge research and practical applications.
              </p>
              <p>
                Beyond my full-time role, I teach and mentor aspiring data scientists at WecloudData, 
                sharing knowledge in machine learning, computer vision, and MLOps. I believe in the power 
                of education to democratize AI and create the next generation of ethical AI practitioners.
              </p>
            </div>

            {/* Achievements */}
            <div className="mt-8 space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-start space-x-4 p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm"
                >
                  <div className="flex-shrink-0">
                    <achievement.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {achievement.description}
                    </p>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                      {achievement.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Technical Expertise
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="relative"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <skill.icon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className={`h-2 rounded-full ${skill.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-12"
            >
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Technologies & Tools
              </h4>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                {[
                  'Python', 'TensorFlow', 'PyTorch', 'React',
                  'TypeScript', 'AWS', 'Docker', 'Kubernetes',
                  'PostgreSQL', 'MongoDB', 'Apache Spark', 'MLflow'
                ].map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4, delay: 1.4 + index * 0.05 }}
                    className="bg-white dark:bg-gray-700 rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {tech}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
