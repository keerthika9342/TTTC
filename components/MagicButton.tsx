"use client";

import React from "react";

type Props = {
  title: string;
  icon?: React.ReactNode;
  position?: "left" | "right";
  handleClick?: () => void;
  otherClasses?: string;
};

const MagicButton = ({
  title,
  icon,
  position = "right",
  handleClick,
  otherClasses = "",
}: Props) => {
  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2
      h-12 w-full md:w-60 md:mt-10
      rounded-lg px-6 text-sm font-medium
      border border-yellow-500
      text-yellow-400
      transition-all duration-300
      hover:bg-yellow-500 hover:text-black
      ${otherClasses}`}
    >
      {position === "left" && icon}
      {title}
      {position === "right" && icon}
    </button>
  );
};

export default React.memo(MagicButton);