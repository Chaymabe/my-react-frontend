import React from 'react';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      

      <section className="about-section">
        <div className="about-text">
          <h2>Notre mission</h2>
          <p>
            Nous sommes spécialisés dans l'éclairage et la décoration moderne pour tous vos espaces.
            Notre objectif est d’offrir des produits de qualité, durables et esthétiques pour améliorer
            le confort et le style de votre maison ou entreprise.
          </p>

         
        </div>

        <div className="about-map">
          <h2>localisation</h2>
          <iframe
            title="Localisation de l'entreprise"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3237.0552673100606!2d10.81601302515811!3d35.77401872487281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130213c3ea5b5ccb%3A0x295d85e773513914!2sMegafos%20elect!5e0!3m2!1sar!2stn!4v1755608168531!5m2!1sar!2stn"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>
    </div>

    

  );
};

export default AboutPage;
