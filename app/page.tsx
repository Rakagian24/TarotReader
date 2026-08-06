import { redirect } from "next/navigation";

// Root page.tsx — redirect ke landing page di route group (public)
export default function RootPage() {
  redirect("/");
}
