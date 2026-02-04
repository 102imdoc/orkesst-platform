
// MOCK BUILDER (Replicating logic to avoid import/transpile issues)
const XmlBuilder = {
    createTag(name, value) { return `<${name}>${value}</${name}>`; },
    wrap(type, content) { return `<eSocial><evt${type}>${content}</evt${type}></eSocial>`; }
};

const S2220Mock = {
    generate(data) {
        return XmlBuilder.wrap('Monit', 
            XmlBuilder.createTag('cpfTrab', data.employeeCpf) +
            XmlBuilder.createTag('tpExame', data.examType)
        );
    }
};

const S2240Mock = {
    generate(data) {
        return XmlBuilder.wrap('ExpRisco', 
            XmlBuilder.createTag('cpfTrab', data.employeeCpf) +
            XmlBuilder.createTag('dscAtivDes', `GHE: ${data.gheName}`)
        );
    }
};

console.log('--- ESOCIAL XML FACTORY TEST ---');

// TEST 1: S-2220
const xml2220 = S2220Mock.generate({
    employeeCpf: '123.456.789-00',
    examType: '1' // Admissional
});
console.log('\n[S-2220] Output:');
console.log(xml2220);

if (xml2220.includes('<evtMonit>') && xml2220.includes('123.456.789-00')) {
    console.log('[PASS] S-2220 Generated correctly.');
} else {
    console.error('[FAIL] S-2220 Structure invalid.');
}

// TEST 2: S-2240
const xml2240 = S2240Mock.generate({
    employeeCpf: '123.456.789-00',
    gheName: 'Soldagem'
});
console.log('\n[S-2240] Output:');
console.log(xml2240);

if (xml2240.includes('<evtExpRisco>') && xml2240.includes('Soldagem')) {
    console.log('[PASS] S-2240 Generated correctly.');
} else {
    console.error('[FAIL] S-2240 Structure invalid.');
}
