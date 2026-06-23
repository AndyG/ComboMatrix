import { createInterface } from "readline";
import { generateThreshScenario } from "./scenarioGenerator.js";

function printBaseScenario(scenario) {
  console.log("Scenario:");
  console.log("\tStarter:", scenario.starter);
  console.log("\tOpponent state:", scenario.opponentState);
  console.log("\tScreen position:", scenario.screenPosition);
}

function printScenario(scenario) {
  printBaseScenario(scenario);
  if (
    scenario.printAdditionalInfoFn &&
    typeof scenario.printAdditionalInfoFn === "function"
  ) {
    scenario.printAdditionalInfoFn(scenario);
  }
}

function getChampionFromArgs() {
  const args = process.argv.slice(2);

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];

    if (arg === "--champion" || arg === "-c") {
      return args[i + 1] || "";
    }

    if (arg.startsWith("--champion=")) {
      return arg.split("=")[1] || "";
    }

    if (arg.startsWith("-c=")) {
      return arg.split("=")[1] || "";
    }
  }

  return "";
}

const scenarioGenerators = {
  thresh: generateThreshScenario,
};

function selectScenarioGenerator(championName) {
  if (!championName) {
    throw new Error(
      `Did not specify a champion using --champion or -c. Available options: ${Object.keys(scenarioGenerators).join(", ")}.`,
    );
  }

  const key = championName.toLowerCase();
  if (scenarioGenerators[key]) {
    return scenarioGenerators[key];
  }

  throw new Error(
    `Invalid champion "${championName}". Available options: ${Object.keys(scenarioGenerators).join(", ")}.`,
  );
  return generateThreshScenario;
}

function waitForEnter() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(
      "Press Enter to generate a new scenario, or Ctrl+C to exit. ",
      () => {
        rl.close();
        resolve();
      },
    );
  });
}

async function run() {
  const championName = getChampionFromArgs();
  const generateScenarioFn = selectScenarioGenerator(championName);

  if (championName) {
    console.log(`Using champion generator: ${championName}`);
  } else {
    console.log("Using default scenario generator.");
  }

  while (true) {
    await waitForEnter();
    const scenario = generateScenarioFn();
    printScenario(scenario);
  }
}

run();