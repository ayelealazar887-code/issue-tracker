'use client'
import Link from "next/link";
import { IoBugSharp } from "react-icons/io5";
import { usePathname } from "next/navigation";

function NavBar() {
  const currentPath = usePathname();
  const links = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Issues", href: "/issues" },
  ];

  return (
    <nav className="flex justify-between px-10 items-center h-14 border-b mb-5">
      <IoBugSharp className="text-2xl" />
      <ul className="flex gap-6">
        {links.map((link) => (
          <li>
            <Link
              key={link.label}
              href={link.href}
              className={`${link.href === currentPath ? "text-zinc-900" : "text-zinc-500"} hover:text-black font-semibold`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
