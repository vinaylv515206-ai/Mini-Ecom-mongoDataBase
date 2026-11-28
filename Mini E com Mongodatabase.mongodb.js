use("Ecom")
db.createCollection("products")
db.products.insertMany([
  {
    name: "iPhone 15",
    category: "Electronics",
    brand: "Apple",
    price: 75000,
    stock: 15,
    tags: ["smartphone", "premium", "apple"],
    rating: 4.8,
    discount: 10,
    isAvailable: true,
    
  },
  {
    name: "Samsung Galaxy S24",
    category: "Electronics",
    brand: "Samsung",
    price: 65000,
    stock: 20,
    tags: ["smartphone", "android", "premium"],
    rating: 4.6,
    discount: 15,
    isAvailable: true,
   
  },
  {
    name: "Dell Laptop",
    category: "Electronics",
    brand: "Dell",
    price: 55000,
    stock: 10,
    tags: ["laptop", "computer", "work"],
    rating: 4.5,
    discount: 5,
    isAvailable: true,
    
  },
  {
    name: "HP Laptop",
    category: "Electronics",
    brand: "HP",
    price: 48000,
    stock: 8,
    tags: ["laptop", "office", "computer"],
    rating: 4.2,
    discount: 8,
    isAvailable: true,
   
  },
  {
    name: "Sony Headphones",
    category: "Electronics",
    brand: "Sony",
    price: 8000,
    stock: 25,
    tags: ["audio", "wireless", "music"],
    rating: 4.7,
    discount: 12,
    isAvailable: true,
    
  },
  {
    name: "Samsung Smart Watch",
    category: "Electronics",
    brand: "Samsung",
    price: 12000,
    stock: 5,
    tags: ["watch", "fitness", "smart-device"],
    rating: 4.4,
    discount: 8,
    isAvailable: true,
   
  },
  {
    name: "Nike Running Shoes",
    category: "Fashion",
    brand: "Nike",
    price: 5000,
    stock: 50,
    tags: ["shoes", "sports", "running"],
    rating: 4.3,
    discount: 20,
    isAvailable: true,
  
  },
  {
    name: "Adidas T-Shirt",
    category: "Fashion",
    brand: "Adidas",
    price: 1500,
    stock: 100,
    tags: ["clothing", "casual", "fashion"],
    rating: 4.1,
    discount: 10,
    isAvailable: true,
   
  },
  {
    name: "Puma Sports Shoes",
    category: "Fashion",
    brand: "Puma",
    price: 3500,
    stock: 0,
    tags: ["shoes", "sports", "fitness"],
    rating: 4.2,
    discount: 25,
    isAvailable: false,
    
  },
  {
    name: "Levis Jeans",
    category: "Fashion",
    brand: "Levis",
    price: 2500,
    stock: 30,
    tags: ["clothing", "denim", "casual"],
    rating: 4.4,
    discount: 15,
    isAvailable: true,
   
  },
  {
    name: "Woodland Shoes",
    category: "Fashion",
    brand: "Woodland",
    price: 4500,
    stock: 12,
    tags: ["shoes", "outdoor", "leather"],
    rating: 4.5,
    discount: 10,
    isAvailable: true,
   
  },
  {
    name: "LG Refrigerator",
    category: "Home Appliances",
    brand: "LG",
    price: 35000,
    stock: 7,
    tags: ["refrigerator", "kitchen", "appliance"],
    rating: 4.6,
    discount: 18,
    isAvailable: true,
   
  },
  {
    name: "Samsung Washing Machine",
    category: "Home Appliances",
    brand: "Samsung",
    price: 28000,
    stock: 9,
    tags: ["washing-machine", "home", "appliance"],
    rating: 4.3,
    discount: 12,
    isAvailable: true,
   
  },
  {
    name: "Philips Mixer Grinder",
    category: "Home Appliances",
    brand: "Philips",
    price: 4000,
    stock: 40,
    tags: ["mixer", "kitchen", "appliance"],
    rating: 4.0,
    discount: 5,
    isAvailable: true,
  
  },
  {
    name: "Canon DSLR Camera",
    category: "Electronics",
    brand: "Canon",
    price: 60000,
    stock: 6,
    tags: ["camera", "photography", "professional"],
    rating: 4.9,
    discount: 10,
    isAvailable: true,
  
  },
  {
    name: "Boat Bluetooth Speaker",
    category: "Electronics",
    brand: "Boat",
    price: 2500,
    stock: 60,
    tags: ["speaker", "bluetooth", "music"],
    rating: 3.9,
    discount: 30,
    isAvailable: true,
   
  },
  {
    name: "Apple iPad",
    category: "Electronics",
    brand: "Apple",
    price: 45000,
    stock: 14,
    tags: ["tablet", "apple", "premium"],
    rating: 4.7,
    discount: 7,
    isAvailable: true,
   
  },
  {
    name: "Mi Power Bank",
    category: "Electronics",
    brand: "Mi",
    price: 1800,
    stock: 75,
    tags: ["powerbank", "mobile-accessory", "portable"],
    rating: 4.2,
    discount: 20,
    isAvailable: true,
   
  },
  {
    name: "Fossil Watch",
    category: "Fashion",
    brand: "Fossil",
    price: 9000,
    stock: 4,
    tags: ["watch", "fashion", "accessory"],
    rating: 4.5,
    discount: 15,
    isAvailable: true,
  
  },
  {
    name: "Prestige Induction Stove",
    category: "Home Appliances",
    brand: "Prestige",
    price: 3000,
    stock: 0,
    tags: ["induction", "kitchen", "cooking"],
    rating: 3.8,
    discount: 5,
    isAvailable: false,
    
  }
])

// Display all products.
db.products.find()

// 2. Find a product using its automatically generated _id.
db.products.find(
    {_id: ObjectId('6b0a5911b918cb2c201612da')}
)

// 3. Find all Electronics products.
db.products.find(
    {"category":"Electronics"}
)

// 4. Find products with price greater than 10,000.
db.products.find({
    "price":{$gt:10000}
})


// 5. Find products with price less than 5,000.
db.products.find(
    {"price":{$lt:5000}}
)

// 6. Find products with rating greater than or equal to 4.5.
db.products.find(
    {"rating":{$gte:4.5}}
)

// 7. Find products whose stock is zero.

db.products.find(
    {"stock":{$eq:0}}
)

// 8. Find all products manufactured by Samsung.

db.products.find(
    {"brand":"Samsung"}
)


// 9. Display only name, price and brand fields.

db.products.find(
    {},{"name":1,"price":1,"brand":1,_id:0}
)


// 10. Find all available products.

db.products.find({
     "isAvailable": true,
})

//  Comparison and logical operators
// 1. Find products priced between 5,000 and 50,000.
db.products.find(
    {"price":{$gte:5000,$lte:50000}}
)


// 2. Find products whose stock is greater than 10 and price is less than 10,000.

db.products.find(
    {stock:{$gt:10},price:{$lt:10000}}
)

// 3. Find products belonging to Electronics or Fashion categories.
db.products.find({
    $or:[
        {"category":"Electronics"},
        {"category":"Fashion"}

    ]
}
)


// 5. Find products whose rating is not equal to 4.5 using $ne.
db.products.find({
    "rating":{$ne:4.5}
})


// 6. Find products whose discount is greater than or equal to 15.
db.products.find(
    {"discount":{$gte:15}}
)


// 7. Find products with stock greater than 5 and rating greater than 4.5.
db.products.find({
    "stock":{$gt:5},
    "rating":{$gt:4.5}
}

)


// 8. Find products whose price is outside the range 2,000 to 10,000.
db.products.find({
    $or:[
        {"price":{$lt:2000}},
        {"price":{$gt:10000}}
    ]
}
)

// 9. Find products that are unavailable or have zero stock.
db.products.find({
    $or:[
        {"isAvailable":false},
        {"stock":0}
    ]
}
)

// 10. Find products with price greater than 50,000 or rating greater than 4.8.
db.products.find({
    $or:[
        {"price":{$gt:50000}},
        {"rating":{$gt:4.8}}
    ]
})


// 7. Add a bestseller tag to iPhone 15 using $push.

db.products.updateOne(
    {"name":"iPhone 15"},
   {$push :{tags:"bestseller"}}
)

// Update and delete operations
// 1. Change iPhone 15 price to 70,000.
db.products.updateOne(
    {"name":"iPhone 15"},
    {$set:{"price":70000}}
)

// 2. Increase the stock of Dell Laptop by 10 using $inc.
db.products.updateOne(
    {"name":"Dell Laptop "},
    {$inc:{"stock":10}}
)


// 3. Decrease the price of all Fashion products by 100 using $inc.
db.products.updateMany(
    {"category": "Fashion"},
    {$inc:{"price":-100}}
)

// 4. Update the discount of Samsung products to 20.

db.products.updateMany(
    {"brand":"Samsung"},
    {$set:{"discount":20}}
)


// 5. Change the rating of Boat Bluetooth Speaker to 4.2.

db.products.updateOne(
    {"name": "Boat Bluetooth Speaker"},
    {$set:{"rating":4.2}}
)

// 6. Add a warranty field with value 2 to all Electronics products.

db.products.updateMany(
    {"category":"Electronics"},
    {$set:{"warranty":2}}

)
// 8. Update isAvailable to false for products with zero stock.

db.products.updateMany(
    {"stock":0},
    {$set:{"isAvailable":false}}
)

// 9. Rename the isAvailable field to available using $rename.

db.products.updateMany(
    {},
    {$rename:{"isAvailable":"available"}}
)

// 10. Delete products whose stock is zero.

db.products.deleteMany(
    {"stock":0}
)