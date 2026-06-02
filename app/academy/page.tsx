import { redirect } from "next/navigation";

export default function AcademyRedirect() {
  redirect("/login?next=/dashboard/academy");
}
