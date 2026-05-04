import Bento from "@/components/sections/home/Bento";
import Services from "@/components/sections/home/Services";
import KPI from "@/components/sections/home/KPI";
import Testimonials from "@/components/sections/home/Testimonials";
import Globe from "@/components/sections/home/Globe";
import Flower from "@/components/sections/home/Flower";
import FooterSimpleReveal from "@/components/sections/FooterSimpleReveal";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Works", href: "/works" },
      { label: "Get In Touch", href: "https://calendly.com/dialedweb/30min" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Terms of Service", href: "/privacy-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cookie Policy", href: "/privacy-policy" },
    ],
  },
];

const FOOTER_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/dialedweb/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/dialed-web/" },
  { label: "X", href: "https://x.com/DialedWeb" },
];

const HomePage = () => {
  return (
    <>
      <Bento />
      <Services />
      <KPI />
      <Testimonials />
      <Globe />
      <Flower />
      <FooterSimpleReveal
        brand="Dialedweb"
        columns={FOOTER_COLUMNS}
        copyright="© 2025 Dialedweb All Rights Reserved"
        links={FOOTER_LINKS}
      />
    </>
  );
};

export default HomePage;
