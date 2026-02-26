interface Dog {
  id: number;
  name: string;
  breed: string;
  age: number;
  allergies: string[];
}

interface User {
  id: number;
  userName: string;
  password: string;
  email: string;
  description: string;
  dogs: Dog[];
  created: string;
  updated: string;
}

interface PetSitter {
  id: number;
  name: string;
  location: string;
  pricePerDay: number;
  rating: number;
  reviewCount: number;
  maxDogs: number;
  acceptsPuppies: boolean;
  acceptsLargeDogs: boolean;
  yearsOfExperience: number;
  experienceDescription: string;
  available: boolean;
  created: string;
  updated: string;
}

interface Booking {
  id: number;
  userId: number;
  userDogId: number;
  petSitterId: number;
  fromDate: string;
  toDate: string;
  status: string;
  message: string;
  created: string;
  updated: string;
}

const BASE_URL = "http://localhost:3000/api";

//Helpers

async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${path}`);
  if (!res.ok) {
    throw new Error(`GET ${path} failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

function parseYearMonthDateAsLocalDate(dateStr: string): Date {
  const parts = dateStr.split("-");
  if (parts.length !== 3) {
    throw new Error(`Invalid date format (expected YYYY-MM-DD): "${dateStr}"`);
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  if (
    !Number.isFinite(year) ||
    !Number.isFinite(month) ||
    !Number.isFinite(day)
  ) {
    throw new Error(`Invalid numeric date parts in: "${dateStr}"`);
  }

  return new Date(year, month - 1, day);
}

function formatLocalYearMonthDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

async function main(): Promise<void> {
  const users = await apiGet<User[]>("users");
  const petSitters = await apiGet<PetSitter[]>("petSitters");
  const bookings = await apiGet<Booking[]>("bookings");

  console.log("Users: ", users.length);
  console.log("PetSitters: ", petSitters.length);
  console.log("Bookings: ", bookings.length);

  if (bookings.length === 0) return;

  const b = bookings[0];

  const from = parseYearMonthDateAsLocalDate(b.fromDate);
  const to = parseYearMonthDateAsLocalDate(b.toDate);

  console.log("\n--- Booking example ---");
  console.log("Booking id: ", b.id);
  console.log("Status (raw): ", b.status);

  console.log("fromDate (raw string):", b.fromDate);
  console.log(
    "fromDate (as Date -> local YYYY-MM-DD):",
    formatLocalYearMonthDate(from),
  );
  console.log("from.getDate() (day of month):", from.getDate());
  console.log("from.getTime() (ms since epoch):", from.getTime());

  console.log("toDate (raw string):", b.toDate);
  console.log(
    "toDate (as Date -> local YYYY-MM-DD):",
    formatLocalYearMonthDate(to),
  );
  console.log("to.getDate() (day of month):", to.getDate());
  console.log("to.getTime() (ms since epoch):", to.getTime());

  const created = new Date(b.created);
  const updated = new Date(b.updated);

  console.log("\ncreated (raw string):", b.created);
  console.log("created.getTime():", created.getTime());

  console.log("updated (raw string):", b.updated);
  console.log("updated.getTime():", updated.getTime());

  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const days = Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);
  console.log("\nLength of stay (days):", days);
}

main().catch((err) => {
  console.error("Fatal error: ", err);
});
