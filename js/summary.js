// Resumos científicos exibidos nos diálogos.
const summaries = {
    2024: `<h2 id="summary-title">Aprimoramento da segurança de operação do protótipo de monitoramento de parâmetros da água em tempo real</h2><p>O WAITS (Water Quality Information System) é desenvolvido em parceria entre o IFRS Campus Porto Alegre, o Grêmio Náutico União e o Cégep de Sherbrooke desde 2012. A proposta é construir uma solução autônoma e sustentável para acompanhamento de parâmetros físicos e químicos da água, apoiando o planejamento e a gestão dos recursos hídricos.</p><h3>Como funciona o protótipo</h3><p>O sistema integra sensores multiparâmetros, alimentação por bateria fotovoltaica e comunicação sem fios LoRa. A Internet das Coisas permite coletar e transmitir informações ambientais em tempo real.</p><h3>Por que monitorar em tempo real?</h3><p>O acompanhamento de ambientes aquáticos fornece subsídios para o planejamento e a gestão de recursos hídricos. A transmissão remota permite que as informações coletadas sejam disponibilizadas sem depender exclusivamente de uma leitura presencial. A autonomia energética e a comunicação de longa distância integram a proposta do WAITS; o trabalho não apresenta indicadores quantitativos de autonomia ou alcance.</p><h3>Segurança e resistência</h3><p>O trabalho investigou os riscos de infiltração, comprometimento das baterias e superaquecimento. Foram estudados sensores identificados no resumo como Lm32 e DHT11, integrados ao NodeMCU ESP8266, para avaliar a viabilidade de alertas preventivos de umidade e temperatura pela mesma interface de comunicação dos parâmetros da água.</p><p>A metodologia foi qualitativa e exploratória. A pesquisa concentrou-se no estudo da plataforma e na viabilidade de novos módulos, com o objetivo de ampliar a adaptabilidade e a resistência do equipamento. A proposta de alertas busca tornar os problemas internos perceptíveis pela interface de comunicação já utilizada pelo protótipo.</p><h3>Limitações e continuidade</h3><p>As enchentes de 2024 provocaram a perda de grande parte do PoaLab e comprometeram a implementação final. O trabalho previa a continuidade de recortes, impressões e testes com novos equipamentos; o resumo não confirma a implantação definitiva dos sensores.</p><p class="source">Fonte: Oliveira, Santana, Kapusta, Miletto, Gagnon e Peres. SICT Res., v. 13, dezembro de 2024. ISSN 2594-7893.</p>`,
    2025: `<h2 id="summary-title">Monitoramento de parâmetros físicos e químicos da água superficial na Ilha do Pavão</h2><p>A degradação da qualidade das águas superficiais torna importante o acompanhamento de corpos hídricos para avaliação ambiental e gestão dos recursos naturais. O estudo buscou contribuir para uma base de dados ambientais do outono de 2025 no Delta do Jacuí.</p><h3>Metodologia</h3><p>Foram realizadas coletas em abril, maio e junho de 2025 em dois pontos da Ilha do Pavão: leste (P1) e oeste (P2). As determinações foram feitas em triplicata com equipamentos portáteis: multiparâmetro AK88 para pH, oxigênio dissolvido, condutividade elétrica e temperatura; turbidímetro DLT-W para turbidez. Esta pesquisa não apresenta medições do protótipo autônomo WAITS.</p><h3>O que foi acompanhado</h3><p>O estudo reuniu cinco parâmetros físicos e químicos, permitindo comparar as condições observadas nos dois pontos ao longo dos três meses. As repetições de cada determinação integram a metodologia de coleta; a pesquisa foi caracterizada como exploratória e aplicada.</p><h3>Resultados observados</h3><p>Em abril, o P1 apresentou oxigênio dissolvido de 5,1 mg/L, pH 6,0, condutividade de 125,0 µS/cm e turbidez de 9,9 NTU. O P2 apresentou oxigênio dissolvido de 6,2 mg/L, pH 6,6 e saturação de oxigênio de 73,7%. Em abril, observou-se também tendência de maior condutividade e menores valores de oxigênio dissolvido, pH e turbidez em relação a maio e junho. Em maio, os parâmetros foram semelhantes entre os pontos.</p><p>Em junho, o P1 apresentou oxigênio dissolvido de 7,2 mg/L, pH 7,0, condutividade de 96,4 µS/cm e turbidez de 37,2 NTU. No P2, os valores foram 7,7 mg/L, 7,3, 78,8 µS/cm e 34,1 NTU, respectivamente.</p><h3>Interpretação e limites</h3><p>A maior condutividade observada no lado leste foi apontada como possivelmente associada ao aporte de matéria orgânica no Canal Navegantes. Os resultados são parciais: testes estatísticos ainda estavam previstos para avaliar a significância das diferenças. O estudo destaca a relevância de equipamentos portáteis para acompanhar tendências ambientais.</p><p class="source">Fonte: Baumart, Silveira, Milletto, Peres e Kapusta. SICT Res., v. 14, novembro de 2025. ISSN 2594-7893.</p>`
};
// Abre o resumo e restaura o foco ao fechar.
const modal = document.querySelector('#summary');
let library, previous;
import('https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm').then(m => library = m).catch(() => {
});
document.querySelectorAll('[data-summary]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    previous = a;
    document.querySelector('#summary-content').innerHTML = summaries[a.dataset.summary] + `<div class="summary-actions"><a class="button" href="#publicacoes" id="go-publications">Ir para publicações ↓</a></div>`;
    document.querySelector("#go-publications").onclick = () => {
        previous = null;
        modal.close();
        requestAnimationFrame(() => document.querySelector("#publicacoes").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
    };
    modal.showModal();
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (library && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        library.animate(modal, { opacity: [0, 1], scale: [.96, 1] }, { duration: .3 });
}));
document.querySelector('#summary-close').onclick = () => modal.close();
modal.addEventListener('click', e => {
    if (e.target === modal)
        modal.close();
});
modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    previous?.focus();
});
