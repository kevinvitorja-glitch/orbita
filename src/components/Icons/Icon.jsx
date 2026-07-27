import {
  Home,
  Wallet,
  User,
  BookOpen,
  Settings,
  Calendar,
  Heart,
  Star,
  Search,
  Plus,
  Trash,
  Pencil,
  Brain,
  Target
} from "lucide-react";

const icons = {
  home: Home,
  wallet: Wallet,
  user: User,
  book: BookOpen,
  brain: Brain,
  target: Target,
  settings: Settings,

  calendar: Calendar,
  heart: Heart,
  star: Star,
  search: Search,
  plus: Plus,
  trash: Trash,
  edit: Pencil,
};

const sizes = {
  small: 16,
  medium: 24,
  large: 32,
};

function Icon({ name, size = "medium" }) {
  const IconComponent = icons[name];

  if (!IconComponent) {
    return null;
  }

  return (
    <IconComponent 
      size={sizes[size]}
    />
  );
}

export default Icon;