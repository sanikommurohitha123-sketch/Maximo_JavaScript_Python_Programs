// written function to summarize work orders
function summarizeWorkOrders(workOrders) {
    //get total work orders
    const total = workOrders.length;
    //count the orders for open 
    const open = workOrders.filter(order => order.status === "Open").length;
    //count the orders for closed
    const closed = workOrders.filter(order => order.status === "Closed").length;
    //count the total labour hours using reduce
    const totalHours= workOrders.reduce((sum, order) => sum + order.labourHours, 0);
    //calculate the average labour hours and round 1 to decimal
    const avgLabourHours = Number((totalHours / total).toFixed(1));
    //returning here
    return {
        total: total,
        open: open,
        closed: closed,
        avgLabourHours: avgLabourHours
    };
}
//sample data
const wos =[
    {id : "W01001", status: "Open", labourHours: 3.5},
    {id : "W01002", status: "Closed", labourHours: 5.0},
    {id : "W01003", status: "Open", labourHours: 2.0},
];
//calling the function
console.log(summarizeWorkOrders(wos));