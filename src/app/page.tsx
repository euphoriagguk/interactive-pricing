import PriceCard from "../components/PriceCard";

export default function Page() {
  return (
    <main>
      <div className="hero">
        <div className="container">
          <div className="title">
            <h1>Simple, traffic-based pricing</h1>
            <p>Sign-up for our 30-day trial. No credit card required.</p>
          </div>

          <PriceCard />
        </div>
      </div>
    </main>
  );
}
