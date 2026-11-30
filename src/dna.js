
/**
 * DNA Pattern Monitor
 *
 * Detects recurring DNA sequences of 10 characters.
 * Supports continuous input through append().
 */

export class DnaSequenceMonitor {
    constructor(windowSize = 10) {
        if (!Number.isInteger(windowSize) || windowSize < 1) {
            throw new TypeError("Window size must be a positive integer.");
        }

        this.windowSize = windowSize;
        this.seen = new Set();
        this.reported = new Set();
        this.recentCharacters = "";
    }

    append(chunk) {
        if (!/^[ACGT]*$/.test(chunk)) {
            throw new TypeError("DNA data can contain only A, C, G, and T.");
        }

        const combined = this.recentCharacters + chunk;
        const newlyRepeated = [];

        for (
            let i = 0;
            i <= combined.length - this.windowSize;
            i++
        ) {
            const pattern = combined.slice(
                i,
                i + this.windowSize
            );

            if (this.seen.has(pattern)) {
                if (!this.reported.has(pattern)) {
                    this.reported.add(pattern);
                    newlyRepeated.push(pattern);
                }
            } else {
                this.seen.add(pattern);
            }
        }

        // Preserve enough characters to detect patterns
        // that cross the next incoming chunk boundary.
        this.recentCharacters = combined.slice(
            -(this.windowSize - 1)
        );

        return newlyRepeated;
    }
}

/**
 * Convenience function for processing a complete sequence.
 */
export function findRepeatedDnaSequences(sequence) {
    const monitor = new DnaSequenceMonitor();

    return monitor.append(sequence);
}
