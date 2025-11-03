import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Confetti from 'react-confetti'
import { ChevronDown } from 'lucide-react'

export default function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [showWelcome, setShowWelcome] = useState(true)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })
  const [activeSkill, setActiveSkill] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 4500)
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handleResize)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const subSkills = {
    Coding: ['C#', 'SQL', 'Vue JS', 'JavaScript'],
    Leadership: ['Active Listening'],
    'Communication Skills': ['Presentations', 'Cross-Team Collaboration'],
    Analytics: ['Kibana', 'Grafana'],
    'Problem Solving': [],
  }

  const handleSkillClick = (skill) => {
    setActiveSkill((prev) => (prev === skill ? null : skill))
  }

  const sections = [
    {
      id: 'about',
      title: '👋 About Me',
      content: `I’m Sruthi. Here’s my story.\nI'm a Senior Software Engineer at FactSet, Hyderabad — passionate about creating technology that empowers people to do their jobs better and drives meaningful impact.`,
    },
    {
      id: 'skills',
      title: '💡 Skills',
      content: (
        <div className="flex flex-wrap justify-center gap-6 text-lg">
          {Object.keys(subSkills).map((skill) => (
            <motion.div
              key={skill}
              onClick={() => handleSkillClick(skill)}
              onMouseLeave={() => setActiveSkill(null)}
              className={`relative px-5 py-2 border border-red-500 rounded-full cursor-pointer transition-all shadow-md hover:shadow-xl text-center min-w-[140px] ${
                activeSkill && activeSkill !== skill
                  ? 'opacity-30'
                  : 'hover:bg-red-600 hover:text-white'
              }`}
            >
              {skill}
              {activeSkill === skill && subSkills[skill].length > 0 && (
                <motion.ul
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute left-1/2 transform -translate-x-1/2 mt-4 bg-black/90 border border-red-500 rounded-xl p-3 shadow-lg text-white text-sm w-max flex space-x-3"
                >
                  {subSkills[skill].map((sub) => (
                    <li key={sub} className="py-1 px-2">
                      {sub}
                    </li>
                  ))}
                </motion.ul>
              )}
            </motion.div>
          ))}
        </div>
      ),
    },
    {
      id: 'experience',
      title: '🚀 Experience',
      content:
        'Details of previous roles, achievements, and impact metrics go here — a journey of growth, leadership, and innovation.',
    },
    {
      id: 'case-studies',
      title: '📚 Case Studies',
      content: (
        <ul className="flex flex-wrap justify-center gap-6 text-lg">
          {['Netflix', 'Instagram', 'Google Maps'].map((project) => (
            <li
              key={project}
              className="px-5 py-2 border border-red-500 rounded-full hover:bg-red-600 hover:text-white transition-all shadow-md hover:shadow-xl"
            >
              {project}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'certifications',
      title: '🎓 Certifications',
      content:
        'Showcase your learning milestones and credentials — celebrating continuous growth and skill mastery.',
    },
  ]

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-700 ${
        darkMode
          ? 'bg-gradient-to-b from-black via-gray-900 to-red-950 text-white'
          : 'bg-gradient-to-b from-white via-gray-100 to-red-100 text-black'
      }`}
    >
      {!showWelcome && (
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="fixed top-5 right-5 z-50 rounded-full bg-red-600 text-white px-4 py-2 hover:bg-red-700 transition-all shadow-lg"
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      )}

      {/* Welcome Screen */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 flex flex-col items-center justify-center z-40 bg-gradient-to-b from-black to-red-900 text-white"
          >
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              numberOfPieces={180}
              gravity={0.25}
              recycle={false}
            />

            <motion.h1
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 1.2, type: 'tween', ease: 'easeInOut' }}
              className="text-7xl font-black text-red-500 drop-shadow-[0_0_40px_rgba(255,0,0,0.8)] mb-6"
            >
              Hey There!
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-4xl font-semibold text-white mb-12"
            >
              Welcome to my portfolio 😊
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sections */}
      {!showWelcome && (
        <div className="snap-y snap-mandatory h-screen overflow-scroll scroll-smooth">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="snap-start flex flex-col items-center justify-center h-screen p-8 md:p-16 text-center relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-red-500 mb-6 flex items-center justify-center gap-3">
                {section.title}
              </h2>
              <div className="max-w-4xl text-lg opacity-90 leading-relaxed whitespace-pre-line">
                {section.content}
              </div>

              {index < sections.length - 1 && (
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute bottom-8 text-gray-400"
                >
                  <ChevronDown className="w-8 h-8 mx-auto" />
                  <p className="text-xs tracking-wider">Scroll down</p>
                </motion.div>
              )}
            </motion.section>
          ))}

          <footer className="text-center py-10 border-t border-red-500 bg-black/30">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Lakshmi Sruthi — Crafted with ❤️
            </p>
          </footer>
        </div>
      )}
    </div>
  )
}
