"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AccountPage() {
  const [notify1, setNotify1] = useState(true);
  const [notify2, setNotify2] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-[68px] px-[5%]">
        <div className="mx-auto max-w-[800px]">
          <h1 className="text-white text-[32px] font-bold py-10">Account</h1>

          {/* Account Details */}
          <section className="bg-[#1A1A1A] border border-[#333] rounded p-6 mb-4">
            <h2 className="text-[#737373] text-lg mb-4 font-normal tracking-wide">ACCOUNT DETAILS</h2>
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <p className="text-white text-base font-bold m-0">user@demo.com</p>
                <p className="text-[#B3B3B3] text-sm mt-1 mb-0">Password: ********</p>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <button className="text-[#E50914] text-sm bg-transparent border-none cursor-pointer hover:underline">
                  Change email
                </button>
                <button className="text-[#E50914] text-sm bg-transparent border-none cursor-pointer hover:underline">
                  Change password
                </button>
              </div>
            </div>
          </section>

          {/* Membership & Billing */}
          <section className="bg-[#1A1A1A] border border-[#333] rounded p-6 mb-4">
            <h2 className="text-[#737373] text-lg mb-4 font-normal tracking-wide">MEMBERSHIP & BILLING</h2>
            <div className="flex justify-between items-center flex-wrap gap-4 pb-4 border-b border-[#333] mb-4">
              <div>
                <p className="text-white text-base m-0">
                  <span className="font-bold">Premium</span>
                  <span className="text-[#B3B3B3] ml-2">₹649/month</span>
                </p>
                <p className="text-[#737373] text-sm mt-1 mb-0">4K + HDR · 4 devices · Unlimited downloads</p>
              </div>
              <button className="text-[#E50914] text-sm bg-transparent border-none cursor-pointer hover:underline">
                Change plan
              </button>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-[#B3B3B3] text-sm m-0">Next billing date: June 8, 2026</p>
              <button className="text-[#E50914] text-sm bg-transparent border-none cursor-pointer hover:underline">
                Cancel membership
              </button>
            </div>
          </section>

          {/* Profile */}
          <section className="bg-[#1A1A1A] border border-[#333] rounded p-6 mb-4">
            <h2 className="text-[#737373] text-lg mb-4 font-normal tracking-wide">PROFILE & PARENTAL CONTROLS</h2>
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#E50914] rounded flex items-center justify-center text-white font-bold text-lg">U</div>
                <div>
                  <p className="text-white text-base font-bold m-0">Demo Viewer</p>
                  <p className="text-[#B3B3B3] text-sm mt-1 mb-0">All Maturity Ratings</p>
                </div>
              </div>
              <button
                onClick={() => router.push("/profiles")}
                className="border border-[#737373] bg-transparent text-white px-4 py-2 rounded text-sm cursor-pointer hover:border-white transition-colors"
              >
                Change
              </button>
            </div>
          </section>

          {/* Security */}
          <section className="bg-[#1A1A1A] border border-[#333] rounded p-6 mb-4">
            <h2 className="text-[#737373] text-lg mb-4 font-normal tracking-wide">SECURITY & PRIVACY</h2>
            <p className="text-white text-base mb-4">
              Control access to this account, view the most recently active devices and more.
            </p>
            <div className="border-t border-[#333] pt-4 flex justify-between items-center">
              <p className="text-white text-sm m-0">Sign out of all devices</p>
              <button
                onClick={() => router.push("/login")}
                className="text-[#E50914] text-sm bg-transparent border-none cursor-pointer hover:underline"
              >
                Sign out
              </button>
            </div>
          </section>

          {/* Notifications */}
          <section className="bg-[#1A1A1A] border border-[#333] rounded p-6 mb-4">
            <h2 className="text-[#737373] text-lg mb-4 font-normal tracking-wide">NOTIFICATIONS</h2>
            <div className="flex justify-between items-center mb-4">
              <p className="text-white text-base m-0">What&apos;s new</p>
              <button
                onClick={() => setNotify1(!notify1)}
                className="toggle-track"
                style={{ background: notify1 ? "#E50914" : "#737373" }}
                role="switch"
                aria-checked={notify1}
                aria-label="What's new notifications"
              >
                <div className="toggle-knob" style={{ left: notify1 ? "22px" : "2px" }} />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-white text-base m-0">StreamVault suggestions</p>
              <button
                onClick={() => setNotify2(!notify2)}
                className="toggle-track"
                style={{ background: notify2 ? "#E50914" : "#737373" }}
                role="switch"
                aria-checked={notify2}
                aria-label="Suggestions notifications"
              >
                <div className="toggle-knob" style={{ left: notify2 ? "22px" : "2px" }} />
              </button>
            </div>
          </section>

          {/* Danger Zone */}
          <div className="mt-10 border-t border-[#333] pt-6 mb-12">
            <button className="text-[#E50914] text-base font-bold bg-transparent border-none cursor-pointer p-0 hover:underline">
              Delete Account
            </button>
            <p className="text-[#B3B3B3] text-sm mt-2">
              This action is permanent and cannot be undone.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
