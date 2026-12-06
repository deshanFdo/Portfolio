import ErrorBoundary from "../../components/ErrorBoundary";
import PortfolioApp from "../../components/PortfolioApp";

export default function Home() {
  return (
    <ErrorBoundary>
      <PortfolioApp initialTheme="professional" />
    </ErrorBoundary>
  );
}
