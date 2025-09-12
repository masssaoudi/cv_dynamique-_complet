export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Développement Web",
      skills: [
        { name: "Front-End (Vue.js, React, Svelte)", level: 85 },
        { name: "Back-End (FastAPI, Node.js)", level: 80 },
        { name: "Bases de données (PostgreSQL, MongoDB)", level: 75 },
        { name: "Docker & DevOps", level: 70 },
        { name: "HTML/CSS/JavaScript", level: 90 }
      ]
    },
    {
      title: "Compétences Techniques",
      skills: [
        { name: "Recherche scientifique", level: 95 },
        { name: "Électrochimie des polymères", level: 90 },
        { name: "Catalyse pétrochimique", level: 85 },
        { name: "Gestion de projet", level: 80 },
        { name: "Enseignement", level: 90 }
      ]
    },
    {
      title: "Soft Skills",
      skills: [
        { name: "Autonomie & Autodidacte", level: 95 },
        { name: "Pédagogie", level: 90 },
        { name: "Management d'équipe", level: 85 },
        { name: "Entrepreneuriat", level: 80 },
        { name: "Polyvalence", level: 90 }
      ]
    }
  ];

  return (
    <section id="competences" className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Mes Compétences
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Un aperçu de mes compétences techniques et de mon niveau de maîtrise
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
