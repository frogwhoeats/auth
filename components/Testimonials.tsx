
const testimonials = [
  {
    name: "Alex Rivera",
    username: "@alexrivera",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2",
    quote:
      "This tool has truly transformed the way we work. It's intuitive, efficient, and has made a significant impact on our productivity. Highly recommended! I couldn't be happier with this tool. It’s user-friendly, effective, and has significantly boosted our team's productivity and collaboration.",
  },
  {
    name: "Jamie Lee",
    username: "@jamielee",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2",
    quote:
      "An exceptional product that delivers on its promises. It's easy to use and has made a big difference in how we manage our tasks and projects.",
  },
  {
    name: "Taylor Morgan",
    username: "@taylormorgan",
    image:
      "https://images.unsplash.com/photo-1514626585111-9aa86183ac98?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2",
    quote:
      "A fantastic solution that has streamlined our processes and improved our workflow. The user experience is top-notch, and the results have been outstanding.",
  },
  {
    name: "Casey Blake",
    username: "@caseyblake",
    image:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2",
    quote:
      "This has been a game-changer for our team. The efficiency and ease of use have been impressive, and it's made managing our work so much smoother.",
  },
  {
    name: "Jordan Kim",
    username: "@jordankim",
    image:
      "https://images.unsplash.com/photo-1499996860823-5214fcc65f8f?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2",
    quote:
      "I couldn't be happier with this tool. It’s user-friendly, effective, and has significantly boosted our team's productivity and collaboration.",
  },
  {
    name: "Morgan Taylor",
    username: "@morgantaylor",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2",
    quote:
      "An invaluable addition to our toolkit. It's reliable, easy to integrate, and has enhanced our overall workflow. Definitely worth considering! I couldn't be happier with this tool. It’s user-friendly, effective, and has significantly boosted our team's productivity and collaboration.",
  },
];

function XLogo() {
  return (
    <svg
      className="h-6 w-auto"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M14.095479,10.316482L22.286354,1h-1.940718l-7.115352,8.087682L7.551414,1H1l8.589488,12.231093L1,23h1.940717  l7.509372-8.542861L16.448587,23H23L14.095479,10.316482z M11.436522,13.338465l-0.871624-1.218704l-6.924311-9.68815h2.981339  l5.58978,7.82155l0.867949,1.218704l7.26506,10.166271h-2.981339L11.436522,13.338465z"
      />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-50 py-24 sm:py-32 pb-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-72 -z-20 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-pink-400 to-amber-300/40 opacity-75 blur-[8rem]"
      />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-60 -z-10 h-80 w-80 rounded-full bg-gradient-to-b from-pink-500 to-amber-400/40 opacity-75 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold leading-8 text-pink-500">
          Testimonials
        </h2>

        <p className="mx-auto mt-2 max-w-xl text-center text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Find out how our users are spreading the word!
        </p>

        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:max-w-none">
          <div className="-mt-8 gap-x-8 sm:columns-2 sm:text-[0] lg:columns-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.username}
                className="inline-block w-full pt-8"
              >
                <figure className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-inset ring-gray-900/5">
                  <figcaption className="flex justify-between">
                    <div className="flex items-center justify-start gap-x-3">
                      <div className="relative flex-none rounded-full">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 h-12 w-12 rounded-full ring-1 ring-inset ring-gray-900/10"
                        />

                        <img
                          alt=""
                          className="h-12 w-12 rounded-full object-cover"
                          src={testimonial.image}
                        />
                      </div>

                      <div>
                        <div className="text-base font-semibold text-gray-900">
                          {testimonial.name}
                        </div>

                        <div className="text-base font-normal text-gray-600">
                          {testimonial.username}
                        </div>
                      </div>
                    </div>

                    <div className="flex-none">
                      <XLogo />
                    </div>
                  </figcaption>

                  <blockquote className="mt-6 text-base text-gray-900">
                    <p>“{testimonial.quote}”</p>
                  </blockquote>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
