import { Routes, Route } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import { CalendlyProvider, useCalendly } from "@/components/ui/CalendlyModal";
import NavbarInline from "@/components/ui/NavbarInline";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import WorksPage from "@/pages/WorksPage";

const AppContent = () => {
  const { open } = useCalendly();

  return (
    <>
      <NavbarInline
        navItems={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
          { name: "Works", href: "/works" },
        ]}
        ctaButton={{ text: "Get Started", onClick: open }}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/works" element={<WorksPage />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <ReactLenis root>
      <StyleProvider buttonVariant="default">
        <CalendlyProvider>
          <AppContent />
        </CalendlyProvider>
      </StyleProvider>
    </ReactLenis>
  );
}

export default App;
