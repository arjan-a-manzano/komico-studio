import React from "react";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface PricingItemProps {
  children?: React.ReactNode;
  text?: React.ReactNode;
  className?: string;
  italic?: boolean;
}

function PricingItem({
  children,
  text,
  className,
  italic = false,
}: PricingItemProps) {
  return (
    <>
      <CheckCircleIcon
        weight="fill"
        size={24}
        className="fill-komico-pink komico-drop-shadow-komico-black komico-svg-stroke-color-komico-black overflow-visible stroke-48"
      />
      <p
        className={cn(
          "text-komico-black mt-0 mb-0 w-full pl-4 leading-tight",
          italic && "italic",
          className,
        )}
      >
        {children ?? text}
      </p>
    </>
  );
}

export { PricingItem, PricingItem as PricingFeature };
export default PricingItem;
