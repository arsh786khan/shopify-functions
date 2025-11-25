// @ts-check


/**
 * @typedef {import("../generated/api").CartTransformRunInput} CartTransformRunInput
 * @typedef {import("../generated/api").CartTransformRunResult} CartTransformRunResult
 */


/**
 * @type {CartTransformRunResult}
 */
const NO_CHANGES = {
  operations: [],
};


/**
 * Build an update operation that sets a fixed price per unit for a cart line.
 * @param {string} cartLineId
 * @param {string} amountDecimal
 */
function buildFixedPriceUpdateOperation(cartLineId, amountDecimal) {
  return {
    lineUpdate: {
    cartLineId,
      price: {
        adjustment: {
          fixedPricePerUnit: {
            amount: amountDecimal,
          },
        },
      },
    },
  };
}


/**
 * @param {CartTransformRunInput} input
 * @returns {CartTransformRunResult}
 */
export function cartTransformRun(input) {
 const lines = input?.cart?.lines ?? [];


 if (!lines.length) {
   return NO_CHANGES;
 }


 // For now, change the price of the first cart line to a fixed amount (e.g. 10.00 in presentment currency).
 const firstLine = lines[0];
 const operation = buildFixedPriceUpdateOperation(firstLine.id, "10.00");


 return {
  operations: [operation],
 };
};