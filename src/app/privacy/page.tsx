
'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/app/header';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

export default function PrivacyPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    if (searchTerm.trim() !== '') {
      router.push(`/map?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleFilterChange = (filter: 'shopping' | 'service') => {
    router.push(`/map?filter=${filter}`);
  };

  return (
    <div className="min-h-screen relative">
      <Header
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearch={handleSearch}
        activeFilter={null}
        onFilterChange={handleFilterChange}
        placeholderText="Recherche par departement , ville , marque, nom ... "
      />
      
      {/* Filigrane Logo */}
      <div className="fixed inset-0 flex items-center justify-center z-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/logo-moto.webp"
          alt="Label Moto Watermark"
          width={600}
          height={192}
          className="opacity-[0.05] rotate-[-15deg]"
        />
      </div>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <h1 className="text-4xl font-bold text-foreground">Politique de confidentialité</h1>
            <p>
        Dernière mise à jour : 15/12/2026
      </p>
            
            <p>
        Label Moto est un annuaire et un site de guides et de conseils moto. Cette politique explique les informations utilisées lorsque vous consultez le site, utilisez ses services ou nous contactez.
      </p>

            <h2 className="text-2xl font-bold text-foreground mt-8">Informations personnelles que nous collectons</h2>
            <p>
        Selon votre utilisation, nous pouvons traiter des informations techniques nécessaires au fonctionnement du site, les informations que vous communiquez lorsque vous utilisez un compte, une fiche professionnelle ou un formulaire, et, avec votre accord, des données de mesure d’audience.
      </p>

            <h2 className="text-2xl font-bold text-foreground mt-8">Utilisation de vos informations personnelles</h2>
            <p>
        Ces informations permettent de fournir les fonctionnalités demandées, de répondre à vos messages, de sécuriser le service et, si vous avez accepté la mesure d’audience, d’améliorer les contenus et la navigation.
      </p>

            <h2 className="text-2xl font-bold text-foreground mt-8">Cookies</h2>
            {/* LABELMOTO_COOKIES_V2 */}
      <p>Les traceurs nécessaires au fonctionnement du site (par exemple la mémorisation de votre choix et de votre session) sont distincts des cookies de mesure d’audience. Les cookies analytiques ne sont activés qu’avec votre accord. Le refus ne vous prive pas des fonctionnalités de Label Moto.</p>
      <p>Google Analytics 4 (Google) mesure les pages consultées, les interactions, les clics sortants, les informations techniques de navigation et la localisation approximative. Ces mesures servent à comprendre l’utilisation du site et à améliorer ses contenus. Les identifiants de mesure d’audience sont pseudonymes, et non nécessairement anonymes. Notre configuration du site désactive les signaux Google et les signaux de personnalisation publicitaire.</p>
      <p>Les cookies analytiques _ga et _ga_* servent notamment à distinguer les navigateurs et à conserver les informations de session. Leur durée standard chez Google est de deux ans, sauf réglage différent. Votre choix d’accepter ou de refuser est mémorisé sur votre appareil pendant 180 jours ; à son expiration, un nouveau choix est demandé. En cas de retrait, le site désactive la collecte Analytics et tente de supprimer ses cookies analytiques accessibles.</p>
      <p>Vous pouvez changer votre choix à tout moment grâce au bouton « Gérer mes cookies » dans le pied de page, ou au bouton du même nom sur la carte. <a className="text-brand underline" href="#labelmoto-cookie-preferences">Accéder à mes préférences</a>.</p>
      <p>Pour comprendre les traitements de Google et ses garanties, consultez <a className="text-brand underline" href="https://policies.google.com/technologies/partner-sites?hl=fr" target="_blank" rel="noopener noreferrer">les informations de Google sur les sites partenaires</a> et <a className="text-brand underline" href="https://support.google.com/analytics/answer/7667196?hl=fr" target="_blank" rel="noopener noreferrer">la documentation sur la conservation des données Analytics</a>. La durée de conservation des événements dépend du paramétrage de notre propriété GA4 ; les cookies et la conservation des événements sont deux choses distinctes.</p>
      <h2 className="text-2xl font-bold text-foreground mt-8">Géolocalisation et liens externes</h2>
      <p>La géolocalisation est indépendante des cookies analytiques. Si vous utilisez la fonction de localisation, votre navigateur vous demande une autorisation distincte selon ses réglages. Vous pouvez la retirer dans les paramètres de votre navigateur et effectuer vos recherches manuellement.</p>
      <p>Les liens vers les professionnels, fabricants et revendeurs ouvrent des sites tiers soumis à leurs propres règles de confidentialité. Si un lien devient affilié et peut donner lieu à une commission, cette relation commerciale sera signalée. Le présent consentement à la mesure d’audience ne vaut pas consentement à de futurs traceurs publicitaires ou d’affiliation.</p>
      <h2 className="text-2xl font-bold text-foreground mt-8">Vos droits et vos demandes</h2>
      <p>Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, la limitation de leur traitement et, selon les conditions prévues par le RGPD, leur portabilité ou vous opposer à certains traitements. Vous pouvez retirer votre consentement sans remettre en cause les traitements antérieurs licites. Pour toute demande relative à vos données, contactez l’éditeur de Label Moto à <a className="text-brand underline" href="mailto:contact@labelmoto.fr">contact@labelmoto.fr</a>. Vous pouvez également adresser une réclamation à la <a className="text-brand underline" href="https://www.cnil.fr/fr/plaintes">CNIL</a>. Consultez les <a className="text-brand underline" href="/legal">mentions légales</a> pour les informations sur l’éditeur.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
