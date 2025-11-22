import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/image_1762879919500.png";

export function ModernNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDrop = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const goTop = () => window.scrollTo(0, 0);

  const navLinks = [
    { href: "/", label: "Home" },
    {
      label: "About Us",
      key: "about",
      subLinks: [
        { href: "/about-us", label: "Our Story" },
        { href: "/impact", label: "Our Impact" },
      ],
    },
    {
      label: "We Work In",
      key: "work",
      subLinks: [
        { href: "/sectors/education", label: "Education" },
        { href: "/sectors/health", label: "Health" },
        { href: "/sectors/women-empowerment", label: "Women Empowerment" },
        { href: "/sectors/community-development", label: "Community Development" },
        { href: "/sectors/skill-development", label: "Skill Development" },
        { href: "/sectors/environment-conservation", label: "Environmental Conservation" },
        { href: "/sectors/social-welfare", label: "Social Welfare" },
        { href: "/sectors/art-and-culture", label: "Art and Culture" },
      ],
    },
    { href: "/gallery", label: "Gallery" },
    {
      label: "Campaign",
      key: "campaign",
      subLinks: [
        { href: "/campaigns/medical-camp", label: "Medical Camp" },
        { href: "/campaigns/road-safety-camp", label: "Road Safety Camp" },
        { href: "/campaigns/blood-donation-camp", label: "Blood Donation Camp" },
        { href: "/campaigns/cancer-initiative-camp", label: "Cancer Initiative Camp" },
      ],
    },
    {
      label: "Contact",
      key: "contact",
      subLinks: [
        { href: "/contact", label: "Contact Us" },
        { href: "/feedback", label: "Share Feedback" },
      ],
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow z-50">
      <div className="max-w-8xl mx-auto px-4">

        {/* HEADER */}
        <div className="h-20 flex justify-between items-center">
          <Link href="/">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={goTop}
            >
              <img src={logoImage} className="w-14 h-14" />
              <div>
                <h1 className="font-bold text-lg">Shree Balaji Foundation</h1>
                <p className="text-xs text-gray-500">
                  सर्वे भवन्तु सुखिनः। सर्वे संतु निरामया ।
                </p>
              </div>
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
          <div className="hidden lg:flex gap-8 m-2 items-center">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">

                {!link.subLinks && (
                  <Link href={link.href}>
                    <div
                      className="hover:text-orange-600 cursor-pointer"
                      onClick={goTop}
                    >
                      {link.label}
                    </div>
                  </Link>
                )}

                {link.subLinks && (
                  <>
                    <button className="flex items-center gap-1 hover:text-orange-600">
                      {link.label}
                      <ChevronDown size={16} />
                    </button>

                    <div className="absolute hidden group-hover:block bg-white border shadow-md py-2 mt-2 min-w-[200px]">
                      {link.subLinks.map((s) => (
                        <Link href={s.href} key={s.href}>
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={goTop}
                          >
                            {s.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            <Link href="/donate">
              <button
                className="bg-orange-500 px-4 py-2 text-white rounded"
                onClick={goTop}
              >
                Donate Now
              </button>
            </Link>
          </div>

        </div>

        {/* MOBILE NAV */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t">
            {navLinks.map((link) => (
              <div key={link.label}>
                {!link.subLinks && (
                  <Link href={link.href}>
                    <div
                      className="px-3 py-2"
                      onClick={() => {
                        setMobileOpen(false);
                        goTop();
                      }}
                    >
                      {link.label}
                    </div>
                  </Link>
                )}

                {link.subLinks && (
                  <>
                    <button
                      onClick={() => toggleDrop(link.key)}
                      className="flex justify-between w-full px-3 py-3"
                    >
                      {link.label}
                      <ChevronDown className={openDropdown === link.key ? "rotate-180" : ""} />
                    </button>

                    {openDropdown === link.key && (
                      <div className="pl-6">
                        {link.subLinks.map((s) => (
                          <Link href={s.href} key={s.href}>
                            <div
                              className="px-3 py-2"
                              onClick={() => {
                                setMobileOpen(false);
                                goTop();
                              }}
                            >
                              {s.label}
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            <Link href="/donate">
              <button
                className="mt-3 w-full bg-orange-500 text-white py-2 rounded"
                onClick={() => {
                  setMobileOpen(false);
                  goTop();
                }}
              >
                Donate Now
              </button>
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
}
