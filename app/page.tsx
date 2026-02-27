import Link from "next/link";
import { FileText, Zap, Download, Layout } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-blue-600">
            <FileText size={24} />
            CV Generator
          </div>
          <Link
            href="/editor"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Créer mon CV
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
          Gratuit &amp; 100% client-side
        </span>
        <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-6">
          Votre CV professionnel,
          <br />
          <span className="text-blue-600">prêt en 5 minutes</span>
        </h1>
        <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
          Remplissez vos informations, choisissez un template parmi 3 designs
          modernes et téléchargez votre CV en PDF — sans inscription.
        </p>
        <Link
          href="/editor"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          <FileText size={20} />
          Commencer gratuitement
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <Zap size={24} className="text-yellow-500" />,
              title: "Prévisualisation en temps réel",
              desc: "Vos modifications apparaissent instantanément dans l'aperçu PDF.",
            },
            {
              icon: <Layout size={24} className="text-purple-500" />,
              title: "3 templates professionnels",
              desc: "Minimalist, Creative et Executive — adaptés à tous les secteurs.",
            },
            {
              icon: <Download size={24} className="text-green-500" />,
              title: "Téléchargement instantané",
              desc: "Généré entièrement dans votre navigateur. Aucun données envoyées.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
            >
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-400">
        CV Generator — Créé avec Next.js &amp; @react-pdf/renderer
      </footer>
    </main>
  );
}
