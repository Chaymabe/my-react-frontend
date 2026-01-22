// src/Components/Navbar/NavbarLinks.ts
import { NavLinkItem } from './Navbar.types';

export const NAV_LINKS: NavLinkItem[] = [
  { to: "/", label: "home", end: true },
  { to: "/products", label: "products" },
  { to: "/about", label: "about" },
  { to: "/admin/products", label: "admin" },
];
