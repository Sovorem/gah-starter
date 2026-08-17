async function main() {
  console.log("Gah client-ը գործարկվում է...");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
