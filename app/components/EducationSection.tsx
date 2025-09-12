export default function EducationSection() {
  const education = [
    {
      id: 1,
      degree: "Doctorat ès-Sciences - Électrochimie des polymères",
      school: "Université de Rennes 1",
      period: "1995",
      description: "Thèse de doctorat en électrochimie des polymères, recherche fondamentale et appliquée.",
      achievements: ["Recherche en électrochimie", "Publication scientifique", "Expertise en polymères"]
    },
    {
      id: 2,
      degree: "DEA Catalyse Hétérogène - Zéolites",
      school: "Université de Rennes 1",
      period: "1993",
      description: "Diplôme d'Études Approfondies en catalyse hétérogène, spécialisation en zéolites pour le craquage et hydrocraquage pétrochimique.",
      achievements: ["Spécialisation en catalyse", "Recherche pétrochimique", "Expertise en zéolites"]
    },
    {
      id: 3,
      degree: "Diplôme de base Développement Web",
      school: "CNAM Bordeaux",
      period: "2020",
      description: "Formation de base en développement web au Conservatoire National des Arts et Métiers de Bordeaux.",
      achievements: ["Bases du développement web", "HTML/CSS/JavaScript", "Introduction aux frameworks"]
    },
    {
      id: 4,
      degree: "Apprentissage autodidacte en développement informatique",
      school: "Formation continue personnelle",
      period: "2020 - Présent",
      description: "Formation continue en autodidacte : Full-Stack, IA, Cloud, Dockerisation, frameworks modernes.",
      achievements: ["Vue.js, React, Svelte", "FastAPI, Node.js", "PostgreSQL, MongoDB", "Docker & DevOps"]
    }
  ];

  return (
    <section id="formation" className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ma Formation
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Mon parcours académique et mes diplômes en sciences et développement informatique
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((item) => (
            <div key={item.id} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {item.degree}
                </h3>
                <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-1">
                  {item.school}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.period}
                </p>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-center leading-relaxed">
                {item.description}
              </p>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                  Réalisations :
                </h4>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  {item.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
