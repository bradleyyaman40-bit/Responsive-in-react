import cards from "../data/cards.js";

export const getCards = () => cards;

export const getCard = (id) =>
  cards.find((c) => c.id === Number(id));