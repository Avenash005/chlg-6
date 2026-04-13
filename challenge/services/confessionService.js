let confessions = [];
let confessionId = 0;

const validCategories = ["bug", "deadline", "imposter", "vibe-code"];

// Validate before saving to prevent invalid data entering system
function validateConfessionInput(data) {
  if (!data || !data.text) {
    throw new Error("need text");
  }

  if (data.text.length === 0) {
    throw new Error("too short");
  }

  if (data.text.length >= 500) {
    throw new Error("text too big");
  }

  if (!validCategories.includes(data.category)) {
    throw new Error("invalid category");
  }
}

// Handles creation logic only
function createConfession(data) {
  validateConfessionInput(data);

  const newConfession = {
    id: ++confessionId,
    text: data.text,
    category: data.category,
    created_at: new Date(),
  };

  confessions.push(newConfession);

  return newConfession;
}

// Returns sorted confessions (latest first)
function getAllConfessions() {
  const sortedConfessions = [...confessions].sort(
    (a, b) => b.created_at - a.created_at
  );

  return {
    data: sortedConfessions,
    count: sortedConfessions.length,
  };
}

// Finds a single confession by ID
function getConfessionById(id) {
  return confessions.find((item) => item.id === parseInt(id));
}

// Filters confessions by category
function getConfessionsByCategory(category) {
  if (!validCategories.includes(category)) {
    throw new Error("invalid category");
  }

  return confessions
    .filter((item) => item.category === category)
    .reverse();
}

// Deletes confession after verifying token
function deleteConfession(req) {
  if (req.headers["x-delete-token"] !== process.env.DELETE_TOKEN) {
    throw new Error("no permission");
  }

  const id = parseInt(req.params.id);

  const index = confessions.findIndex((item) => item.id === id);

  if (index === -1) {
    throw new Error("not found");
  }

  const deletedItem = confessions.splice(index, 1);

  return { msg: "ok", item: deletedItem[0] };
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession,
};