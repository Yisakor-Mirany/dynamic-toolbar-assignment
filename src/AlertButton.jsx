export default function AlertButton({ message, children }) {
  const handleClick = () => {
    alert(message);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        margin: "10px",
        padding: "10px 15px",
        background: "#111",
        color: "white",
        borderRadius: "8px",
        cursor: "pointer",
        border: "none"
      }}
    >
      {children}
    </button>
  );
}