export type UiIconName = "home" | "basket" | "account" | "espresso" | "pour-over" | "coffee-maker";

export function UiIcon({ name, className = "" }: { name: UiIconName; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg className={className} viewBox="0 0 64 64" aria-hidden="true" {...common}>
    {name === "home" && <><path d="m7 29 25-21 25 21"/><path d="M14 25v30h36V25M25 55V37h14v18"/></>}
    {name === "basket" && <><path d="M8 25h48l-5 30H13L8 25Z"/><path d="m21 25 11-17 11 17M23 34v12m9-12v12m9-12v12"/></>}
    {name === "account" && <><circle cx="32" cy="20" r="12"/><path d="M9 57c1-13 9-20 23-20s22 7 23 20"/></>}
    {name === "espresso" && <><path d="M12 24h36v19a13 13 0 0 1-13 13H25a13 13 0 0 1-13-13V24Z"/><path d="M48 29h5a8 8 0 0 1 0 16h-6M8 59h42M19 17h22M23 10h14"/></>}
    {name === "pour-over" && <><path d="M13 11h38L44 36H20L13 11Z"/><path d="M20 36h24l7 16H13l7-16ZM32 8v17M8 58h48"/></>}
    {name === "coffee-maker" && <><path d="M17 8h30v10H17zM20 18v12L11 46v10h42V46l-9-16V18"/><path d="M20 30h24M21 46h22M27 8V4h10v4"/></>}
  </svg>;
}
