export interface CompanyLogoProps {
  name?: string;
  imageUrl?: string;
}

export interface HeaderProps {
  title?: string;
  logoUrl?: string;
  logoAlt?: string;
  companyName?: string;
  companyLogoUrl?: string;
  className?: string;
  onSearch?: (query: string) => void;
}
