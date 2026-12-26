import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact-form";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-[#0F1F1A]">Contact Us</h1>
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
