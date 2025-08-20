import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

// Définition des types pour les props du composant (vide dans ce cas mais prêt pour l'extension)
interface FooterProps {
  // Vous pouvez ajouter des props ici si nécessaire
  // Par exemple: copyrightText?: string;
  // Ou bien: socialLinks?: Array<{url: string, icon: React.ReactNode}>;
}

const Footer: React.FC<FooterProps> = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <p>&copy; {currentYear} BesbesLighting. Tous droits réservés.</p>
        <div className="social-links" aria-label="Réseaux sociaux">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;