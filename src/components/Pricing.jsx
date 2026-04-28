import { useState } from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

const plans = [
  {
    name: "Agent Qualification",
    price: 799,
    desc: "Idéal pour les agences solo et les indépendants.",
    features: [
      "1 Numéro WhatsApp Business",
      "1 500 Conversations / mois",
      "1 Commercial connecté",
      "Qualification IA (Budget, Délai, Projet)",
      "Transfert vers humain automatique"
    ]
  },
  {
    name: "Agent Agence",
    price: 1499,
    featured: true,
    desc: "Le choix préféré des agences structurées.",
    features: [
      "5 Commerciaux connectés",
      "4 000 Conversations / mois",
      "Présentation auto du catalogue",
      "Sync Catalogue Google Sheets",
      "Prise de RDV de visite auto",
      "Alertes commerciaux instantanées"
    ]
  },
  {
    name: "Agent Autonome",
    price: 2999,
    desc: "Pour les promoteurs et agences à gros volume.",
    features: [
      "15 Commerciaux connectés",
      "10 000 Conversations / mois",
      "Pré-réservation et collectes d'arrhes",
      "Relances IA avancées",
      "Support technique prioritaire"
    ]
  },
  {
    name: "Enterprise",
    price: "8000",
    desc: "Solutions sur-mesure pour grands groupes.",
    features: [
      "Conversations illimitées",
      "Commerciaux illimités",
      "Support VIP & Canal Slack dédié",
      "Accompagnement & Calibration sur-mesure",
      "SLA Garanti 99.9%"
    ]
  }
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="tarifs" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6">Investissez dans votre croissance.</h2>
          <p className="text-text-muted mb-10 max-w-xl mx-auto text-lg">
            Des tarifs transparents adaptés à la taille de votre structure immobilière.
          </p>
          {/* Toggle */}
          <div className="flex items-center justify-center gap-2 bg-gray-100 p-1.5 rounded-full w-fit mx-auto">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${!isAnnual ? 'bg-white shadow-sm text-primary' : 'text-text-muted'}`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${isAnnual ? 'bg-white shadow-sm text-primary' : 'text-text-muted'}`}
            >
              Annuel <span className="ml-1 text-[10px] bg-primary/10 px-1.5 py-0.5 rounded text-primary">-20%</span>
            </button>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-white border rounded-3xl p-8 flex flex-col transition-all duration-300 ${
                plan.featured
                  ? 'border-primary ring-4 ring-primary/5 scale-105 z-10'
                  : 'border-gray-100 hover:border-primary/30'
              }`}
            >
              {plan.featured && (
                <div className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full self-start mb-6">
                  Le plus populaire
                </div>
              )}
              <h3 className="text-xl font-manrope font-extrabold mb-2">{plan.name}</h3>
              <p className="text-xs text-text-muted mb-6 leading-relaxed">{plan.desc}</p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-manrope font-extrabold text-text-main">
                  {typeof plan.price === 'string'
                    ? `Dès ${plan.price}`
                    : Math.round(plan.price * (isAnnual ? 0.8 : 1))}
                </span>
                <span className="text-text-muted text-sm font-bold">
                  MAD/mois{' '}
                  {plan.price !== '8000' && <span className="font-normal text-xs italic">HT</span>}
                </span>
              </div>

              <ul className="flex-grow space-y-4 mb-10">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-text-main">
                    <div className="shrink-0 mt-1 w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
                      <Check size={10} className="text-green-600" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <button
                  className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
                    plan.featured
                      ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-dark'
                      : 'bg-gray-50 text-text-main hover:bg-gray-100'
                  }`}
                >
                  Choisir ce plan
                </button>
                <p className="text-[10px] text-center text-text-muted uppercase tracking-wider font-bold">
                  +3 500 MAD de frais d'installation
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee banner */}
        <div className="mt-16 p-8 bg-blue-50 rounded-3xl border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-xl mb-2 flex items-center gap-2">
              <ShieldCheck className="text-primary" /> Garantie de Satisfaction
            </h4>
            <p className="text-text-muted text-sm max-w-xl">
              Testez Illuminagy sans risque. Nous offrons une garantie{' '}
              <strong>satisfait ou remboursé de 30 jours</strong> sur votre premier mois d'abonnement
              (hors frais d'installation).
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm font-bold text-primary">Prêt à commencer ?</span>
            <ArrowRight className="text-primary" size={20} />
          </div>
        </div>
      </div>
    </section>
  );
}
