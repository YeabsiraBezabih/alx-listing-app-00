// Card Component Props Interface
export interface CardProps {
  title: string;
  description?: string;
  image?: string;
  price?: string;
  location?: string;
  rating?: number;
  className?: string;
  children?: React.ReactNode;
}

// Button Component Props Interface
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

// Property Listing Interface
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  rating: number;
  image: string;
  amenities: string[];
  host: {
    name: string;
    avatar: string;
  };
  availability: {
    checkIn: string;
    checkOut: string;
  };
}
