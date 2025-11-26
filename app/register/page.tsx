import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RegisterForm } from "@/components/register-form"

export const metadata = {
  title: "Register | ESKAJEBE",
  description: "Create your ESKAJEBE account.",
}

export default function RegisterPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20 min-h-[80vh] flex items-center justify-center py-12 px-4">
        <RegisterForm />
      </div>
      <Footer />
    </main>
  )
}
