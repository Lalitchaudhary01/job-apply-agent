type ApplyPayload = {
  applyUrl: string;
  title: string;
  company: string;
  coverLetter: string;
  whyThisRole: string;
  aboutYou: string;
};

async function main() {
  const raw = process.argv[2];

  if (!raw) {
    throw new Error("Pass application payload as a JSON string.");
  }

  const payload = JSON.parse(raw) as ApplyPayload;

  console.log("Playwright apply placeholder");
  console.log(JSON.stringify(payload, null, 2));
  console.log("Implement source-specific selectors here to submit approved applications.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
