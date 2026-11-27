import { showInsurance } from '../content/site-features.json';
import type { PageId } from '../content/types';
const allRoutes: { id: PageId; path: string; label: string; division: 'brand' | 'business' | 'financial' }[] = [
  { id: 'home', path: '/', label: 'Home', division: 'brand' },
  { id: 'about-us', path: '/about-us', label: 'About Us', division: 'brand' },
  { id: 'business-consulting', path: '/business-consulting', label: 'Business Consulting', division: 'business' },
  { id: 'industry-experience', path: '/industry-experience', label: 'Industry Experience', division: 'business' },
  { id: 'data-analytics', path: '/data-analytics', label: 'Data Analytics', division: 'business' },
  { id: 'financial-insurance', path: '/insurance-services', label: 'Insurance Services', division: 'financial' },
  { id: 'medicare', path: '/medicare', label: 'Medicare', division: 'financial' },
  { id: 'why-jimlan', path: '/why-jimlan', label: 'Why Jimlan', division: 'brand' },
  { id: 'contact', path: '/contact', label: 'Contact Us', division: 'brand' },
];
export const routes = allRoutes.filter(route => showInsurance || route.division !== 'financial');
export const routeFor = (pathname: string) => {
  const normalized=pathname.replace(/\/+$/, '') || '/';
  return routes.find(r => r.path === (normalized==='/financial-insurance'?'/insurance-services':normalized));
};
