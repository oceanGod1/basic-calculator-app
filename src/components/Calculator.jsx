import { v4 as uuid } from "uuid";
import { useEffect, useState } from "react";
import NumberButtons from "./numberButtons";
import OperatorButtons from "./OperatorButtons";
import HandlerButtons from "./HandlerButtons";

export default function Calculator() {
  const calacNumbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "."];
  const calacOperators = [
    { sign: "/", op: (a, b) => a / b },
    { sign: "X", op: (a, b) => a * b },
    { sign: "-", op: (a, b) => a - b },
    { sign: "+", op: (a, b) => a + b },
  ];
  const calacHandlers = ["%", "sqrt", "C", "="];
  const [newInputVal, setNewInputVal] = useState("");
  const [oldInputVal, setoldInputVal] = useState("");
  const [operatorVal, setOperatorVal] = useState("");
  const [equalButton, setEqualButton] = useState(false);
  const [equalVal, setEqualVal] = useState("");
  const [result, setResult] = useState("");

  const handleNumberButtonClick = content => {
    content === "." &&
      newInputVal.indexOf(".") === -1 &&
      setNewInputVal(curr => curr + content);
    content === "." && newInputVal === "" && setNewInputVal("0.");
    content !== "." && setNewInputVal(curr => curr + content);
    setEqualVal("");
  };
  const handleResult = () =>
    calacOperators.filter(
      content =>
        content.sign === operatorVal &&
        setResult(content.op(parseFloat(oldInputVal), parseFloat(newInputVal)))
    );
  const handleOperators = content => {
    newInputVal && setoldInputVal(newInputVal);
    setOperatorVal(content.sign);
    setNewInputVal("");
    oldInputVal && newInputVal && handleResult();
    equalVal && setoldInputVal(equalVal);
    !newInputVal && !oldInputVal && content.sign === "-" && setNewInputVal("-");
  };

  const handleHandlerButtons = content => {
    content === "=" &&
      (oldInputVal && newInputVal && handleResult(), setEqualButton(true));
    content === "C" &&
      (setoldInputVal(""),
      setNewInputVal(""),
      setOperatorVal(""),
      setEqualVal(""),
      setResult(""));
    content === "%" &&
      (newInputVal
        ? setResult(parseFloat(newInputVal) / 100)
        : oldInputVal
        ? setResult(parseFloat(oldInputVal) / 100)
        : result && setResult(parseFloat(result) / 100));
    content === "sqrt" &&
      (newInputVal
        ? setResult(Math.sqrt(parseFloat(newInputVal)))
        : oldInputVal
        ? setResult(Math.sqrt(parseFloat(oldInputVal)))
        : result && setResult(Math.sqrt(parseFloat(result))));
  };

  useEffect(() => {
    !equalButton
      ? (setoldInputVal(result), setEqualVal(""))
      : (setEqualVal(result), setoldInputVal(""), setEqualButton(false));
    setNewInputVal("");
  }, [result]);

  return (
    <div>
      <input
        type="text"
        value={
          equalVal
            ? equalVal
            : newInputVal
            ? newInputVal
            : oldInputVal
            ? oldInputVal
            : "0"
        }
        readOnly
      />
      {calacNumbers.map(content => (
        <NumberButtons
          key={uuid()}
          content={content}
          handleClick={handleNumberButtonClick}
        />
      ))}
      {calacOperators.map(content => (
        <OperatorButtons
          key={uuid()}
          content={content}
          handleOperators={handleOperators}
        />
      ))}

      {calacHandlers.map(content => (
        <HandlerButtons
          key={uuid()}
          content={content}
          handleHandlerButtons={handleHandlerButtons}
        />
      ))}
    </div>
  );
}
