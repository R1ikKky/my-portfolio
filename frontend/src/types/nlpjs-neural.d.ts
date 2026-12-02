declare module "@nlpjs/neural" {
  export class NeuralNetwork {
    constructor(options: { iterations: number });
    train(examples: { input: Record<string, number>; output: Record<string, number> }[]): void;
    run(input: Record<string, number>): Record<string, number>;
  }
}
