"use client";

import { Users } from "lucide-react";
import TextBox from "@/components/ui/TextBox";
import GridOrCarousel from "@/components/ui/GridOrCarousel";

interface Testimonial {
  logo: string;
  name: string;
  role: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    logo: "/logos/kinimatic.webp",
    name: "Kris Kellaway",
    role: "President of Kinimatic",
    quote: "We're blown away by the precision and care Dialedweb brought to our project. Their team truly listened, collaborated seamlessly, and delivered a website that far exceeded our expectations.",
  },
  {
    logo: "/logos/heavecorp.webp",
    name: "Phillipe Nadeau",
    role: "Co-Founder of Heave Corp",
    quote: "The new website showcases everything Heave Corp stands for. Dialedweb's innovative designs and attention to detail positioned us as leaders, making a noticeable impact on our audience and partners.",
  },
  {
    logo: "/logos/revproductions.webp",
    name: "Jonah Richards",
    role: "CEO Of REV Productions",
    quote: "Our website is a game-changer thanks to the incredible work of Dialedweb. Their creativity, attention to detail, and technical expertise brought our vision to life beyond expectations.",
  },
  {
    logo: "/logos/bercoinc.webp",
    name: "Hof Coral",
    role: "CEO Of Berco Inc",
    quote: "Working with Dialedweb was seamless. They took time to understand our needs, delivering a clean, functional website that impressed clients and partners. We're thrilled with the results!",
  },
  {
    logo: "/logos/essentia.webp",
    name: "Kennedy Mallya",
    role: "President of Essentia Safari",
    quote: "Essentia Safari's new website is a masterpiece. It captures our brand perfectly, thanks to Dialedweb's expertise and passion. Our clients love it, and it's transforming how we connect.",
  },
  {
    logo: "/logos/vitalenta.webp",
    name: "Gianluca D'Agostino",
    role: "Owner of Vita Lenta",
    quote: "Dialedweb created a site that feels both innovative and authentic to Vita Lenta. Their dedication and skill boosted our engagement, making this partnership one of our best decisions.",
  },
  {
    logo: "/logos/peakcreations.webp",
    name: "Kristo Timuska",
    role: "CEO of Peak Creations",
    quote: "From start to finish, this team brought creativity and precision to the table. Our new website perfectly reflects our values and sets the stage for future growth. Amazing work!",
  },
];

const TestimonialCard = ({ logo, name, role, quote }: Testimonial) => (
  <div className="card rounded relative flex flex-col gap-5 xl:gap-6 2xl:gap-8 p-5 xl:p-6 2xl:p-8">
    <div className="relative size-22 rounded-full overflow-hidden card">
      <img src={logo} className="w-full h-full object-cover" alt={name} />
    </div>
    <div className="flex flex-col gap-1">
      <span className="text-2xl font-medium leading-tight">{name}</span>
      <span className="text-base text-foreground/75 leading-tight">{role}</span>
    </div>
    <p className="text-lg text-balance leading-snug">{quote}</p>
    <div
      className="absolute inset-0 pointer-events-none rounded mask-fade-xy"
      style={{
        backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "20% 20%",
      }}
    />
  </div>
);

const Testimonials = () => {
  return (
    <section aria-label="Testimonials section" className="py-20">
      <div className="flex flex-col gap-10">
        <div className="w-content-width mx-auto">
          <TextBox
            tag="Testimonials"
            tagIcon={Users}
            title="What Our Partners Say"
            description="Real Stories. Real Results. Straight From Those Who Know Us Best."
          />
        </div>

        <GridOrCarousel>
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </GridOrCarousel>
      </div>
    </section>
  );
};

export default Testimonials;
