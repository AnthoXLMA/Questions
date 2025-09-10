import { useCategoriesStore } from "../store/useCategoriesStore";

function CategoryMenu({ setStep }) {
  const { categories, selectedCategory, setSelectedCategory } =
    useCategoriesStore();

  const handleSelectCategory = (cat) => {
  // Mettre à jour le store
  setSelectedCategory(cat.id);

  // Sauvegarder uniquement l’ID dans localStorage
  localStorage.setItem("selectedCategory", cat.id);

  // Rediriger vers AlertSettings
  setStep("alerts");
};


  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Catégories d'objectifs</h2>
      <ul className="space-y-2">
        {categories.map((cat) => (
          <li key={cat.id}>
            <button
              onClick={() => handleSelectCategory(cat)}
              className={`w-full text-left p-2 rounded ${
                selectedCategory?.id === cat.id
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>

      {selectedCategory && (
        <div className="mt-4 p-3 bg-green-100 rounded">
          ✅ Catégorie sélectionnée : <b>{selectedCategory.name}</b>
        </div>
      )}
    </div>
  );
}

export default CategoryMenu;
