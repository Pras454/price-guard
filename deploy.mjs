import { client } from "./client.mjs";
import { readFileSync, writeFileSync } from "fs";

const code = readFileSync("contracts/price_guard.py", "utf8");
const est = await client.estimateTransactionFees();
console.log("fee", est.feeValue?.toString());
const hash = await client.deployContract({
  code,
  args: [],
  fees: { distribution: est.distribution, feeValue: est.feeValue },
});
console.log("deploy tx", hash);
const receipt = await client.waitForTransactionReceipt({
  hash,
  status: "FINALIZED",
  retries: 60,
  interval: 5000,
});
const text = JSON.stringify(receipt, (k, v) =>
  typeof v === "bigint" ? v.toString() : v
);
console.log(text.slice(0, 4000));
writeFileSync("deploy-receipt.json", text);
