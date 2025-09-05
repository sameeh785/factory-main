"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn("border-b", className)}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {/* Arrow icon */}
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.52156 4.06874L1.75165 6.83865C1.65744 6.93286 1.54589 6.97846 1.417 6.97545C1.28812 6.97243 1.17669 6.92369 1.08273 6.82922C0.988766 6.73476 0.941658 6.62321 0.941407 6.49458C0.941156 6.36594 0.988263 6.25452 1.08273 6.1603L3.98453 3.26792C4.0599 3.19255 4.1447 3.13602 4.23891 3.09833C4.33313 3.06065 4.42734 3.04181 4.52156 3.04181C4.61577 3.04181 4.70998 3.06065 4.8042 3.09833C4.89841 3.13602 4.98321 3.19255 5.05858 3.26792L7.96038 6.16972C8.0546 6.26394 8.1002 6.37386 8.09718 6.49947C8.09417 6.62509 8.04543 6.73501 7.95096 6.82922C7.85649 6.92344 7.74494 6.97055 7.61631 6.97055C7.48768 6.97055 7.37625 6.92344 7.28204 6.82922L4.52156 4.06874Z"
          fill="white"
        />
      </svg>

      {children}
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
