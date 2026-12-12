import type { Locale } from "@/i18n/routing";

type L = Record<Locale, string>;
type LL = Record<Locale, string[]>;

export type Project = {
  slug: string;
  no: string; // derived from the order of visible projects
  name: string;
  url?: string;
  year: string;
  status: "live" | "wip";
  // Hidden projects are left out of every page until they are ready.
  hidden?: boolean;
  type: L;
  summary: L;
  challenge: L;
  solution: L;
  features: LL;
  stack: string[];
  spec: { k: L; v: L }[];
};

// Draft copy written from the public sites. Stergios will review it.
const allProjects: Omit<Project, "no">[] = [
  {
    slug: "mones",
    name: "Monés Guesthouse",
    url: "https://mones.gr",
    year: "2025",
    status: "live",
    type: { el: "Site + κρατήσεις", en: "Website + booking" },
    summary: {
      el: "Ξενώνας έξι δωματίων στο Καστράκι, κάτω από τα Μετέωρα, με απευθείας κρατήσεις.",
      en: "A six-room guesthouse in Kastraki, beneath Meteora, with direct booking.",
    },
    challenge: {
      el: "Ο ξενώνας έπαιρνε σχεδόν όλες τις κρατήσεις μέσα από πλατφόρμες, με προμήθεια σε κάθε διανυκτέρευση. Χρειαζόταν ένα site που να δείχνει την ατμόσφαιρα του σπιτιού και να πείθει τον επισκέπτη να κλείσει απευθείας.",
      en: "The guesthouse took almost every booking through platforms, paying commission on each night. It needed a site that conveys the feel of the house and convinces guests to book direct.",
    },
    solution: {
      el: "Ένα ήρεμο, φωτογραφικό site σε έξι γλώσσες, με σελίδα για κάθε δωμάτιο και φόρμα κράτησης με ασφαλή πληρωμή μέσω Stripe και την καλύτερη τιμή για απευθείας κράτηση.",
      en: "A calm, photo-led site in six languages, with a page for every room and a booking form with secure Stripe payment and a best-rate guarantee for direct bookings.",
    },
    features: {
      el: ["Φόρμα κράτησης & διαθεσιμότητα", "Πληρωμή με Stripe", "6 γλώσσες", "Σελίδα για κάθε δωμάτιο"],
      en: ["Booking form & availability", "Stripe payments", "6 languages", "A page per room"],
    },
    stack: ["Next.js", "Stripe", "Vercel"],
    spec: [
      { k: { el: "τύπος", en: "type" }, v: { el: "Site + κρατήσεις", en: "Site + booking" } },
      { k: { el: "πληρωμές", en: "payments" }, v: { el: "Stripe", en: "Stripe" } },
      { k: { el: "γλώσσες", en: "languages" }, v: { el: "6", en: "6" } },
    ],
  },
  {
    slug: "meteora-brewing",
    name: "Meteora Brewing",
    url: "https://meteorabrewing.gr",
    year: "2025",
    status: "live",
    type: { el: "E-shop", en: "E-shop" },
    summary: {
      el: "E-shop για nomadic ζυθοποιία craft μπίρας από το Καστράκι.",
      en: "An e-shop for a nomadic craft brewery from Kastraki.",
    },
    challenge: {
      el: "Μια μικρή ζυθοποιία με τρεις σειρές μπίρας, πακέτα δώρου και merchandise ήθελε να πουλάει online σε όλη την Ελλάδα, με τον δικό της χαρακτήρα και όχι με ένα ακόμα template.",
      en: "A small brewery with three beer series, gift packs and merchandise wanted to sell online across Greece, with its own character rather than another template.",
    },
    solution: {
      el: "Δίγλωσσο e-shop με κατηγορίες ανά σειρά, λογαριασμούς πελατών, έλεγχο ηλικίας 18+ και παράδοση σε lockers BOX NOW.",
      en: "A bilingual e-shop with categories per series, customer accounts, an 18+ age gate and delivery to BOX NOW lockers.",
    },
    features: {
      el: ["Κατάλογος ανά σειρά", "Λογαριασμοί πελατών", "Αποστολή σε BOX NOW", "Έλεγχος ηλικίας 18+"],
      en: ["Catalogue by series", "Customer accounts", "BOX NOW delivery", "18+ age gate"],
    },
    stack: ["E-commerce", "BOX NOW", "EL / EN"],
    spec: [
      { k: { el: "τύπος", en: "type" }, v: { el: "E-shop", en: "E-shop" } },
      { k: { el: "αποστολές", en: "shipping" }, v: { el: "BOX NOW", en: "BOX NOW" } },
      { k: { el: "γλώσσες", en: "languages" }, v: { el: "EL · EN", en: "EL · EN" } },
    ],
  },
  {
    slug: "meteora-ebike",
    hidden: true, // not production-ready yet (SMED-33)
    name: "Meteora e-Bike",
    url: "https://meteoraebike.com",
    year: "2024",
    status: "live",
    type: { el: "E-shop + κρατήσεις", en: "E-shop + booking" },
    summary: {
      el: "Ξεναγήσεις με e-bike και πεζοπορίες στα Μετέωρα, με online κράτηση.",
      en: "Guided e-bike and hiking tours in Meteora, booked online.",
    },
    challenge: {
      el: "Η επιχείρηση προσφέρει πολλές διαφορετικές ξεναγήσεις και ενοικιάσεις, με διαφορετικές ώρες και διάρκειες. Οι επισκέπτες έπρεπε να βρίσκουν γρήγορα την κατάλληλη και να την κλείνουν χωρίς τηλέφωνα και email.",
      en: "The business runs many tours and rentals with different times and durations. Visitors needed to find the right one quickly and book it without calls or emails.",
    },
    solution: {
      el: "Site με κατάλογο ξεναγήσεων (πρωινή, ηλιοβασίλεμα, mountain bike, κρασί, ιδιωτικές), ενοικιάσεις ποδηλάτων και καλάθι για online κράτηση και πληρωμή.",
      en: "A site with a tour catalogue (morning, sunset, mountain bike, bikes & wines, private), bike rentals, and a cart for online booking and payment.",
    },
    features: {
      el: ["Κατάλογος ξεναγήσεων", "Online κράτηση & πληρωμή", "Ενοικιάσεις ποδηλάτων", "Ενσωμάτωση κριτικών"],
      en: ["Tour catalogue", "Online booking & payment", "Bike rentals", "Reviews integration"],
    },
    stack: ["E-commerce", "Bookings"],
    spec: [
      { k: { el: "τύπος", en: "type" }, v: { el: "E-shop + κρατήσεις", en: "E-shop + booking" } },
      { k: { el: "προϊόντα", en: "products" }, v: { el: "Ξεναγήσεις, ενοικιάσεις", en: "Tours, rentals" } },
    ],
  },
  {
    slug: "xenicon",
    name: "Xenicon",
    year: "2025",
    status: "live",
    type: { el: "Web app · PMS", en: "Web app · PMS" },
    summary: {
      el: "Σύστημα διαχείρισης (PMS) για μικρά καταλύματα.",
      en: "A property management system (PMS) for small accommodations.",
    },
    challenge: {
      el: "Τα μικρά καταλύματα δουλεύουν συχνά με excel, τετράδια και πολλές πλατφόρμες ταυτόχρονα. Τα μεγάλα PMS είναι ακριβά και πολύπλοκα για πέντε ή δέκα δωμάτια.",
      en: "Small accommodations often juggle spreadsheets, notebooks and several platforms at once. Big PMS products are expensive and complex for five or ten rooms.",
    },
    solution: {
      el: "Ένα απλό web app για κρατήσεις, ημερολόγιο διαθεσιμότητας, στοιχεία επισκεπτών και τιμές, φτιαγμένο για ιδιοκτήτες που δεν έχουν χρόνο για εκπαίδευση.",
      en: "A simple web app for reservations, availability calendar, guest details and rates, built for owners with no time for training.",
    },
    features: {
      el: ["Ημερολόγιο κρατήσεων", "Διαχείριση επισκεπτών", "Τιμές & διαθεσιμότητα", "Πρόσβαση από κινητό"],
      en: ["Booking calendar", "Guest management", "Rates & availability", "Mobile-friendly"],
    },
    stack: ["Web app", "SaaS"],
    spec: [
      { k: { el: "τύπος", en: "type" }, v: { el: "Web app", en: "Web app" } },
      { k: { el: "για", en: "for" }, v: { el: "Μικρά καταλύματα", en: "Small hotels" } },
    ],
  },
  {
    slug: "endostride",
    name: "Endostride",
    url: "https://endostride.com",
    year: "2025",
    status: "live",
    type: { el: "AI app", en: "AI app" },
    summary: {
      el: "AI προπονητής τρεξίματος με προσωποποιημένα προγράμματα.",
      en: "An AI running coach with personalised training plans.",
    },
    challenge: {
      el: "Οι δρομείς αντοχής χρειάζονται πρόγραμμα που προσαρμόζεται στη φόρμα, στον χρόνο και στους στόχους τους. Ένας προσωπικός προπονητής δεν είναι προσιτός για όλους.",
      en: "Endurance runners need a plan that adapts to their fitness, schedule and goals. A personal coach isn't affordable for everyone.",
    },
    solution: {
      el: "Εφαρμογή που χρησιμοποιεί AI για να φτιάχνει και να προσαρμόζει προγράμματα προπόνησης, με βάση τα δεδομένα και τους στόχους του δρομέα.",
      en: "An app that uses AI to build and adapt training plans from the runner's data and goals.",
    },
    features: {
      el: ["Προσωποποιημένα προγράμματα", "Προσαρμογή με AI", "Παρακολούθηση προόδου", "Λογαριασμοί & συνδρομές"],
      en: ["Personalised plans", "AI adaptation", "Progress tracking", "Accounts & subscriptions"],
    },
    stack: ["Next.js", "AI", "Subscriptions"],
    spec: [
      { k: { el: "τύπος", en: "type" }, v: { el: "AI web app", en: "AI web app" } },
      { k: { el: "τομέας", en: "domain" }, v: { el: "Αθλητισμός", en: "Sports" } },
    ],
  },
  {
    slug: "threpsis",
    name: "Threpsis",
    year: "2026",
    status: "wip",
    type: { el: "AI app · σε εξέλιξη", en: "AI app · in progress" },
    summary: {
      el: "AI βοηθός διατροφής. Σε εξέλιξη.",
      en: "An AI nutrition assistant. In progress.",
    },
    challenge: {
      el: "Η σωστή διατροφή είναι δύσκολη όταν κάθε μέρα είναι διαφορετική. Οι περισσότερες εφαρμογές ζητούν χρονοβόρα καταγραφή.",
      en: "Eating well is hard when every day is different. Most apps demand tedious logging.",
    },
    solution: {
      el: "Ένας AI βοηθός που προτείνει γεύματα και κάνει την καταγραφή απλή. Το project είναι ακόμα σε εξέλιξη.",
      en: "An AI assistant that suggests meals and makes logging effortless. The project is still in progress.",
    },
    features: {
      el: ["Προτάσεις γευμάτων με AI", "Γρήγορη καταγραφή", "Στόχοι & πρόοδος"],
      en: ["AI meal suggestions", "Quick logging", "Goals & progress"],
    },
    stack: ["AI", "Mobile"],
    spec: [
      { k: { el: "τύπος", en: "type" }, v: { el: "AI app", en: "AI app" } },
      { k: { el: "φάση", en: "stage" }, v: { el: "Σε εξέλιξη", en: "In progress" } },
    ],
  },
];

export const projects: Project[] = allProjects
  .filter((p) => !p.hidden)
  .map((p, i): Project => ({ ...p, no: String(i + 1).padStart(2, "0") }));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
