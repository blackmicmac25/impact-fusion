import { Module, Testimonial, FaqItem } from './coaching-types';

export const MODULES: Module[] = [
  {
    id: 1,
    title: "Introspection",
    description: "Travailler sur les croyances limitantes, identifier vos points forts et axes d'amélioration, et utiliser la visualisation pour ancrer la réussite."
  },
  {
    id: 2,
    title: "Maîtrise des émotions",
    description: "Apprendre à gérer son stress en situation de haute pression et transformer ses émotions en vecteur de connexion avec l'auditoire."
  },
  {
    id: 3,
    title: "Présence",
    description: "Optimiser la posture, la gestuelle et le regard pour incarner une autorité naturelle et occuper l'espace avec charisme."
  },
  {
    id: 4,
    title: "Articulation de la voix",
    description: "Prendre pleine conscience de son organe vocal, travailler le débit et les silences pour en faire un outil de conviction puissant."
  },
  {
    id: 5,
    title: "Communication verbale",
    description: "Maîtriser l'art de structurer un discours clair, logique et mémorable qui sert directement vos objectifs stratégiques."
  },
  {
    id: 6,
    title: "Transmission",
    description: "Aller au-delà de l'information brute grâce au storytelling pour captiver l'attention et asseoir votre leadership par le récit."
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
    question: "À qui s'adresse ce coaching 1:1 ?",
    answer: "Il est conçu pour les cadres, managers, dirigeants, entrepreneurs et personnalités publiques (sportifs, artistes) ayant des enjeux de visibilité et de leadership."
  },
  {
    question: "Faut-il avoir de l'expérience en prise de parole en public ?",
    answer: "Non. Que vous soyez débutant souhaitant dépasser un blocage ou dirigeant confirmé voulant affiner son impact, le programme s'adapte à votre niveau réel."
  },
  {
    question: "Comment se déroulent les séances ?",
    answer: "Le programme dure 60 jours (8 semaines). Les séances de 1h30 se déroulent en visioconférence pour s'adapter à votre agenda chargé."
  }
];