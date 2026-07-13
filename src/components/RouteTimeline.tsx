import type { ItineraryDay } from "@/lib/types";
import styles from "./RouteTimeline.module.css";

export function RouteTimeline({ itinerary }: { itinerary: ItineraryDay[] }) {
  return (
    <ol className={styles.timeline}>
      {itinerary.map((day) => (
        <li key={day.day} className={styles.day}>
          <span className={styles.dot} aria-hidden="true" />
          <div className={styles.label}>Day {day.day}</div>
          <h3 className={styles.title}>{day.title}</h3>
          <p className={styles.desc}>{day.description}</p>
        </li>
      ))}
    </ol>
  );
}
