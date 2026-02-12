type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button(props: Props) {
  return (
    <button
      {...props}
      style={{
        padding: "0.6rem 1.4rem",
        borderRadius: "6px",
        border: "none",
        backgroundColor: "#2563eb",
        color: "#fff",
        fontWeight: 500,
        cursor: "pointer",
      }}
    />
  );
}
