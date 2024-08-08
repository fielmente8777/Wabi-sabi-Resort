import React from "react";

function Sectionheading({
  title,
  subtitle,
  para,
}: {
  title?: string;
  subtitle?: string;
  para?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      {title && (
        <h2 className="lg:text-3xl text-2xl text-center text-primary font-semibold">
          {title}
        </h2>
      )}

      {subtitle && <p className="text-center text-md mt-6">{subtitle}</p>}
      {para && <p className="text-center text-md">{para}</p>}
    </div>
  );
}

export default Sectionheading;
