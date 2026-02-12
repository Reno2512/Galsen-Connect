import Image from "next/image";

export default function EnterprisePage() {
  return (
    <div className="flex flex-col h-full">
        {/* Top Header */}
        <header className="sticky top-0 z-10 backdrop-blur-md bg-white/70 dark:bg-surface-dark/70 border-b border-neutral-light dark:border-neutral-dark px-6 py-4 flex justify-between items-center">
            <div className="hidden md:block">
                <h2 className="text-xl font-bold text-neutral-800 dark:text-white">Bonjour, Diop & Fils</h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Gérez votre identité numérique et vos démarches.</p>
            </div>
            <div className="flex items-center gap-4 ml-auto">
                <button className="relative p-2 text-neutral-500 hover:bg-neutral-light dark:hover:bg-neutral-dark rounded-full transition-colors">
                    <span className="material-icons">notifications</span>
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-background-dark rounded-full"></span>
                </button>
                <div className="flex items-center gap-3 pl-4 border-l border-neutral-light dark:border-neutral-dark">
                    <Image
                        alt="Profile"
                        className="w-10 h-10 rounded-full border-2 border-white dark:border-surface-dark shadow-sm object-cover"
                        src="/images/avatar.jpg"
                        width={40}
                        height={40}
                    />
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-semibold leading-tight text-neutral-900 dark:text-white">Moussa Diop</p>
                        <p className="text-xs text-neutral-500">Gérant</p>
                    </div>
                </div>
            </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto space-y-8 w-full">
            {/* Alert/Notification Banner */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg p-4 flex items-start gap-3">
                <span className="material-icons text-blue-600 dark:text-blue-400 mt-0.5">info</span>
                <div>
                    <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100">Déclaration annuelle</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">La période de déclaration fiscale est ouverte jusqu'au 31 Mars. <a href="#" className="underline hover:text-blue-800 font-medium">Commencer ma déclaration</a></p>
                </div>
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Identity & Status (2/3 width) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* NINEA Virtual Card Section */}
                    <div className="relative group perspective-1000">
                        <div className="flex justify-between items-end mb-4 px-1">
                            <h3 className="text-lg font-bold text-neutral-700 dark:text-neutral-200">Identité Commerciale</h3>
                            <button className="text-sm text-primary hover:text-primary-dark font-medium flex items-center gap-1">
                                <span className="material-icons text-base">file_download</span> Télécharger PDF
                            </button>
                        </div>
                        {/* The Card Itself */}
                        <div className="relative w-full aspect-[1.586/1] md:aspect-[2.5/1] bg-gradient-to-br from-neutral-900 to-neutral-800 dark:from-black dark:to-neutral-900 rounded-xl overflow-hidden shadow-2xl transition-transform transform hover:scale-[1.01] duration-300">
                            {/* Abstract Background Pattern */}
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20"></div>
                            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary rounded-full blur-3xl opacity-20"></div>

                            <div className="relative h-full p-6 md:p-8 flex flex-col justify-between text-white z-10">
                                {/* Card Header */}
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-white/10 backdrop-blur rounded flex items-center justify-center">
                                            <Image alt="Emblème du Sénégal" className="w-5 h-5 opacity-90" src="/images/emblem_white.png" width={20} height={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs opacity-70 uppercase tracking-widest font-semibold">République du Sénégal</p>
                                            <p className="text-[10px] opacity-50 uppercase tracking-wide">Carte d'Identification NINEA</p>
                                        </div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                        <span className="text-xs font-medium tracking-wide">ACTIF</span>
                                    </div>
                                </div>
                                {/* Card Body: NINEA Number */}
                                <div className="my-4">
                                    <p className="text-sm opacity-60 mb-1 font-mono uppercase">Numéro NINEA</p>
                                    <div className="flex items-center gap-4">
                                        <p className="text-2xl md:text-4xl font-mono font-bold tracking-widest text-white drop-shadow-md">
                                            0048921 2V3
                                        </p>
                                        <button className="text-white/50 hover:text-white transition-colors">
                                            <span className="material-icons text-lg">content_copy</span>
                                        </button>
                                    </div>
                                </div>
                                {/* Card Footer: Details */}
                                <div className="flex justify-between items-end">
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[10px] opacity-60 uppercase font-bold tracking-wider">Raison Sociale</p>
                                            <p className="text-lg md:text-xl font-semibold tracking-wide">ENTREPRISE DIOP & FILS</p>
                                        </div>
                                        <div className="flex gap-8">
                                            <div>
                                                <p className="text-[10px] opacity-60 uppercase font-bold tracking-wider">RC / RCCM</p>
                                                <p className="text-sm font-mono opacity-90">SN-DKR-2023-A-1234</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] opacity-60 uppercase font-bold tracking-wider">Date d'émission</p>
                                                <p className="text-sm font-mono opacity-90">12/03/2023</p>
                                            </div>
                                        </div>
                                    </div>
                                    {/* QR Code Area */}
                                    <div className="bg-white p-2 rounded-lg shadow-lg">
                                        <Image alt="QR Code" className="w-16 h-16 md:w-20 md:h-20 object-contain" src="/images/qr_code.png" width={80} height={80} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions Grid */}
                    <div>
                        <h3 className="text-lg font-bold text-neutral-700 dark:text-neutral-200 mb-4 px-1">Actions Rapides</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Primary Action */}
                            <button className="group relative overflow-hidden bg-primary hover:bg-primary-dark text-white p-6 rounded-xl text-left transition-all shadow-lg shadow-primary/20 flex flex-col justify-between h-40">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                    <span className="material-icons text-8xl">storefront</span>
                                </div>
                                <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center backdrop-blur-sm mb-4">
                                    <span className="material-icons">add_business</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg leading-tight mb-1">Réserver un nom commercial</h4>
                                    <p className="text-xs text-white/80">Protéger votre marque dès maintenant.</p>
                                </div>
                            </button>
                            {/* Secondary Action 1 */}
                            <button className="group bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary/50 dark:hover:border-primary/50 p-6 rounded-xl text-left transition-all hover:shadow-md flex flex-col justify-between h-40">
                                <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                    <span className="material-icons">edit_document</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-neutral-800 dark:text-white text-lg leading-tight mb-1">Modifier dossier</h4>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400">Changement d'adresse ou d'activité.</p>
                                </div>
                            </button>
                            {/* Secondary Action 2 */}
                            <button className="group bg-white dark:bg-surface-dark border border-neutral-light dark:border-neutral-dark hover:border-primary/50 dark:hover:border-primary/50 p-6 rounded-xl text-left transition-all hover:shadow-md flex flex-col justify-between h-40">
                                <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                    <span className="material-icons">verified_user</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-neutral-800 dark:text-white text-lg leading-tight mb-1">Attestation</h4>
                                    <p className="text-xs text-neutral-500 dark:text-neutral-400">Demander une attestation de régularité.</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Widgets (1/3 width) */}
                <div className="space-y-6">
                    {/* Fiscal Status Widget */}
                    <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-neutral-light dark:border-neutral-dark p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-neutral-700 dark:text-neutral-200">Situation Fiscale</h3>
                            <button className="text-neutral-400 hover:text-primary"><span className="material-icons">more_horiz</span></button>
                        </div>
                        <div className="flex flex-col items-center justify-center py-4">
                            <div className="relative mb-4">
                                {/* Status Circle */}
                                <div className="w-24 h-24 rounded-full border-4 border-neutral-light dark:border-neutral-dark flex items-center justify-center relative">
                                    <span className="material-icons text-4xl text-primary">check_circle</span>
                                    <svg className="absolute inset-0 transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" fill="none" r="46" stroke="#17cf73" strokeDasharray="290" strokeDashoffset="0" strokeLinecap="round" strokeWidth="4"></circle>
                                    </svg>
                                </div>
                                <div className="absolute bottom-0 right-0 bg-white dark:bg-surface-dark rounded-full p-1 shadow-sm border border-neutral-light dark:border-neutral-dark">
                                    <div className="w-4 h-4 bg-primary rounded-full animate-pulse"></div>
                                </div>
                            </div>
                            <h4 className="text-xl font-bold text-neutral-800 dark:text-white mb-1">À jour</h4>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center">Aucune irrégularité détectée.<br/>Vous êtes en règle.</p>
                        </div>
                        <div className="mt-6 pt-6 border-t border-neutral-light dark:border-neutral-dark">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-neutral-500 dark:text-neutral-400">Prochaine échéance</span>
                                <span className="font-semibold text-neutral-800 dark:text-white">15 Mars 2024</span>
                            </div>
                            <div className="flex justify-between items-center text-sm mt-2">
                                <span className="text-neutral-500 dark:text-neutral-400">Montant estimé</span>
                                <span className="font-semibold text-neutral-800 dark:text-white">75.000 FCFA</span>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-2.5 px-4 bg-primary/10 hover:bg-primary/20 text-primary font-medium rounded-lg transition-colors text-sm">
                            Voir détails fiscaux
                        </button>
                    </div>

                    {/* Recent Activity / Timeline */}
                    <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-neutral-light dark:border-neutral-dark p-6">
                        <h3 className="font-bold text-neutral-700 dark:text-neutral-200 mb-4">Activités Récentes</h3>
                        <div className="space-y-4">
                            {/* Item 1 */}
                            <div className="flex gap-3">
                                <div className="flex flex-col items-center">
                                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                                    <div className="w-px h-full bg-neutral-light dark:bg-neutral-dark my-1"></div>
                                </div>
                                <div className="pb-4">
                                    <p className="text-sm font-medium text-neutral-800 dark:text-white">Renouvellement NINEA</p>
                                    <p className="text-xs text-neutral-500 mt-0.5">Demande approuvée</p>
                                    <p className="text-[10px] text-neutral-400 mt-1">Hier, 14:30</p>
                                </div>
                            </div>
                            {/* Item 2 */}
                            <div className="flex gap-3">
                                <div className="flex flex-col items-center">
                                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600 mt-2"></div>
                                    <div className="w-px h-full bg-neutral-light dark:bg-neutral-dark my-1"></div>
                                </div>
                                <div className="pb-4">
                                    <p className="text-sm font-medium text-neutral-800 dark:text-white">Paiement Taxe Municipale</p>
                                    <p className="text-xs text-neutral-500 mt-0.5">Reçu #TX-9921</p>
                                    <p className="text-[10px] text-neutral-400 mt-1">28 Fév 2024</p>
                                </div>
                            </div>
                            {/* Item 3 */}
                            <div className="flex gap-3">
                                <div className="flex flex-col items-center">
                                    <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600 mt-2"></div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-neutral-800 dark:text-white">Connexion</p>
                                    <p className="text-xs text-neutral-500 mt-0.5">Nouvel appareil détecté</p>
                                    <p className="text-[10px] text-neutral-400 mt-1">20 Fév 2024</p>
                                </div>
                            </div>
                        </div>
                        <button className="w-full mt-2 text-xs text-neutral-500 hover:text-primary transition-colors font-medium">
                            Voir tout l'historique
                        </button>
                    </div>
                </div>
            </div>

            {/* Help FAB */}
            <button className="fixed bottom-6 right-6 w-14 h-14 bg-neutral-900 dark:bg-primary text-white rounded-full shadow-xl shadow-neutral-900/20 hover:scale-105 transition-transform flex items-center justify-center z-50">
                <span className="material-icons">headset_mic</span>
            </button>
        </div>
    </div>
  );
}
