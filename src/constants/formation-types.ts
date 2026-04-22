export interface Module {
  id: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  initial: string;
  content: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
