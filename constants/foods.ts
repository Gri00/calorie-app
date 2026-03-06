import foods from "../assets/foods.json";

interface Food {
  id: string;
  nameEn: string;
  nameSr: string;
  caloriesPer100g: number;
  proteinPer100g?: number;
}

export const FOOD_DATABASE: Food[] = foods;
