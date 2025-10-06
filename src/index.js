import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});
const formatMoney = (number) => money.format(number);
async function main() {
    const rl = readline.createInterface({ input, output });
    console.log("---Tip Calculation Summary---");
    const amountStart = await rl.question("How high ist the check?");
    const amount = Number(amountStart.replace(",", "."));
    if (Number.isNaN(amount) || amount <= 0) {
        console.log("Invalid amount!");
        rl.close();
        return;
    }
    const tipStr = await rl.question("What percentage of tip will you give?");
    const tipPercentage = Number(tipStr.replace(",", "."));
    if (Number.isNaN(tipPercentage) || amount < 0) {
        console.log("Invalid tip percentage.");
        rl.close();
        return;
    }
    const splitStr = (await rl.question("Should the bill be split among multiple people? (yes/no): "))
        .trim()
        .toLowerCase();
    const isDivided = ["yes", "y", "ja", "j"].includes(splitStr);
    let splitBetweenPeople = 1;
    if (isDivided) {
        const peopleStr = await rl.question("How many people will split the bill?: ");
        splitBetweenPeople = parseInt((peopleStr ?? "").trim(), 10);
        if (!Number.isInteger(splitBetweenPeople) || splitBetweenPeople < 2) {
            console.log("Invalid number of people!");
            rl.close();
            return;
        }
    }
    const tipAmount = (amount * tipPercentage) / 100;
    const totalBill = amount + tipAmount;
    console.log(`\nCheck Amount: $${formatMoney(amount)}`);
    console.log(`Tip Percentage: ${tipPercentage.toFixed(2)}%`);
    console.log(`Tip Amount: ${formatMoney(tipAmount)}`);
    console.log(`Total Bill: ${formatMoney(totalBill)}`);
    console.log(`Divide among people:${isDivided ? "yes" : "no"}`);
    if (isDivided) {
        const eachPersonPays = totalBill / splitBetweenPeople;
        console.log(`Split between how many people: ${splitBetweenPeople}`);
        console.log(`Each person pays: $${eachPersonPays.toFixed(2)}`);
    }
    console.log("--------------------------------------");
}
main();
