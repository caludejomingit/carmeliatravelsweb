import { NextRequest, NextResponse } from "next/server";
import { getPackageBySlug } from "@/lib/packages";
import { renderItineraryPdf } from "@/lib/itinerary-pdf";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  const buffer = await renderItineraryPdf(pkg);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="carmelia-travels-${pkg.slug}-itinerary.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
