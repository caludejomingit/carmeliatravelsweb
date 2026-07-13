"use client";

import { useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import styles from "./EnquiryModal.module.css";

interface EnquiryModalProps {
  triggerLabel: string;
  triggerClassName?: string;
  initialInterest?: string;
  source: string;
}

export function EnquiryModal({
  triggerLabel,
  triggerClassName = "btn btn--outline btn--block",
  initialInterest = "",
  source,
}: EnquiryModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={triggerClassName} onClick={() => setOpen(true)}>
        {triggerLabel}
      </button>

      {open && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry form"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className={styles.panel}>
            <button
              type="button"
              className={styles.close}
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              &times;
            </button>
            <h3 className={styles.heading}>Enquire on this trip</h3>
            <EnquiryForm initialInterest={initialInterest} source={source} />
          </div>
        </div>
      )}
    </>
  );
}
