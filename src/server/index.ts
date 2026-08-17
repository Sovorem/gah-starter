async function main() {
  console.log("Gah server-ը գործարկվում է...");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
