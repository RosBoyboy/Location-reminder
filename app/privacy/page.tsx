import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | LocRem",
  description: "Learn how LocRem handles your data.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:underline mb-8 font-medium">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <h1 className="text-4xl font-bold text-[var(--color-bg-dark)] mb-6">Privacy Policy</h1>
        <p className="text-[#52525B] mb-4">Last Updated: October 2025</p>
        
        <div className="prose max-w-none text-[#52525B]">
          <p className="text-lg leading-relaxed mb-6">
            At LocRem, your privacy is our priority. This Privacy Policy details how we handle the information you provide when using our location-based reminder services.
          </p>
          
          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">1. Data Collection</h2>
          <p className="mb-4">
            LocRem primarily processes data on your device. We use your device&apos;s location services to trigger reminders locally. Any data synced to our servers (such as backup reminders) is encrypted.
          </p>

          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">2. Location Data</h2>
          <p className="mb-4">
            We do NOT track or store your continuous location history. We only store the specific coordinates (geofences) you save. Background location access is required solely for detecting when you enter or leave your predefined zones.
          </p>

          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">3. Data Sharing</h2>
          <p className="mb-4">
            We do not sell your personal data to third parties. We may use anonymized analytics to improve app stability and performance.
          </p>

          <h2 className="text-2xl font-semibold text-[var(--color-bg-dark)] mt-8 mb-4">4. Your Rights</h2>
          <p className="mb-4">
            You can delete all your reminders and account data directly from the app at any time, which instantly removes it from our active servers.
          </p>
        </div>
      </div>
    </div>
  );
}