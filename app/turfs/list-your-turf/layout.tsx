import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apna Turf List Karo — Turf Owners Ke Liye",
  description:
    "Indore mein turf chalate ho? Apna turf list karo aur Malhar Sports ke turf booking system se customers paao — approval ke baad live ho jayega.",
  alternates: { canonical: "/turfs/list-your-turf" },
};

export default function ListYourTurfLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
