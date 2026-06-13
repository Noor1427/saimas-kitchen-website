/* ════════════════════════════════════════════════════════════════
   Saima's Kitchen — SINGLE SOURCE OF TRUTH CONFIG
   ════════════════════════════════════════════════════════════════ */

window.KITCHEN = {
  business: {
    name: "Saima's Kitchen",
    tagline: "You Crave It, We Cook It!",
    bio: "Premium, hygienic, and homemade frozen meals, fresh parathas, and custom catering. We make everything you want, crafted with love and fresh ingredients. Exclusively serving Faisalabad.",
    phone1: "+92 333 6654224",
    phone2: "+92 306 0442242",
    whatsapp1: "923336654224",
    whatsapp2: "923060442242",
    email: "saimaskitchen.official@gmail.com",
    address: "Faisalabad, Pakistan",
    locationDetails: "Based in Faisalabad, we provide freshly prepared food, home delivery, event catering, party orders, and custom meal packages across selected areas of the city.",
    instagram: "",
    facebook: "",
    deliveryNotice: "Exclusively serving Faisalabad. Please place your order 2 to 3 days prior to delivery."
  },

  categories: [
    {
      id: "frozen-items",
      title: "Frozen Items",
      description: "Convenient, delicious, and ready-to-fry homemade frozen items.",
      image: "/static/images/frozen-items.png",
      items: [
        { id: "fi1", name: "Chicken Shami Kabab", size: "12 pcs", price: 800 },
        { id: "fi2", name: "Chicken Seekh Kabab", size: "12 pcs", price: 1200 },
        { id: "fi3", name: "Chicken Gola Kabab", size: "12 pcs", price: 800 },
        { id: "fi4", name: "Chicken Chapli Kabab", size: "8 pcs", price: 800 },
        { id: "fi5", name: "Chicken Vegetable Kabab", size: "12 pcs", price: 800 },
        { id: "fi6", name: "Chicken Kofta", size: "12 pcs", price: 900 },
        { id: "fi7", name: "Chicken Cheese Balls", size: "12 pcs", price: 900 },
        { id: "fi8", name: "Chicken Cheese Doughnuts", size: "12 pcs", price: 1000 },
        { id: "fi9", name: "Chicken Cheese Lollipops", size: "8 pcs", price: 800 },
        { id: "fi10", name: "Chicken Burger Patties", size: "8 pcs", price: 1000 },
        { id: "fi11", name: "Chicken Nuggets", size: "12 pcs", price: 550 },
        { id: "fi12", name: "Chicken Cheese Kabab", size: "8 pcs", price: 1000 }
      ]
    },
    {
      id: "frozen-paratha",
      title: "Frozen Parathas & Roti",
      description: "Crispy, flaky, and layered handmade parathas and rotis.",
      image: "/static/images/paratha-roti.png",
      items: [
        { id: "fp1", name: "Lacha Frozen Paratha", size: "12 pcs", price: 999 },
        { id: "fp2", name: "Plain Frozen Paratha", size: "12 pcs", price: 650 },
        { id: "fp3", name: "Aaloo Paratha", size: "6 pcs", price: 600 },
        { id: "fp4", name: "Chicken Paratha", size: "6 pcs", price: 1200 },
        { id: "fp5", name: "Chicken Cheese Paratha", size: "each", price: 220 },
        { id: "fp6", name: "Plain Roti", size: "each", price: 35 }
      ],
      deals: [
        {
          id: "deal1",
          name: "Deal 1: 3-in-1 Paratha Pack",
          price: 1800,
          description: "Plain paratha (6pcs), Aaloo Paratha (6pcs), Chicken Paratha (4pcs)"
        },
        {
          id: "deal2",
          name: "Deal 2: 6+6 Family Combo",
          price: 1800,
          description: "Plain roti (6pcs), Alo paratha (6pcs), Chicken Paratha (6pcs)"
        }
      ]
    },
    {
      id: "ramadan-specials",
      title: "Ramadan Special Menu",
      description: "Crispy samosas, spring rolls, pockets, and special appetizers (12 pcs unless noted).",
      image: "/static/images/samosa-platter.png",
      items: [
        { id: "rm1", name: "Aaloo Samosi", size: "12 pcs", price: 200 },
        { id: "rm2", name: "Chicken Vegi Samosi", size: "12 pcs", price: 380 },
        { id: "rm3", name: "Chicken Keema Samosi", size: "12 pcs", price: 700 },
        { id: "rm4", name: "Aaloo Chicken Samosi", size: "12 pcs", price: 350 },
        { id: "rm5", name: "Macaroni Samosi", size: "12 pcs", price: 400 },
        { id: "rm6", name: "Pizza Samosi", size: "12 pcs", price: 700 },
        { id: "rm7", name: "Spring Rolls", size: "12 pcs", price: 450 },
        { id: "rm8", name: "Spring Rolls with Spaghetti", size: "12 pcs", price: 450 },
        { id: "rm9", name: "Chicken Rolls", size: "12 pcs", price: 800 },
        { id: "rm10", name: "Chicken Bread Rolls", size: "12 pcs", price: 1000 },
        { id: "rm11", name: "Chicken Cheese Pockets", size: "12 pcs", price: 800 },
        { id: "rm12", name: "Crispy Pizza Pockets", size: "12 pcs", price: 900 },
        { id: "rm13", name: "Chicken Kachori", size: "6 pcs", price: 1000 },
        { id: "rm14", name: "Cheesy Crepes (Cheesy Crap)", size: "6 pcs", price: 1000 },
        { id: "rm15", name: "Tortilla Triangle", size: "8 pcs", price: 800 },
        { id: "rm16", name: "Chicken Vegi Cutlet", size: "12 pcs", price: 750 },
        { id: "rm17", name: "Chicken Potato Croquettes", size: "12 pcs", price: 650 },
        { id: "rm18", name: "Chicken Momos", size: "12 pcs", price: 800 }
      ]
    }
  ],

  faqs: [
    {
      q: "Do you deliver outside Faisalabad?",
      a: "No. Saima's Kitchen is officially based in Faisalabad, and all our advertisements, offers, home deliveries, and catering services are strictly limited to Faisalabad city areas only."
    },
    {
      q: "How far in advance do I need to place my order?",
      a: "Since everything is freshly prepared by hand and customized to your requirements, we require orders to be placed 2 to 3 days prior to delivery."
    },
    {
      q: "Can you customize items according to my taste?",
      a: "Yes! Saima's Kitchen works on custom cooking, meaning we can make everything you want. Whether you want less spice, specific ingredients, or a custom catering dish, just let us know when ordering."
    },
    {
      q: "How are the frozen items packaged and stored?",
      a: "Our items are hygienically frozen and packed in airtight, food-grade boxes or bags. They should be stored in your freezer (-18°C) immediately upon arrival. Most items can be stored for up to 1-2 months."
    },
    {
      q: "What are the cooking instructions for frozen items?",
      a: "Most items (samosas, rolls, kababs) can be shallow or deep-fried directly from the freezer. Do not thaw them completely before frying as it can make them soggy. Parathas can be cooked directly on a medium-hot tawa."
    }
  ]
};
