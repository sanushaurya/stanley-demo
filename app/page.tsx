import { redirect } from "next/navigation";

export default function HomePage() {
  // For the MVP demo we send people straight into the reporting view.
  redirect("/dashboard");
}


