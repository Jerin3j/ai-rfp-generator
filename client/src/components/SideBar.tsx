import { NavLink } from "react-router-dom";

export type PageKey = "create" | "vendors" | "send" | "responses" | "compare";

export function Sidebar() {
  const items: { key: PageKey; label: string; path: string }[] = [
    { key: "create", label: "Dashboard (Create RFP)", path: "/" },
    { key: "vendors", label: "Vendors", path: "/vendors" },
    { key: "send", label: "Send RFP", path: "/send" },
    { key: "responses", label: "Responses", path: "/responses" },
    { key: "compare", label: "Compare Proposals", path: "/compare" },
  ];

  return (
    <div className="w-64 min-w-[220px] border-r h-full bg-white">

      <nav className="p-4">
        {items.map((it) => (
          <NavLink
            key={it.key}
            to={it.path}
            className={({ isActive }) =>
              `w-full text-left px-4 py-2 mb-2 rounded-md flex justify-between ${
                isActive ? "bg-[#2E1F1B] text-white" : "text-[#2E1F1B]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {it.label}
                {isActive && <span>●</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
