const menuData = {
  restaurantName: "Johnny's Bistro",
  categories: [
    {
      category: "Appetizers",
      items: [
        {
          id: 1,
          name: "Bruschetta",
          price: 8.99,
          description: "Toasted bread with fresh tomatoes, garlic, and basil"
        },
        {
          id: 2,
          name: "Garlic Bread",
          price: 5.99,
          description: "Warm bread with garlic butter and herbs"
        }
      ]
    },
    {
      category: "Main Courses",
      items: [
        {
          id: 3,
          name: "Spaghetti Carbonara",
          price: 16.99,
          description: "Classic pasta with eggs, pecorino cheese, pancetta, and black pepper"
        },
        {
          id: 4,
          name: "Margherita Pizza",
          price: 14.99,
          description: "Fresh mozzarella, tomato sauce, and basil on a thin crust"
        }
      ]
    },
    {
      category: "Desserts",
      items: [
        {
          id: 5,
          name: "Tiramisu",
          price: 7.99,
          description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone"
        },
        {
          id: 6,
          name: "Panna Cotta",
          price: 6.99,
          description: "Creamy vanilla pudding with berry compote"
        }
      ]
    }
  ]
};

export default menuData;