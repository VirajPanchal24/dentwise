import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateAvatar(name: string, gender: "MALE" | "FEMALE") {
  const username = name.replace(/\s+/g, "+");
  const bgColor = gender === "FEMALE" ? "ec4899" : "3b82f6";
  return `https://ui-avatars.com/api/?name=${username}&background=${bgColor}&color=fff&size=128`;
}

// phone formatting function for Indian numbers 🇮🇳
export const formatIndianPhoneNumber = (value: string) => {
  if (!value) return value;

  // remove non-digits
  const phoneNumber = value.replace(/[^\d]/g, "");

  // agar user +91 bhi type kare to last 10 digits lo
  const last10 = phoneNumber.slice(-10);
  const length = last10.length;

  if (length < 6) return last10;
  if (length < 11) {
    return `${last10.slice(0, 5)} ${last10.slice(5)}`;
  }

  return `+91 ${last10.slice(0, 5)} ${last10.slice(5, 10)}`;
};
