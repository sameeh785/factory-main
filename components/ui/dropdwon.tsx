"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  label: string;
  placeholder: string;
  options: DropdownOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function Dropdown({
  label,
  placeholder,
  options,
  value,
  onChange,
  className,
}: DropdownProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(value || "");
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option: DropdownOption) => {
    setSelectedValue(option.value);
    onChange?.(option.value);
    setIsOpen(false);
  };

  const selectedOption = options.find(
    (option) => option.value === selectedValue
  );

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
      <div
        className="py-[22px] px-[20px] bg-white rounded-[7px] cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex justify-between items-center h-[34px]">
          <div className="flex flex-col">
            <div className="text-[16px] font-semibold bg-gradient-to-b from-[#FE250C] to-[#F88F14] bg-clip-text text-transparent">
              {label}
            </div>
            <input
                className="outline-none text-[12px] font-semibold border-none text-secondary-40"
                placeholder={placeholder}
              />
          </div>
          <svg
            width="16"
            height="25"
            viewBox="0 0 16 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_20_869)">
              <path
                d="M2.82241 13.9434H13.9787C14.9818 13.9434 15.4834 15.1574 14.7755 15.8652L9.19742 21.4434C8.75679 21.884 8.04429 21.884 7.60835 21.4434L2.02554 15.8652C1.31773 15.1574 1.81929 13.9434 2.82241 13.9434Z"
                fill="black"
              />
            </g>
            <defs>
              <clipPath id="clip0_20_869">
                <rect
                  width="15"
                  height="24"
                  fill="white"
                  transform="translate(0.901367 0.443359)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-[7px] shadow-lg z-50 max-h-60 overflow-y-auto">
          {options.map((option) => (
            <div
              key={option.value}
              className="px-[20px] py-[12px] hover:bg-gray-50 cursor-pointer text-[14px] font-medium text-gray-700 border-b border-gray-100 last:border-b-0"
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
