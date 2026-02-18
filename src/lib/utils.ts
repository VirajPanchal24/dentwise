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

//  ai generated
export const getNext5Days = () => {
  const dates = [];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  for (let i = 0; i < 5; i++) {
    const date = new Date(tomorrow);
    date.setDate(date.getDate() + i);
    dates.push(date.toISOString().split("T")[0]);
  }

  return dates;
};

export const getAvailableTimeSlots = () => {
  return [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
  ];
};

export const APPOINTMENT_TYPES = [
  { id: "checkup", name: "Regular Checkup", duration: "15 min", price: "₹100" },
  { id: "cleaning", name: "Teeth Cleaning", duration: "25 min", price: "₹150" },
  {
    id: "consultation",
    name: "Consultation",
    duration: "30 min",
    price: "₹200",
  },
  {
    id: "emergency",
    name: "Emergency Visit",
    duration: "30 min",
    price: "₹250",
  },
  { id: "X-rays", name: "X-Rays", duration: "30 min", price: "₹550" },
  {
    id: "Restorative",
    name: "Restorative Treatment",
    duration: "20 min",
    price: "₹300",
  },
  {
    id: "Oral Surgery",
    name: "Oral Surgery",
    duration: "60 min",
    price: "₹1500",
  },
  {
    id: "Periodontal",
    name: "Periodontal Treatment",
    duration: "40 min",
    price: "₹400",
  },
  {
    id: "Endodontic",
    name: "Endodontic Treatment",
    duration: "45 min",
    price: "₹350",
  },
];
