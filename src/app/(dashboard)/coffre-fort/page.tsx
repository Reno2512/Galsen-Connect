import Link from "next/link";

export default function DigitalSafePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Desktop Header & Toolbar */}
      <div className="hidden lg:flex items-center justify-between mb-8 sticky top-0 z-10 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90 bg-background-light dark:bg-background-dark py-4 -mx-8 px-8 border-b border-neutral-light/50 dark:border-neutral-dark/50">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Mon Coffre-fort Numérique</h1>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">Gérez vos documents administratifs officiels en toute sécurité.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-lg">search</span>
            <input
                className="pl-10 pr-4 py-2.5 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 shadow-sm text-neutral-800 dark:text-white"
                placeholder="Rechercher un document..."
                type="text"
            />
          </div>
          <Link href="/suivi-passeport" className="bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-lg shadow-primary/30 transition-all hover:scale-105">
            <span className="material-icons text-lg">add</span>
            Nouvelle demande
          </Link>
        </div>
      </div>

      <div className="space-y-8">
        {/* Once Only Banner */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="bg-primary/10 p-3 rounded-full flex-shrink-0 text-primary">
            <span className="material-icons">sync_alt</span>
          </div>
          <div className="flex-1 z-10">
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">Principe « Dites-le-nous une fois »</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              Vos informations sont automatiquement synchronisées entre les ministères. Vous n'avez pas besoin de soumettre à nouveau ces documents pour vos démarches administratives actuelles.
            </p>
          </div>
          <button className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">
            <span className="material-icons">close</span>
          </button>
        </div>

        {/* Categories Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg text-sm font-medium whitespace-nowrap">Tous</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark text-neutral-600 dark:text-neutral-300 hover:border-primary/50 hover:text-primary rounded-lg text-sm font-medium whitespace-nowrap transition-colors">Identité</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark text-neutral-600 dark:text-neutral-300 hover:border-primary/50 hover:text-primary rounded-lg text-sm font-medium whitespace-nowrap transition-colors">Foncier & Habitat</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark text-neutral-600 dark:text-neutral-300 hover:border-primary/50 hover:text-primary rounded-lg text-sm font-medium whitespace-nowrap transition-colors">État Civil</button>
          <button className="px-4 py-2 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark text-neutral-600 dark:text-neutral-300 hover:border-primary/50 hover:text-primary rounded-lg text-sm font-medium whitespace-nowrap transition-colors">Santé</button>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {/* Card 1: National ID */}
          <div className="group bg-white dark:bg-surface-dark rounded-xl border border-neutral-light dark:border-neutral-dark shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <span className="material-icons text-2xl">badge</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Vérifié
                </span>
              </div>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Carte Nationale d'Identité</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">CEDEAO / Biométrique</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">N° Identification</span>
                  <span className="font-medium font-mono text-neutral-700 dark:text-neutral-200">1 759 1992 00145</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Expire le</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">12 Mai 2030</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-neutral-light dark:border-neutral-dark bg-neutral-50/50 dark:bg-neutral-800/50 rounded-b-xl flex gap-3">
              <button className="flex-1 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary text-neutral-700 dark:text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <span className="material-icons text-base">share</span>
                Partager
              </button>
              <button className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors shadow-md shadow-primary/20">
                <span className="material-icons text-base">qr_code_2</span>
                QR Code
              </button>
            </div>
          </div>

          {/* Card 2: Birth Certificate */}
          <div className="group bg-white dark:bg-surface-dark rounded-xl border border-neutral-light dark:border-neutral-dark shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-primary">
                  <span className="material-icons text-2xl">child_care</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Vérifié
                </span>
              </div>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Extrait de Naissance</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">Numérisé & Certifié</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Lieu de naissance</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">Dakar, Plateau</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Date d'émission</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">14 Juin 2023</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-neutral-light dark:border-neutral-dark bg-neutral-50/50 dark:bg-neutral-800/50 rounded-b-xl flex gap-3">
              <button className="flex-1 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary text-neutral-700 dark:text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <span className="material-icons text-base">share</span>
                Partager
              </button>
              <button className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors shadow-md shadow-primary/20">
                <span className="material-icons text-base">qr_code_2</span>
                QR Code
              </button>
            </div>
          </div>

          {/* Card 3: Residence Certificate */}
          <div className="group bg-white dark:bg-surface-dark rounded-xl border border-neutral-light dark:border-neutral-dark shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-lg bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
                  <span className="material-icons text-2xl">home</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Vérifié
                </span>
              </div>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Certificat de Résidence</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">Commune de Mermoz-Sacré-Cœur</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Validité</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">6 Mois</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Dernière mise à jour</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">Il y a 2 jours</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-neutral-light dark:border-neutral-dark bg-neutral-50/50 dark:bg-neutral-800/50 rounded-b-xl flex gap-3">
              <button className="flex-1 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary text-neutral-700 dark:text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <span className="material-icons text-base">share</span>
                Partager
              </button>
              <button className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors shadow-md shadow-primary/20">
                <span className="material-icons text-base">qr_code_2</span>
                QR Code
              </button>
            </div>
          </div>

          {/* Card 4: Land Title */}
          <div className="group bg-white dark:bg-surface-dark rounded-xl border border-neutral-light dark:border-neutral-dark shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <span className="material-icons text-2xl">landscape</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-600">
                  <span className="material-icons text-[10px]">lock</span>
                  Sécurisé
                </span>
              </div>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-white mb-1 group-hover:text-primary transition-colors">Titre Foncier</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">Parcelle Lot N°42B - Diamniadio</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Superficie</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-200">250 m²</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 dark:text-neutral-400">Statut</span>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">En Règle</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-neutral-light dark:border-neutral-dark bg-neutral-50/50 dark:bg-neutral-800/50 rounded-b-xl flex gap-3">
              <button className="flex-1 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary text-neutral-700 dark:text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <span className="material-icons text-base">visibility</span>
                Voir
              </button>
              <button className="flex-1 bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary text-neutral-700 dark:text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <span className="material-icons text-base">download</span>
                PDF
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Activités Récentes</h2>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-neutral-light dark:border-neutral-dark overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-neutral-50 dark:bg-neutral-900/50 text-neutral-500 dark:text-neutral-400 uppercase tracking-wider text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-4">Document</th>
                    <th className="px-6 py-4">Action</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Destinataire</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-700">
                  <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">Extrait de Naissance</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded text-xs font-medium">
                        Partagé
                      </span>
                    </td>
                    <td className="px-6 py-4 text-neutral-500 dark:text-neutral-400">Aujourd'hui, 10:45</td>
                    <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300">Ministère de l'Éducation</td>
                  </tr>
                  <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">Certificat de Résidence</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded text-xs font-medium">
                        Généré (QR)
                      </span>
                    </td>
                    <td className="px-6 py-4 text-neutral-500 dark:text-neutral-400">Hier, 16:30</td>
                    <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300">Usage Personnel</td>
                  </tr>
                  <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-neutral-900 dark:text-white">Titre Foncier</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 px-2 py-0.5 rounded text-xs font-medium">
                        Consulté
                      </span>
                    </td>
                    <td className="px-6 py-4 text-neutral-500 dark:text-neutral-400">12 Oct 2023</td>
                    <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300">Banque Atlantique</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-neutral-light dark:border-neutral-dark flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400 dark:text-neutral-500 gap-4">
          <p>© 2023 République du Sénégal. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-primary transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-primary transition-colors">Aide</a>
          </div>
        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      <button className="fixed bottom-6 right-6 lg:hidden w-14 h-14 bg-primary text-white rounded-full shadow-xl shadow-primary/40 flex items-center justify-center z-50">
        <span className="material-icons text-2xl">add</span>
      </button>
    </div>
  );
}
