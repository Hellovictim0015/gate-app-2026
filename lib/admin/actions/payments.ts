"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ActionError, type ActionState, bool, num, runAction, str } from "@/lib/admin/action-state";
import { deleteSetting, getSetting, setSetting } from "@/lib/settings";
import { RZP } from "@/lib/payments/razorpay";
import { toPaise } from "@/lib/payments/money";


const rupees = z.number().min(0, "Price cannot be negative").max(1_000_000, "Price is too high");

const settingsSchema = z.object({
  keyId: z.string().trim().regex(/^rzp_(test|live)_[A-Za-z0-9]+$/, "Key ID looks like rzp_test_… or rzp_live_…").optional(),
  keySecret: z.string().trim().min(10, "Key Secret looks too short").max(200).optional(),
  webhookSecret: z.string().trim().min(6, "Webhook secret must be at least 6 characters").max(200).optional(),
});

/** Saves the Razorpay keys. A blank secret field keeps the value already saved. */
export async function savePaymentSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = settingsSchema.parse({
      keyId: str(fd, "keyId"),
      keySecret: str(fd, "keySecret"),
      webhookSecret: str(fd, "webhookSecret"),
    });
    const enable = bool(fd, "enabled");

    if (data.keyId) await setSetting(RZP.keyId, data.keyId);
    if (data.keySecret) await setSetting(RZP.keySecret, data.keySecret, true);
    if (data.webhookSecret) await setSetting(RZP.webhookSecret, data.webhookSecret, true);

    if (enable) {
      const [id, secret] = await Promise.all([getSetting(RZP.keyId), getSetting(RZP.keySecret)]);
      if (!id || !secret) throw new ActionError("Add the Key ID and Key Secret before turning payments on");
    }
    await setSetting(RZP.enabled, enable ? "1" : "0");
    refresh();
    return enable ? "Saved. Payments are ON" : "Saved. Payments are OFF, all courses stay open";
  });
}

export async function clearPaymentKeys(fd: FormData) {
  await requireAdmin();
  void fd;
  await Promise.all([RZP.keyId, RZP.keySecret, RZP.webhookSecret].map(deleteSetting));
  await setSetting(RZP.enabled, "0");
  refresh();
}

/** Same price for every course (the default price). */
export async function setAllCoursePrices(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const price = rupees.parse(num(fd, "price"));
    const res = await db.exec("UPDATE courses SET price = ?", [toPaise(price)]);
    refresh();
    return `Price set to ₹${price} on ${res.affectedRows} courses`;
  });
}

/** One course's price, from the Courses list. */
export async function saveCoursePrice(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const id = z.string().min(1).parse(str(fd, "id"));
    const price = rupees.parse(num(fd, "price"));
    await db.exec("UPDATE courses SET price = ? WHERE id = ?", [toPaise(price), id]);
    refresh();
    return price === 0 ? "Free" : `₹${price} saved`;
  });
}
