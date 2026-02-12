import Link from "next/link";
import Image from "next/image";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb / Title */}
      <div className="mb-8">
        <nav className="flex text-sm text-neutral-500 dark:text-neutral-400 mb-2">
          <Link href="/" className="hover:text-primary cursor-pointer">Accueil</Link>
          <span className="mx-2">/</span>
          <span className="text-neutral-800 dark:text-white font-medium">Profil & Confidentialité</span>
        </nav>
        <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white">Profil Citoyen</h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">Gérez votre identité numérique et vos préférences de confidentialité.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column: Identity Card */}
        <div className="lg:col-span-1 space-y-6">
          {/* Identity Card */}
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-neutral-light dark:border-neutral-dark overflow-hidden relative">
            <div className="h-24 bg-gradient-to-r from-primary/20 to-emerald-600/20 w-full absolute top-0 left-0"></div>
            <div className="pt-12 px-6 pb-6 relative text-center">
              <div className="relative inline-block">
                <Image
                    alt="Portrait d'une femme sénégalaise souriante"
                    className="w-24 h-24 rounded-full border-4 border-white dark:border-surface-dark object-cover shadow-md mx-auto"
                    src="/images/aminata.jpg"
                    width={96}
                    height={96}
                />
                <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1 border-2 border-white dark:border-surface-dark" title="Identité Vérifiée">
                  <span className="material-icons text-[14px] flex">verified</span>
                </div>
              </div>
              <h2 className="mt-4 text-xl font-bold text-neutral-900 dark:text-white">Aminata Diop</h2>
              <div className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
                Citoyen Vérifié
              </div>
              <div className="mt-6 border-t border-neutral-100 dark:border-neutral-800 pt-4 text-left">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wide font-semibold">Numéro d'Identification (NIN)</p>
                    <p className="font-mono text-sm text-neutral-700 dark:text-neutral-300 mt-1">1 765 1990 01234</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wide font-semibold">Email</p>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-1">a.diop@exemple.sn</p>
                  </div>
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wide font-semibold">Téléphone</p>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-1">+221 77 123 45 67</p>
                  </div>
                </div>
              </div>
              <button className="mt-6 w-full py-2 px-4 border border-neutral-300 dark:border-neutral-700 rounded-lg text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                Modifier mes infos
              </button>
            </div>
          </div>
          {/* Quick Links Card */}
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-neutral-light dark:border-neutral-dark p-4">
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-3 px-2">Accès Rapide</h3>
            <nav className="space-y-1">
              <a href="#" className="flex items-center justify-between px-2 py-2 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg group">
                <div className="flex items-center gap-3">
                  <span className="material-icons text-neutral-400 group-hover:text-primary transition-colors text-[20px]">history</span>
                  <span className="text-sm">Historique des paiements</span>
                </div>
                <span className="material-icons text-neutral-300 text-[16px]">chevron_right</span>
              </a>
              <a href="#" className="flex items-center justify-between px-2 py-2 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg group">
                <div className="flex items-center gap-3">
                  <span className="material-icons text-neutral-400 group-hover:text-primary transition-colors text-[20px]">folder</span>
                  <span className="text-sm">Documents Officiels</span>
                </div>
                <span className="material-icons text-neutral-300 text-[16px]">chevron_right</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Right Column: Settings & Privacy */}
        <div className="lg:col-span-2 space-y-6">
          {/* Data Privacy Section (Key Feature) */}
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-neutral-light dark:border-neutral-dark overflow-hidden">
            <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <span className="material-icons text-primary">security</span>
                  Confidentialité et Données
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Gérez comment vos données sont partagées entre les services de l'État.</p>
              </div>
              <Image alt="Senegal Flag Icon" className="w-8 h-8 opacity-80 hidden sm:block" src="/images/flag_icon.png" width={32} height={32} />
            </div>
            <div className="p-6 space-y-8">
              {/* The Sovereignty Toggle */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-primary/5 dark:bg-primary/10 p-4 rounded-lg border border-primary/20">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Partage de données inter-services</h4>
                    <span className="material-icons text-neutral-400 text-[16px] cursor-help" title="Permet aux administrations de consulter vos informations vérifiées pour simplifier vos démarches.">help_outline</span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Autoriser l'administration à réutiliser vos données certifiées (État Civil, Domicile) pour pré-remplir vos démarches administratives.
                  </p>
                </div>
                <div className="flex items-center">
                  <label className="relative inline-flex items-center cursor-pointer group">
                    <input defaultChecked type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/30 dark:peer-focus:ring-primary/40 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                    <span className="ml-3 text-sm font-medium text-neutral-900 dark:text-neutral-300 hidden sm:block">Activé</span>
                  </label>
                </div>
              </div>
              {/* Compliance Details */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <input id="marketing" type="checkbox" className="w-4 h-4 text-primary bg-neutral-100 border-neutral-300 rounded focus:ring-primary dark:focus:ring-primary dark:ring-offset-neutral-800 dark:bg-neutral-700 dark:border-neutral-600" />
                  </div>
                  <label htmlFor="marketing" className="text-sm text-neutral-600 dark:text-neutral-300 cursor-pointer">
                    <span className="font-medium text-neutral-900 dark:text-white block">Notifications citoyennes</span>
                    Recevoir des alertes pour les échéances importantes (carte d'identité, passeport, impôts).
                  </label>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <input id="stats" defaultChecked type="checkbox" className="w-4 h-4 text-primary bg-neutral-100 border-neutral-300 rounded focus:ring-primary dark:focus:ring-primary dark:ring-offset-neutral-800 dark:bg-neutral-700 dark:border-neutral-600" />
                  </div>
                  <label htmlFor="stats" className="text-sm text-neutral-600 dark:text-neutral-300 cursor-pointer">
                    <span className="font-medium text-neutral-900 dark:text-white block">Amélioration du service public</span>
                    Contribuer des données anonymisées pour aider l'État à améliorer les services numériques.
                  </label>
                </div>
              </div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-800/50 px-6 py-3 border-t border-neutral-100 dark:border-neutral-800">
              <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="material-icons text-[14px]">lock</span>
                <span>Conforme à la loi sur la protection des données personnelles (CDP / RGPD).</span>
              </div>
            </div>
          </div>
          {/* Notification Settings */}
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-neutral-light dark:border-neutral-dark">
            <div className="p-6 border-b border-neutral-100 dark:border-neutral-800">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <span className="material-icons text-neutral-400">notifications</span>
                Paramètres de notifications
              </h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-neutral-900 dark:text-white">Email</p>
                  <p className="text-xs text-neutral-500">Pour les reçus et documents officiels</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked type="checkbox" className="sr-only peer" />
                  <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-neutral-900 dark:text-white">SMS</p>
                  <p className="text-xs text-neutral-500">Alertes urgentes et codes de sécurité (OTP)</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked type="checkbox" className="sr-only peer" />
                  <div className="w-9 h-5 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between opacity-50 cursor-not-allowed" title="Bientôt disponible">
                <div>
                  <p className="font-medium text-neutral-900 dark:text-white">WhatsApp</p>
                  <p className="text-xs text-neutral-500">Canal officiel du gouvernement</p>
                </div>
                <label className="relative inline-flex items-center">
                  <input disabled type="checkbox" className="sr-only peer" />
                  <div className="w-9 h-5 bg-neutral-200 rounded-full dark:bg-neutral-700 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 dark:border-gray-600"></div>
                </label>
              </div>
            </div>
          </div>
          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button className="px-6 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
              Annuler
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium shadow-sm hover:shadow-md transition-all flex items-center gap-2">
              <span className="material-icons text-[18px]">save</span>
              Enregistrer les modifications
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-light dark:border-neutral-dark mt-12 bg-white dark:bg-surface-dark py-8 rounded-xl">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            © 2024 Galsen Connect - République du Sénégal. Tous droits réservés.
          </p>
          <div className="mt-2 flex justify-center gap-4 text-xs text-neutral-400">
            <a href="#" className="hover:text-primary">Mentions Légales</a>
            <span>•</span>
            <a href="#" className="hover:text-primary">Politique de Confidentialité</a>
            <span>•</span>
            <a href="#" className="hover:text-primary">Accessibilité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
