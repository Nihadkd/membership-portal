import { Suspense } from "react";
import AuthForm from "@/components/auth-form";

export const metadata = {
  title: "Register | Membership Portal",
};

export default function RegisterPage() {
  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="login-copy">
          <p className="eyebrow">Create account</p>
          <h1>Opprett en konto i medlemsportalen.</h1>
          <p>
            Nye kontoer blir lagret i databasen med hashed passord og starter som medlemmer
            med lesetilgang.
          </p>
        </div>
        <Suspense fallback={<div className="login-form">Laster registrering...</div>}>
          <AuthForm mode="register" />
        </Suspense>
      </section>
    </main>
  );
}
