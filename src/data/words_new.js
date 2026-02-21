Você atuará como um curador de conteúdo musical.O objetivo é criar um banco de dados para um app de batalha de karaokê com foco em músicas brasileiras populares.

🎯 O Objetivo
Gerar um JSON contendo entre 300 e 500 palavras comuns em letras de músicas nacionais, acompanhadas de exemplos reais.

📋 Critérios de Seleção e Validação
Exatidão: A palavra chave deve estar obrigatoriamente na letra da música.Não use associação por tema(ex: se a palavra é "Cerveja", a música deve dizer "cerveja", não apenas "beber").

  Verificação: Utilize o site letras.mus.br como referência absoluta.

    Diversidade: Misture MPB, Rock, Sertanejo, Samba, Axé, Pop e Funk.

      Popularidade: Escolha músicas consagradas que o público costuma conhecer em karaokês.

🛠 Formato de Saída(JSON)
Cada objeto deve conter a palavra e um array de objetos para as músicas, incluindo o trecho(snippet):

[
  {
    "palavra": "Cerveja",
    "musicas": [
      {
        "titulo_artista": "Garçom - Reginaldo Rossi",
        "trecho": "Aqui na mesa de um bar, bebendo cerveja, sua imagem aparece"
      },
      {
        "titulo_artista": "Vai Vadiar - Zeca Pagodinho",
        "trecho": "Deixou o meu lar, pra viver de orgia, bebendo cerveja com a vadiagem"
      }
    ]
  }
]

🚦 Regras de Execução
Apresente primeiro uma nova amostra de 5 palavras com 3 a 4 músicas cada, seguindo rigorosamente este novo formato.

Após meu "OK", geraremos a lista completa em blocos de 30 palavras para evitar erros de processamento e garantir a qualidade dos trechos.