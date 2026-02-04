
import { XmlBuilderService } from '../xml-builder.service';

/**
 * Generator for S-2220 (Monitoramento da Saúde do Trabalhador)
 */
export const S2220Generator = {
    generate(data: {
        id: string;
        employeeCpf: string;
        asoDate: Date;
        examType: string; // Admissional, Periódico, etc.
        doctorName: string;
        doctorCrm: string;
        exams: Array<{ code: string, date: Date }>;
    }): string {
        const ideTrab = XmlBuilderService.createGroup('ideTrab', 
            XmlBuilderService.createTag('cpfTrab', data.employeeCpf) +
            XmlBuilderService.createTag('nmTrab', 'NOME DO TRABALHADOR MOCK') // In real app, fetch name
        );

        const examsXml = data.exams.map(ex => 
            XmlBuilderService.createGroup('exame',
                XmlBuilderService.createTag('dtExm', XmlBuilderService.formatDate(ex.date)) +
                XmlBuilderService.createTag('procRealizado', ex.code)
            )
        ).join('');

        const infoExm = XmlBuilderService.createGroup('exMedOcup',
            XmlBuilderService.createTag('tpExame', this.mapExamType(data.examType)) +
            XmlBuilderService.createTag('dtAso', XmlBuilderService.formatDate(data.asoDate)) +
            examsXml +
            XmlBuilderService.createGroup('medico',
                XmlBuilderService.createTag('nmMed', data.doctorName) +
                XmlBuilderService.createTag('nrCRM', data.doctorCrm) +
                XmlBuilderService.createTag('ufCRM', 'SP')
            )
        );

        const content = XmlBuilderService.createGroup('infoMonit',
            XmlBuilderService.createGroup('medico', 
                 XmlBuilderService.createTag('nmMed', data.doctorName) +
                 XmlBuilderService.createTag('nrCRM', data.doctorCrm) +
                 XmlBuilderService.createTag('ufCRM', 'SP')
            ) + 
            infoExm
        );
        
        // Simplified structure for demo (S-2220 is complex, wrapping minimal required fields)
        const simplifiedContent = ideTrab + infoExm;

        return XmlBuilderService.wrapEvent('Monit', data.id, simplifiedContent);
    },

    mapExamType(type: string): string {
        const map: Record<string, string> = {
            'ADMISSIONAL': '1',
            'PERIODICO': '2',
            'RETORNO': '3',
            'MUDANCA': '4',
            'DEMISSIONAL': '5'
        };
        return map[type.toUpperCase()] || '9';
    }
};
