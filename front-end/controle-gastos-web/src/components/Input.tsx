type Props = React.InputHTMLAttributes<HTMLInputElement>;

export default function Input(props: Props) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "0.6rem 0.7rem",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
        fontSize: "0.95rem",
        boxSizing: "border-box",
        lineHeight: "1.2",
        height: "40px",
      }}
    />
  );
}
