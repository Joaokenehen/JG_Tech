import completedService1 from '../assets/completedService1.webp';
import completedService2 from '../assets/completedService2.webp';

export interface CompletedService {
  id: string;
  title: string;
  category: string;
  description: string;
  date?: string;
  image?: string;
  imageAlt?: string;
}

export const trabalhosRealizados: CompletedService[] = [
  {
    id: 'montagem-pc-windows',
    title: 'Montagem completa e instalação do Windows',
    category: 'Montagem de PC',
    description: 'Montagem da máquina e instalação do Windows, pronta para uso.',
    image: completedService1,
    imageAlt: 'Computador montado com instalação do Windows concluída',
  },
  {
    id: 'troca-teclado-limpeza',
    title: 'Troca de teclado e limpeza',
    category: 'Manutenção',
    description: 'Teclado substituído e equipamento limpo para voltar ao funcionamento.',
    image: completedService2,
    imageAlt: 'Equipamento após troca do teclado e limpeza',
  },
];
