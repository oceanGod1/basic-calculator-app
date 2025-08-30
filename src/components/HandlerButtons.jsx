export default function HandlerButtons({ content, handleHandlerButtons }) {
  return (
    <button onClick={() => handleHandlerButtons(content)}>{content}</button>
  );
}
