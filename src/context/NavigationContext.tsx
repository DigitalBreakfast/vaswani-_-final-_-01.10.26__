import React, { createContext, useContext, useState, useEffect } from 'react';
import { NavItem } from '../types';

import { CONTACT } from '../config/contact';
export const GLOBAL_NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'HOME',
    href: '/',
    description: 'Return to the homepage. Explore our architectural heritage and residential philosophies.',
    tag: 'Foundation & Overview',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    visualTitle: 'Vaswani Architectural Heritage',
    visualLocation: 'Mumbai • Bengaluru',
    visualCredit: 'Established 1985 • 40 Years of Craftsmanship',
    subItems: [
      { label: 'Hero Overview', href: '/', description: 'Cinematic architectural prelude' },
      { label: 'Our Philosophy', href: '/#philosophy', description: 'Simply Feels Right brand conviction' },
      { label: 'Featured Landmark', href: '/#featured-development', description: 'Vaswani Seascape flagship coastal villas' },
      { label: 'Portfolio Overview', href: '/#portfolio', description: 'Curated residential & commercial works' },
    ],
  },
  {
    id: 'about',
    label: 'ABOUT',
    href: '/about',
    description: 'Four decades of quiet luxury, master craftsmanship, and architectural integrity.',
    tag: 'Heritage & Vision',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    visualTitle: 'Four Decades of Architectural Rigor',
    visualLocation: 'South Asia & UAE Headquarters',
    visualCredit: 'Led by Kailash & Vikram Vaswani',
    subItems: [
      { label: 'Documentary Story', href: '/about#about-hero', description: 'Building places that simply feel right' },
      { label: 'Founding Philosophy', href: '/about#philosophy', description: 'The foundation of everything we build' },
      { label: 'Heritage Timeline', href: '/about#heritage-timeline', description: 'Four-decade journey from 1985 to present' },
    ],
  },
  {
    id: 'products',
    label: 'PROJECTS',
    href: '/products',
    description: 'Marquee developments across Mumbai, from rising projects to homes delivered over four decades.',
    tag: 'Our Portfolio',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    visualTitle: 'Vaswani Seascape & Portfolio',
    visualLocation: 'Coastal Enclave & Urban Sanctuaries',
    visualCredit: 'Private Residences • Vaswani Architecture Studio',
    subItems: [
      { label: 'Seascape', href: '/projects/seascape', description: 'Juhu, Mumbai' },
      { label: 'Verano / Montclaire', href: '/projects/verano-montclaire', description: 'Bandra West, Mumbai' },
      { label: 'Viona', href: '/projects/viona', description: 'Andheri West, Mumbai' },
      { label: 'View all projects', href: '/products', description: 'Rising now, delivered and completed' },
    ],
  },
  {
    id: 'redevelopment',
    label: 'REDEVELOPMENT',
    href: '/redevelopment',
    description: 'Renewing homes and reimagining futures. Partner with Vaswani Group to redevelop your society.',
    tag: 'Redevelopment',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    visualTitle: 'Renewing Homes. Reimagining Futures.',
    visualLocation: 'Mumbai',
    visualCredit: 'Four decades of trust',
    subItems: [
      { label: 'Our Process', href: '/redevelopment', description: 'Five steps, one shared vision' },
      { label: 'FAQs', href: '/redevelopment', description: 'Questions societies often ask' },
      { label: 'Partner With Us', href: '/redevelopment#partner-form', description: 'Share your society details' },
    ],
  },
  {
    id: 'contact',
    label: 'CONTACT',
    href: '/contact',
    description: 'Reach our team for project enquiries and redevelopment.',
    tag: 'Get in Touch',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    visualTitle: 'Vaswani Group Offices',
    visualLocation: 'Mumbai • Bengaluru',
    visualCredit: 'Project enquiry & redevelopment',
    subItems: [
      { label: 'Mumbai Office', href: '/contact', description: '601 Kalpak Optimus, Turner Road, Bandra (West)' },
      { label: 'Bengaluru Office', href: '/contact', description: 'Vaswani Victoria, Victoria Road' },
      { label: 'Email Us', href: `mailto:${CONTACT.email}`, description: CONTACT.email },
    ],
  },
  {
    id: 'enquire',
    label: 'ENQUIRE',
    href: '#enquire',
    description: 'Connect with our sales team for a personalised interaction and a preview of our developments.',
    tag: 'Project Enquiry',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    visualTitle: 'Request a Preview',
    visualLocation: 'Mumbai & Bengaluru',
    visualCredit: 'Sales team • Mumbai & Bengaluru',
    subItems: [
      { label: 'Request a Preview', href: '#enquire', description: 'Open the enquiry form' },
      { label: 'Direct Phone', href: `tel:${CONTACT.phoneTel}`, description: CONTACT.phoneDisplay },
      { label: 'Direct Email', href: `mailto:${CONTACT.email}`, description: CONTACT.email },
    ],
  },
];

interface NavigationContextType {
  isMegaMenuOpen: boolean;
  setIsMegaMenuOpen: (open: boolean) => void;
  toggleMegaMenu: () => void;
  openMegaMenuToSection: (sectionId: string) => void;
  isEnquiryDrawerOpen: boolean;
  setIsEnquiryDrawerOpen: (open: boolean) => void;
  openEnquiryDrawer: () => void;
  closeEnquiryDrawer: () => void;
  activeNavId: string;
  setActiveNavId: (id: string) => void;
  isScrolled: boolean;
  scrollProgress: number;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState<boolean>(false);
  const [isEnquiryDrawerOpen, setIsEnquiryDrawerOpen] = useState<boolean>(false);
  const [activeNavId, setActiveNavId] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const toggleMegaMenu = () => setIsMegaMenuOpen((prev) => !prev);
  
  const openMegaMenuToSection = (sectionId: string) => {
    setActiveNavId(sectionId);
    setIsMegaMenuOpen(true);
  };

  const openEnquiryDrawer = () => setIsEnquiryDrawerOpen(true);
  const closeEnquiryDrawer = () => setIsEnquiryDrawerOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0;

      setIsScrolled(scrollY > 25);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation: Escape key closes active menus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMegaMenuOpen) setIsMegaMenuOpen(false);
        if (isEnquiryDrawerOpen) setIsEnquiryDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMegaMenuOpen, isEnquiryDrawerOpen]);

  // Lock body scroll when mega menu or enquiry drawer is open
  useEffect(() => {
    if (isMegaMenuOpen || isEnquiryDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMegaMenuOpen, isEnquiryDrawerOpen]);

  return (
    <NavigationContext.Provider
      value={{
        isMegaMenuOpen,
        setIsMegaMenuOpen,
        toggleMegaMenu,
        openMegaMenuToSection,
        isEnquiryDrawerOpen,
        setIsEnquiryDrawerOpen,
        openEnquiryDrawer,
        closeEnquiryDrawer,
        activeNavId,
        setActiveNavId,
        isScrolled,
        scrollProgress,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = (): NavigationContextType => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
