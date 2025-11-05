export interface Property {
  id: string;
  title: string;
  description: string;
  image: string;   // e.g. "/assets/house1.jpg"
  price: number;
}

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export interface CardProps {
  property: Property;
}
