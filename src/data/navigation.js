import {
  Bell,
  BriefcaseBusiness,
  FolderKanban,
  LayoutDashboard,
  MessageCircle,
  Settings,
  Store,
  UserRound,
  Wallet,
  Workflow,
  Users,
} from "lucide-react";

export const navigationGroups = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        available: true,
      },
    ],
  },
  {
    title: "WORKSPACE",
    items: [
      {
        name: "Marketplace",
        href: "/marketplace",
        icon: Store,
        available: true,
      },
      {
        name: "Projects",
        href: "/projects",
        icon: FolderKanban,
        available: true,
      },
      {
        name: "Milestones",
        href: "/milestones",
        icon: Workflow,
        available: true,
      },
      {
        name: "Services",
        href: "/services",
        icon: BriefcaseBusiness,
        available: true,
      },
    ],
  },
  {
    title: "COMMUNITY",
    items: [
      {
        name: "Social Feed",
        href: "/community",
        icon: Users,
        available: true,
      },
      {
        name: "Find Friends",
        href: "/community/find-friends",
        icon: Users,
        available: true,
      },
      {
        name: "Messages",
        href: "/messages",
        icon: MessageCircle,
        available: true,
      },
      {
        name: "Notifications",
        href: "/notifications",
        icon: Bell,
        available: true,
      },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      {
        name: "My Profile",
        href: "/profile",
        icon: UserRound,
        available: true,
      },
      {
        name: "Portfolio",
        href: "/portfolio",
        icon: BriefcaseBusiness,
        available: true,
      },
      {
        name: "Earnings",
        href: "/earnings",
        icon: Wallet,
        available: true,
      },
    ],
  },
];

export const searchableNavigation = [
  ...navigationGroups.flatMap((group) => group.items),
  { name: "Settings", href: "/settings", icon: Settings, available: true },
  { name: "Admin Dashboard", href: "/admin", icon: LayoutDashboard, available: false, adminOnly: true },
  { name: "Clients", href: "/clients", icon: Users, available: false },
];
