import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | LocRem",
  description: "LocRem Terms of Service.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:underline mb-8 font-medium">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <h1 className="text-4xl font-bold text-[var(--color-bg-dark)] mb-6">Terms of Service</h1>
        <p className="text-[#52525B] mb-4">Last Updated: October 2025</p>
        
        <div className="prose max-w-none text-[#52525B]">
          <p className="text-lg leading-relaxed mb-6">
            Welcome to LocRem. These Terms of Service govern your use of our application, website, and related services to set and manage location-based reminders.
          </p>
          
          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-4">
            By downloading, installing, or using LocRem, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
          </p>

          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">2. Description of Service</h2>
          <p className="mb-4">
            LocRem provides location-based reminder functionalities allowing users to create reminders based on geographical zones. The accuracy and firing of these reminders depend heavily on device, OS, and network factors out of our control. We offer no guarantees on absolute reliability of the reminders.
          </p>

          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">3. User Responsibilities</h2>
          <p className="mb-4">
            You are responsible for ensuring that you have necessary rights, internet, and proper hardware functionality (like GPS, Location Services) to fully use LocRem.
          </p>

          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">4. Limitation of Liability</h2>
          <p className="mb-4">
            LocRem is provided &quot;as is&quot; and &quot;as available&quot;. We shall not be liable for any direct, indirect, incidental, or consequential damages resulting from late, missed, or incorrect reminders triggering. User acknowledges they shouldn&apos;t rely on this app for critical safety or medical-related reminders.
          </p>
        </div>
      </div>
    </div>
  );
}