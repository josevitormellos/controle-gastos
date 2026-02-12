type Props = React.SelectHTMLAttributes<HTMLSelectElement>;

export default function Select(props: Props) {
  return (
    <select
      {...props}
      style={{
        width: "100%",
        padding: "0.6rem 0.7rem",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
        fontSize: "0.95rem",
        backgroundColor: "#fff",
        boxSizing: "border-box",
        lineHeight: "1.2",
        height: "40px",
      }}
    />
  );
}

