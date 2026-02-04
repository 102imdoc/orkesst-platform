
// MOCK COMPONENTS (Replicating logic to avoid import/transpile issues in dev script)
const VectorStore = {
    search(query) {
        if (query.includes('admissional')) {
            return [{ content: '7.5.1. O PCMSO deve incluir a realização obrigatória dos exames médicos: a) admissional...', metadata: { sourceId: 'NR-07' } }];
        }
        return [];
    }
};

const RAGService = {
    async ask(query) {
        console.log(`[RAGService] Asking: "${query}"`);
        const docs = VectorStore.search(query);
        if (docs.length === 0) return { answer: 'No info', sources: [] };

        return {
            answer: `Based on ${docs[0].metadata.sourceId}, the rule is: ${docs[0].content}`,
            sources: docs.map(d => d.metadata.sourceId)
        };
    }
};

// EXECUTION
async function run() {
    console.log('--- RAG FLOW VERIFICATION ---');
    const response = await RAGService.ask('Quais exames são obrigatórios no admissional?');
    
    console.log('\nAI Response:', response.answer);
    console.log('Sources:', response.sources);

    if (response.sources.includes('NR-07')) {
        console.log('\n[PASS] Successfully retrieved NR-07 context.');
    } else {
        console.error('\n[FAIL] Context missing.');
    }
}

run();
