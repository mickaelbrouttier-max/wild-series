import categoryRepository from "./categoryRepository";
import type { RequestHandler } from "express";

// Fake DB (temporaire)
const categories = [
  { id: 1, name: "Comédie" },
  { id: 2, name: "Science-Fiction" },
];

// Liste toutes les catégories
const browse: RequestHandler = async (req, res) => {
  try {
    // Lecture depuis le repo
    const categoriesFromDB = await categoryRepository.readAll();

    // Si DB vide, renvoie le fallback
    if (!categoriesFromDB || categoriesFromDB.length === 0) {
      return res.json(categories);
    }

    // Sinon, renvoie ce qu'il y a dans la DB
    res.json(categoriesFromDB);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};

// Lecture d'une seule catégorie par ID
const read: RequestHandler = (req, res) => {
  const parsedId = Number.parseInt(req.params.id);
  const category = categories.find((p) => p.id === parsedId);

  if (category) {
    res.json(category);
  } else {
    res.sendStatus(404);
  }
};

// Export
export default { browse, read };