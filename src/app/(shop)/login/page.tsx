import { Suspense } from "react";
import { Stripe } from "@/components/shop/shell";
import { CustomerLogin } from "./customer-login";

export default function LoginPage() {
  return (
    <>
      <Stripe />
      <Suspense>
        <CustomerLogin />
      </Suspense>
    </>
  );
}
