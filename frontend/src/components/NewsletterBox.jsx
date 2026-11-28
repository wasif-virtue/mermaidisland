import React from "react";

const NewsLetterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <section className="relative isolate -mx-4 overflow-hidden bg-[#075f5c] px-4 py-12 text-white sm:mx-[-5vw] sm:px-[7vw] sm:py-14 md:mx-[-7vw] lg:mx-[-9vw] lg:px-[9vw]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border border-white/10 sm:right-[8%] sm:-top-52 sm:h-104 sm:w-104"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-20 -z-10 h-64 w-64 rounded-full bg-[#22c3bb]/10 blur-3xl"
      />

      <div className="mx-auto flex max-w-360 flex-col items-center justify-between gap-7 sm:gap-8 lg:flex-row lg:gap-12">
        <div className="max-w-xl text-center lg:text-left">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff9fc1]">
            A note from Mermaid Island
          </p>
          <h2 className="font-serif text-2xl leading-tight tracking-tight text-white sm:text-3xl">
            Be the first to know
          </h2>
          <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm sm:leading-6">
            Subscribe for 20% off and get the latest arrivals and little treats
            delivered to your inbox.
          </p>
        </div>

        <form
          onSubmit={onSubmitHandler}
          className="flex w-full max-w-xl items-center rounded-full border border-white/35 bg-white/10 p-1.5 backdrop-blur-sm"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Enter your email address"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/65 sm:px-5"
            required
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#f6c96d] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.14em] text-[#075f5c] transition hover:bg-[#ffda8b] sm:px-7 sm:text-[10px]"
          >
            Subscribe{" "}
            <span className="ml-1" aria-hidden="true">
              →
            </span>
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsLetterBox;
