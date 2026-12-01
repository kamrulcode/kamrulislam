export const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const projects = [
  {
    title: "Wedding Hair Stylist",
    type: "Brand identity · Campaign",
    image: "photo-1524504388940-b1c1722653e1",
    tag: "Beauty",
  },
  {
    title: "Brand Promoting",
    type: "Creative direction · Editorial",
    image: "photo-1534528741775-53994a69daeb",
    tag: "Fashion",
  },
  {
    title: "Product Marketing",
    type: "Art direction · Photography",
    image: "photo-1488426862026-3ee34a7d66df",
    tag: "Campaign",
  },
  {
    title: "Dashboard Design",
    type: "Digital design · UI/UX",
    image: "photo-1508214751196-bcfd4ca60f91",
    tag: "Digital",
  },
];
