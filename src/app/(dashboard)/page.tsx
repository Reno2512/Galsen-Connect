import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Welcome Section */}
      <header className="mb-10 relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark p-8 shadow-sm border border-neutral-light dark:border-neutral-dark">
        {/* Decorative Pattern Overlay */}
        <div className="absolute inset-0 bg-[image:var(--image-pattern)] opacity-10 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-neutral-500 dark:text-neutral-400 font-medium mb-1">Mardi, 24 Octobre 2023</p>
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Bonjour, <span className="text-primary">Moussa</span>
            </h1>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300 max-w-xl">
              Bienvenue sur votre espace unifié. Vous avez <span className="font-semibold text-secondary">2 notifications</span> importantes concernant vos démarches.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="bg-surface-light dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark text-neutral-700 dark:text-neutral-200 px-4 py-2.5 rounded-lg font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition shadow-sm flex items-center gap-2">
              <span className="material-icons-outlined text-sm">history</span>
              Historique
            </button>
            <Link href="/suivi-passeport" className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-medium transition shadow-lg shadow-primary/30 flex items-center gap-2">
              <span className="material-icons-round text-sm">add</span>
              Nouvelle demande
            </Link>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Priority Widget & Services (Takes up 2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Priority Widget: Dossiers en cours */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <span className="material-icons-round text-primary">folder_open</span>
                Mes Dossiers en cours
              </h2>
              <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark hover:underline">Voir tout</a>
            </div>
            {/* Active Application Card */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-neutral-light dark:border-neutral-dark shadow-sm relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div> {/* Gold Status Indicator */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    En traitement
                  </span>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Renouvellement Passeport Ordinaire</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">N° Dossier: SN-PASS-2023-8892</p>
                </div>
                <div className="mt-4 sm:mt-0 flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border-2 border-surface-light dark:border-surface-dark text-primary">
                    <span className="material-icons-round text-lg">fingerprint</span>
                  </div>
                </div>
              </div>
              {/* Progress Bar Section */}
              <div className="bg-neutral-50 dark:bg-neutral-800/50 rounded-lg p-4">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-1">Status actuel</span>
                    <span className="text-sm font-bold text-neutral-800 dark:text-neutral-200">Étape 2/4 - Validation Biométrique</span>
                  </div>
                  <span className="text-lg font-bold text-primary">50%</span>
                </div>
                <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-primary h-2.5 rounded-full" style={{ width: "50%" }}></div>
                </div>
                <p className="text-xs text-neutral-500 mt-2 flex items-center gap-1">
                  <span className="material-icons-round text-base text-secondary">info</span>
                  Rendez-vous confirmé pour le 26 Octobre à 09:30 - Direction de la Police des Étrangers
                </p>
                <div className="mt-3 text-right">
                    <Link href="/suivi-passeport" className="text-xs font-medium text-primary hover:text-primary-dark hover:underline">
                        Voir les détails &rarr;
                    </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Access Grid */}
          <section>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="material-icons-round text-primary">grid_view</span>
              Accès Rapide
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
              {/* Identity Card */}
              <Link href="/profil" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-neutral-light dark:border-neutral-dark hover:shadow-md hover:border-primary/50 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-green-50 dark:bg-green-900/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-outlined text-2xl">badge</span>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">Identité & État Civil</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-2">Carte d'identité, extraits de naissance, certificat de résidence.</p>
                </div>
              </Link>
              {/* Taxes Card */}
              <Link href="#" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-neutral-light dark:border-neutral-dark hover:shadow-md hover:border-primary/50 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-outlined text-2xl">calculate</span>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">Impôts & Taxes</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-2">Déclarations fiscales, vignettes, taxes foncières.</p>
                </div>
              </Link>
              {/* Business Card */}
              <Link href="/entreprise" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-neutral-light dark:border-neutral-dark hover:shadow-md hover:border-primary/50 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-outlined text-2xl">business_center</span>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">Entreprise & Emploi</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-2">Création d'entreprise, NINEA, permis de travail.</p>
                </div>
              </Link>
              {/* Land Card */}
              <Link href="/coffre-fort" className="group bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-neutral-light dark:border-neutral-dark hover:shadow-md hover:border-primary/50 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-outlined text-2xl">terrain</span>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 dark:text-white group-hover:text-primary transition-colors">Foncier & Habitat</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 line-clamp-2">Titres fonciers, permis de construire, cadastre.</p>
                </div>
              </Link>
            </div>
          </section>
        </div>

        {/* Right Column: Info & Calendar */}
        <aside className="space-y-8">
          {/* Info Widget */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-neutral-light dark:border-neutral-dark p-6 shadow-sm">
            <h3 className="font-bold text-neutral-900 dark:text-white mb-4 flex items-center justify-between">
              Annonces Officielles
              <span className="text-xs bg-neutral-100 dark:bg-neutral-800 text-neutral-500 px-2 py-1 rounded">Récents</span>
            </h3>
            <div className="space-y-4">
              <article className="flex gap-3 items-start pb-4 border-b border-neutral-100 dark:border-neutral-800 last:border-0 last:pb-0">
                <div className="mt-1 min-w-[4px] h-10 bg-primary rounded-full"></div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary cursor-pointer transition-colors">Numérisation des Actes d'État Civil</h4>
                  <p className="text-xs text-neutral-500 mt-1">Le service est désormais disponible dans toutes les mairies de Dakar.</p>
                  <span className="text-[10px] text-neutral-400 mt-2 block">Il y a 2 heures</span>
                </div>
              </article>
              <article className="flex gap-3 items-start pb-4 border-b border-neutral-100 dark:border-neutral-800 last:border-0 last:pb-0">
                <div className="mt-1 min-w-[4px] h-10 bg-secondary rounded-full"></div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary cursor-pointer transition-colors">Paiement des taxes foncières</h4>
                  <p className="text-xs text-neutral-500 mt-1">Date limite de paiement sans pénalité le 31 Octobre.</p>
                  <span className="text-[10px] text-neutral-400 mt-2 block">Il y a 1 jour</span>
                </div>
              </article>
            </div>
            <button className="w-full mt-5 text-sm text-neutral-600 dark:text-neutral-400 font-medium py-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
              Voir toutes les annonces
            </button>
          </div>

          {/* Documents Widget */}
          <div className="bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center shadow-sm text-primary">
                <span className="material-icons-round">cloud_download</span>
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 dark:text-white text-sm">Mes Documents</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Accès hors ligne</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded hover:bg-primary/10 transition-colors cursor-pointer group">
                <div className="flex items-center gap-2">
                  <span className="material-icons-outlined text-neutral-400 group-hover:text-primary text-sm">description</span>
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">CNI Numérisée</span>
                </div>
                <span className="material-icons-round text-neutral-400 text-sm">download</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded hover:bg-primary/10 transition-colors cursor-pointer group">
                <div className="flex items-center gap-2">
                  <span className="material-icons-outlined text-neutral-400 group-hover:text-primary text-sm">description</span>
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Permis de conduire</span>
                </div>
                <span className="material-icons-round text-neutral-400 text-sm">download</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Floating Action Button (Chatbot) */}
      <div className="fixed bottom-8 right-8 z-50 group">
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 w-max max-w-xs transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none">
          <div className="bg-neutral-800 text-white text-xs px-3 py-2 rounded shadow-lg">
            Besoin d'aide ? Discutez avec Gaïndé
          </div>
        </div>
        <button className="w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg hover:shadow-xl shadow-primary/40 flex items-center justify-center transition-all duration-300 transform hover:scale-105 active:scale-95">
          <span className="material-icons-round text-2xl">smart_toy</span>
        </button>
      </div>
    </div>
  );
}
