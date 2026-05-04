"use client";

import { createContext, useContext, type ReactNode } from "react";

export type ButtonVariant =
  | "default"
  | "bubble"
  | "stagger";

export type SiteBackgroundVariant =
  | "none"
  | "gridLines"
  | "noise"
  | "noiseGradient"
  | "floatingGradient"
  | "aurora";

export type HeroBackgroundVariant =
  | "none"
  | "lightRaysCenter"
  | "lightRaysCorner"
  | "gradientBars"
  | "radialGradient"
  | "cornerGlow"
  | "horizonGlow";

export interface StyleContextValue {
  buttonVariant: ButtonVariant;
  siteBackground: SiteBackgroundVariant;
  heroBackground: HeroBackgroundVariant;
}

const DEFAULT_VALUE: StyleContextValue = {
  buttonVariant: "default",
  siteBackground: "none",
  heroBackground: "none",
};

const StyleContext = createContext<StyleContextValue>(DEFAULT_VALUE);

export function useStyle(): StyleContextValue {
  return useContext(StyleContext);
}

interface StyleProviderProps {
  buttonVariant?: ButtonVariant;
  siteBackground?: SiteBackgroundVariant;
  heroBackground?: HeroBackgroundVariant;
  children: ReactNode;
}

export function StyleProvider({
  buttonVariant = "default",
  siteBackground = "none",
  heroBackground = "none",
  children,
}: StyleProviderProps) {
  return (
    <StyleContext.Provider value={{ buttonVariant, siteBackground, heroBackground }}>
      {children}
    </StyleContext.Provider>
  );
}

export default StyleProvider;
