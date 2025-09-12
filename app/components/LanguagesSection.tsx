export default function LanguagesSection() {
  const languages = [
    {
      name: "Français",
      level: "Natif",
      proficiency: 100,
      description: "Langue maternelle - Communication professionnelle et technique"
    },
    {
      name: "Anglais",
      level: "Avancé",
      proficiency: 85,
      description: "Maîtrise technique et professionnelle - Documentation, communication internationale"
    },
    {
      name: "Arabe",
      level: "Intermédiaire",
      proficiency: 70,
      description: "Communication courante et technique - Lecture et écriture"
    },
    {
      name: "Espagnol",
      level: "Débutant",
      proficiency: 40,
      description: "Notions de base - En cours d'apprentissage"
    }
  ];

  return (
    <section id="langues" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Langues
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Maîtrise des langues pour la communication internationale et technique
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {languages.map((language) => (
            <div key={language.name} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="text-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {language.name}
                </h3>
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {language.level}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Maîtrise
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {language.proficiency}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300 bg-blue-500"
                    style={{ width: `${language.proficiency}%` }}
                  ></div>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                {language.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
