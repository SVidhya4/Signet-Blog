"use client"

import {Link} from "react-router-dom"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const categories = [
  {
    title: "Technology",
    href: "/category/technology",
    description: "Trends, tools, software, and ideas shaping the digital world.",
  },
  {
    title: "Programming",
    href: "/category/programming",
    description: "Practical guides, development concepts, and lessons from building software.",
  },
  {
    title: "AI & Machine Learning",
    href: "/category/ai-machine-learning",
    description: "Artificial intelligence, machine learning, and the technologies behind them.",
  },
  {
    title: "Web Development",
    href: "/category/web-development",
    description: "Frontend, backend, APIs, frameworks, and modern web applications.",
  },
  {
    title: "Career",
    href: "/category/career",
    description: "Careers in technology, interviews, learning strategies, and professional growth.",
  },
  {
    title: "Projects",
    href: "/category/projects",
    description: "Build logs, project breakdowns, experiments, and lessons learned.",
  },
]

export default function NavMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-base font-medium`} render={<Link to="/home">Home</Link>} />
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger className={`${navigationMenuTriggerStyle()} text-base font-medium`}>Categories</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
              {categories.map((category) => (
                <ListItem
                  key={category.title}
                  title={category.title}
                  href={category.href}
                />
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className={`${navigationMenuTriggerStyle()} text-base font-medium`} render={<Link to="/about">About</Link>} />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  to,
  ...props
}) {
  return (
    <li {...props}>
      <NavigationMenuLink render={
        <Link to={to}>
        <div className="flex flex-col gap-1 text-sm">
          <div className="leading-none font-medium">{title}</div>
        </div>
        </Link>
      } />
    </li>
  )
}
