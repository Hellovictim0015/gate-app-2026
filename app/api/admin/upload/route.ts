import { unstable_rethrow } from "next/navigation";
import { getAdmin } from "@/lib/auth/admin";
import { env } from "@/lib/env";
import { errorResponse, unauthorized, badRequest, ApiError } from "@/lib/api/http";
import { sniffImage, storage } from "@/lib/storage";

// POST multipart/form-data with a "file" field. Returns { url }.
export async function POST(req: Request) {
  try {
    if (!(await getAdmin())) throw unauthorized();
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw badRequest("Attach an image in the 'file' field");
    if (file.size > env().UPLOAD_MAX_BYTES) {
      throw new ApiError(413, "TOO_LARGE", `Image must be under ${Math.round(env().UPLOAD_MAX_BYTES / 1024)} KB`);
    }
    const data = Buffer.from(await file.arrayBuffer());
    const ext = sniffImage(data);
    if (!ext) throw badRequest("Use a PNG, JPEG, WebP or GIF image");
    return Response.json({ url: await storage.save(data, ext) }, { status: 201 });
  } catch (err) {
    unstable_rethrow(err);
    return errorResponse(err);
  }
}
