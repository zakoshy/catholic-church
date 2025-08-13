import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';
import { Church, Facebook, Twitter, Youtube, KeyRound } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col items-start space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Church className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Fatima Connect</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Our Lady of Fatima Kongowea Catholic Church.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-3">
            <div>
              <h3 className="font-semibold tracking-wider uppercase font-body">Navigate</h3>
              <ul className="mt-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase font-body">Get in Touch</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>P.O. Box 12345</li>
                <li>Mombasa, Kenya</li>
                <li className="pt-2">
                  <a href="tel:+254700123456" className="hover:text-primary">
                    (254) 700-123-456
                  </a>
                </li>
                <li>
                  <a href="mailto:info@fatimakongowea.org" className="hover:text-primary">
                    info@fatimakongowea.org
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase font-body">Admin</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/admin" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary">
                    <KeyRound className="mr-2 h-4 w-4" />
                    Admin Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Fatima Connect. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
