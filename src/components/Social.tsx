import { socials } from "@/lib/content";

const paths: Record<(typeof socials)[number]["name"], string> = {
  X: "M14.7 10.3 22.4 2h-1.8l-6.7 7.2L8.6 2H2l8.1 11.2L2 22h1.8l7.1-7.6L15.4 22H22l-7.3-11.7Zm-2.5 2.7-.8-1.1L4.5 3.3h2.8l5.2 7 .8 1.1 6.8 9.3h-2.8l-5.1-7Z",
  Instagram:
    "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 1.8H8A3.2 3.2 0 0 0 4.8 8v8A3.2 3.2 0 0 0 8 19.2h8A3.2 3.2 0 0 0 19.2 16V8A3.2 3.2 0 0 0 16 4.8ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8ZM17.35 6.4a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9Z",
  Facebook: "M14.2 8.4V6.9c0-.5.3-.6.6-.6h1.5V4h-2.1C11.6 4 11 5.5 11 6.9v1.5H9v2.4h2V20h2.6v-9.2h2l.3-2.4h-2.7Z",
  LinkedIn:
    "M5.7 9.2H2.9V21h2.8V9.2ZM4.3 3A1.7 1.7 0 1 0 4.3 6.4 1.7 1.7 0 0 0 4.3 3ZM21 21h-2.8v-6.1c0-1.7-.7-2.2-1.6-2.2s-1.8.8-1.8 2.3V21H12v-11.8h2.7v1.6c.5-.9 1.6-1.8 3.3-1.8 2.3 0 4 1.5 4 4.6V21Z",
  YouTube:
    "M22 12.2s0-3.2-.4-4.6a3 3 0 0 0-2.1-2.1C17.9 5 12 5 12 5s-5.9 0-7.5.5a3 3 0 0 0-2.1 2.1C2 9 2 12.2 2 12.2s0 3.2.4 4.6a3 3 0 0 0 2.1 2.1C6.1 19.4 12 19.4 12 19.4s5.9 0 7.5-.5a3 3 0 0 0 2.1-2.1c.4-1.4.4-4.6.4-4.6ZM10 15.2V9.2l5.2 3-5.2 3Z",
};

export function Social({ label = "Social" }: { label?: string }) {
  return (
    <nav className="social" aria-label={label}>
      {socials.map((item) => (
        <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d={paths[item.name]} />
          </svg>
        </a>
      ))}
    </nav>
  );
}
