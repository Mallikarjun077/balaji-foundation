import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/image_1762696322960.png";

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDrop = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const nav = [
    { href: "/", label: "Home" },
    {
      key: "about",
      label: "About Us",
      subLinks: [
        { href: "/about-us", label: "About Us" },
        { href: "/impact", label: "Impact" },
      ],
    },
    {
      key: "work",
      label: "We Work In",
      subLinks: [
        { href: "/sectors/education", label: "Education" },
        { href: "/sectors/health", label: "Health" },
        { href: "/sectors/women-empowerment", label: "Women Empowerment" },
        { href: "/sectors/community-development", label: "Community Development" },
      ],
    },
    {
      key: "gallery",
      href: "/gallery",
      label: "Gallery",
    },
    {
      key: "campaign",
      label: "Campaign",
      subLinks: [
        { href: "/campaigns/medical-camp", label: "Medical Camp" },
        { href: "/campaigns/road-safety-camp", label: "Road Safety Camp" },
      ],
    },
    {
      key: "contact",
      label: "Contact",
      subLinks: [
        { href: "/contact", label: "Contact Us" },
        { href: "/feedback", label: "Feedback" },
      ],
    },
  ];

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img src={logoImage} className="h-14 w-14" />
              <h1 className="font-bold text-lg">Shree Balaji Foundation</h1>
            </div>
          </Link>

          {/* MOBILE BUTTON */}
          <button
            className="lg:hidden"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setOpenDropdown(null);
            }}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-6">
            {nav.map((i) => (
              <div key={i.label} className="relative group">

                {!i.subLinks && (
                  <Link href={i.href}>
                    <div className="cursor-pointer hover:text-orange-500">
                      {i.label}
                    </div>
                  </Link>
                )}

                {i.subLinks && (
                  <>
                    <button className="flex items-center gap-1 hover:text-orange-500">
                      {i.label}
                      <ChevronDown size={16} />
                    </button>
                    <div className="absolute hidden group-hover:block bg-white border shadow-md mt-2 min-w-[200px] py-2">
                      {i.subLinks.map((s) => (
                        <Link href={s.href} key={s.href}>
                          <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">{s.label}</div>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            <Link href="/donate">
              <button className="bg-orange-500 text-white px-4 py-2 rounded">
                Donate Now
              </button>
            </Link>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        {mobileOpen && (
          <div className="lg:hidden border-t py-4">
            {nav.map((i) => (
              <div key={i.label}>
                {!i.subLinks && (
                  <Link href={i.href}>
                    <div className="px-3 py-2">{i.label}</div>
                  </Link>
                )}

                {i.subLinks && (
                  <>
                    <button
                      className="flex justify-between w-full px-3 py-3"
                      onClick={() => toggleDrop(i.key)}
                    >
                      {i.label}
                      <ChevronDown
                        className={openDropdown === i.key ? "rotate-180" : ""}
                      />
                    </button>

                    {openDropdown === i.key && (
                      <div className="pl-6">
                        {i.subLinks.map((s) => (
                          <Link href={s.href}>
                            <div className="px-3 py-2">{s.label}</div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            <Link href="/donate">
              <button className="w-full bg-orange-500 text-white py-2 rounded mt-2">
                Donate Now
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
