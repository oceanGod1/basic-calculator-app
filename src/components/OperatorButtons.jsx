export default function OperatorButtons({ content, handleOperators }) {
  return (
    <button onClick={() => handleOperators(content)}>{content.sign}</button>
  );
}
