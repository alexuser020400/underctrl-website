import type { Project } from "@/content/projects/types";
import athletesDesktop from "./athletes-desktop.webp";
import athletesMobile from "./athletes-mobile.webp";
import bookingDesktop from "./booking-desktop.webp";
import bookingMobile from "./booking-mobile.webp";
import contactDesktop from "./contact-desktop.webp";
import contactMobile from "./contact-mobile.webp";
import kidsDesktop from "./kids-desktop.webp";
import kidsMobile from "./kids-mobile.webp";
import servicesDesktop from "./services-desktop.webp";
import servicesHeroDesktop from "./services-hero-desktop.webp";
import servicesMobile from "./services-mobile.webp";
import shareImage from "./share.jpg";

// Everything stated here can be checked on the live site. Do not add results,
// timelines or client quotes without the client's confirmation.
export const mediterraDiet: Project = {
  slug: "mediterra-diet",
  name: "MediTerra Diet",
  url: "https://mediterradiet.gr",
  accent: "#6e7a4b",
  industry: {
    el: "Διαιτολογικό γραφείο",
    en: "Nutrition practice",
  },
  location: {
    el: "Ευκαρπία, Θεσσαλονίκη",
    en: "Efkarpia, Thessaloniki",
  },
  services: [
    { el: "Σχεδιασμός ιστοσελίδας", en: "Website design" },
    { el: "Ανάπτυξη ιστοσελίδας", en: "Website development" },
    {
      el: "Ενσωμάτωση κρατήσεων Cal.com",
      en: "Cal.com booking integration",
    },
  ],
  summary: {
    el: "Μια ζεστή, καθαρή ιστοσελίδα όπου ο επισκέπτης βρίσκει την υπηρεσία που του ταιριάζει και κλείνει ραντεβού.",
    en: "A warm, clear website where visitors find the service that suits them and book an appointment.",
  },
  seo: {
    title: {
      el: "MediTerra Diet: Ιστοσελίδα Διαιτολόγου",
      en: "MediTerra Diet: Nutrition Website",
    },
    description: {
      el: "Πώς σχεδιάσαμε και αναπτύξαμε την ιστοσελίδα του MediTerra Diet στη Θεσσαλονίκη, με σελίδες υπηρεσιών, κρατήσεις μέσω Cal.com και φόρμα επικοινωνίας.",
      en: "See the website we designed and developed for MediTerra Diet in Thessaloniki, with service pages, Cal.com booking and a contact form.",
    },
  },
  shareImage: {
    src: shareImage,
    alt: {
      el: "Η ιστοσελίδα του MediTerra Diet σε υπολογιστή και κινητό",
      en: "The MediTerra Diet website on desktop and mobile",
    },
  },
  cover: {
    desktop: {
      src: kidsDesktop,
      alt: {
        el: "Η σελίδα MediTerra Kids σε υπολογιστή, με εικονογράφηση δύο παιδιών μπροστά σε μια υδρόγειο",
        en: "The MediTerra Kids page on desktop, with an illustration of two children beside a globe",
      },
    },
    mobile: {
      src: servicesMobile,
      alt: {
        el: "Η σελίδα υπηρεσιών του MediTerra Diet σε κινητό",
        en: "The MediTerra Diet services page on mobile",
      },
    },
  },
  hero: {
    desktop: {
      src: servicesHeroDesktop,
      alt: {
        el: "Η σελίδα υπηρεσιών του MediTerra Diet σε υπολογιστή, με σχέδια από φρούτα και βότανα",
        en: "The MediTerra Diet services page on desktop, with line drawings of fruit and herbs",
      },
    },
    mobile: {
      src: kidsMobile,
      alt: {
        el: "Η σελίδα MediTerra Kids σε κινητό",
        en: "The MediTerra Kids page on mobile",
      },
    },
  },
  headline: {
    el: "Από την πρώτη επίσκεψη μέχρι το ραντεβού, σε μία ιστοσελίδα.",
    en: "From first visit to booked appointment, on one website.",
  },
  about: {
    el: "Το MediTerra Diet είναι ένα διαιτολογικό γραφείο στην Ευκαρπία Θεσσαλονίκης. Προσφέρει εξατομικευμένη διατροφική υποστήριξη, με ξεχωριστές δράσεις για παιδιά και αθλητές.",
    en: "MediTerra Diet is a nutrition practice in Efkarpia, Thessaloniki. It offers personalised nutrition support, with dedicated programmes for children and athletes.",
  },
  goals: [
    {
      el: "Να εξηγεί καθαρά κάθε υπηρεσία",
      en: "Explain every service clearly",
    },
    {
      el: "Να οδηγεί εύκολα στο ραντεβού",
      en: "Make booking easy to reach",
    },
    {
      el: "Να μιλά ξεχωριστά σε παιδιά και αθλητές",
      en: "Speak separately to children and athletes",
    },
  ],
  features: [
    {
      title: {
        el: "Επτά υπηρεσίες, με μια ματιά",
        en: "Seven services, at a glance",
      },
      body: {
        el: "Κάθε υπηρεσία έχει τη δική της κάρτα και εικονίδιο. Ο επισκέπτης επιλέγει αυτή που τον αφορά για να δει περισσότερα.",
        en: "Each service has its own card and icon. Visitors choose the one that matters to them to see more.",
      },
      desktop: {
        src: servicesDesktop,
        alt: {
          el: "Κάρτες υπηρεσιών του MediTerra Diet, όπως αθλητική, παιδική και κλινική διατροφή",
          en: "MediTerra Diet service cards, including sports, children's and clinical nutrition",
        },
      },
    },
    {
      title: {
        el: "Δύο κοινά, δύο διαφορετικοί κόσμοι",
        en: "Two audiences, two different worlds",
      },
      body: {
        el: "Το MediTerra Kids και το MediTerra Athletes έχουν δικές τους σελίδες, με ξεχωριστή εικονογράφηση και περιεχόμενο.",
        en: "MediTerra Kids and MediTerra Athletes each have their own page, with distinct illustration and content.",
      },
      desktop: {
        src: athletesDesktop,
        alt: {
          el: "Η σελίδα MediTerra Athletes, με εικονογράφηση χεριών που κρατούν φρούτα και αθλητικό εξοπλισμό",
          en: "The MediTerra Athletes page, with illustrated hands holding fruit and sports equipment",
        },
      },
      overlay: {
        device: "desktop",
        image: {
          src: kidsDesktop,
          alt: {
            el: "Η σελίδα MediTerra Kids σε υπολογιστή",
            en: "The MediTerra Kids page on desktop",
          },
        },
      },
    },
    {
      title: {
        el: "Ραντεβού χωρίς τηλεφώνημα",
        en: "Appointments without a phone call",
      },
      body: {
        el: "Ενσωματώσαμε το σύστημα κρατήσεων Cal.com. Ο επισκέπτης διαλέγει πρώτη συνεδρία ή επανέλεγχο και βλέπει τις διαθέσιμες ώρες στην ίδια σελίδα.",
        en: "We integrated the Cal.com booking system. Visitors choose a first session or a follow-up and see the available times on the same page.",
      },
      desktop: {
        src: bookingDesktop,
        alt: {
          el: "Η σελίδα ραντεβού, με επιλογή ανάμεσα σε πρώτη συνεδρία και επανέλεγχο",
          en: "The appointment page, with a choice between a first session and a follow-up",
        },
      },
      overlay: {
        device: "mobile",
        image: {
          src: bookingMobile,
          alt: {
            el: "Η σελίδα ραντεβού σε κινητό",
            en: "The appointment page on mobile",
          },
        },
      },
    },
    {
      title: {
        el: "Όλη η επικοινωνία σε ένα σημείο",
        en: "Every way to get in touch, in one place",
      },
      body: {
        el: "Φόρμα επικοινωνίας, ωράριο, τηλέφωνο, διεύθυνση και χάρτης βρίσκονται μαζί, στην ίδια σελίδα.",
        en: "The contact form, opening hours, phone number, address and map all sit together on one page.",
      },
      desktop: {
        src: contactDesktop,
        alt: {
          el: "Η σελίδα επικοινωνίας, με στοιχεία, ωράριο λειτουργίας και φόρμα",
          en: "The contact page, with contact details, opening hours and a form",
        },
      },
    },
  ],
  mobileScreens: [
    {
      src: servicesMobile,
      alt: {
        el: "Σελίδα υπηρεσιών σε κινητό",
        en: "Services page on mobile",
      },
    },
    {
      src: athletesMobile,
      alt: {
        el: "Σελίδα MediTerra Athletes σε κινητό",
        en: "MediTerra Athletes page on mobile",
      },
    },
    {
      src: bookingMobile,
      alt: {
        el: "Επιλογή τύπου ραντεβού σε κινητό",
        en: "Choosing an appointment type on mobile",
      },
    },
    {
      src: contactMobile,
      alt: {
        el: "Φόρμα επικοινωνίας σε κινητό",
        en: "Contact form on mobile",
      },
    },
  ],
  deliverables: [
    { el: "Σελίδες υπηρεσιών", en: "Service pages" },
    { el: "Σελίδες Kids και Athletes", en: "Kids and Athletes pages" },
    { el: "Κρατήσεις μέσω Cal.com", en: "Booking through Cal.com" },
    { el: "Φόρμα επικοινωνίας", en: "Contact form" },
    { el: "Ωράριο και χάρτης", en: "Opening hours and map" },
    {
      el: "Μενού προσβασιμότητας",
      en: "Accessibility menu",
    },
    { el: "Σχεδιασμός για κινητά", en: "Mobile-friendly design" },
    {
      el: "Σελίδες απορρήτου, cookies και όρων",
      en: "Privacy, cookie and terms pages",
    },
  ],
};
