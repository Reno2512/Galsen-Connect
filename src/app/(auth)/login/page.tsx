import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-neutral-800 dark:text-white transition-colors duration-300 relative overflow-hidden">
      {/* Background Abstract Pattern */}
      <div className="absolute inset-0 bg-pattern z-0 pointer-events-none"></div>

      {/* Top Navigation / Language Selector */}
      <header className="w-full relative z-10 px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 opacity-0 md:opacity-100 transition-opacity">
          <span className="text-sm font-medium text-neutral-600 dark:text-neutral-300 tracking-tight">République du Sénégal</span>
        </div>
        <div className="flex items-center bg-white dark:bg-surface-dark shadow-sm rounded-full p-1 border border-neutral-100 dark:border-neutral-800">
          <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary text-white shadow-md transition-all">FR</button>
          <button className="px-4 py-1.5 rounded-full text-sm font-medium text-neutral-500 hover:text-primary dark:text-neutral-400 dark:hover:text-primary transition-all">WO</button>
          <button className="px-4 py-1.5 rounded-full text-sm font-medium text-neutral-500 hover:text-primary dark:text-neutral-400 dark:hover:text-primary transition-all">PU</button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center relative z-10 px-4 py-8">
        <div className="w-full max-w-md">
          {/* Floating Card */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-neutral-100 dark:border-neutral-800 overflow-hidden backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
            {/* Decorative Top Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-primary via-emerald-400 to-primary"></div>
            <div className="p-8 md:p-10 flex flex-col items-center">
              {/* Emblem / Coat of Arms */}
              <div className="mb-8 relative group">
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <Image
                  alt="Coat of arms of Senegal with lion and baobab tree"
                  className="w-24 h-24 object-contain relative z-10 drop-shadow-sm"
                  src="/images/coat_of_arms.png"
                  width={96}
                  height={96}
                  priority
                />
              </div>
              {/* Headlines */}
              <h1 className="text-2xl font-bold text-center text-neutral-900 dark:text-white mb-2 tracking-tight">Galsen Connect</h1>
              <p className="text-center text-neutral-500 dark:text-neutral-400 mb-10 text-sm leading-relaxed max-w-xs mx-auto">
                Portail unique des services administratifs.<br/>
                <span className="text-primary font-medium">Simplifiez votre vie citoyenne.</span>
              </p>

              {/* Primary Action: e-ID Login */}
              {/* Note: In a real app, this would be a button or form submission. Using Link for prototyping navigation. */}
              <Link href="/" className="w-full group relative flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-0.5 mb-6">
                <span className="material-icons-round text-2xl bg-white/20 p-1 rounded-lg">fingerprint</span>
                <span className="text-base tracking-wide">Se connecter avec e-ID</span>
                <span className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 duration-300 material-icons-round text-sm">arrow_forward</span>
              </Link>

              {/* Divider */}
              <div className="flex items-center w-full mb-6">
                <div className="flex-grow h-px bg-neutral-200 dark:bg-neutral-700"></div>
                <span className="px-4 text-xs font-medium text-neutral-400 uppercase tracking-widest">Ou via biométrie</span>
                <div className="flex-grow h-px bg-neutral-200 dark:bg-neutral-700"></div>
              </div>

              {/* Biometric Options */}
              <div className="grid grid-cols-2 gap-4 w-full">
                <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 hover:border-primary hover:bg-white dark:hover:bg-surface-dark hover:shadow-md transition-all duration-300 group">
                  <span className="material-icons-round text-3xl text-neutral-500 group-hover:text-primary mb-2 transition-colors">face</span>
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">Face ID</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 hover:border-primary hover:bg-white dark:hover:bg-surface-dark hover:shadow-md transition-all duration-300 group">
                  <span className="material-icons-round text-3xl text-neutral-500 group-hover:text-primary mb-2 transition-colors">qr_code_scanner</span>
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">Scan QR</span>
                </button>
              </div>

              {/* Help Link */}
              <div className="mt-8 text-center">
                <a className="text-sm text-neutral-500 hover:text-primary dark:text-neutral-400 dark:hover:text-primary font-medium transition-colors underline decoration-dotted underline-offset-4" href="#">
                  Première visite ? Créer mon identité numérique
                </a>
              </div>
            </div>

            {/* Trust Footer inside card */}
            <div className="bg-neutral-50 dark:bg-neutral-800/30 py-3 px-8 border-t border-neutral-100 dark:border-neutral-800 flex justify-center items-center gap-2">
              <span className="material-icons-round text-sm text-primary">verified_user</span>
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">Sécurisé par SENUM SA</span>
            </div>
          </div>

          {/* Bottom decorative element */}
          <div className="mt-8 flex justify-center space-x-2 opacity-50">
            <div className="w-1 h-1 rounded-full bg-primary"></div>
            <div className="w-1 h-1 rounded-full bg-primary"></div>
            <div className="w-1 h-1 rounded-full bg-primary"></div>
          </div>
        </div>
      </main>

      {/* Footer Area */}
      <footer className="w-full relative z-10 py-6 text-center">
        <p className="text-xs text-neutral-400 dark:text-neutral-500">
          © 2024 République du Sénégal. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}
