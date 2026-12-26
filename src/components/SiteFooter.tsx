import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { FOOTER_LINKS } from '../data/navigation';

/** Global site footer, rendered on every page (mirrored in the SSR entry). */
export default function SiteFooter() {
  return (
    <footer className="main-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/come-see-arizona.png" alt="Come See Arizona" width={677} height={369} loading="lazy" decoding="async" />
            <p>A guide to visiting and living in Arizona, published by Incyte Realty.</p>
            <address className="footer-address">
              Arizona, United States<br />
              <a href="mailto:info@comeseearizona.com">info@comeseearizona.com</a>
            </address>
          </div>
          <div className="footer-links-col">
            <h3>Explore</h3>
            <ul>
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links-col">
            <h3>Plan your trip</h3>
            <ul>
              {FOOTER_LINKS.plan.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-social">
            <h3>Follow us</h3>
            <div className="social-icons">
              <a href="https://facebook.com/comeseearizona" aria-label="Follow Come See Arizona on Facebook"><Facebook size={20} /></a>
              <a href="https://twitter.com/comeseearizona" aria-label="Follow Come See Arizona on Twitter"><Twitter size={20} /></a>
              <a href="https://instagram.com/comeseearizona" aria-label="Follow Come See Arizona on Instagram"><Instagram size={20} /></a>
              <a href="https://youtube.com/comeseearizona" aria-label="Follow Come See Arizona on YouTube"><Youtube size={20} /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Come See Arizona. All rights reserved. Incyte Realty supports equal housing opportunity.</p>
          <div className="footer-legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-of-use">Terms of Use</a>
            <a href="/accessibility">Accessibility</a>
            <a href="/photo-credits">Photo credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
}