import { Service, Client, PortfolioItem } from '../types';
import hcgLogo from '../assests/hcg-manavata-cancer-center.png';
import kimsLogo from '../assests/kims_manavata_hospital_cover.jpg';
import ashokaLogo from '../assests/ashoka-medicover-hospital.png';
import kkWaghLogo from '../assests/kk-wagh-colleges.png';


export const SERVICES: Service[] = [
  {
    id: 'branding',
    title: 'Branding',
    icon: 'Palette',
    items: ['Logo design/improvisation', 'Slogan and tagline generation', 'Color palette finalization']
  },
  {
    id: 'audio',
    title: 'Audio Production',
    icon: 'Mic',
    items: ['Theme songs (composition, lyrics, mix-master)', 'Radio jingles', 'Studio production']
  },
  {
    id: 'video',
    title: 'Video Production',
    icon: 'Video',
    items: ['Walk-through videos', 'Documentaries', 'Introductory videos', 'Monthly social media packages (Reels/Shorts)']
  },
  {
    id: 'photography',
    title: 'Photography',
    icon: 'Camera',
    items: ['Branding photoshoots for infrastructure', 'Event coverage', 'Administrative staff portraits']
  },
  {
    id: 'marketing',
    title: 'Marketing',
    icon: 'Megaphone',
    items: [],
    subsections: [
      {
        title: 'Online',
        items: ['SEO', 'PPC', 'Social Media Management', 'Sponsored Ads', 'Website Development']
      },
      {
        title: 'Offline',
        items: ['Hoardings', 'Pole Kiosks', 'LED Walls', 'Vehicle Marketing']
      }
    ]
  },
  {
    id: 'events',
    title: 'Event Management',
    icon: 'Calendar',
    items: ['Educational campaigns', 'Summer camps', 'Carnivals', 'Corporate meetings']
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
