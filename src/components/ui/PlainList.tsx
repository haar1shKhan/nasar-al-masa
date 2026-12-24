import Link from "next/link";
import Eyebrow from "./Eyebrow";

/** Eyebrow left, two-column hairline list right. Items may link to a page. */
export default function PlainList({
  heading,
  items,
  className = "",
}: {
  heading: string;
  items: (string | { label: string; href: string })[];
  className?: string;
}) {
  return (
    <div className={`grid-12 gap-y-8 ${className}`}>
      <Eyebrow as="h2" className="col-span-12 md:col-span-3">
        {heading}
      </Eyebrow>
      <ul className="col-span-12 grid grid-cols-1 gap-x-8 sm:grid-cols-2 md:col-span-8 md:col-start-5">
        {items.map((item) =>
          typeof item === "string" ? (
            <li key={item} className="border-t hairline py-4 text-[1.0625rem]">
              {item}
            </li>
          ) : (
            <li key={item.href} className="border-t hairline text-[1.0625rem]">
              <Link href={item.href} className="block py-4 transition-opacity duration-300 hover:opacity-60">
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
