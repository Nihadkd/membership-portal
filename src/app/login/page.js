import { Suspense } from "react";
import AuthForm from "@/components/auth-form";

export const metadata = {
  title: "Login | Membership Portal",
};

export default function LoginPage() {
  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="login-copy">
          <p className="eyebrow">Welcome back</p>
          <h1>Logg inn i medlemsportalen.</h1>
          <p>
            Seed-data oppretter en portaladmin og eksempelmedlemmer. Standardbruker er
            <code> admin@membership-portal.local</code> og passord <code>ChangeMe123!</code>.
          </p>
        </div>
        <Suspense fallback={<div className="login-form">Laster login...</div>}>
          <AuthForm mode="login" />
        </Suspense>
      </section>
    </main>
  );
}
