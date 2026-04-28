import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Mes données immobilières sont-elles sécurisées ?",
    answer: "Absolument. Nous utilisons l'isolation de base par promoteur (multi-tenancy) et vos documents sources (Google Sheets/Drive) restent sous votre contrôle exclusif. Notre infrastructure est conforme aux standards de sécurité bancaire."
  },
  {
    question: "L'IA comprend-elle vraiment le Darija marocain ?",
    answer: "Oui, c'est notre spécialité. Notre moteur a été entraîné spécifiquement sur le Darija marocain, incluant les abréviations et les termes techniques immobiliers locaux. Il alterne avec fluidité entre le Français et le Darija selon le client."
  },
  {
    question: "Puis-je garder mon numéro de téléphone actuel ?",
    answer: "Oui, vous pouvez connecter votre numéro WhatsApp Business actuel. Nous vous accompagnons dans le processus de validation Meta pour assurer une transition transparente sans perte de contacts."
  },
  {
    question: "Y a-t-il des frais cachés ?",
    answer: "Non. Les seuls frais supplémentaires sont les conversations au-delà de votre forfait (0,80 MAD HT / conversation supplémentaire). Vous recevez des alertes à 80% et 100% de votre quota pour garder un contrôle total."
  }
];

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 py-6 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left group"
      >
        <span className="font-bold text-text-main group-hover:text-primary transition-colors pr-4">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-text-muted text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-6 bg-gray-50/50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-16 font-manrope">
          Questions fréquentes
        </h2>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
