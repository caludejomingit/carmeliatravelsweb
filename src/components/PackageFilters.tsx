"use client";

import { Suspense, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FILTER_GROUPS } from "@/lib/filterOptions";
import styles from "./PackageFilters.module.css";

function PackageFiltersInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCount = FILTER_GROUPS.reduce((total, group) => {
    const values = searchParams.get(group.key)?.split(",").filter(Boolean) ?? [];
    return total + values.length;
  }, 0);

  function isChecked(key: string, value: string) {
    return (searchParams.get(key)?.split(",").filter(Boolean) ?? []).includes(value);
  }

  function toggle(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.get(key)?.split(",").filter(Boolean) ?? [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];

    if (next.length) {
      params.set(key, next.join(","));
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function clearAll() {
    router.push(pathname, { scroll: false });
  }

  return (
    <div className={styles.sidebar}>
      <div className={styles.mobileHeader}>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
        >
          Filters
          {activeCount > 0 && <span className={styles.badge}>{activeCount}</span>}
        </button>
      </div>

      <div className={`${styles.panel} ${mobileOpen ? styles.panelOpen : ""}`}>
        {FILTER_GROUPS.map((group) => (
          <fieldset key={group.key} className={styles.group}>
            <div className={styles.groupLabel}>{group.label}</div>
            {group.options.map((option) => (
              <label key={option.value} className={styles.option}>
                <input
                  type="checkbox"
                  checked={isChecked(group.key, option.value)}
                  onChange={() => toggle(group.key, option.value)}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
        ))}

        {activeCount > 0 && (
          <button type="button" className={styles.clear} onClick={clearAll}>
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}

export function PackageFilters() {
  return (
    <Suspense fallback={null}>
      <PackageFiltersInner />
    </Suspense>
  );
}
