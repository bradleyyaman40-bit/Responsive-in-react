import * as cardService from "../services/cardService.js";

export const getAllCards = (req, res) => {
  const cards = cardService.getCards();
  res.json(cards);
};

export const getCardById = (req, res) => {
  const card = cardService.getCard(req.params.id);

  if (!card) {
    return res.status(404).json({ error: "Card not found" });
  }

  res.json(card);
};