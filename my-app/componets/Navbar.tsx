import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/">Home</Link>
      <Link href="/cars">List Cars</Link>
      <Link href="/cars/create">Add Car</Link>
    </nav>
  );
}