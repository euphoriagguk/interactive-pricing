"use client";
import { useMemo, useState, useEffect } from "react";

type Tier = { views: string; price: number };

const tiers: Tier[] = [
  { views: "10K", price: 8 },
  { views: "50K", price: 12 },
  { views: "100K", price: 16 },
  { views: "500K", price: 24 },
  { views: "1M", price: 36 },
];

export default function PriceCard() {
  const [sliderIndex, setSliderIndex] = useState<number>(2);
  const [yearly, setYearly] = useState<boolean>(false);
  const [priceAnim, setPriceAnim] = useState<boolean>(false);

  const selectedTier = tiers[sliderIndex];
  const displayPrice = useMemo(() => {
    const p = selectedTier.price;
    return yearly ? +(p * 0.75).toFixed(2) : p;
  }, [selectedTier, yearly]);

  // price change animation
  useEffect(() => {
    setPriceAnim(true);
    const t = setTimeout(() => setPriceAnim(false), 420);
    return () => clearTimeout(t);
  }, [displayPrice]);

  const progressPercent = (sliderIndex / (tiers.length - 1)) * 100;

  // Toggle helper so both the switch and discount pill toggle billing
  function toggleBilling() {
    setYearly((v) => !v);
  }

  return (
    <div className="pricing-card animate-card" role="region" aria-label="Pricing card">
      <div className="row-top">
        <div className="pageviews">{selectedTier.views} PAGEVIEWS</div>

        <div className="price-block">
          <div className={`price ${priceAnim ? "price-pop" : ""}`}>
            ${displayPrice.toFixed(2)}
            <small>/ month</small>
          </div>
        </div>
      </div>

      <div className="slider-wrap">
        <input
          aria-label="Pageview slider"
          type="range"
          min={0}
          max={tiers.length - 1}
          step={1}
          value={sliderIndex}
          onChange={(e) => setSliderIndex(Number(e.target.value))}
          style={{
            background: `linear-gradient(90deg, var(--strong-cyan) ${progressPercent}%, var(--empty-slider) ${progressPercent}%)`,
          }}
        />
      </div>

      <div className="divider" />

      <div className="bottom-row">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* LABEL */}
            <span style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 700 }}>
              Monthly Billing
            </span>

            {/* SWITCH (clickable) */}
            <button
              type="button"
              onClick={toggleBilling}
              aria-pressed={yearly}
              className={`toggle ${yearly ? "on" : ""}`}
              style={{ zIndex: 20 }}               // ensure it's above any overlays
            >
              <span className="dot" />
            </button>

            {/* Discount pill also toggles billing (clickable) */}
            <button
              type="button"
              onClick={toggleBilling}
              aria-label="Toggle yearly billing and apply discount"
              className="discount-pill"
              style={{ cursor: "pointer", border: "none", background: "var(--discount-bg)" }}
            >
              25% discount
            </button>
          </div>

          <div className="features" style={{ marginTop: 8 }}>
            <div className="item">
              <img src="/images/icon-check.svg" alt="" />
              <span>Unlimited websites</span>
            </div>
            <div className="item">
              <img src="/images/icon-check.svg" alt="" />
              <span>100% data ownership</span>
            </div>
            <div className="item">
              <img src="/images/icon-check.svg" alt="" />
              <span>Email reports</span>
            </div>
          </div>
        </div>

        <div className="cta-col">
          <button className="cta-button">Start my trial</button>
        </div>
      </div>
    </div>
  );
}
