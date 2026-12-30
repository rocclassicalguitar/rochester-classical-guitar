import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity webhook endpoint. In Sanity Manage (API -> Webhooks), create a
 * webhook pointing at https://<your-site>/api/revalidate with the same
 * secret as the SANITY_REVALIDATE_SECRET environment variable, triggered
 * on create/update/delete for the `production` dataset.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { message: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 500 },
    );
  }

  const { isValidSignature, body } = await parseBody(req, secret);

  if (!isValidSignature) {
    return NextResponse.json(
      { message: "Invalid signature" },
      { status: 401 },
    );
  }

  if (!body?._type) {
    return NextResponse.json({ message: "Bad request" }, { status: 400 });
  }

  // Refresh everything that can show Sanity content.
  revalidateTag("sanity", "max");
  revalidatePath("/");
  revalidatePath("/events");
  revalidatePath("/about");
  revalidatePath("/contact");

  return NextResponse.json({
    revalidated: true,
    type: body._type,
    now: Date.now(),
  });
}
