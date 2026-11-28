import React from "react";
import { assets } from "../assets/assets";

const policies = [
  {
    icon: assets.exchange_icon,
    title: "Easy exchange",
    description: "A simple, hassle-free way to find the right fit.",
    accent: "bg-[#eaf8f5]",
  },
  {
    icon: assets.quality_icon,
    title: "7-day returns",
    description: "Shop with confidence with our 7-day return policy.",
    accent: "bg-[#fff3e2]",
  },
  {
    icon: assets.support_img,
    title: "Here to help",
    description: "Our support team is ready whenever you need us.",
    accent: "bg-[#fff0f5]",
  },
];

const OurPolicy = () => (
  <section
    aria-label="Shopping benefits"
    className="border-y border-[#eee8e0] py-12 sm:py-16"
  >
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-8">
      {policies.map((policy) => (
        <article
          key={policy.title}
          className="flex flex-col items-center rounded-2xl px-5 py-6 text-center sm:px-4 sm:py-7"
        >
          <div
            className={`mb-4 grid h-14 w-14 place-items-center rounded-full ${policy.accent}`}
          >
            <img src={policy.icon} className="h-7 w-7 object-contain" alt="" />
          </div>
          <h2 className="text-sm font-semibold text-[#075f5c] sm:text-base">
            {policy.title}
          </h2>
          <p className="mt-2 max-w-xs text-xs leading-5 text-[#58716e] sm:text-sm sm:leading-6">
            {policy.description}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default OurPolicy;
