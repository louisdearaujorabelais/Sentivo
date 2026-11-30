// Données du catalogue (remplacées plus tard par une base de données).
const CATEGORIES = [
  { id: 'soc', name: 'SOC', desc: 'Supervision et analyse des alertes de sécurité, en continu.' },
  { id: 'edr', name: 'EDR', desc: 'Détection et réponse sur les postes et serveurs.' },
  { id: 'xdr', name: 'XDR', desc: 'Corrélation des signaux sur tout le système d\'information.' },
];
// price = € HT / utilisateur / mois
const SERVICES = [
  { id: 1, name: 'Sentivo SOC Essentiel', cat: 'soc', price: 9, available: true, added: '2026-01-12', trial: true, desc: 'Surveillance des journaux et alertes de premier niveau.', features: ['Collecte de logs', 'Alertes par e-mail', 'Support jours ouvrés'] },
  { id: 2, name: 'Sentivo SOC Standard', cat: 'soc', price: 19, available: true, added: '2026-02-03', trial: true, desc: 'Analyse des incidents et tableaux de bord en temps réel.', features: ['Corrélation d\'événements', 'Tableaux de bord', 'Gestion des incidents'] },
  { id: 3, name: 'Sentivo SOC Premium', cat: 'soc', price: 34, available: false, added: '2026-03-20', trial: false, desc: 'Centre de supervision étendu avec temps de réponse garanti.', features: ['SLA temps de réponse', 'Rapports mensuels', 'Intégration SIEM'] },
  { id: 4, name: 'Sentivo EDR Essentiel', cat: 'edr', price: 6, available: true, added: '2026-01-25', trial: true, desc: 'Protection des postes contre les menaces connues.', features: ['Antivirus nouvelle génération', 'Quarantaine', 'Console web'] },
  { id: 5, name: 'Sentivo EDR Pro', cat: 'edr', price: 12, available: true, added: '2026-04-08', trial: true, desc: 'Détection comportementale et isolation automatique des postes.', features: ['Analyse comportementale', 'Isolation de poste', 'Protection multi-terminaux'] },
  { id: 6, name: 'Sentivo EDR Avancé', cat: 'edr', price: 18, available: true, added: '2026-06-15', trial: false, desc: 'Chasse aux menaces et investigation à distance sur les terminaux.', features: ['Threat hunting', 'Investigation à distance', 'API d\'intégration'] },
  { id: 7, name: 'Sentivo XDR Essentiel', cat: 'xdr', price: 14, available: true, added: '2026-02-18', trial: true, desc: 'Vue unifiée des postes, du réseau et de la messagerie.', features: ['Corrélation multi-sources', 'Alertes priorisées', 'Console unique'] },
  { id: 8, name: 'Sentivo XDR Pro', cat: 'xdr', price: 24, available: true, added: '2026-05-05', trial: true, desc: 'Réponse automatisée aux incidents sur l\'ensemble du système d\'information.', features: ['Playbooks automatisés', 'Cloud et SaaS', 'Support 24/7'] },
  { id: 9, name: 'Sentivo XDR Entreprise', cat: 'xdr', price: 39, available: false, added: '2026-07-01', trial: false, desc: 'Déploiement à grande échelle, licences limitées.', features: ['Multi-sites', 'SLA renforcé', 'Gestion des licences dédiée'] },
];
module.exports = { CATEGORIES, SERVICES };
