
const AiCostService = {
    calculateTransactionCost(model, tokens) {
        // Mock pricing: GPT-4 = $0.03 / 1k input
        const pricing = {
            'GPT-4-TURBO': { input: 0.00001, output: 0.00003 },
            'GPT-3.5-TURBO': { input: 0.000001, output: 0.000002 }
        };
        const rates = pricing[model] || pricing['GPT-3.5-TURBO'];
        
        // Simplified: assuming split is 50/50 for this test
        const inputTokens = Math.ceil(tokens / 2);
        const outputTokens = Math.ceil(tokens / 2);
        
        const cost = (inputTokens * rates.input) + (outputTokens * rates.output);
        const marginFactor = 1.6; // 60% margin
        const price = cost * marginFactor;
        
        return { cost, price, margin: price - cost };
    }
};

function run() {
    console.log('--- FINOPS VERIFICATION ---');
    const scenarios = [
        { model: 'GPT-4-TURBO', tokens: 1000 },
        { model: 'GPT-3.5-TURBO', tokens: 5000 }
    ];

    scenarios.forEach(s => {
        const result = AiCostService.calculateTransactionCost(s.model, s.tokens);
        console.log(`Model: ${s.model}, Tokens: ${s.tokens}`);
        console.log(`  - Cloud Cost: $${result.cost.toFixed(6)}`);
        console.log(`  - Client Price: $${result.price.toFixed(6)}`);
        console.log(`  - Net Margin: $${result.margin.toFixed(6)}`);
        
        if (result.price > result.cost) {
            console.log('  [PASS] Margin is positive');
        } else {
            console.error('  [FAIL] Negative or zero margin');
        }
    });
}

run();
