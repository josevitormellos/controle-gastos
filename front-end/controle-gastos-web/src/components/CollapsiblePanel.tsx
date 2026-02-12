import { useState } from "react";
import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export default function CollapsiblePanel({
  title,
  children,
  defaultOpen = true,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        marginBottom: "1rem",
        overflow: "hidden",
      }}
    >
      
      <div
        onClick={() => setOpen(!open)}
        style={{
          padding: "0.75rem 1rem",
          background: "#f3f4f6",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 600,
        }}
      >
        <span>{title}</span>
        <span>{open ? "▾" : "▸"}</span>
      </div>

    
      {open && (
        <div
          style={{
            padding: "1.5rem",
            background: "#fff",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
