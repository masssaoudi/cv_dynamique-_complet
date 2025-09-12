export default function CustomFooter() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Informations personnelles */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Massaoudi Mohammed
            </h3>
            <p className="text-gray-300 mb-4">
              Docteur en Sciences, entrepreneur polyvalent et développeur web passionné par les technologies modernes.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📍 11 Avenue John Fitzgerald Kennedy, Apt 11 F</p>
              <p>📍 33150 Cenon – France</p>
              <p>📧 mounmas832@gmail.com</p>
              <p>📱 0651802248</p>
            </div>
          </div>
          
          {/* Liens rapides */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#competences" className="text-gray-300 hover:text-white transition-colors">
                  Compétences
                </a>
              </li>
              <li>
                <a href="#experience" className="text-gray-300 hover:text-white transition-colors">
                  Expérience
                </a>
              </li>
              <li>
                <a href="#formation" className="text-gray-300 hover:text-white transition-colors">
                  Formation
                </a>
              </li>
              <li>
                <a href="#langues" className="text-gray-300 hover:text-white transition-colors">
                  Langues
                </a>
              </li>
              <li>
                <a href="#projets" className="text-gray-300 hover:text-white transition-colors">
                  Projets
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          {/* Réseaux sociaux et contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              Réseaux & Contact
            </h3>
            <div className="space-y-3">
              <a
                href="https://github.com/masssaoudi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <span className="mr-2">🐙</span>
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/massa-oudi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <span className="mr-2">💼</span>
                LinkedIn
              </a>
                              <a
                  href="mailto:mounmas832@gmail.com"
                  className="flex items-center text-gray-300 hover:text-white transition-colors"
                >
                  <span className="mr-2">📧</span>
                  Email
                </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Massaoudi Mohammed. Tous droits réservés.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Développé avec ❤️ et Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
