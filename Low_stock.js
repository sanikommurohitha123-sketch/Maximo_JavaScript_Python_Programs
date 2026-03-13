// here we are writing the function that have low low stock
function getLowStockItems(inventory, threshold) {
//we are filtering the items that have quality is less than or equal to threshold 
// this keeps items which are running low
    let result = inventory
        .filter(item => item.quantity <= threshold)
        //sorting the items in ascending order 
        //items which are low quality that appear first
        .sort((a, b) => a.quantity - b.quantity)
        //taking the item names from the objects
        .map(item => item.name);
//returning the result 
    return result;
}
//this is inventory list that contain item name and quality

const inventory = [
    {name: "Pump Seal", quantity: 3},
    {name: "Bolt M12", quantity: 120},
    {name: "Filter", quantity: 5},
    {name: "Gasket", quantity: 1}
];
//calling the function with threshold value 5

console.log(getLowStockItems(inventory, 5));