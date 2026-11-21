import React from 'react'

const Title = ({ Text1, Text2, className = '', variant = 'default' }) => (
  variant === 'editorial' ? (
    <div className={`flex flex-col items-start ${className}`}>
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e76e9d]">
        {Text1}
      </p>
      <h2 className="font-semibold text-2xl leading-tight tracking-[-0.035em] text-[#087a75] sm:text-4xl">
        {Text2}
      </h2>
    </div>
  ) : (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <p className="font-semibold text-[#087a75]">
        {Text1} <span className="font-bold text-[#e76e9d]">{Text2}</span>
      </p>
      <span className="h-px w-8 bg-[#24bfb8] sm:w-12 sm:h-0.5" />
    </div>
  )
)

export default Title
