import Link from "next/link";
import Image from "next/image";

export default function PassportTrackingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header Section */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">Suivi de demande</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">Passeport Biométrique Ordinaire</p>
        </div>
        <div className="bg-white dark:bg-surface-dark px-4 py-2 rounded-lg shadow-sm border border-primary/10 flex items-center gap-2">
          <span className="text-xs font-semibold uppercase text-primary tracking-wider">Dossier N°</span>
          <span className="text-neutral-900 dark:text-white font-mono font-medium">SN-2023-8492</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Timeline Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-lg shadow-primary/5 border border-primary/10 overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">État d'avancement</h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200">
                  Action requise
                </span>
              </div>

              {/* Vertical Timeline */}
              <div className="relative space-y-0">
                {/* Step 1: Completed */}
                <div className="timeline-item relative flex gap-6 pb-12">
                  <div className="absolute left-6 top-12 bottom-[-24px] w-0.5 bg-neutral-200 dark:bg-neutral-700 z-0"></div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center shadow-md shadow-primary/30">
                      <span className="material-icons text-white">check</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Pré-enrôlement</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Formulaire rempli et validé.</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">Effectué</span>
                        <p className="text-xs text-neutral-400 mt-1">12 Oct 2023</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2: Current / Active */}
                <div className="timeline-item relative flex gap-6 pb-12">
                  <div className="absolute left-6 top-12 bottom-[-24px] w-0.5 bg-neutral-200 dark:bg-neutral-700 z-0"></div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <div className="h-12 w-12 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg relative z-10">
                        <span className="material-icons text-white">payments</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Paiement du Timbre</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xs">Le paiement de la quittance est nécessaire pour poursuivre la procédure.</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-medium text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/40 px-2 py-1 rounded">En cours</span>
                      </div>
                    </div>
                    {/* Action embedded in timeline for context */}
                    <div className="mt-4 bg-background-light dark:bg-background-dark rounded-lg p-4 border border-dashed border-primary/30 flex flex-col sm:flex-row gap-4 items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="material-icons text-primary/60">receipt_long</span>
                        <div className="text-sm">
                          <p className="font-medium text-neutral-700 dark:text-neutral-300">Timbre Fiscal Numérique</p>
                          <p className="text-neutral-500 dark:text-neutral-500">Valide 1 an</p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-primary">20 000 FCFA</span>
                    </div>
                  </div>
                </div>

                {/* Step 3: Upcoming */}
                <div className="timeline-item relative flex gap-6 pb-12">
                  <div className="absolute left-6 top-12 bottom-[-24px] w-0.5 bg-neutral-200 dark:bg-neutral-700 z-0"></div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="h-12 w-12 rounded-full bg-neutral-100 dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                      <span className="material-icons text-neutral-400">fingerprint</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2 opacity-60">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Rendez-vous Enrôlement</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Prise d'empreintes et photo.</p>
                    <span className="text-xs mt-2 inline-block font-medium text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">À venir</span>
                  </div>
                </div>

                {/* Step 4: Upcoming */}
                <div className="timeline-item relative flex gap-6">
                  {/* Last item, no line */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="h-12 w-12 rounded-full bg-neutral-100 dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                      <span className="material-icons text-neutral-400">badge</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2 opacity-60">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Retrait</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Récupération du document.</p>
                    <span className="text-xs mt-2 inline-block font-medium text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">À venir</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="bg-background-light dark:bg-background-dark p-6 border-t border-primary/10 flex justify-end items-center gap-4">
              <span className="text-sm text-neutral-500 dark:text-neutral-400 hidden sm:inline">Prochaine étape : paiement sécurisé</span>
              <Link href="/senepay" className="flex-1 sm:flex-none bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-0.5 focus:ring-4 focus:ring-primary/40 flex items-center justify-center gap-2">
                <span>Payer le timbre</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-sm font-normal">20 000 FCFA</span>
                <span className="material-icons text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Info & Help */}
        <div className="lg:col-span-1 space-y-6">
          {/* Applicant Card */}
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-primary/10 p-6">
            <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-4">Demandeur</h3>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-primary/60 p-0.5">
                <div className="h-full w-full rounded-full bg-white dark:bg-surface-dark p-1 relative overflow-hidden">
                    <Image
                        alt="Applicant Photo"
                        className="rounded-full object-cover"
                        src="/images/applicant.jpg"
                        fill
                        sizes="64px"
                    />
                </div>
              </div>
              <div>
                <p className="text-lg font-bold text-neutral-900 dark:text-white">Fatou Diop</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Née le 14/05/1995</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Dakar, Sénégal</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Nationalité</p>
                <p className="font-medium text-neutral-800 dark:text-neutral-200">Sénégalaise</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">CNI / NIN</p>
                <p className="font-medium text-neutral-800 dark:text-neutral-200">1 759 1995 0284</p>
              </div>
            </div>
          </div>

          {/* Support Card */}
          <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-6 border border-primary/10">
            <div className="flex items-start gap-3">
              <span className="material-icons text-primary mt-0.5">info</span>
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white">Besoin d'aide ?</h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1 mb-3">Si vous rencontrez des difficultés pour le paiement, contactez le support.</p>
                <a href="#" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1">
                  Centre d'aide <span className="material-icons text-sm">open_in_new</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map/Location Teaser */}
          <div className="relative h-32 rounded-xl overflow-hidden shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
            <Image
                alt="Aerial view of Dakar"
                className="object-cover"
                src="/images/map_dakar.jpg"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute bottom-3 left-3 z-20">
              <p className="text-white text-xs font-medium uppercase tracking-wide opacity-80">Galsen Connect</p>
              <p className="text-white text-sm font-bold">République du Sénégal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
