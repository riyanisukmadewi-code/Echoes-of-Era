const products = [
  {
    id: 1, name: "Midnight Lace Top", category: "Blouse", price: 50000, stock: 0,
    chest: 88, length: 60, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: false, image: "images/b1.jpg",
    images: ["images/b1.jpg", "images/b1-1.jpg", "images/b1-1-1.jpg"]
  },
  {
    id: 2, name: "Mocha Ruffle Blouse", category: "Blouse", price: 45000, stock: 0,
    chest: 70, length: 58, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: false, image: "images/b2.jpg",
    images: ["images/b2.jpg", "images/b2-2.jpg", "images/b2-2-2.jpg"]
  },
  {
    id: 3, name: "Checkered Mock-Neck", category: "Blouse", price: 45000, stock: 0,
    chest: 74, length: 56, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: false, image: "images/b3.jpg",
    images: ["images/b3.jpg", "images/b3-3.jpg", "images/b3-3-3.jpg"]
  },
  {
    id: 4, name: "Berry Lace Blouse", category: "Blouse", price: 50000, stock: 0,
    chest: 70, length: 55, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-15", featured: false, image: "images/b4.jpg",
    images: ["images/b4.jpg", "images/b4-4.jpg", "images/b4-4-4.jpg"]
  },
  {
    id: 5, name: "Cocoa Lace Shirt", category: "Blouse", price: 50000, stock: 1,
    waist: 75, length: 42, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: true, image: "images/b5.jpg",
    images: ["images/b5.jpg", "images/b5-5.jpg", "images/b5-5-5.jpg", "images/b5-5-5-5.jpg"]
  },
  {
    id: 6, name: "Ash Sweetheart Top", category: "Blouse", price: 45000, stock: 0,
    chest: 68, length: 56, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: false, image: "images/b6.jpg",
    images: ["images/b6.jpg", "images/b6-6.jpg", "images/b6-6-6.jpg"]
  },
  {
    id: 7, name: "Cocoa V-Lace Top", category: "Blouse", price: 45000, stock: 0,
    chest: 70, length: 58, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: false, image: "images/b7.jpg",
    images: ["images/b7.jpg", "images/b7-7.jpg", "images/b7-7-7.jpg"]
  },
  {
    id: 8, name: "Mocha Ribbon Skirt", category: "Skirt", price: 70000, stock: 1,
    chest: 78, length: 57, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: true, image: "images/s1.jpg",
     images: ["images/s1.jpg", "images/s1-1.jpg", "images/s1-1-1.jpg", "images/s1-1-1-1.jpg"]
  },
  {
    id: 9, name: "Noir Floral Tee", category: "Blouse", price: 50000, stock: 1,
    chest: 68, length: 55, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: true, image: "images/b8.jpg",
    images: ["images/b8.jpg", "images/b8-8.jpg", "images/b8-8-8.jpg", "images/b8-8-8-8.jpg"]
  },
  {
    id: 10, name: "Mocha Ruffle Collar", category: "Blouse", price: 50000, stock: 1,
    waist: 76, length: 57, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: true, image: "images/b9.jpg",
    images: ["images/b9.jpg", "images/b9-9.jpg", "images/b9-9-9.jpg", "images/b9-9-9-9.jpg"]
  },
  {
    id: 11, name: "Blush Floral Lace", category: "Blouse", price: 45000, stock: 1,
    chest: 72, length: 56, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-11-25", featured: true, image: "images/b10.jpg",
    images: ["images/b10.jpg", "images/b10-10.jpg", "images/b10-10-10.jpg"]
  },
  {
    id: 12, name: "Cream Lace Top", category: "Blouse", price: 50000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b11.jpg",
    images: ["images/b11.jpg", "images/b11-11.jpg", "images/b11-11-11.jpg"]
  },
  {
    id: 13, name: "Plaid Frill Mock-Neck", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b12.jpg",
    images: ["images/b12.jpg", "images/b12-12.jpg", "images/b12-12-12.jpg"]
  },
  {
    id: 14, name: "Mocha Kitty Top", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b13.jpg",
    images: ["images/b13.jpg", "images/b13-13.jpg", "images/b13-13-13.jpg", "images/b13-13-13-13.jpg"]
  },
  {
    id: 15, name: "Maroon V-Lace Top", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b14.jpg",
    images: ["images/b14.jpg", "images/b14-14.jpg", "images/b14-14-14.jpg"]
  },
  {
    id: 16, name: "Espresso Ribbon Top", category: "Blouse", price: 50000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b15.jpg",
    images: ["images/b15.jpg", "images/b15-15.jpg", "images/b15-15-15.jpg"]
  },
  {
    id: 17, name: "Ivory Ribbon Ruffle", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b16.jpg",
    images: ["images/b16.jpg", "images/b16-16.jpg", "images/b16-16-16.jpg", "images/b16-16-16-16.jpg"]
  },
  {
    id: 18, name: "Lavender Bow Tunic", category: "Blouse", price: 40000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (8/10)", defects: "ada noda sedikit",
    dateAdded: "2026-12-03", featured: true, image: "images/b17.jpg",
    images: ["images/b17.jpg", "images/b17-17.jpg", "images/b17-17-17.jpg", "images/b17-17-17-17.jpg"]
  },
  {
    id: 19, name: "Mint Ruffle Skirt", category: "Skirt", price: 75000, stock: 0,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: false, image: "images/s2.jpg",
    images: ["images/s2.jpg", "images/s2-2.jpg", "images/s2-2-2.jpg"]
  },
  {
    id: 20, name: "Slate Ruffle Vest", category: "Blouse", price: 35000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b18.jpg",
    images: ["images/b18.jpg", "images/b1-1.jpg", "images/b18-18-18.jpg", "images/b18-18-18-18.jpg"]
  },
  {
    id: 21, name: "Slate Floral Embroidery", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (8/10)", defects: "jahitannya ga rapih",
    dateAdded: "2026-12-03", featured: true, image: "images/b19.jpg",
    images: ["images/b19.jpg", "images/b19-19.jpg", "images/b19-19-19.jpg", "images/b19-19-19-19.jpg"]
  },
  {
    id: 22, name: "Maroon Tiered Lace", category: "Blouse", price: 50000, stock: 0,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: false, image: "images/b20.jpg",
    images: ["images/b20.jpg", "images/b20-20.jpg", "images/b20-20-20.jpg", "images/b20-20-20-20.jpg","images/b20-20-20-20-20.jpg"]
  },
  {
    id: 23, name: "Mauve Floral Wrap", category: "Blouse", price: 50000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b21.jpg",
    images: ["images/b21.jpg", "images/b21-21.jpg", "images/b21-21-21.jpg", "images/b21-21-21-21.jpg"]
  },
  {
    id: 24, name: "Turquoise Retro Blouse", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b22.jpg",
    images: ["images/b22.jpg", "images/b22-22.jpg", "images/b22-22-22.jpg", "images/b22-22-22-22.jpg", "images/b22-22-22-22-22.jpg"]
  },
  {
    id: 25, name: "Ivory Frill Blouse", category: "Blouse", price: 45000, stock: 1,
    chest: 84, length: 68, condition: "Very Good (9/10)", defects: "",
    dateAdded: "2026-12-03", featured: true, image: "images/b23.jpg",
    images: ["images/b23.jpg", "images/b23-23.jpg"]
  },
  {
    id: 26, name: "Sky Off-Shoulder Top", category: "Blouse", price: 35000, stock: 0,
    chest: 84, length: 68, condition: "Very Good (8/10)", defects: "noda sedikit",
    dateAdded: "2026-12-03", featured: false, image: "images/b24.jpg",
    images: ["images/b24.jpg", "images/b24-24.jpg", "images/b24-24-24.jpg"]
  },
];