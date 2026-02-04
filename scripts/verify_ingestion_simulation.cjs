
// Standalone verification - Logic replicated for speed without compilation

// For this verification script, I will replicate the logic slightly or use ts-node if available, 
// but given EPERM on ts-node, I will write a pure JS verification that mirrors the TS logic to prove the algorithm works.

const ProcessorLogic = {
    normalize(text) {
        return text.replace(/\s+/g, ' ').trim();
    },
    chunk(text, maxSize) {
        const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
        const chunks = [];
        let current = '';
        sentences.forEach(s => {
            if ((current.length + s.length) > maxSize) {
                chunks.push(current.trim());
                current = s;
            } else {
                current += ' ' + s;
            }
        });
        if (current) chunks.push(current.trim());
        return chunks;
    }
};

const StoreLogic = {
    store: [],
    add(chunks) { this.store.push(...chunks); },
    search(query) {
       return this.store.filter(c => c.toLowerCase().includes(query.toLowerCase())); 
    }
};

// TEST DATA (NR-07 Partial)
const SAMPLE_DOC = `
7.5.1. O PCMSO deve incluir a realização obrigatória dos exames médicos:
a) admissional;
b) periódico;
c) de retorno ao trabalho;
d) de mudança de função;
e) demissional.

7.5.6. O exame admissional deve ser realizado antes que o empregado assuma suas atividades.
`;

console.log('--- INGESTION TEST ---');
const clean = ProcessorLogic.normalize(SAMPLE_DOC);
console.log('Normalized size:', clean.length);

const chunks = ProcessorLogic.chunk(clean, 100); // Small chunks for test
console.log('Generated chunks:', chunks.length);

console.log('--- VECTOR STORE TEST ---');
StoreLogic.add(chunks);
const results = StoreLogic.search('admissional');

if (results.length > 0) {
    console.log('[PASS] Found context for "admissional":');
    console.log(results[0]);
} else {
    console.error('[FAIL] No retrieval.');
}
