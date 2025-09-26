import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import CheckIcon from "../assets/icons/check.svg?react";
import { Icon } from "./icon";

export const inputCheckboxWrapperVariants = cva(
  "group relative inline-flex items-center justify-center"
);

export const inputCheckboxVariants = cva(
  "peer flex cursor-pointer appearance-none items-center justify-center overflow-hidden border-2 border-green-base border-solid transition checked:border-green-base checked:bg-green-base hover:border-green-dark hover:bg-green-dark/20 group-hover:checked:border-green-dark group-hover:checked:bg-green-dark",
  {
    variants: {
      size: {
        md: "h-5 w-5 rounded-sm",
      },
      disabled: {
        true: "pointer-events-none",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  }
);

export const inputCheckboxIconVariants = cva(
  "-translate-y-1/2 absolute top-1/2 left-1 hidden fill-white peer-checked:block",
  {
    variants: {
      size: {
        md: "h-3 w-3",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

interface InputCheckboxProps
  extends VariantProps<typeof inputCheckboxVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {}

export function InputCheckbox({
  size,
  disabled,
  className,
  ...props
}: InputCheckboxProps) {
  return (
    <label className={inputCheckboxWrapperVariants({ className })}>
      <input
        className={inputCheckboxVariants({ size, disabled })}
        type="checkbox"
        {...props}
      />
      <Icon className={inputCheckboxIconVariants({ size })} svg={CheckIcon} />
    </label>
  );
}
