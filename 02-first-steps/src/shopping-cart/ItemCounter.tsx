import { useState } from "react";

interface Props {
  name: string;
  quantity?: number;
}

export const ItemCounter = ({ name, quantity = 0 }: Props) => {
  const [quantityValue, setQuantityValue] = useState<number>(quantity);

  const handleClick = (delta: number) => {
    if (quantityValue + delta < 0) return;

    setQuantityValue(quantityValue + delta);
  };

  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        border: "1px solid lightgray",
        borderRadius: "5px",
        marginTop: "10px",
      }}
    >
      <span
        style={{ fontWeight: "bold", minWidth: "200px", textAlign: "left" }}
      >
        {name}
      </span>
      <button onClick={() => handleClick(1)}>+1</button>
      <span>{quantityValue}</span>
      <button onClick={() => handleClick(-1)}>-1</button>
    </section>
  );
};
