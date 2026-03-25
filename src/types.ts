export interface Recipe {
  id: string;
  name: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isGlutenFree: boolean;
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  ingredients: string[];
  instructions: string[];
  imagePrompt: string;
  category: string;
}

export interface RecipeSearchResponse {
  recipes: Recipe[];
}
