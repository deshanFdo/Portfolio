import type { Metadata } from "next";
import ErrorBoundary from "../../../components/ErrorBoundary";
import PortfolioApp from "../../../components/PortfolioApp";

export const metadata: Metadata = {
  title: "Deshan Fernando — Fortnite Lobby Edition",
  description:
    "Fortnite-themed software engineering portfolio of Deshan Fernando featuring WaveDock (AudioSwitch), full-stack systems, and applied AI.",
  alternates: { canonical: "/Portfolio/fortnite" },
};

export default function FortnitePage() {
  return (
    <ErrorBoundary>
      <PortfolioApp initialTheme="fortnite" />
    </ErrorBoundary>
  );
}
