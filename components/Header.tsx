
"use client";

import Link from 'next/link'
import { useEffect, useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="relative isolate bg-gray-50">
      {/* Hero grid background */}
      <div
        aria-hidden="true"
        className="absolute -top-[40rem] left-1/2 -z-10 h-[80rem] w-[80rem] -translate-x-1/2 rounded-full bg-hero-grid bg-[length:70px_70px] mask-image-radial-gradient"
      />

      <header className="relative z-50 py-4 lg:py-5">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                className="h-8 w-auto"
                src="https://htmlwind.com/assets/images/logo/logoipsum-accent-283.svg"
                alt=""
              />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              id="open-menu"
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="-m-2.5 flex items-center justify-center rounded-lg p-2.5 text-gray-700"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 6H20M4 12H20M4 18H20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            <Link href="/features" className="text-sm font-semibold leading-6 text-gray-700">
              Features
            </Link>
            <Link href="/services" className="text-sm font-semibold leading-6 text-gray-700">
              Services
            </Link>
            <Link href="/pricing" className="text-sm font-semibold leading-6 text-gray-700">
              Pricing
            </Link>
          </div>

          {/* Desktop authentication */}
          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-x-3">
            <Link
              href="/auth?service=login"
              className="inline-block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-gray-900"
            >
              Login
            </Link>
            <Link
              href="/auth?service=signup"
              className="inline-block rounded-md bg-pink-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
            >
              Sign up
            </Link>
          </div>
        </nav>

        {/* Mobile navigation */}
        <div
          id="mobile-menu"
          className={isMenuOpen ? "lg:hidden" : "hidden lg:hidden"}
          role="dialog"
          aria-modal="true"
          aria-hidden={!isMenuOpen}
        >
          <div
            id="backdrop"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-50"
          />

          <div className="fixed inset-0 z-50 w-full bg-white sm:left-auto sm:right-0 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between px-6 py-4">
              <Link href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img
                  className="h-8 w-auto"
                  src="https://htmlwind.com/assets/images/logo/logoipsum-accent-283.svg"
                  alt=""
                />
              </Link>

              <button
                id="close-menu"
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="-m-2.5 flex items-center justify-center rounded-lg p-2.5 text-gray-700"
              >
                <span className="sr-only">Close menu</span>
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M19 5L4.99998 19M5.00001 5L19 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="divide-y divide-gray-900/10 px-6">
              <div className="space-y-0.5 py-5">
                <Link href="/features" className="-mx-3 block rounded-lg px-4 py-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                  Features
                </Link>
                <Link href="/services" className="-mx-3 block rounded-lg px-4 py-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                  Services
                </Link>
                <Link href="/pricing" className="-mx-3 block rounded-lg px-4 py-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                  Pricing
                </Link>
              </div>

              <div className="space-y-3 py-6">
                <Link
                  href="/auth?service=signup"
                  className="block rounded-md bg-pink-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
                >
                  Sign up
                </Link>
                <Link
                  href="/auth?service=login"
                  className="block rounded-md bg-white px-3.5 py-2.5 text-center text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-gray-900"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
