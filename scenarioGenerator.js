import { createInterface } from "readline";

const baseFactors = {
  opponentState: [
    { name: "Grounded", weight: 1 },
    { name: "Airborne", weight: 1 },
  ],
  screenPosition: [
    { name: "0%", weight: 1 },
    { name: "15%", weight: 1 },
    { name: "30%", weight: 1 },
    { name: "50%", weight: 1 },
    { name: "70%", weight: 1 },
    { name: "85%", weight: 1 },
    { name: "100%", weight: 1 },
  ],
};

function weightedRandomPick(items) {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;

  for (const item of items) {
    if (random < item.weight) {
      return item;
    }
    random -= item.weight;
  }

  return items[items.length - 1];
}

export function generateThreshScenario() {
  const threshFactors = {
    starters: [
      { name: "5L/5M", weight: 1 },
      { name: "6H", weight: 1 },
      { name: "4H", weight: 1.5 },
      { name: "2H", weight: 1 },
      { name: "Ghoul", weight: 1 },
    ],
    lanternState: [
      { name: "Held", weight: 1 },
      { name: "In Front", weight: 1 },
      { name: "Behind", weight: 1 },
    ],
    adjustmentFn: (scenario) => {
      if (scenario.starter === "2H") {
        scenario.opponentState = "Airborne";
      }
      if (scenario.starter === "4H") {
        scenario.opponentState = "Grounded";
      }
      if (scenario.starter === "6H") {
        scenario.opponentState = "Grounded";
      }
      if (scenario.starter === "Ghoul") {
        scenario.opponentState = "Grounded";
      }
      return scenario;
    },
    printAdditionalInfoFn: (scenario) => {
      console.log("\tLantern state:", scenario.lanternState);
    },
  };

  const randomOpponentState = weightedRandomPick(baseFactors.opponentState);
  const randomScreenPosition = weightedRandomPick(baseFactors.screenPosition);
  const randomStarter = weightedRandomPick(threshFactors.starters);
  const randomLanternState = weightedRandomPick(threshFactors.lanternState);

  const scenario = {
    starter: randomStarter.name,
    opponentState: randomOpponentState.name,
    lanternState: randomLanternState.name,
    screenPosition: randomScreenPosition.name,
  };

  const adjustedScenario = threshFactors.adjustmentFn(scenario);
  scenario.printAdditionalInfoFn = threshFactors.printAdditionalInfoFn;
  return adjustedScenario;
}
