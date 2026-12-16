import { Demo } from "@/components/admin/Pipeline";
import { notFound } from "next/navigation";
export const metadata = { robots: { index: false, follow: false } };
export default function Page() {
  if (process.env.NEXT_PUBLIC_REDESIGN_PREVIEW !== "1") notFound();
  return <Demo />;
}
