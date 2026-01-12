// Some data to make the trick

const categories = [
  {
    id: 1,
    name: "Comédie",
  },
  {
    id: 2,
    name: "Science-Fiction",
  },
];

// Declare the actions
import type { RequestHandler } from "express";

const browse: RequestHandler = (req, res) => {
  if (req.query.id != null) {
    const parsedId = Number.parseInt(req.query.id as string);

    const filteredCategories = categories.filter(
      (categorie) => categorie.id === parsedId
    );

    res.json(filteredCategories);
  } else {
    res.json(categories);
  }
}
const read: RequestHandler = (req, res) => {
  const parsedId = Number.parseInt(req.params.id);

  const category = categories.find((p) => p.id === parsedId);

  if (category != null) {
    res.json(category);
  } else {
    res.sendStatus(404);
  }
};
// Export it to import it somewhere else

export default { browse , read};
/* Here you code */

// Export them to import them somewhere else
