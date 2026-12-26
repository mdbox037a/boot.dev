export function estimateResponseTime(promptLength = 100, modelType = "text") {
  let resTime = 0.0;
  if (modelType === "text") {
    resTime = 2 + 0.01 * promptLength;
  } else if (modelType === "image") {
    resTime = 5 + 0.02 * promptLength;
  } else if (modelType === "code") {
    resTime = 3 + 0.05 * promptLength;
  }

  return Math.round(resTime);
}
