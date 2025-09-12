export default function ExperienceSection() {
  const experiences = [
    {
      id: 1,
      title: "Chef d'entreprise - Construction & Gestion de chantiers",
      company: "Entreprise personnelle",
      period: "2000 - Présent",
      description: "Gestion et pilotage de projets, management d'équipe, relation clients et fournisseurs. Direction complète d'opérations de construction.",
      technologies: ["Management", "Gestion de projet", "Construction", "Relation client"]
    },
    {
      id: 2,
      title: "Entrepreneur - Restauration & Transport TPMR",
      company: "Structures indépendantes",
      period: "2010 - 2020",
      description: "Création et gestion de structures indépendantes dans les services de restauration et transport de personnes à mobilité réduite.",
      technologies: ["Entrepreneuriat", "Gestion d'entreprise", "Services", "Transport"]
    },
    {
      id: 3,
      title: "Enseignant - Sciences Physiques",
      company: "Établissements scolaires",
      period: "1995 - 2005",
      description: "Encadrement pédagogique, préparation et animation de cours, accompagnement des élèves en sciences physiques.",
      technologies: ["Pédagogie", "Sciences physiques", "Encadrement", "Formation"]
    },
    {
      id: 4,
      title: "Développeur Web - Freelance & Projets personnels",
      company: "Projets autonomes",
      period: "2020 - Présent",
      description: "Développement d'applications modernes : gestion des émotions (Modèle Sphérique), gestion des tâches (SyncTasks), intégration d'IA, API et bases de données.",
      technologies: ["Vue.js", "React", "FastAPI", "PostgreSQL", "MongoDB", "Docker"]
    }
  ];

  return (
    <section id="experience" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Mon Expérience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Mon parcours professionnel diversifié et mes réalisations dans différents domaines
          </p>
        </div>
        
        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <div key={experience.id} className="relative">
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
              )}
              
              <div className="flex items-start space-x-6">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {experience.id}
                </div>
                
                {/* Content */}
                <div className="flex-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {experience.title}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400 mt-2 sm:mt-0">
                      {experience.period}
                    </span>
                  </div>
                  
                  <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-3">
                    {experience.company}
                  </p>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {experience.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
