import { useEffect } from 'react';
import { PERSONAL_INFO, EXPERIENCES, SKILL_CATEGORIES, AWARDS, EDUCATION, SOCIAL_LINKS } from '../data/constants';

const StructuredData = () => {
  useEffect(() => {
    // Person Schema
    const personSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`,
      "jobTitle": PERSONAL_INFO.title,
      "worksFor": {
        "@type": "Organization",
        "name": PERSONAL_INFO.company
      },
      "email": PERSONAL_INFO.email,
      "telephone": PERSONAL_INFO.phone,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": PERSONAL_INFO.location
      },
      "url": "https://sashin-portfolio.vercel.app",
      "sameAs": [
        SOCIAL_LINKS.linkedin,
        SOCIAL_LINKS.github
      ],
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": EDUCATION.institution
      },
      "knowsAbout": SKILL_CATEGORIES.flatMap(cat => cat.skills.map(s => s.name))
    };

    // Professional Service Schema
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName} - ${PERSONAL_INFO.title}`,
      "description": PERSONAL_INFO.tagline,
      "provider": {
        "@type": "Person",
        "name": `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`
      },
      "areaServed": "Worldwide",
      "serviceType": [
        "Software Development",
        "Microservices Architecture",
        "Full Stack Development",
        "Cloud Solutions",
        "Legacy System Modernization"
      ]
    };

    // Organization Schema (Work Experience)
    const workExperienceSchema = EXPERIENCES.map(exp => ({
      "@context": "https://schema.org",
      "@type": "OrganizationRole",
      "roleName": exp.role,
      "startDate": exp.period.split(' - ')[0],
      "endDate": exp.period.includes('Present') ? undefined : exp.period.split(' - ')[1],
      "worksFor": {
        "@type": "Organization",
        "name": exp.company
      },
      "description": exp.description
    }));

    // WebSite Schema
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName} Portfolio`,
      "url": "https://sashin-portfolio.vercel.app",
      "description": PERSONAL_INFO.tagline,
      "author": {
        "@type": "Person",
        "name": `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`
      }
    };

    // Breadcrumb Schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://sashin-portfolio.vercel.app/#hero"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About",
          "item": "https://sashin-portfolio.vercel.app/#about"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Experience",
          "item": "https://sashin-portfolio.vercel.app/#experience"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Skills",
          "item": "https://sashin-portfolio.vercel.app/#skills"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Contact",
          "item": "https://sashin-portfolio.vercel.app/#contact"
        }
      ]
    };

    // Add all schemas to page
    const schemas = [
      personSchema,
      serviceSchema,
      websiteSchema,
      breadcrumbSchema,
      ...workExperienceSchema
    ];

    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = `structured-data-${index}`;
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      // Cleanup on unmount
      schemas.forEach((_, index) => {
        const script = document.getElementById(`structured-data-${index}`);
        if (script) script.remove();
      });
    };
  }, []);

  return null;
};

export default StructuredData;

