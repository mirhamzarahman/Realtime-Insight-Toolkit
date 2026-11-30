
/**
 * Data Alignment Engine
 *
 * Checks whether values follow an alternating parity structure.
 * Returns the minimum swaps required to correct the arrangement.
 *
 * Returns -1 if correction is impossible.
 */

export function getMinimumParitySwaps(values) {
    let misplacedEven = 0;
    let misplacedOdd = 0;

    for (let index = 0; index < values.length; index++) {
        const value = values[index];

        if (!Number.isInteger(value) || value < 0) {
            throw new TypeError("Values must be non-negative integers.");
        }

        const indexParity = index % 2;
        const valueParity = value % 2;

        if (indexParity !== valueParity) {
            if (indexParity === 0) {
                misplacedEven++;
            } else {
                misplacedOdd++;
            }
        }
    }

    if (misplacedEven !== misplacedOdd) {
        return -1;
    }

    return misplacedEven;
}
