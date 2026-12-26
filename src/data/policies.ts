export const orderTerms: string[] = [
  "No cash on delivery",
  "50% advance before design starts",
  "50% before dispatch",
  "We share a PDF for approval before printing",
  "Template orders include 1 revision",
  "Delivery charges apply",
];

export const orderConfirmationNotice =
  "Your order is confirmed only after our team replies on WhatsApp and the 50% advance is paid.";

export const policySections = [
  {
    id: "payment",
    title: "Payment Policy",
    points: [
      "We do not offer Cash on Delivery (COD) since every magazine is custom-designed and printed to order.",
      "50% advance payment is required before design work begins.",
      "The remaining 50% plus applicable delivery charges are payable before dispatch, after you approve the final PDF.",
      "Orders are confirmed only once our team replies on WhatsApp and the initial advance is received.",
    ],
  },
  {
    id: "revisions",
    title: "Revisions & Approval",
    points: [
      "Every template order includes 1 round of revisions at no extra design charge.",
      "We share a complete digital PDF proof on WhatsApp for your approval before sending the magazine to print.",
      "For fully custom designs, pricing and revision rounds are discussed and agreed upon with our team on WhatsApp.",
    ],
  },
  {
    id: "delivery",
    title: "Printing & Delivery",
    points: [
      "Magazines are printed in a fixed editorial size with a glossy, premium magazine feel.",
      "Delivery charges apply extra and depend on your city and PIN code.",
      "Dispatch timelines are shared directly on WhatsApp based on your needed-by date and design approval.",
    ],
  },
] as const;

export const howItWorksSteps = [
  {
    step: "01",
    title: "Choose your occasion & style",
    description:
      "Pick Birthday, Anniversary, Love, or Gift, then select a template or request a fully custom layout.",
  },
  {
    step: "02",
    title: "Select your inner sides",
    description:
      "Choose from 4 to 28 inner sides (plus front and back covers) using our visual magazine builder.",
  },
  {
    step: "03",
    title: "Continue on WhatsApp",
    description:
      "Send your order summary with one tap. Share your photos, confirm details, and pay the 50% advance.",
  },
  {
    step: "04",
    title: "Approve PDF & receive your gift",
    description:
      "Review the digital PDF proof before printing, settle the remaining 50%, and we dispatch your magazine.",
  },
] as const;

export const faqs = [
  {
    question: "What does the magazine feel like?",
    answer:
      "Every Bandhan Frames magazine is printed glossy with a premium magazine feel in our signature fixed size, designed to look and read like a keepsake editorial issue.",
  },
  {
    question: "What is the difference between sides and pages?",
    answer:
      "2 sides equal 1 page (front and back of a sheet). You can choose between 4 and 28 inner sides in steps of 2, plus 2 cover sides (front and back covers) for up to 30 sides in total.",
  },
  {
    question: "How do I send my photos and text?",
    answer:
      "There is no photo upload on the website. Once you complete the order builder and continue on WhatsApp, our team will guide you on sharing your photos and notes.",
  },
  {
    question: "Do you offer Cash on Delivery (COD)?",
    answer:
      "No. Because each magazine is personalised, we take a 50% advance before design starts and the remaining 50% (plus delivery charges) before dispatch.",
  },
  {
    question: "Can I see the magazine before it is printed?",
    answer:
      "Yes. We share a PDF proof on WhatsApp for your approval before printing. Template orders include 1 revision.",
  },
  {
    question: "What if I want a side count that isn't listed in the price table?",
    answer:
      "Fixed prices are listed for 4, 8, 12, and 20 inner sides on template orders. For any other side count or for fully custom designs, our team will confirm the price on WhatsApp.",
  },
] as const;
