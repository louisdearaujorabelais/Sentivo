// Contenu éditorial de l'accueil (futur back-office).
const HOME = { // modifiable via le futur back-office
  carousel: [
    { title: 'Détectez avant que ça compte', text: 'SOC, EDR et XDR achetés en ligne, activés en quelques minutes.', cta: 'Voir le catalogue', cat: '', color: '#0052D4' },
    { title: 'Essayez 14 jours, sans carte', text: 'Testez nos offres sur vos postes avant de vous abonner.', cta: 'Essayer un EDR', cat: 'edr', color: '#00708F' },
    { title: 'Une vue unique des menaces', text: 'Le XDR relie vos postes, votre réseau et votre messagerie.', cta: 'Découvrir le XDR', cat: 'xdr', color: '#003C9E' },
  ],
  text: 'Sentivo édite des solutions de sécurité pour les entreprises. Prix hors taxes, par utilisateur et par mois.',
  topIds: [5, 8, 2, 4, 7, 1],
};

module.exports = { HOME };
