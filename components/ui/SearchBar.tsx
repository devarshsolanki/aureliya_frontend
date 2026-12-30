import type { ComponentProps } from "react";
export function SearchBar(props: ComponentProps<"input">) {
  return (
    <input
      className="field sm:max-w-52"
      aria-label="Search"
      placeholder="Search products"
      {...props}
      type="search"
    />
  );
}
