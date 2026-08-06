import { Bell, Home, Map, User, Route } from "lucide-react";

export const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Trips", href: "/trips", icon: Route },
  { label: "Map", href: "/map", icon: Map },
  { label: "Alerts", href: "/alerts", icon: Bell },
  { label: "Profile", href: "/profile", icon: User },
];
