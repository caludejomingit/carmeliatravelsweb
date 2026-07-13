import { NextRequest, NextResponse } from "next/server";

interface EnquiryPayload {
  name: string;
  whatsapp: string;
  interest: string;
  travelInfo: string;
  source: string;
}

export async function POST(request: NextRequest) {
  let payload: Partial<EnquiryPayload>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, whatsapp, interest, travelInfo, source } = payload;
  if (!name || !whatsapp || !interest || !travelInfo) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const lead = {
    name,
    whatsapp,
    interest,
    travelInfo,
    source: source ?? "unknown",
    receivedAt: new Date().toISOString(),
  };

  const sheetDbUrl = process.env.SHEETDB_API_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const leadEmailTo = process.env.LEAD_NOTIFICATION_EMAIL;

  try {
    if (sheetDbUrl) {
      await fetch(sheetDbUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [lead] }),
      });
    }

    if (resendApiKey && leadEmailTo) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Carmelia Travels Website <onboarding@resend.dev>",
          to: leadEmailTo,
          subject: `New enquiry: ${lead.name} — ${lead.interest}`,
          text: `Name: ${lead.name}\nWhatsApp: ${lead.whatsapp}\nInterested in: ${lead.interest}\nTravel plan: ${lead.travelInfo}\nSource: ${lead.source}`,
        }),
      });
    }

    if (!sheetDbUrl && !resendApiKey) {
      console.log("[enquiry] No SHEETDB_API_URL or RESEND_API_KEY configured. Lead:", lead);
    }
  } catch (error) {
    console.error("[enquiry] Failed to forward lead", error);
  }

  return NextResponse.json({ ok: true });
}
