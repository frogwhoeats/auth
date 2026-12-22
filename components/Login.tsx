import Link from 'next/link'

export default function Login() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <div className="flex min-h-full w-full flex-1">
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 lg:w-1/2 lg:px-8">
          <div className="w-full max-w-sm space-y-8 bg-gray-50">
            <div className="text-center">
              <img
                className="mx-auto h-12 w-auto"
                src="https://htmlwind.com/assets/images/logo/htmlwind.svg"
                alt="Htmlwind Logo"
              />
              <h2 className="mt-6 text-2xl font-semibold text-gray-900 sm:text-3xl">
                Login to your account
              </h2>
              <p className="mt-3 text-base text-gray-600">
                Welcome back! Please enter your credentials.
              </p>
            </div>

            <div className="space-y-6">
              <form className="space-y-6" action="#">
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block select-none text-sm font-medium leading-6 text-gray-900"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Enter your email"
                      autoComplete="email"
                      className="mt-2 w-full rounded-md border-0 bg-white px-3.5 py-2 text-base text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="block select-none text-sm font-medium leading-6 text-gray-900"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="mt-2 w-full rounded-md border-0 bg-white px-3.5 py-2 text-base text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-x-2.5">
                    <div className="group relative flex h-4 w-4">
                      <input
                        type="checkbox"
                        name="remember-me"
                        id="remember-me"
                        className="h-4 w-4 rounded-sm border-gray-300 bg-white text-pink-500 checked:bg-none indeterminate:bg-none focus:border-gray-300 focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-white disabled:bg-gray-100 disabled:checked:border-gray-300 disabled:checked:bg-gray-100 disabled:indeterminate:border-gray-300 disabled:indeterminate:bg-gray-100"
                      />
                      <svg
                        className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 stroke-white group-has-[:disabled]:stroke-gray-300"
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          className="opacity-0 group-has-[:indeterminate]:opacity-100"
                          d="M2.5 6H9.5"
                          strokeWidth="1.67"
                          strokeLinecap="round"
                        />
                        <path
                          className="opacity-0 group-has-[:checked]:opacity-100"
                          d="M2 6.05059L4.47477 8.52525L10 3"
                          strokeWidth="1.67"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <label
                      htmlFor="remember-me"
                      className="select-none text-sm text-gray-900"
                    >
                      Remember me
                    </label>
                  </div>

                  <div>
                    <Link
                      href="/auth?service=forgetpassword"
                      className="inline-block text-sm font-semibold text-pink-500 hover:text-pink-400"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="block w-full rounded-md bg-pink-500 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-pink-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
                  >
                    Sign in
                  </button>
                </div>
              </form>

              <div className="space-y-6">
                <div className="relative isolate">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-1/2 -z-10 h-px w-full -translate-y-1/2 bg-gray-200"
                  />
                  <div className="flex justify-center">
                    <span className="bg-gray-50 px-2 text-sm font-medium text-gray-600">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Link
                    href="/auth?service=google"
                    className="flex items-center justify-center gap-x-3 rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-gray-900"
                  >
                    <svg
                      aria-hidden="true"
                      className="size-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                      <path d="M1 1h22v22H1z" fill="none" />
                    </svg>
                    <span>Google</span>
                  </Link>

                  <Link
                    href="/auth?service=github"
                    className="flex items-center justify-center gap-x-3 rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-gray-900"
                  >
                    <svg
                      aria-hidden="true"
                      className="size-5"
                      viewBox="0 0 1024 1024"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z"
                        transform="scale(64)"
                        fill="#1B1F23"
                      />
                    </svg>
                    <span>GitHub</span>
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <p className="text-center text-sm text-gray-500">
                Don&apos;t have an account?{" "}
                <Link
                  href="/auth?service=signup"
                  className="font-semibold text-pink-500 hover:text-pink-400"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="relative hidden bg-gray-100 lg:block lg:w-1/2">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1531934788018-04c3cd417b80?auto=format&fit=crop&w=1920&q=80"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}
