// Catálogo de fotografias e informações de cada registro.
const photos = [
    {
        "src": "img/foto-01.webp",
        "title": "Equipe em laboratório",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "lab"
    },
    {
        "src": "img/foto-02.webp",
        "title": "Vista da água e da margem",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-03.webp",
        "title": "Paisagem com plataforma flutuante",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-04.webp",
        "title": "Vista do ambiente aquático",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-05.webp",
        "title": "Plataforma junto à margem",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-06.webp",
        "title": "Atividade junto à água",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-07.webp",
        "title": "Materiais de trabalho à margem",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-08.webp",
        "title": "Atividade junto ao cais",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-09.webp",
        "title": "Vista da cidade a partir da água",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-10.webp",
        "title": "Registro de atividade no cais",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-11.webp",
        "title": "Vegetação aquática",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-12.webp",
        "title": "Aves junto à margem",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-13.webp",
        "title": "Atividade e materiais no cais",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-14.webp",
        "title": "Vegetação e paisagem aquática",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/foto-15.webp",
        "title": "Detalhe da plataforma",
        "group": "brasil",
        "credit": "Acervo brasileiro",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-01.webp",
        "title": "Atividade em laboratório",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "lab"
    },
    {
        "src": "img/acervo/registro-02.webp",
        "title": "Vista de edifício",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-03.webp",
        "title": "Trabalho em laboratório",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "lab"
    },
    {
        "src": "img/acervo/registro-04.webp",
        "title": "Apresentação em sala",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "sala"
    },
    {
        "src": "img/acervo/registro-05.webp",
        "title": "Atividade junto à água",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-06.webp",
        "title": "Trabalho com equipamentos",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-07.webp",
        "title": "Vista da margem",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-08.webp",
        "title": "Vegetação e água",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-09.webp",
        "title": "Grupo em laboratório",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "lab"
    },
    {
        "src": "img/acervo/registro-10.webp",
        "title": "Registro em grupo",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-11.webp",
        "title": "Registro ao ar livre",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-12.webp",
        "title": "Grupo junto à entrada",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-13.webp",
        "title": "Equipamentos junto à água",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-14.webp",
        "title": "Equipe sobre plataforma",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-15.webp",
        "title": "Atividade sobre plataforma",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-16.webp",
        "title": "Registro em trilha",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-17.webp",
        "title": "Ambiente de laboratório",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "lab"
    },
    {
        "src": "img/acervo/registro-18.webp",
        "title": "Apresentação em sala",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "sala"
    },
    {
        "src": "img/acervo/registro-19.webp",
        "title": "Registro em grupo",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-20.webp",
        "title": "Apresentação ClouDIA",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "sala"
    },
    {
        "src": "img/acervo/registro-21.webp",
        "title": "Atividade ao ar livre",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-22.webp",
        "title": "Trabalho em equipe",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "lab"
    },
    {
        "src": "img/acervo/registro-23.webp",
        "title": "Atividade na margem",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-24.webp",
        "title": "Grupo em mirante",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-25.webp",
        "title": "Registro em grupo ao ar livre",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-26.webp",
        "title": "Paisagem de montanha",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-27.webp",
        "title": "Registro coletivo",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-28.webp",
        "title": "Equipe junto à plataforma",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-29.webp",
        "title": "Trabalho na plataforma",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-30.webp",
        "title": "Manuseio de equipamentos na água",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-31.webp",
        "title": "Atividade de campo",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-32.webp",
        "title": "Equipe sobre o cais",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-33.webp",
        "title": "Trabalho na plataforma flutuante",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-34.webp",
        "title": "Equipe junto à água",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-35.webp",
        "title": "Atividade na plataforma",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-36.webp",
        "title": "Vista do cais",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "rio"
    },
    {
        "src": "img/acervo/registro-37.webp",
        "title": "Registro ao ar livre",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-38.webp",
        "title": "Vista panorâmica",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    },
    {
        "src": "img/acervo/registro-39.webp",
        "title": "Registro ao ar livre",
        "group": "canada",
        "credit": "Acervo do intercâmbio canadense",
        "theme": "memoria"
    }
];
