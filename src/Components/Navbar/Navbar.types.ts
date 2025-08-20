import { To } from 'react-router-dom';

export interface NavLinkItem {
  to: To;
  label: string;
  end?: boolean;
}