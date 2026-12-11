import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold">About Us</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-blue-100">
            SkillKwiz provides skill assessment solutions for recruitment and
            workforce development.
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            <a href="mailto:info@skillkwiz.com" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Contact</a>
            <a href="mailto:info@skillkwiz.com?subject=Sales%20enquiry" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Sales</a>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Quick Links</h2>
          <ul className="mt-3 space-y-2 text-sm text-blue-100">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Contact Info</h2>
          <address className="mt-3 space-y-2 text-sm not-italic leading-6 text-blue-100">
            <p>5th Block, Jayanagar, Bangalore 560041</p>
            <p>Email: <a href="mailto:info@skillkwiz.com" className="underline-offset-4 hover:text-white hover:underline">info@skillkwiz.com</a></p>
            <p>Phone: <a href="tel:+919740377330" className="underline-offset-4 hover:text-white hover:underline">+91-9740377330</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-blue-700">
        <p className="mx-auto max-w-7xl px-5 py-4 text-center text-sm text-blue-100 sm:px-8">
          Copyright © 2025 SkillKwiz
        </p>
      </div>
    </footer>
  );
}
