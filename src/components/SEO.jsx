import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = () => {
  const title = "CraveMaster Cloud Kitchen | Best Pizza, Burgers & Thick Shakes in Visakhapatnam";
  const description = "Order delicious freshly prepared pizzas, gourmet burgers, and creamy thick shakes from CraveMaster Cloud Kitchen, Visakhapatnam. Free delivery within 3-5 KM. Order directly on WhatsApp!";
  const siteUrl = "https://cravemaster.vercel.app"; // Placeholder for Vercel deployment
  const image = `${siteUrl}/pizza_featured.png`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": siteUrl,
        "name": "CraveMaster Cloud Kitchen",
        "image": image,
        "priceRange": "$$",
        "telephone": "+918333089165",
        "url": siteUrl,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Star Enterprises Building, 2nd Floor, Beside Maruti Suzuki Spare Parts Store, Shankarmatam Road, Near Madhura Inn",
          "addressLocality": "Visakhapatnam",
          "addressRegion": "Andhra Pradesh",
          "postalCode": "530016",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "17.729729",
          "longitude": "83.308298"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday"
            ],
            "opens": "17:00",
            "closes": "02:00"
          }
        ],
        "servesCuisine": [
          "Pizza",
          "Burgers",
          "Milkshakes",
          "Thick Shakes",
          "Fast Food"
        ],
        "menu": `${siteUrl}#menu`,
        "acceptsReservations": "False"
      },
      {
        "@type": "LocalBusiness",
        "name": "CraveMaster Cloud Kitchen",
        "image": image,
        "telephone": "+918333089165",
        "email": "cravemastervizag@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Star Enterprises Building, 2nd Floor, Shankarmatam Road",
          "addressLocality": "Visakhapatnam",
          "addressRegion": "Andhra Pradesh",
          "postalCode": "530016",
          "addressCountry": "IN"
        },
        "priceRange": "₹₹",
        "areaServed": [
          {
            "@type": "AdministrativeArea",
            "name": "Shankarmatam"
          },
          {
            "@type": "AdministrativeArea",
            "name": "MVP Colony"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Maddilapalem"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Venkojipalem"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Isukathota"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Hanumanthawaka"
          }
        ]
      }
    ]
  };

  return (
    <Helmet>
      {/* Basic HTML Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="Best Pizza in Visakhapatnam, Best Burgers in Vizag, Best Thick Shakes in Visakhapatnam, Cloud Kitchen in Vizag, Food Delivery Near Shankarmatam, Pizza Delivery Visakhapatnam, CraveMaster Vizag, Late Night Food Vizag" />
      <meta name="author" content="CraveMaster Cloud Kitchen" />
      
      {/* Open Graph / Facebook Meta Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={siteUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional Meta Tags for PWA & Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      <meta name="theme-color" content="#FF5A1F" />
      <link rel="canonical" href={siteUrl} />

      {/* Structured Schema Injections */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
