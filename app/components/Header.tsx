import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Photo circulaire */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image
              src="/photo-cv.jpg"
              alt="Photo de profil"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        
        {/* Nom et prénom centrés */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Massaoudi Mohammed
        </h1>
        
        {/* Titre professionnel */}
        <p className="text-xl md:text-2xl text-blue-100 mb-6">
          Docteur en Sciences & Développeur Web Full Stack
        </p>
        
        {/* Description courte */}
        <p className="text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Expert en électrochimie des polymères et catalyse pétrochimique, 
          entrepreneur polyvalent et développeur web passionné par les technologies modernes.
        </p>
        
        {/* Coordonnées */}
        <div className="mt-6 text-blue-100 text-sm">
          <p>📍 11 Avenue John Fitzgerald Kennedy, Apt 11 F, 33150 Cenon – France</p>
        </div>
        
        {/* Boutons d'action */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projets"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Voir mes projets
          </a>
          <a
            href="#contact"
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
          >
            Me contacter
          </a>
        </div>
      </div>
    </header>
  );
}
