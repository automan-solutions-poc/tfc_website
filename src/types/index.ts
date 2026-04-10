export interface Service {
  id: string;
  title: string;
  description?: string;
  icon: string;
  items: string[];
  subsections?: {
    title: string;
    items: string[];
  }[];
}

export interface Client {
  name: string;
  logo: string;
  category: 'Healthcare' | 'Education' | 'Govt & Defence';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface TeamMember {
  role: string;
  description: string;
}
