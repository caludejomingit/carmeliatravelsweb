import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { TravelPackage } from "./types";
import { siteConfig } from "./config";

const COLORS = {
  ink: "#12302B",
  gold: "#D9A22B",
  clay: "#A6452F",
  cream: "#F5EEDD",
  text: "#1C2A22",
  muted: "#6B8072",
  white: "#FFFFFF",
};

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 10.5,
    color: COLORS.text,
    fontFamily: "Helvetica",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: COLORS.ink,
    padding: 20,
    borderRadius: 8,
    marginBottom: 18,
  },
  brand: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: COLORS.cream,
  },
  tagline: {
    fontSize: 8.5,
    color: COLORS.cream,
    marginTop: 3,
    opacity: 0.85,
  },
  contactBlock: {
    alignItems: "flex-end",
  },
  contactLine: {
    fontSize: 8.5,
    color: COLORS.cream,
    marginBottom: 2,
  },
  title: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    marginBottom: 2,
  },
  location: {
    fontSize: 10.5,
    color: COLORS.muted,
    marginBottom: 10,
  },
  tagPill: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.gold,
    color: COLORS.ink,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  quickFactsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  quickFact: {
    backgroundColor: COLORS.cream,
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    fontSize: 8.5,
    color: COLORS.ink,
  },
  priceBox: {
    backgroundColor: COLORS.cream,
    borderRadius: 8,
    padding: 14,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceAmount: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
  },
  priceUnit: {
    fontSize: 8.5,
    color: COLORS.muted,
  },
  sectionTitle: {
    fontSize: 12.5,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    marginBottom: 8,
    marginTop: 6,
  },
  dayRow: {
    flexDirection: "row",
    marginBottom: 9,
  },
  dayBadge: {
    width: 46,
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: COLORS.clay,
    textTransform: "uppercase",
  },
  dayContent: {
    flex: 1,
  },
  dayTitle: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    marginBottom: 2,
    color: COLORS.ink,
  },
  dayDesc: {
    fontSize: 9,
    color: COLORS.text,
    lineHeight: 1.4,
  },
  twoCol: {
    flexDirection: "row",
    gap: 24,
    marginTop: 4,
  },
  col: {
    flex: 1,
  },
  listItem: {
    fontSize: 9,
    marginBottom: 4,
    color: COLORS.text,
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 36,
    right: 36,
    borderTopWidth: 1,
    borderTopColor: COLORS.cream,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    fontSize: 8,
    color: COLORS.muted,
  },
});

function ItineraryDocument({ pkg }: { pkg: TravelPackage }) {
  return (
    <Document
      title={`${pkg.name} — Itinerary`}
      author={siteConfig.name}
      subject={`${pkg.name} itinerary`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>{siteConfig.name}</Text>
            <Text style={styles.tagline}>{siteConfig.tagline}</Text>
          </View>
          <View style={styles.contactBlock}>
            <Text style={styles.contactLine}>{siteConfig.phoneDisplay}</Text>
            <Text style={styles.contactLine}>{siteConfig.email}</Text>
            <Text style={styles.contactLine}>{siteConfig.address.line2}</Text>
          </View>
        </View>

        <Text style={styles.tagPill}>{pkg.tag}</Text>
        <Text style={styles.title}>{pkg.name}</Text>
        <Text style={styles.location}>{pkg.location}</Text>

        <View style={styles.quickFactsRow}>
          <Text style={styles.quickFact}>
            {pkg.durationDays}D / {pkg.durationNights}N
          </Text>
          <Text style={styles.quickFact}>{pkg.groupSize}</Text>
          <Text style={styles.quickFact}>{pkg.stayType}</Text>
          <Text style={styles.quickFact}>{pkg.transport}</Text>
          <Text style={styles.quickFact}>{pkg.meals}</Text>
        </View>

        <View style={styles.priceBox}>
          <View>
            <Text style={styles.priceAmount}>
              {pkg.priceIsFrom ? "From " : ""}
              {"₹"}
              {pkg.price.toLocaleString("en-IN")}
            </Text>
            <Text style={styles.priceUnit}>{pkg.priceUnit}</Text>
          </View>
          <Text style={styles.priceUnit}>
            Prices confirmed on enquiry, valid for standard travel dates
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Day by day</Text>
        {pkg.itinerary.map((day) => (
          <View key={day.day} style={styles.dayRow} wrap={false}>
            <Text style={styles.dayBadge}>Day {day.day}</Text>
            <View style={styles.dayContent}>
              <Text style={styles.dayTitle}>{day.title}</Text>
              <Text style={styles.dayDesc}>{day.description}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>What&apos;s included</Text>
        <View style={styles.twoCol}>
          <View style={styles.col}>
            {pkg.inclusions.map((item) => (
              <Text key={item} style={styles.listItem}>
                + {item}
              </Text>
            ))}
          </View>
          <View style={styles.col}>
            {pkg.exclusions.map((item) => (
              <Text key={item} style={styles.listItem}>
                {"−"} {item}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>{siteConfig.url}</Text>
          <Text style={styles.footerText}>
            Instagram @{siteConfig.instagramHandle} &middot; WhatsApp{" "}
            {siteConfig.phoneDisplay}
          </Text>
        </View>
      </Page>
    </Document>
  );
}

export async function renderItineraryPdf(pkg: TravelPackage): Promise<Buffer> {
  return renderToBuffer(<ItineraryDocument pkg={pkg} />);
}
