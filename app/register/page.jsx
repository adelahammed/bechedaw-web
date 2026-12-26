import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <RegisterForm />
      </main>
      <Footer />
    </div>
  );
}
