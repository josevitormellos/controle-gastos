import type { ReactNode } from "react";

type Props = {
  label: string;
  children: ReactNode;
};

export default function FormField({ label, children }: Props) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "1rem",
      }}
    >
      <label
        style={{
          width: "140px",
          fontWeight: 500,
          textAlign: "right",
        }}
      >
        {label}
      </label>

      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
