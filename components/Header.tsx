import Link from "next/link";
import Center from "./Center";

export default function Header() {
  return (
    <header className="bg-blue-600 ">
      <Center>
        <div className="flex justify-between p-2">
          <Link href={"/"}>Neil Care</Link>
          <nav className="flex gap-5">
            <Link href={"/patients"}>Patients</Link>
            <Link href={"/calendar"}>Calendar</Link>
            
          </nav>
        </div>
      </Center>
    </header>
  );
}
