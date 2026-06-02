import { redirect } from "next/navigation";

export default function SimulatorRedirect() {
  redirect("/login?next=/dashboard/trade");
}
