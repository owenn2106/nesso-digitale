import Image from "next/image";

interface BrandLogoProps {
  logo: string;
  name: string;
}

export function BrandLogo({ logo, name }: BrandLogoProps) {
  return (
    <Image
      src={logo}
      alt={name}
      width={80}
      height={24}
      className={`h-8 w-auto object-contain`}
    />
  );
}
