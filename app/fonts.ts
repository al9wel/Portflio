import { BBH_Sans_Bartle, Michroma, Oswald } from "next/font/google";

export const michroma = Michroma({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const bbhSans = BBH_Sans_Bartle({
  weight: ["400"],
  display: "swap",
});
