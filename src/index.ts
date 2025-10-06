import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const formatMoney = (number: number) => money.format(number);

async function main() {
  const rl = readline.createInterface({ input, output });

  console.log("---Tip Calculation Summary---");

  const amountStart = await rl.question("How high ist the check?");
  const amount: number = Number(amountStart.replace(",", "."));
  if (amount === undefined || amount <= 0) {
    console.log("Invalid amount!");
    rl.close();
    return;
  }

  const tipStr = await rl.question("What percentage of tip will you give?");
  const tipPercentage = Number(tipStr.replace(",", "."));
  if (amount === undefined || amount < 0) {
    console.log("Invalid tip percentage.");
    rl.close();
    return;
  }
}
const amount: number = 50;
const tipPercentage: number = 15;
const tipAmount: number = 7.5;
const totalBill: number = 57.5;
const isDivided: boolean = true;
const splitBetweenPeople: number = 2;
const eachPersonPays: number = 25.75;

console.log(`Check Amount: $${amount.toFixed(2)}`);
console.log(`Tip Percentage: ${tipPercentage}%`);
console.log(`Tip Amount: $${tipAmount.toFixed(2)}`);
console.log(`Total Bill: $${totalBill.toFixed(2)}`);
console.log(`Divide among people:${isDivided ? "yes" : "no"}`);

if (isDivided) {
  const eachPersonPays = totalBill / splitBetweenPeople;
  console.log(`Split between how many people: ${splitBetweenPeople}`);
  console.log(`Each person pays: $${eachPersonPays.toFixed(2)}`);
}

console.log("--------------------------------------");
