// Live lifecycle test on Studionet:
//  watch 0: BTC above 1,000 USD     -> expect triggered
//  watch 1: BTC above 10,000,000 USD -> expect not_triggered
//  watch 2: created then cancelled by creator -> expect cancelled
// Thresholds are far from any plausible BTC price so consensus is stable.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";

const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const SRC = "https://api.coinbase.com/v2/prices/BTC-USD/spot";
console.log("contract", addr);
console.log("total before", await client.readContract({ address: addr, functionName: "total_watches", args: [] }));

await write(addr, "create_watch", ["BTC", SRC, "above", 1000]);
await write(addr, "create_watch", ["BTC", SRC, "above", 10000000]);
await write(addr, "create_watch", ["BTC", SRC, "below", 1000]);

await write(addr, "resolve_watch", [0]);
console.log("watch0", await client.readContract({ address: addr, functionName: "get_watch", args: [0] }));

await write(addr, "resolve_watch", [1]);
console.log("watch1", await client.readContract({ address: addr, functionName: "get_watch", args: [1] }));

await write(addr, "cancel_watch", [2]);
console.log("watch2", await client.readContract({ address: addr, functionName: "get_watch", args: [2] }));

console.log("total after", await client.readContract({ address: addr, functionName: "total_watches", args: [] }));
