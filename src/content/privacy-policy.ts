import type { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export type PolicySection = {
  id: string;
  title: string;
  paragraphs?: string[];
  /** A term is shown in bold before its text. */
  items?: { term?: string; text: string }[];
  closing?: string;
};

type PrivacyPolicy = { intro: string; sections: PolicySection[] };

/** Change this whenever the text below changes. */
export const POLICY_UPDATED = "2026-12-27";

// Every statement describes how the site really works (see
// src/app/actions/contact.ts, src/lib/rate-limit.ts and src/middleware.ts) or what a
// provider documents publicly. Update it before changing how data is handled.
export const privacyPolicy: Record<Locale, PrivacyPolicy> = {
  el: {
    intro:
      "Εδώ θα βρεις ποια προσωπικά δεδομένα επεξεργάζεται το underctrl.gr, για ποιον λόγο, για πόσο καιρό και τι δικαιώματα έχεις.",
    sections: [
      {
        id: "controller",
        title: "Ποιος είναι υπεύθυνος για τα δεδομένα σου",
        paragraphs: [
          "Υπεύθυνος επεξεργασίας είναι ο Αλέξανδρος Πασσαλίδης. Το Under Ctrl είναι προσωπικό του project και όχι καταχωρισμένη εταιρεία.",
          "Για οτιδήποτε αφορά τα προσωπικά σου δεδομένα, γράψε στο hello@underctrl.gr.",
        ],
      },
      {
        id: "data",
        title: "Ποια δεδομένα επεξεργαζόμαστε",
        items: [
          {
            term: "Φόρμα επικοινωνίας.",
            text: "Όνομα, email, μήνυμα και ο τρόπος επικοινωνίας που προτιμάς. Το τηλέφωνο ζητείται μόνο αν επιλέξεις να σε καλέσουμε. Η επωνυμία της επιχείρησης είναι προαιρετική.",
          },
          {
            term: "Απευθείας επικοινωνία.",
            text: "Αν μας στείλεις email ή μας τηλεφωνήσεις, τα στοιχεία επικοινωνίας σου και όσα μοιραστείς μαζί μας.",
          },
          {
            term: "Τεχνικά δεδομένα.",
            text: "Όταν ανοίγεις το site, ο πάροχος φιλοξενίας επεξεργάζεται στοιχεία όπως η διεύθυνση IP, ο τύπος του browser και η σελίδα που ζήτησες.",
          },
        ],
        closing:
          "Δεν είσαι υποχρεωμένος να μας δώσεις στοιχεία. Χωρίς τα υποχρεωτικά πεδία, όμως, δεν μπορούμε να απαντήσουμε μέσω της φόρμας. Μη συμπεριλάβεις στο μήνυμά σου ευαίσθητα δεδομένα, όπως πληροφορίες υγείας.",
      },
      {
        id: "purposes",
        title: "Γιατί τα χρησιμοποιούμε και σε ποια νομική βάση",
        items: [
          {
            term: "Για να απαντήσουμε σε αίτημα για υπηρεσίες ή προσφορά.",
            text: "Είναι αναγκαίο για ενέργειες που ζητάς πριν από μια πιθανή συνεργασία (άρθρο 6 παρ. 1 στοιχείο β΄ ΓΚΠΔ).",
          },
          {
            term: "Για να απαντήσουμε σε γενικές ερωτήσεις ή σε όσους γράφουν για λογαριασμό επιχείρησης.",
            text: "Βασίζεται στο έννομο συμφέρον μας να απαντάμε σε όσους επικοινωνούν μαζί μας (άρθρο 6 παρ. 1 στοιχείο στ΄ ΓΚΠΔ).",
          },
          {
            term: "Για να λειτουργεί το site με ασφάλεια και να περιορίζουμε το spam.",
            text: "Βασίζεται στο έννομο συμφέρον μας να προστατεύουμε το site και τη φόρμα (άρθρο 6 παρ. 1 στοιχείο στ΄ ΓΚΠΔ).",
          },
        ],
        closing:
          "Δεν στέλνουμε newsletter, δεν χρησιμοποιούμε τα στοιχεία σου για διαφήμιση και δεν παίρνουμε αυτοματοποιημένες αποφάσεις για εσένα ούτε καταρτίζουμε προφίλ.",
      },
      {
        id: "recipients",
        title: "Ποιοι έχουν πρόσβαση",
        paragraphs: [
          "Τα μηνύματα τα διαβάζει μόνο ο υπεύθυνος επεξεργασίας. Δεν πουλάμε δεδομένα. Για να λειτουργήσουν το site και το email, χρησιμοποιούμε τους εξής παρόχους:",
        ],
        items: [
          {
            term: "Cloudflare, Inc. (ΗΠΑ).",
            text: "Φιλοξενεί το site, το προστατεύει από κακόβουλη κίνηση και επεξεργάζεται την υποβολή της φόρμας.",
          },
          {
            term: "Resend (ΗΠΑ).",
            text: "Μεταφέρει το μήνυμα της φόρμας στο email μας.",
          },
          {
            term: "Papaki.",
            text: "Φιλοξενεί το email hello@underctrl.gr, όπου φτάνουν τα μηνύματα. Τα διαβάζουμε με εφαρμογή email, οπότε αντίγραφα υπάρχουν και στις συσκευές του υπευθύνου επεξεργασίας.",
          },
        ],
        closing:
          "Στοιχεία μπορεί να δοθούν και σε δημόσιες αρχές, μόνο όταν το επιβάλλει ο νόμος.",
      },
      {
        id: "transfers",
        title: "Διαβίβαση εκτός Ευρωπαϊκής Ένωσης",
        paragraphs: [
          "Η Cloudflare και η Resend είναι εταιρείες των ΗΠΑ, οπότε τα δεδομένα σου μπορεί να διαβιβαστούν εκεί. Η Resend αναφέρει ότι αποθηκεύει τα δεδομένα στις ΗΠΑ.",
          "Και οι δύο δηλώνουν ότι συμμετέχουν στο Πλαίσιο Προστασίας Δεδομένων ΕΕ-ΗΠΑ (EU-U.S. Data Privacy Framework). Οι συμβάσεις τους για την επεξεργασία δεδομένων περιλαμβάνουν και τις τυποποιημένες συμβατικές ρήτρες της Ευρωπαϊκής Επιτροπής. Για περισσότερες πληροφορίες ή για το πώς θα λάβεις αντίγραφο των εγγυήσεων, γράψε μας.",
        ],
      },
      {
        id: "retention",
        title: "Για πόσο καιρό τα κρατάμε",
        items: [
          {
            term: "Μηνύματα στο email μας.",
            text: "Έως έξι μήνες μετά το τέλος της επικοινωνίας, μαζί με τις απαντήσεις μας. Τα κρατάμε περισσότερο μόνο αν χρειάζεται, για παράδειγμα επειδή ξεκινήσαμε συνεργασία, το απαιτεί ο νόμος ή υπάρχει νομική αξίωση.",
          },
          {
            term: "Αντίγραφα στη Resend.",
            text: "Σύμφωνα με τον πάροχο, τα email και τα αρχεία καταγραφής διατηρούνται για 30 ημέρες.",
          },
          {
            term: "Αρχεία καταγραφής στη Cloudflare.",
            text: "Καταγράφουμε μόνο τεχνικά σφάλματα του site, για έως 7 ημέρες, και όχι το περιεχόμενο της φόρμας. Η Cloudflare επεξεργάζεται και η ίδια τεχνικά δεδομένα, όπως η διεύθυνση IP, σύμφωνα με τη δική της πολιτική.",
          },
          {
            term: "Έλεγχος για spam.",
            text: "Όταν στέλνεις τη φόρμα, η διεύθυνση IP σου χρησιμοποιείται προσωρινά, στη μνήμη του server και στον μετρητή της Cloudflare, για να μετρηθούν οι υποβολές. Δεν την αποθηκεύουμε σε αρχείο ή βάση δεδομένων.",
          },
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        paragraphs: [
          "Το site χρησιμοποιεί ένα μόνο cookie, το NEXT_LOCALE. Θυμάται αν διαβάζεις στα ελληνικά ή στα αγγλικά και διαγράφεται όταν κλείσεις τον browser. Είναι απαραίτητο για τη λειτουργία της γλώσσας, γι' αυτό δεν ζητάμε συγκατάθεση.",
          "Δεν χρησιμοποιούμε cookies στατιστικών, διαφήμισης ή παρακολούθησης.",
        ],
      },
      {
        id: "rights",
        title: "Τα δικαιώματά σου",
        paragraphs: ["Μπορείς να ζητήσεις:"],
        items: [
          { text: "πρόσβαση στα δεδομένα σου και αντίγραφό τους" },
          { text: "διόρθωση λανθασμένων ή ελλιπών στοιχείων" },
          { text: "διαγραφή των δεδομένων σου" },
          { text: "περιορισμό της επεξεργασίας" },
          {
            text: "φορητότητα των δεδομένων που επεξεργαζόμαστε στο πλαίσιο αιτήματος για συνεργασία",
          },
          {
            text: "εναντίωση στην επεξεργασία που βασίζεται στο έννομο συμφέρον μας",
          },
        ],
        closing:
          "Ορισμένα δικαιώματα ισχύουν υπό προϋποθέσεις. Στείλε το αίτημά σου στο hello@underctrl.gr και θα απαντήσουμε το αργότερο μέσα σε έναν μήνα, εκτός αν ο νόμος επιτρέπει παράταση. Έχεις επίσης δικαίωμα καταγγελίας στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr).",
      },
      {
        id: "changes",
        title: "Εξωτερικοί σύνδεσμοι και αλλαγές",
        paragraphs: [
          "Το site έχει συνδέσμους προς ιστοσελίδες πελατών. Εκεί ισχύει η δική τους πολιτική απορρήτου.",
          "Αν αλλάξει ο τρόπος που χρησιμοποιούμε τα δεδομένα, θα ενημερώσουμε αυτή τη σελίδα και την ημερομηνία στην αρχή της.",
        ],
      },
    ],
  },
  en: {
    intro:
      "This page explains what personal data underctrl.gr processes, why, for how long, and what rights you have.",
    sections: [
      {
        id: "controller",
        title: "Who is responsible for your data",
        paragraphs: [
          "The data controller is Alexandros Passalidis. Under Ctrl is his personal project, not a registered company.",
          "For anything related to your personal data, write to hello@underctrl.gr.",
        ],
      },
      {
        id: "data",
        title: "What data we process",
        items: [
          {
            term: "Contact form.",
            text: "Your name, email, message and preferred contact method. We ask for a phone number only if you choose to be called. Your business name is optional.",
          },
          {
            term: "Direct contact.",
            text: "If you email or call us, your contact details and whatever you share with us.",
          },
          {
            term: "Technical data.",
            text: "When you open the site, the hosting provider processes details such as your IP address, browser type and the page you requested.",
          },
        ],
        closing:
          "You don't have to give us any details. Without the required fields, however, we can't reply through the form. Please don't include sensitive data, such as health information, in your message.",
      },
      {
        id: "purposes",
        title: "Why we use it and on what legal basis",
        items: [
          {
            term: "To reply to a request for services or a quote.",
            text: "This is necessary for steps you ask us to take before a possible contract (Article 6(1)(b) GDPR).",
          },
          {
            term: "To reply to general questions, or to people writing on behalf of a business.",
            text: "This is based on our legitimate interest in answering people who contact us (Article 6(1)(f) GDPR).",
          },
          {
            term: "To keep the site secure and limit spam.",
            text: "This is based on our legitimate interest in protecting the site and the form (Article 6(1)(f) GDPR).",
          },
        ],
        closing:
          "We don't send newsletters, we don't use your details for advertising, and we don't make automated decisions about you or build profiles.",
      },
      {
        id: "recipients",
        title: "Who has access",
        paragraphs: [
          "Only the data controller reads your messages. We don't sell data. To run the site and our email, we use these providers:",
        ],
        items: [
          {
            term: "Cloudflare, Inc. (USA).",
            text: "Hosts the site, protects it from malicious traffic and processes the form submission.",
          },
          {
            term: "Resend (USA).",
            text: "Delivers the form message to our email.",
          },
          {
            term: "Papaki.",
            text: "Hosts the hello@underctrl.gr mailbox, where messages arrive. We read them in an email app, so copies also exist on the data controller's devices.",
          },
        ],
        closing:
          "Data may also be given to public authorities, only where the law requires it.",
      },
      {
        id: "transfers",
        title: "Transfers outside the European Union",
        paragraphs: [
          "Cloudflare and Resend are US companies, so your data may be transferred there. Resend states that it stores data in the United States.",
          "Both state that they take part in the EU-U.S. Data Privacy Framework. Their data processing agreements also include the European Commission's Standard Contractual Clauses. For more information, or to find out how to get a copy of the safeguards, write to us.",
        ],
      },
      {
        id: "retention",
        title: "How long we keep it",
        items: [
          {
            term: "Messages in our mailbox.",
            text: "Up to six months after our communication ends, together with our replies. We keep them longer only where needed, for example because we started working together, the law requires it or there is a legal claim.",
          },
          {
            term: "Copies at Resend.",
            text: "According to the provider, emails and logs are kept for 30 days.",
          },
          {
            term: "Logs at Cloudflare.",
            text: "We only log technical errors of the site, for up to 7 days, and not the content of the form. Cloudflare also processes technical data itself, such as your IP address, under its own policy.",
          },
          {
            term: "Spam check.",
            text: "When you send the form, your IP address is used temporarily, in the server's memory and in Cloudflare's counter, so submissions can be counted. We don't save it to a file or database.",
          },
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        paragraphs: [
          "The site uses a single cookie, NEXT_LOCALE. It remembers whether you are reading in Greek or English and is deleted when you close your browser. It is necessary for the language feature, so we don't ask for consent.",
          "We don't use analytics, advertising or tracking cookies.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        paragraphs: ["You can ask for:"],
        items: [
          { text: "access to your data and a copy of it" },
          { text: "correction of inaccurate or incomplete details" },
          { text: "deletion of your data" },
          { text: "restriction of processing" },
          {
            text: "portability of the data we process as part of a request to work together",
          },
          {
            text: "an end to processing based on our legitimate interest, by objecting to it",
          },
        ],
        closing:
          "Some rights apply under certain conditions. Send your request to hello@underctrl.gr and we will reply within one month at the latest, unless the law allows an extension. You also have the right to complain to the Hellenic Data Protection Authority (www.dpa.gr).",
      },
      {
        id: "changes",
        title: "External links and changes",
        paragraphs: [
          "The site links to client websites. Their own privacy policies apply there.",
          "If the way we use data changes, we will update this page and the date at the top.",
        ],
      },
    ],
  },
};
