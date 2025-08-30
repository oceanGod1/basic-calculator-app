export default function NumberButtons({ content, handleClick }) {
  return <button onClick={() => handleClick(content)}>{content}</button>;
}
