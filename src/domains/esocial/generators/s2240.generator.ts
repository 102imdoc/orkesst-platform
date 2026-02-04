
import { XmlBuilderService } from '../xml-builder.service';

/**
 * Generator for S-2240 (Condições Ambientais do Trabalho - Agentes Nocivos)
 */
export const S2240Generator = {
    generate(data: {
        id: string;
        employeeCpf: string;
        startDate: Date;
        gheName: string;
        risks: Array<{ code: string, description: string }>;
    }): string {
        const ideTrab = XmlBuilderService.createGroup('ideTrab', 
            XmlBuilderService.createTag('cpfTrab', data.employeeCpf)
        );

        const infoAmb = XmlBuilderService.createGroup('infoAmb',
            XmlBuilderService.createGroup('localAmb',
                XmlBuilderService.createTag('tpInsc', '1') +
                XmlBuilderService.createTag('nrInsc', '00000000000000')
            )
        );

        const agNocXml = data.risks.map(risk => 
            XmlBuilderService.createGroup('agNoc',
                XmlBuilderService.createTag('codAgNoc', risk.code) +
                XmlBuilderService.createTag('dscAgNoc', risk.description) +
                XmlBuilderService.createTag('tpAval', '1') // Quantitativo (Mock)
            )
        ).join('');

        const infoAtiv = XmlBuilderService.createGroup('infoAtiv', 
            XmlBuilderService.createTag('dscAtivDes', `Trabalhador alocado no GHE: ${data.gheName}`)
        );

        const content = ideTrab + 
            XmlBuilderService.createGroup('infoExpRisco',
                XmlBuilderService.createTag('dtIniCondicao', XmlBuilderService.formatDate(data.startDate)) +
                infoAmb +
                infoAtiv +
                agNocXml
            );

        return XmlBuilderService.wrapEvent('ExpRisco', data.id, content);
    }
};
