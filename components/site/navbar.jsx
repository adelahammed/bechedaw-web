import { getServerSession } from "@/lib/session";
import { NavbarClient } from "./navbar-client";

export async function Navbar() {
  const user = await getServerSession();
  return <NavbarClient user={user} />;
}
