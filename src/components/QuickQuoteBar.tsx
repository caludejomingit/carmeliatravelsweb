"use client";

import styles from "./QuickQuoteBar.module.css";

interface QuickQuoteBarProps {
  onSubmit: (values: {
    destination: string;
    dates: string;
    travellers: string;
  }) => void;
}

export function QuickQuoteBar({ onSubmit }: QuickQuoteBarProps) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSubmit({
      destination: String(formData.get("destination") || ""),
      dates: String(formData.get("dates") || ""),
      travellers: String(formData.get("travellers") || ""),
    });
  }

  return (
    <form className={styles.bar} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="quick-destination">Destination</label>
        <select id="quick-destination" name="destination" defaultValue="Kerala">
          <option value="Kerala">Kerala</option>
          <option value="South India">South India</option>
          <option value="International">International</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="quick-dates">Travel dates</label>
        <input
          id="quick-dates"
          name="dates"
          type="text"
          placeholder="e.g. August 2026"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="quick-travellers">Travellers</label>
        <input
          id="quick-travellers"
          name="travellers"
          type="text"
          placeholder="e.g. 2 travellers"
        />
      </div>

      <button type="submit" className="btn btn--clay">
        Get Quote
      </button>
    </form>
  );
}
