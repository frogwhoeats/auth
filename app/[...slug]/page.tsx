import Header from '@/components/Header'
import Link from 'next/link'

export default async function SlugPage({params}) {
  const { slug } = await params
  return (
    <>
      <Header />
      
      <div className="px-6 lg:px-8 bg-gray-50">
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
              <div className="relative flex items-center justify-center gap-3 rounded-lg bg-white p-1 pr-2.5 text-sm font-medium leading-6 text-gray-600 shadow-xs ring-1 ring-gray-900/10 hover:bg-gray-50">
                <span className="inline-block rounded-md bg-white px-2 ring-1 ring-inset ring-gray-900/10">
                  @frogwhoeats
                </span>
                <Link href="#" className="inline-flex items-center justify-center gap-1">
                  <span className="absolute inset-0" aria-hidden="true"></span>
                  who is it?
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12H19M19 12L13 6M19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
          <div className="sm:text-center">
              <h1 className="text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-6xl">
                {slug}!
              </h1>
              
            </div>
          </div>
      </div>
    </>
  )
}
