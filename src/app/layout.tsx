import type { Metadata, Viewport } from "next";
import "../index.css";

export const metadata: Metadata = {
  title: "Icon Tuition Center | Best Coaching for 9th & 10th (SSLC) in Kondotty",
  description: "Icon Tuition Center in Kondotty, Malappuram is the leading coaching academy for SCERT Kerala State syllabus 9th and 10th standard classes. Batches available in English & Malayalam mediums with subject experts and personal tracking.",
  keywords: [
    "Icon Tuition Center Kondotty",
    "tuition center in Kondotty",
    "best coaching center Malappuram",
    "9th standard tuition Kondotty",
    "10th standard SSLC tuition Kerala",
    "English medium tuition batches",
    "Malayalam medium tuition batches",
    "school coaching center Kondotty",
    "SCERT Kerala tuition",
    "Icon Kondotty",
  ],
  authors: [{ name: "Icon Tuition Center" }],
  creator: "Icon Tuition Center Team",
  publisher: "Icon Tuition Center",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://icontuitioncenter.com",
  },
  openGraph: {
    title: "Icon Tuition Center | Best Coaching for 9th & 10th (SSLC) in Kondotty",
    description: "Empowering high school students in Kondotty with modular coaching and premium interactive Smartboard learning. Join English or Malayalam medium batches today.",
    url: "https://icontuitioncenter.com",
    siteName: "Icon Tuition Center",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeCSbE64rRGvk52CSGmRb-rxGoTXBFUHqvtDCEvtpcrjK1nr8DWozJReMXyGz9Kgm7PIMhp9CKbWVtsah-JwOPlS9P26YfN5PZqgjlwm4KTATgFuKEZQFft_ZvXGOUcVY-hhMFZh8a8ObnLm3TyPiU4Fw6oU1FOLL0OX35ROfBuVO1qSmMmT9J2vV3_K10-xWe63L9Bathpe0ceyDrA86N_14phsPsBiQQq7klTRS1fBJN3PbF9wjUk0x2AGJekU_XgSjROCjKAveA",
        width: 1200,
        height: 630,
        alt: "Icon Tuition Center Interactive Classroom Session",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Icon Tuition Center | Best Coaching for 9th & 10th (SSLC) in Kondotty",
    description: "Trusted tuition center near Kondotty town, Malappuram. Specialized English & Malayalam medium batches.",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuAeCSbE64rRGvk52CSGmRb-rxGoTXBFUHqvtDCEvtpcrjK1nr8DWozJReMXyGz9Kgm7PIMhp9CKbWVtsah-JwOPlS9P26YfN5PZqgjlwm4KTATgFuKEZQFft_ZvXGOUcVY-hhMFZh8a8ObnLm3TyPiU4Fw6oU1FOLL0OX35ROfBuVO1qSmMmT9J2vV3_K10-xWe63L9Bathpe0ceyDrA86N_14phsPsBiQQq7klTRS1fBJN3PbF9wjUk0x2AGJekU_XgSjROCjKAveA"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#006a61",
};

// Rich structured data for LocalBusiness & School / Education
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "School", "EducationOrganization"],
      "@id": "https://icontuitioncenter.com/#organization",
      "name": "Icon Tuition Center",
      "alternateName": "Icon Tuition Center Kondotty",
      "url": "https://icontuitioncenter.com",
      "logo": "https://icontuitioncenter.com/images/main-icon-removebg-preview.png",
      "image": [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAeCSbE64rRGvk52CSGmRb-rxGoTXBFUHqvtDCEvtpcrjK1nr8DWozJReMXyGz9Kgm7PIMhp9CKbWVtsah-JwOPlS9P26YfN5PZqgjlwm4KTATgFuKEZQFft_ZvXGOUcVY-hhMFZh8a8ObnLm3TyPiU4Fw6oU1FOLL0OX35ROfBuVO1qSmMmT9J2vV3_K10-xWe63L9Bathpe0ceyDrA86N_14phsPsBiQQq7klTRS1fBJN3PbF9wjUk0x2AGJekU_XgSjROCjKAveA",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCaHM1po_rwl1A9y-_DFPb0qfccoRbEB9aV32wIjiEmMxZOjtrsK92-R7XfEkJ__yOJZ_wBDMfZyp4iT0XO9Et7NsKyqB75--c0J7KPlEWc5xt8AJGn3Zv_zLEGCWq7so-rfr9Ixy10bxqhUZkvX-mhDr65j9HKSM4CImzp8TEZmsiqrVNu9lJGitE9U-3OSgNzn8GLZ-JjuMVRbtA0Dh597su3kcnHCdO3exAc3EYK7VXIJ8hJFmpJv2pJI_xVbGDdrkP2MjKLH-FK"
      ],
      "description": "Icon Tuition Center in Kondotty, Malappuram is a trusted high school coaching academy specializing in 9th and 10th standard SCERT State Board syllabus classes in English and Malayalam mediums.",
      "telephone": ["+91 79075 06169", "+91 62384 86769"],
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Icon Tuition Center, Near Kondotty Town",
        "addressLocality": "Kondotty",
        "addressRegion": "Kerala",
        "postalCode": "673638",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 11.148956388981655,
        "longitude": 75.9580363751761
      },
      "hasMap": "https://maps.google.com/?cid=17433246755490419485",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "08:00",
          "closes": "20:00"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Kondotty"
        },
        {
          "@type": "City",
          "name": "Malappuram"
        },
        {
          "@type": "State",
          "name": "Kerala"
        }
      ],
      "offers": {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Secondary School Tuition and Coaching Batches"
        }
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Favicon */}
        <link rel="icon" href="/images/main-icon-removebg-preview.png" type="image/png" />
        
        {/* Playfair Display, Montserrat, and Plus Jakarta Sans/Poppins google fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />

        {/* JSON-LD Structured Data Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="bg-background text-[#1a1a2e] font-sans antialiased selection:bg-[#cee5ff]">
        {children}
      </body>
    </html>
  );
}
