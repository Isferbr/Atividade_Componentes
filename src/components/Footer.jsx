export default function Footer({ autor }) {
  return (
    <footer style={{ backgroundColor: "#1e1e1e", color: "#fff", padding: "12px", textAlign: "center", marginTop: "20px" }}>
      <p>Desenvolvido por {autor} © 2025</p>
    </footer>
  );
}
