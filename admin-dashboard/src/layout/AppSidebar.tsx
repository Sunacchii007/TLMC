"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import Badge from "@/components/ui/badge/Badge";
import {
  BoxCubeIcon,
  HorizontaLDots,
  MailIcon,
  PageIcon,
  UserCircleIcon,
} from "../icons/index";
import { fetchUnreadContactMessageCount } from "@/lib/adminApi";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path: string;
  showUnreadCount?: boolean;
};

const navItems: NavItem[] = [
  {
    icon: <UserCircleIcon />,
    name: "Users",
    path: "/users",
  },
  {
    icon: <BoxCubeIcon />,
    name: "Programs",
    path: "/programs",
  },
  {
    icon: <PageIcon />,
    name: "Results",
    path: "/results",
  },
  {
    icon: <PageIcon />,
    name: "Registrations",
    path: "/registrations",
  },
  {
    icon: <MailIcon />,
    name: "Messages",
    path: "/messages",
    showUnreadCount: true,
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let mounted = true;

    const loadCount = async () => {
      try {
        const data = await fetchUnreadContactMessageCount();
        if (!mounted) return;
        setUnreadCount(Math.max(0, Number(data?.unread ?? 0)));
      } catch {
        // ignore
      }
    };

    const onChanged = () => void loadCount();
    window.addEventListener("contact-messages-changed", onChanged);

    void loadCount();
    const intervalId = window.setInterval(() => void loadCount(), 30000);

    return () => {
      mounted = false;
      window.removeEventListener("contact-messages-changed", onChanged);
      window.clearInterval(intervalId);
    };
  }, []);

  const isActive = (path: string) => path === pathname;

  const renderMenuItems = (items: NavItem[]) => (
    <ul className="flex flex-col gap-4">
      {items.map((nav) => (
        <li key={nav.name}>
          <Link
            href={nav.path}
            className={`menu-item group ${
              isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
            } ${
              !isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"
            }`}
          >
            <span
              className={`${
                isActive(nav.path)
                  ? "menu-item-icon-active"
                  : "menu-item-icon-inactive"
              }`}
            >
              {nav.icon}
            </span>
            {(isExpanded || isHovered || isMobileOpen) && (
              <span className="menu-item-text flex items-center gap-2">
                {nav.name}
                {nav.showUnreadCount && unreadCount > 0 ? (
                  <Badge size="sm" variant="solid" color="warning">
                    {unreadCount}
                  </Badge>
                ) : null}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex  ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image
                className="dark:hidden"
                src="/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <Image
                className="hidden dark:block"
                src="/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <Image
              src="/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(navItems)}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
