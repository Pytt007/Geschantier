
import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../components/Icon';

// ============================================================
// Types
// ============================================================
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Suggestion {
  label: string;
  prompt: string;
  icon: string;
}

// ============================================================
// AI Suggestions
// ============================================================
const SUGGESTIONS: Suggestion[] = [
  { label: 'Rédiger un rapport de chantier', prompt: 'Rédige un rapport journalier de chantier pour la Tour Administrative en date du 10 novembre 2024. Avancement : 65%, équipe de 12 ouvriers, météo ensoleillée, travaux de peinture façade nord.', icon: 'report' },
  { label: 'Estimer le coût de terrassement', prompt: 'Donne-moi une estimation du coût de terrassement pour une surface de 2000 m² à Abidjan, avec un sol de type latérite, excavation à 1,5 m de profondeur.', icon: 'cash' },
  { label: 'Rédiger un email client', prompt: 'Rédige un email professionnel pour informer le client "Ministère de la Construction" que les travaux ont pris une semaine de retard à cause des pluies.', icon: 'mail' },
  { label: 'Analyser un risque chantier', prompt: 'Quels sont les principaux risques à anticiper pour un chantier de construction de R+5 à Abidjan pendant la saison des pluies (mai-juillet) ?', icon: 'warning' },
  { label: 'Planning type fondations', prompt: 'Génère un planning type pour les travaux de fondations d\'un bâtiment R+3, incluant étude de sol, implantation, fouilles, béton de propreté, fondations et remblai.', icon: 'calendar' },
  { label: 'Clauses contrat de sous-traitance', prompt: 'Quelles sont les clauses essentielles à inclure dans un contrat de sous-traitance pour des travaux de maçonnerie en Côte d\'Ivoire ?', icon: 'clipboard-list' },
];

// ============================================================
// Simulated AI responses
// ============================================================
const generateAIResponse = async (prompt: string): Promise<string> => {
  await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
  
  const lower = prompt.toLowerCase();
  
  if (lower.includes('rapport') || lower.includes('journalier')) {
    return `## 📋 Rapport Journalier de Chantier\n\n**Projet :** Tour Administrative — Plateau, Abidjan\n**Date :** 10 Novembre 2024\n**Chef de chantier :** Moussa Traoré\n\n---\n\n### 🌤️ Conditions Météorologiques\nEnsoleillé, température : 31°C, vent faible — Conditions favorables aux travaux.\n\n### 👷 Main-d'œuvre présente\n| Poste | Effectif |\n|---|---|\n| Maçons | 4 |\n| Peintres | 5 |\n| Manœuvres | 3 |\n| **Total** | **12** |\n\n### 📈 Avancement Global : **65%**\n\n### ✅ Travaux réalisés aujourd'hui\n- Peinture façade Nord : 2ème couche sur 180 m² (objectif 200 m²)\n- Pose carrelage escalier B3 : 85% terminé\n- Nettoyage et évacuation déchets zone Nord\n\n### ⚠️ Points d'attention\n- Retard léger sur la peinture (92% de l'objectif journalier)\n- Livraison peinture prévue demain matin\n\n### 📅 Programme demain\n- Finalisation peinture façade Nord\n- Démarrage façade Sud\n- Réception des huisseries du lot menuiserie\n\n*Rapport généré par l'Assistant IA ChronoChantier*`;
  }

  if (lower.includes('terrassement') || lower.includes('estim') || lower.includes('coût')) {
    return `## 💰 Estimation Terrassement — 2 000 m² · Sol Latérite · Prof. 1,5m\n\n### Hypothèses de calcul\n- Volume à excaver : 2 000 × 1,5 = **3 000 m³**\n- Sol latérite (foisonnement 25%) : **3 750 m³ foisonnés**\n- Zone : Abidjan, prix marché 2024\n\n### Détail des coûts\n| Poste | Quantité | P.U. | Montant |\n|---|---|---|---|\n| Location Pelleteuse (j/jour) | 15 j | 350 000 FCFA | **5 250 000 FCFA** |\n| Location Benne (transport/voyage) | 150 voy. | 45 000 FCFA | **6 750 000 FCFA** |\n| Main d'œuvre | 15 j × 6 h | 85 000 FCFA/j | **1 275 000 FCFA** |\n| Carburant (forfait) | — | — | **800 000 FCFA** |\n| Compactage (cylindre vibrant) | 2 000 m² | 3 500 FCFA | **7 000 000 FCFA** |\n| **TOTAL HT** | | | **21 075 000 FCFA** |\n| TVA 18% | | | **3 793 500 FCFA** |\n| **TOTAL TTC** | | | **24 868 500 FCFA** |\n\n### ⚠️ Remarques\n> Ces prix sont indicatifs. Il est recommandé de demander 3 devis et d'ajouter une provision pour imprévus de **10–15%**.\n\n*Source : Bordereau indicatif BTP Côte d'Ivoire 2024*`;
  }

  if (lower.includes('email') || lower.includes('courrier')) {
    return `**Objet :** Information — Report de délai — Chantier Tour Administrative\n\n---\n\nAbidjan, le ${new Date().toLocaleDateString('fr-FR')}\n\nMonsieur le Directeur,\n\nNous avons l'honneur de vous adresser le présent courrier afin de vous informer d'un ajustement dans le planning d'exécution de vos travaux.\n\nEn raison des **fortes précipitations** enregistrées la semaine du 4 au 8 novembre 2024, qui ont rendu impossible la réalisation des travaux de façade dans des conditions de sécurité satisfaisantes, nous avons dû suspendre les opérations pendant **7 jours ouvrables**.\n\nEn conséquence, la date de livraison prévisionnelle est décalée du **10 décembre 2024 au 19 décembre 2024**.\n\nNous mettons tout en œuvre pour rattraper ce retard en mobilisant une équipe renforcée dès la reprise des conditions météorologiques favorables.\n\nNous restons à votre entière disposition pour tout renseignement complémentaire.\n\nVeuillez agréer, Monsieur le Directeur, l'expression de nos salutations distinguées.\n\n**M. Dubois**\nDirecteur des Opérations — ChronoChantier`;
  }

  if (lower.includes('risque')) {
    return `## ⚠️ Analyse des Risques — Chantier R+5 · Saison des Pluies\n\n### 🔴 Risques Élevés\n1. **Inondation des fouilles** — Prévoir pompage permanent, batardeaux\n2. **Glissement de terrain** — Vérifier stabilité talus, réduire pentes\n3. **Risques électriques** — Gaines TGBT étanches IP65, câbles protégés\n4. **Retards de livraison** — Les routes peuvent être coupées, constituer des stocks tampons\n\n### 🟡 Risques Modérés\n5. **Qualité du béton** — Humidité peut altérer le rapport E/C, utiliser adjuvants\n6. **Chutes de plain-pied** — Surfaces glissantes, marquer les zones dangereuses\n7. **Corrosion de l'armature** — Protéger les aciers stockés à l'extérieur\n8. **Absentéisme** — Difficultés de transport, prévoir personnel de remplacement\n\n### 🟢 Mesures de mitigation recommandées\n- ☑ Plan de gestion des eaux pluviales\n- ☑ EPI adaptés (bottes, imperméables, harnais)\n- ☑ Planning hebdomadaire météo-conditionnel\n- ☑ Provision budget imprévus : +15%\n- ☑ Assurance chantier incluant intempéries`;
  }

  if (lower.includes('planning')) {
    return `## 📅 Planning Type — Fondations Bâtiment R+3\n\n| # | Tâche | Durée | Prérequis |\n|---|---|---|---|\n| 1 | Étude de sol (sondages) | 5 j | — |\n| 2 | Implantation & piquetage | 1 j | Étude de sol |\n| 3 | Installation de chantier | 2 j | Implantation |\n| 4 | Débroussaillage & nettoyage | 2 j | Installation |\n| 5 | Terrassement général | 8 j | Nettoyage |\n| 6 | Fouilles en tranchées | 5 j | Terrassement |\n| 7 | Béton de propreté | 2 j | Fouilles |\n| 8 | Ferraillage semelles | 4 j | Béton propreté |\n| 9 | Coffrage semelles | 3 j | Ferraillage |\n| 10 | Coulage béton semelles | 2 j | Coffrage |\n| 11 | Décoffrage + cure | 5 j | Coulage |\n| 12 | Longrines & dés | 6 j | Décoffrage |\n| 13 | Remblai + compactage | 4 j | Longrines |\n| **TOTAL** | — | **~49 jours** | |\n\n> 💡 **Conseil :** Prévoir +10% de tampon pour les aléas météo. Pour un chantier en saison des pluies, majorer à +20%.`;
  }

  if (lower.includes('contrat') || lower.includes('sous-traitance') || lower.includes('clause')) {
    return `## 📄 Clauses Essentielles — Contrat de Sous-traitance BTP (Côte d'Ivoire)\n\n### 1. Identification des parties\n- Donneur d'ordre (entreprise principale) et sous-traitant\n- N° RCCM, NIF, adresses légales\n\n### 2. Objet du contrat\n- Description précise des travaux confiés\n- Plans et documents contractuels de référence\n\n### 3. Délais d'exécution\n- Date de démarrage et date de fin\n- Planning prévisionnel en annexe\n- **Pénalités de retard** : généralement 1/1000 du montant/jour\n\n### 4. Prix et modalités de paiement\n- Montant forfaitaire ou bordereau de prix\n- Acomptes à la commande (20–30%)\n- Situations mensuelles sur attachements\n- **Retenue de garantie** : 5% libéré à la levée des réserves\n\n### 5. Assurances obligatoires\n- RC Décennale\n- RC Chantier\n- Accident du travail\n\n### 6. Sécurité & QHSE\n- Respect du PPSPS\n- Formation sécurité obligatoire\n- Fourniture des EPI par le sous-traitant\n\n### 7. Sous-traitance en cascade\n- Autorisation préalable obligatoire\n- Limite généralement à 1 niveau\n\n### 8. Résiliation\n- Conditions de résiliation pour faute\n- Préavis de 15 à 30 jours\n\n⚖️ *Références : OHADA, Code du Travail CI, CCTP type BNETD*`;
  }

  // Default intelligent response
  return `Je suis votre assistant spécialisé en BTP pour la Côte d'Ivoire. 🏗️\n\nJ'ai bien reçu votre question : **"${prompt.substring(0, 80)}${prompt.length > 80 ? '...' : ''}"**\n\nVoici ce que je peux vous aider à réaliser :\n\n• 📋 **Rapports de chantier** — Rapports journaliers, hebdomadaires, de réception\n• 💰 **Estimations de coûts** — Terrassement, gros œuvre, second œuvre\n• 📅 **Plannings** — Gantt, jalons, planification par corps d'état\n• ⚠️ **Analyse de risques** — HSE, délais, financiers\n• 📧 **Rédaction de courriers** — Clients, fournisseurs, administrations\n• 📄 **Contrats** — Sous-traitance, MOE, CCTP\n\nPosez votre question plus précisément pour que je puisse vous apporter une réponse détaillée et adaptée au contexte ivoirien.`;
};

// ============================================================
// Message bubble component
// ============================================================
const MessageBubble: React.FC<{ message: Message; index: number }> = ({ message, index }) => {
  const isUser = message.role === 'user';
  
  // Simple markdown rendering for key elements
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('## ')) return <h3 key={i} className="text-base font-bold mt-3 mb-1">{line.replace('## ', '')}</h3>;
      if (line.startsWith('### ')) return <h4 key={i} className="text-sm font-semibold mt-2 mb-1 opacity-80">{line.replace('### ', '')}</h4>;
      if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-semibold">{line.replace(/\*\*/g, '')}</p>;
      if (line.startsWith('• ') || line.startsWith('- ') || line.match(/^\d+\./)) {
        return <li key={i} className="ml-4 list-disc text-sm">{line.replace(/^[•\-]\s|^\d+\.\s/, '').replace(/\*\*(.*?)\*\*/g, '$1')}</li>;
      }
      if (line.startsWith('|') && line.endsWith('|')) {
        const cells = line.split('|').filter(c => c.trim());
        if (cells.every(c => c.match(/^[-\s]+$/))) return null;
        return (
          <tr key={i}>
            {cells.map((c, j) => (
              <td key={j} className="px-2 py-1 border border-current border-opacity-20 text-xs">{c.trim().replace(/\*\*/g, '')}</td>
            ))}
          </tr>
        );
      }
      if (line.startsWith('> ')) return <blockquote key={i} className="border-l-2 border-current border-opacity-30 pl-3 italic text-sm opacity-80 my-1">{line.replace('> ', '')}</blockquote>;
      if (line.startsWith('---')) return <hr key={i} className="border-current border-opacity-20 my-2" />;
      if (line === '') return <div key={i} className="h-1" />;
      return <p key={i} className="text-sm leading-relaxed">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
    });
  };

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} chat-bubble-in`}
      style={{ animationDelay: `${index * 20}ms` }}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 mr-3 mt-1 shadow-md animate-zoomIn">
          <span className="text-white text-xs font-bold">IA</span>
        </div>
      )}
      <div
        className={`max-w-[85%] px-5 py-4 rounded-2xl shadow-sm ${
          isUser
            ? 'bg-indigo-600 text-white rounded-br-md'
            : 'bg-white dark:bg-card-dark text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-bl-md'
        }`}
      >
        <div className={`space-y-1 ${message.content.includes('|') ? 'overflow-x-auto' : ''}`}>
          {message.content.includes('|') ? (
            <table className="text-xs border-collapse my-2 w-full">
              <tbody>{renderContent(message.content)}</tbody>
            </table>
          ) : (
            <div className="space-y-0.5">{renderContent(message.content)}</div>
          )}
        </div>
        <p className={`text-xs mt-3 ${isUser ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'}`}>
          {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0 ml-3 mt-1 animate-zoomIn">
          <Icon name="users" className="w-4 h-4 text-slate-500 dark:text-slate-400" />
        </div>
      )}
    </div>
  );
};

// ============================================================
// Main AI Assistant Page
// ============================================================
export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Bonjour ! Je suis votre assistant IA spécialisé en BTP pour la Côte d\'Ivoire. 🏗️\n\nJe peux vous aider à :\n• Rédiger des rapports de chantier\n• Estimer des coûts de travaux\n• Analyser des risques\n• Préparer des courriers et contrats\n• Générer des plannings\n\nChoisissez une suggestion ci-dessous ou posez directement votre question !',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isTyping) return;
    
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await generateAIResponse(content);
      const aiMsg: Message = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const clearHistory = () => {
    setMessages([{
      id: 'welcome-new',
      role: 'assistant',
      content: 'Historique effacé. Comment puis-je vous aider ?',
      timestamp: new Date(),
    }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-h-[850px] space-y-0">
      {/* Header */}
      <div className="bg-white dark:bg-card-dark rounded-t-2xl border border-slate-100 dark:border-slate-700 px-6 py-4 flex items-center justify-between animate-slideInDown">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg animate-pulse-ring">
              <span className="text-white text-lg font-black">IA</span>
            </div>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white dark:border-card-dark rounded-full" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Assistant IA BTP</h1>
            <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              En ligne · Spécialiste BTP Côte d'Ivoire
            </p>
          </div>
        </div>
        <button
          onClick={clearHistory}
          className="text-xs text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <Icon name="trash" className="w-3.5 h-3.5" />
          Effacer
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900/50 border-x border-slate-100 dark:border-slate-700 px-6 py-6 space-y-6">
        {messages.map((msg, idx) => (
          <MessageBubble key={msg.id} message={msg} index={idx} />
        ))}

        {isTyping && (
          <div className="flex items-end gap-3 chat-bubble-in">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-white text-xs font-bold">IA</span>
            </div>
            <div className="bg-white dark:bg-card-dark border border-slate-100 dark:border-slate-700 rounded-2xl rounded-bl-md px-5 py-4 shadow-sm">
              <div className="wave-loader text-indigo-500 dark:text-indigo-400 flex items-center h-5">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && !isTyping && (
        <div className="bg-white dark:bg-card-dark border-x border-slate-100 dark:border-slate-700 px-6 py-3">
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-3 font-medium uppercase tracking-wide">Suggestions rapides</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s, idx) => (
              <button
                key={s.label}
                onClick={() => sendMessage(s.prompt)}
                className={`animate-slideInUp flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-full border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all hover:border-indigo-400 hover-lift`}
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <Icon name={s.icon} className="w-3.5 h-3.5 flex-shrink-0" />
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white dark:bg-card-dark rounded-b-2xl border border-t-0 border-slate-100 dark:border-slate-700 px-4 py-3">
        <div className="flex items-end gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Posez votre question BTP... (Entrée pour envoyer, Maj+Entrée pour saut de ligne)"
            rows={1}
            className="flex-1 resize-none text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all max-h-32 overflow-y-auto"
            style={{ minHeight: '44px' }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className="btn-glow flex-shrink-0 w-11 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white flex items-center justify-center transition-all disabled:cursor-not-allowed"
          >
            {isTyping ? (
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <Icon name="arrowRight" className="w-5 h-5" />
            )}
          </button>
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2 text-center">
          Les réponses sont générées par IA et peuvent nécessiter une vérification.
        </p>
      </div>
    </div>
  );
};
