import React from "react";

const Title = ({
  eyebrow,
  children,
  className = "",
  as: Heading = "h2",
  align = "left",
}) => (
  <div
    className={`flex flex-col ${align === "center" ? "items-center text-center" : "items-start"} ${className}`}
  >
    {eyebrow && (
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e76e9d] sm:text-[11px]">
        {eyebrow}
      </p>
    )}
    <Heading className="prata-regular text-2xl leading-tight tracking-[-0.035em] text-[#087a75] sm:text-4xl">
      {children}
    </Heading>
  </div>
);

export default Title;
