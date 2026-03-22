import AlertButton from "./AlertButton";

export default function App() {
  // =========================
  // Normal Test Cases
  // =========================
  const buttons = [
    { message: "Downloading!", children: "Download File" },
    { message: "Sharing!", children: "Share Document" },
    { message: "Deleting!", children: "Delete File" },
  ];

  // =========================
  // Edge Test Cases (UNCOMMENT TO DEMO)
  // =========================

  // Edge Case 1: Empty array
  // const buttons = [];

  // Edge Case 2: Missing message
  // const buttons = [
  //   { message: "", children: "No Message Button" },
  // ];

  // Edge Case 3: Duplicate values
  // const buttons = [
  //   { message: "Same", children: "Button 1" },
  //   { message: "Same", children: "Button 2" },
  // ];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Dynamic Toolbar</h1>

      {buttons.map((btn, index) => (
        <AlertButton key={index} message={btn.message}>
          {btn.children}
        </AlertButton>
      ))}
    </div>
  );
}