import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LoginForm } from "@/components/login-form"

export const metadata = {
  title: "Login | ESKAJEBE",
  description: "Login to your ESKAJEBE account.",
}

export default function LoginPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20 min-h-[80vh] flex items-center justify-center py-12 px-4">
        <LoginForm />
      </div>
      <Footer />
    </main>
  )
}
