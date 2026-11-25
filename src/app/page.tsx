"use client";

import HomeFooter from "@/components/Home/home-footer";
import HomeHeader from "../components/Home/home-header";
import HomePage from "../components/Home/home-page";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <div className="">
      <HomeHeader />
      <HomePage />
      <HomeFooter />
    </div>
  );
}
