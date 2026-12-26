import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Login",
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const redirect =
    typeof params?.redirect === "string" ? params.redirect : "";

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <LoginForm redirectTo={redirect} />
      </main>
      <Footer />
    </div>
  );
}
