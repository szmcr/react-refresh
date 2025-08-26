import type { CSSProperties } from "react";

const firstName = "Santiago";
const lastName = "Zeledón";

const favoriteGames = ["The Last of Us", "God of War", "Ghost of Tsushima"];

const isActive = true;

const address = {
  city: "San José",
  country: "Costa Rica",
};

const myStyles: CSSProperties = {
  backgroundColor: "lightgray",
  padding: "10px",
  color: "black",
  borderRadius: "5px",
};

export const MyAwesomeApp = () => {
  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>
      <ul>
        {favoriteGames.map((game) => (
          <li key={game}>{game}</li>
        ))}
      </ul>
      <h3>{isActive ? "Active" : "Inactive"}</h3>
      <address>
        <p style={myStyles}>{JSON.stringify(address)}</p>
      </address>
    </>
  );
};
