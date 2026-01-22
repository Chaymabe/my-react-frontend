// src/Components/Navbar/Navbar.types.ts
import { To } from 'react-router-dom';

export interface NavLinkItem {
  to: To;
  label: string;
  end?: boolean;
}
