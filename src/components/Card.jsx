export default function Card({ titulo, descricao, children }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      <div>{children}</div>
    </div>
  );
}
