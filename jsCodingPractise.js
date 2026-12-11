/* Problem: Remove duplicate products based on ID.
My approach here using the set and Filter 
by checking if already exist i will ignore that and move to next also updating the set value 

*/
const products1 = [
    { id: 1, name: "Mobile" },
    { id: 2, name: "Laptop" },
    { id: 1, name: "Mobile" },
    { id: 3, name: "Tablet" },
    { id: 2, name: "Laptop" }
];

function removeDuplicates(products) {
    let seenData = new Set()

    const productsData = products.filter((item) => {
        if (seenData.has(item.id)) {
            return false
        }
        seenData.add(item.id)
        return true
    })
    return productsData
}
// console.log(removeDuplicates(products))

// Write a JavaScript function to return only products whose price is greater than 15,000.
const products2 = [
  { id: 1, name: "Mobile", price: 20000 },
  { id: 2, name: "Laptop", price: 50000 },
  { id: 3, name: "Tablet", price: 15000 },
  { id: 4, name: "Monitor", price: 12000 }
];
function greaterPrize(products2){
    return products2.filter(item=>item.price > 15000)
}
console.log(greaterPrize(products2))