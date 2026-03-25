import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, RecipeSearchResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          prepTime: { type: Type.STRING },
          cookTime: { type: Type.STRING },
          servings: { type: Type.NUMBER },
          difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
          isGlutenFree: { type: Type.BOOLEAN },
          nutrition: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.NUMBER },
              protein: { type: Type.STRING },
              carbs: { type: Type.STRING },
              fat: { type: Type.STRING },
            },
            required: ['calories', 'protein', 'carbs', 'fat'],
          },
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          imagePrompt: { type: Type.STRING, description: "A descriptive prompt for an image of this dish" },
          category: { type: Type.STRING },
        },
        required: [
          'id', 'name', 'description', 'prepTime', 'cookTime', 'servings', 
          'difficulty', 'isGlutenFree', 'nutrition', 'ingredients', 
          'instructions', 'imagePrompt', 'category'
        ],
      },
    },
  },
  required: ['recipes'],
};

export async function searchRecipes(query: string): Promise<Recipe[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find authentic Indian recipes for: ${query}. 
      Include detailed preparation time, gluten content (true if gluten-free), and nutrition information.
      Ensure all recipes are strictly from Indian cuisine.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const data = JSON.parse(response.text || '{"recipes": []}') as RecipeSearchResponse;
    return data.recipes;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
}

export async function getFeaturedRecipes(): Promise<Recipe[]> {
  return searchRecipes("popular authentic Indian dishes like Butter Chicken, Paneer Tikka, Masala Dosa, Biryani");
}
