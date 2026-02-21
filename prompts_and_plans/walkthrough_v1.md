# Karaoke Battle — Novas Features Implementadas

As novas funcionalidades transformam o jogo em uma competição dinâmica entre times, com suporte a exemplos de músicas reais e um timer de pressão para garantir o ritmo da brincadeira.

## 🚀 Principais Mudanças

### 👥 Batalha de Grupos
- **Nomes de Grupos**: No setup, agora você define o nome de dois times (ex: Time Vermelho vs Time Azul).
- **Geração Global**: Não há mais turnos individuais. O botão de "Gerar Palavra" é compartilhado.
- **Placar VS**: O placar foi redesenhado para exibir os dois grupos lado a lado com um separador "VS".

### 📚 Banco de Dados Gigante e Exemplos
- **500+ Palavras em Português**: Seleção vasta de verbos, sentimentos e objetos.
- **200+ Palavras em Inglês**: Opção de ativar músicas internacionais no setup.
- **Dicas Reais**: Cada palavra possui pelo menos 4 músicas reais associadas (MPB, Sertanejo, Pop, Rock, etc.).
- **Modal de Exemplos**: Ficou na dúvida? Clique em "Ver exemplos de músicas" para ver as sugestões.

### ⏱️ Timer de 30 Segundos
- **Cronômetro Visual**: Ao gerar a palavra, o timer inicia automaticamente.
- **Feedback de Cor**: O timer muda de cor (verde -> amarelo -> vermelho) conforme o tempo acaba.
- **Beep de Finalização**: Quando o tempo zera, um som de buzzer (beep) avisa que a rodada acabou.

---

## 🛠️ O que foi verificado

### Código e Estrutura
- [x] Refatoração do `words.js` em múltiplos arquivos para suportar a carga de dados.
- [x] Integração da biblioteca `expo-audio` para o som do timer.
- [x] Lógica de não-repetição de palavras para toda a sessão do jogo.

### Componentes de UI
- [x] **SetupScreen**: Novos inputs de grupo e toggle de idioma.
- [x] **ScoreBoard**: Layout horizontal "VS".
- [x] **CountdownTimer**: Animação de progresso e transição de cores.
- [x] **SongExamplesModal**: Lista de sugestões com ícones.

---

## ✅ Arquivo de Som Gerado

Gerei automaticamente um arquivo `beep.wav` sintético na pasta `assets/`. O código já está configurado para utilizá-lo. Você não precisa baixar nada!

---

## Estrutura de Pastas Atualizada
Também criei a pasta `prompts_and_plans/` na raiz do projeto com a versão v1 do plano de implementação conforme solicitado!
