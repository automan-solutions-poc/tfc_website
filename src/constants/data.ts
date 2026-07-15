import { Service, Client, PortfolioItem } from '../types';
import hcgLogo from '../assests/hcg-manavata-cancer-center.png';
import kimsLogo from '../assests/kims_manavata_hospital_cover.jpg';
import ashokaLogo from '../assests/ashoka-medicover-hospital.png';
import kkWaghLogo from '../assests/kk-wagh-colleges.png';


export const SERVICES: Service[] = [
  {
    id: 'brand-development',
    title: 'Brand Development',
    icon: 'Palette',
    items: []
  },
  {
    id: 'content-strategy',
    title: 'Content Strategy',
    icon: 'FileText',
    items: []
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    icon: 'TrendingUp',
    items: []
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    icon: 'Share2',
    items: []
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    icon: 'BarChart',
    items: []
  },
  {
    id: 'influencer-marketing',
    title: 'Influencer Marketing',
    icon: 'Star',
    items: []
  },
  {
    id: 'photography',
    title: 'Photography',
    icon: 'Camera',
    items: []
  },
  {
    id: 'video-production',
    title: 'Video Production',
    icon: 'Video',
    items: []
  },
  {
    id: 'website-development',
    title: 'Website Development',
    icon: 'Globe',
    items: []
  },
  {
    id: 'pr',
    title: 'Public Relations (PR)',
    icon: 'Newspaper',
    items: []
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation',
    icon: 'UserPlus',
    items: []
  },
  {
    id: 'product-marketing',
    title: 'Product Marketing',
    icon: 'Package',
    items: []
  },
  {
    id: 'personal-branding',
    title: 'Personal Branding',
    icon: 'User',
    items: []
  },
  {
    id: 'offline-marketing',
    title: 'Offline Marketing',
    icon: 'MapPin',
    items: []
  }
];

export const CLIENTS: Client[] = [
  { name: "HCG Manavata", category: "Healthcare", logo: hcgLogo },
  { name: "KIMS Manavata", category: "Healthcare", logo: kimsLogo },
  // { name: "Shree Sai Baba Multispecialty", category: "Healthcare", logo: "https://picsum.photos/seed/sai/200/100" },
  { name: "Ashoka Medicover", category: "Healthcare", logo: ashokaLogo },
  { name: "KK Wagh Colleges", category: "Education", logo: kkWaghLogo },

];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: '1', title: "HCG Manavata", category: "Healthcare", image: "https://picsum.photos/seed/hcg1/600/400" },
  { id: '2', title: "KK Wagh Colleges", category: "Education", image: "https://picsum.photos/seed/kkw1/600/400" },
  { id: '3', title: "Indian Railways", category: "Govt & Defence", image: "https://picsum.photos/seed/rail1/600/400" },
  { id: '4', title: "Ashoka Medicover", category: "Healthcare", image: "https://picsum.photos/seed/ashoka1/600/400" },
  { id: '5', title: "Indian Army", category: "Govt & Defence", image: "https://picsum.photos/seed/army1/600/400" },
  { id: '6', title: "Kohinoor International", category: "Education", image: "https://picsum.photos/seed/kohinoor1/600/400" },
];

export const CONTACT_INFO = {
  address: "Block No. 304, SK Empire, Above Rajastani Rajwadi Thali, Trimbak Road, MICO Cir, Nashik, Maharashtra 422002",
  phones: ["+91 9762324704", "+91 9967529448"],
  email: "thefilmingcom@gmail.com",
  instagram: "@tfc_commercial"
};
