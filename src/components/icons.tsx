import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 17a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2z" />
      <path d="M12 15V5" />
      <path d="m8 9 4-4 4 4" />
      <path d="M3 3v2" />
      <path d="M21 3v2" />
      <path d="M7 3v2" />
      <path d="M17 3v2" />
    </svg>
  ),
};
