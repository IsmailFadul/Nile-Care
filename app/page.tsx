import Header from "@/components/Header";
import Image from "next/image";
import CalendarPage from "./calendar/page";
import Calendar from "@/components/Calendar";

export default function Home() {
  return (
    <>
    <Header />
    <Calendar />
    </>
  );
}
