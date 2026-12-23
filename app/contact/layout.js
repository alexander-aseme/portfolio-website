import { pageMetadata } from '@/app/siteMetadata';

// The page itself is a client component, which can't export metadata.
export const metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch with Alexander Aseme.',
  path: '/contact',
});

export default function ContactLayout({ children }) {
  return children;
}
