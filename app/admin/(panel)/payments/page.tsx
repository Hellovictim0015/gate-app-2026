import type { Metadata } from "next";
import { headers } from "next/headers";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { getSetting, hasSetting } from "@/lib/settings";
import { RZP } from "@/lib/payments/razorpay";
import { clearPaymentKeys } from "@/lib/admin/actions/payments";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, PageHeader, Stat, Table, fmtDate } from "@/components/admin/ui";
import { PaymentSettingsForm } from "./settings-form";
import { DefaultPriceForm } from "./default-price-form";

export const metadata: Metadata = { title: "Payments" };

export default function PaymentsPage() {
  return (
    <PageShell>
      <Payments />
    </PageShell>
  );
}

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

async function Payments() {
  await requireAdmin();
  const [keyId, hasSecret, hasWebhook, enabled, h] = await Promise.all([
    getSetting(RZP.keyId),
    hasSetting(RZP.keySecret),
    hasSetting(RZP.webhookSecret),
    getSetting(RZP.enabled),
    headers(),
  ]);
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000"}`;
  const mode = keyId?.startsWith("rzp_live_") ? "live" : keyId?.startsWith("rzp_test_") ? "test" : null;
  const on = enabled === "1" && !!keyId && hasSecret;

  const [totals, orders, price] = await Promise.all([
    db.one<{ paid: number | null; revenue: number | null; pending: number | null }>(
      `SELECT SUM(status = 'PAID') AS paid, COALESCE(SUM(CASE WHEN status = 'PAID' THEN amount END), 0) AS revenue,
              SUM(status = 'CREATED') AS pending FROM payment_orders`,
    ),
    db.query<{
      id: string;
      amount: number;
      status: string;
      createdAt: Date;
      paidAt: Date | null;
      phone: string;
      title: string;
      razorpayPaymentId: string | null;
    }>(
      `SELECT o.id, o.amount, o.status, o.createdAt, o.paidAt, o.razorpayPaymentId, u.phone, c.title
         FROM payment_orders o JOIN users u ON u.id = o.userId JOIN courses c ON c.id = o.courseId
        ORDER BY o.createdAt DESC LIMIT 50`,
    ),
    db.one<{ p: number | null }>("SELECT MIN(price) AS p FROM courses"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Money"
        title="Payments"
        description="Razorpay keys, the default course price and every payment. Course prices are edited on the Courses page."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Gateway" value={on ? "ON" : "OFF"} sub={mode ? `${mode} mode` : "No keys saved"} />
        <Stat label="Paid orders" value={Number(totals?.paid ?? 0)} sub={`${Number(totals?.pending ?? 0)} not completed`} />
        <Stat label="Revenue" value={rupees(Number(totals?.revenue ?? 0))} />
      </div>

      <Card
        title={
          <span className="flex items-center gap-2">
            Razorpay keys {mode && <Badge tone={mode === "live" ? "warn" : "accent"}>{mode}</Badge>}
          </span>
        }
        className="mb-6"
      >
        <div className="p-5">
          <PaymentSettingsForm keyId={keyId ?? ""} hasSecret={hasSecret} hasWebhookSecret={hasWebhook} enabled={enabled === "1"} />
          {(keyId || hasSecret) && (
            <div className="mt-4 border-t border-line pt-4">
              <ActionButton action={clearPaymentKeys} fields={{}} variant="danger" confirm="Remove the saved Razorpay keys and turn payments off?">
                Remove saved keys
              </ActionButton>
            </div>
          )}
        </div>
      </Card>

      <Card title="Webhook (set this in the Razorpay dashboard)" className="mb-6">
        <div className="flex flex-col gap-2 p-5 text-sm text-ink-2">
          <p>
            Razorpay Dashboard → Settings → Webhooks → Add. URL:
            <code className="ml-2 break-all rounded bg-bg px-2 py-1 font-mono text-xs">{origin}/api/v1/payments/razorpay/webhook</code>
          </p>
          <p>
            Events: <b>payment.captured</b> and <b>order.paid</b>. Secret: the webhook secret above. Razorpay cannot reach localhost, so
            use a public URL.
          </p>
          <p className="text-xs text-muted">The webhook is a backup: access is normally given right after the payment, before the webhook arrives.</p>
        </div>
      </Card>

      <Card title="Default price" className="mb-6">
        <div className="p-5">
          <DefaultPriceForm current={price?.p != null ? price.p / 100 : null} />
        </div>
      </Card>

      <h2 className="mb-3 text-sm font-extrabold text-ink">Recent payments</h2>
      {orders.length === 0 ? (
        <Empty>No payments yet.</Empty>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>When</th>
              <th>User</th>
              <th>Course</th>
              <th className="text-right">Amount</th>
              <th>Status</th>
              <th>Razorpay payment</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="whitespace-nowrap text-xs">{fmtDate(o.paidAt ?? o.createdAt)}</td>
                <td className="font-mono text-xs">{o.phone}</td>
                <td className="text-sm">{o.title}</td>
                <td className="text-right font-mono">{rupees(o.amount)}</td>
                <td>
                  <Badge tone={o.status === "PAID" ? "ok" : o.status === "FAILED" ? "bad" : "neutral"}>{o.status}</Badge>
                </td>
                <td className="font-mono text-xs">{o.razorpayPaymentId ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}
