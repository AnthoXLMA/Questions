import { useCategoriesStore } from "../store/useCategoriesStore";

function CategoryMenu() {
  const { categories, selectedCategory, setSelectedCategory } =
    useCategoriesStore();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Catégories d'objectifs</h2>
      <ul className="space-y-2">
        {categories.map((cat) => (
          <li key={cat.id}>
            <button
              onClick={() => setSelectedCategory(cat.id)}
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
