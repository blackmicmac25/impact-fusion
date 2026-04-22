import { Module, Testimonial, FaqItem } from './formation-types';

export const MODULES: Module[] = [
  {
    id: 1,
    title: "Introspection & Visualisation",
    description: "Identifier l’origine des peurs et blocages, reprogrammer la perception de la prise de parole et projeter une version confiante de soi."
  },
  {
    id: 2,
    title: "Maîtriser ses émotions",
    description: "Techniques de respiration et relaxation pour garder le contrôle, rester centré et transformer le trac en énergie moteur."
  },
  {
    id: 3,
    title: "Présence Scénique",
    description: "Préparation mentale, structuration efficace et gestion de l’entrée en scène pour capter l’attention dès les premières secondes."
  },
  {
    id: 4,
    title: "Articulation de la voix",
    description: "Travail sur la diction, le rythme, les silences et la modulation pour rendre le message vivant, incarné et agréable à écouter."
  },
  {
    id: 5,
    title: "Non-verbal & Para-verbal",
    description: "Posture, gestes, regard, occupation de l’espace : aligner corps et message pour inspirer confiance avant même de parler."
  },
  {
    id: 6,
    title: "Storytelling & Impact",
    description: "Utiliser des récits, exemples et analogies pour rendre les messages mémorables et toucher les émotions du public."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    initial: "N",
    name: "Nathalie Brunet",
    role: "Organisatrice SI, Banque Populaire",
    content: "Ibbombo est exceptionnel, bienveillant et à l'écoute. Il inspire confiance, maîtrise, partage son expérience. Un grand merci, grâce à toi j'ai pu identifier mes forces."
  },
  {
    id: 2,
    initial: "E",
    name: "Elise Richeux",
    role: "Animatrice QSE",
    content: "Un grand merci ! Cela m'a permis d'acquérir des techniques précieuses pour structurer mon discours, gérer mon stress et captiver mon auditoire."
  },
  {
    id: 3,
    initial: "K",
    name: "Kevin Roig",
    role: "Directeur d'Agence",
    content: "Au delà d'un professionnel hors pair ! Ibbombo est avant tout une incroyable personne. A consommer sans modération ! Merci pour ton accompagnement."
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "La formation est-elle finançable (OPCO/CPF) ?",
    answer: "Oui, la formation est éligible aux financements via les OPCO pour les entreprises. Le financement CPF est possible sous certaines conditions, discutons-en lors de l'appel."
  },
  {
    question: "Faut-il avoir de l'expérience en prise de parole en public ?",
    answer: "Absolument pas. La méthode IMPACT est conçue pour s'adapter à tous les niveaux, du grand débutant tétanisé au dirigeant souhaitant affiner son charisme."
  },
  {
    question: "Combien de participants maximum ?",
    answer: "Pour garantir la qualité des feedbacks individuels et le temps de passage de chacun, nous limitons les groupes à 10 personnes maximum."
  }
];