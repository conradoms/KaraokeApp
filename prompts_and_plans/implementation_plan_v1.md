# Karaoke Battle — Novas Features

Três features interconectadas: reestruturação de grupos, banco de palavras/músicas expandido, e timer de 30 segundos com beep.

## User Review Required

> [!IMPORTANT]
> **Banco de 500+ palavras PT e 200+ palavras EN com 4 músicas cada**: Isso resulta em um arquivo `words.js` grande (~3000+ entradas de músicas). Vou buscar palavras reais com músicas populares reais de vários gêneros (MPB, Sertanejo, Pop, Rock, Funk, Pagode, etc para PT; Pop, Rock, R&B, Country, etc para EN). O arquivo ficará extenso mas é estático e não impacta performance em runtime.

> [!IMPORTANT]
> **Geração de beep sonoro**: Usarei `expo-audio` (substituto do `expo-av` no SDK 54) para tocar um arquivo de áudio de beep. Vou gerar o arquivo de som programaticamente ou incluir um pequeno `.mp3`/`.wav` nos assets.

> [!WARNING]
> **Remoção da seleção de idioma obrigatória**: A seleção "PT/EN" será substituída por um toggle "Incluir músicas em inglês". Por padrão, apenas palavras em português serão usadas. Se o toggle estiver ativo, palavras em inglês também entram no pool.

---

## Proposed Changes

### Feature 1 — Estrutura de Grupos (2 times)

A tela de setup será simplificada: em vez de adicionar N participantes, o usuário só informa o nome de **2 grupos**. O botão "Gerar Palavra" passa a ser global (sem rotação de turnos). O placar exibe os 2 grupos lado a lado.

---

#### [MODIFY] [SetupScreen.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/screens/SetupScreen.js)

- Remover a lógica de adicionar/remover participantes individuais e a `FlatList`
- Substituir por **2 campos de texto** para nome do Grupo 1 e Grupo 2
- Remover seleção de idioma PT/EN e substituir por um **toggle** "Incluir palavras em inglês?"
- O botão "Iniciar Batalha" só habilita quando ambos os campos de grupo estão preenchidos
- `onStartGame` agora envia `{ groups: [{id, name, score}, {id, name, score}], includeEnglish: boolean }`

---

#### [MODIFY] [App.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/App.js)

- Substituir estado `participants` por `groups` (array de 2 objetos `{id, name, score}`)
- Substituir `language` por `includeEnglish` (boolean)
- Ajustar `handleStartGame` e `handleUpdateParticipants` → `handleUpdateGroups`
- Passar `groups` e `includeEnglish` para `GameScreen`

---

#### [MODIFY] [GameScreen.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/screens/GameScreen.js)

- Receber `groups` e `includeEnglish` em vez de `participants` e `language`
- **Remover** lógica de `generatorIndex` (turno individual) — o botão "Gerar Palavra" agora é global
- Ajustar `handleAddPoint` para receber `groupId`
- Remover indicação "Vez de X" — substituir por texto genérico

---

#### [MODIFY] [ScoreBoard.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/components/ScoreBoard.js)

- Receber `groups` em vez de `participants`
- Remover destaque de "VEZ DE GERAR" (não há mais turnos)
- Exibir os 2 grupos lado a lado (design mais amplo, tipo cards de competição)
- Remover prop `currentGeneratorId`

---

### Feature 2 — Banco de Palavras/Músicas Expandido

O arquivo `words.js` será totalmente reescrito com a nova estrutura de dados incluindo músicas associadas. As palavras não devem repetir durante uma partida inteira.

---

#### [MODIFY] [words.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/data/words.js)

- Reescrever com a nova estrutura:
```js
export const words = {
  pt: [
    { palavra: "Amor", musicas: ["Eva - Banda Eva", "Do Seu Lado - Jota Quest", "Exagerado - Cazuza", "Amor I Love You - Marisa Monte"] },
    // ... 500+ entradas
  ],
  en: [
    { palavra: "Rain", musicas: ["Have You Ever Seen the Rain - CCR", "Purple Rain - Prince", "Umbrella - Rihanna", "Set Fire to the Rain - Adele"] },
    // ... 200+ entradas
  ]
};
```
- Cada palavra terá no mínimo 4 músicas associadas reais
- Palavras em PT: variadas (sentimentos, natureza, corpo, ações, objetos, etc.)
- Músicas em PT: MPB, Sertanejo, Pagode, Rock Nacional, Pop, Funk, Axé, Forró
- Palavras em EN: temas universais (emoções, natureza, tempo, relações)
- Músicas em EN: Pop, Rock, R&B, Country, Hip Hop, clássicos e modernos

---

#### [MODIFY] [GameScreen.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/screens/GameScreen.js) *(adicional)*

- Ajustar `generateWord` para trabalhar com o novo formato (objetos em vez de strings)
- Montar o pool de palavras: `words.pt` + (se `includeEnglish` → `words.en`)
- **Não repetir palavras na partida inteira** (em vez de limitar a 30)
- Guardar o `currentWordObj` completo (palavra + músicas) no state

---

#### [NEW] [SongExamplesModal.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/components/SongExamplesModal.js)

- Modal que exibe a lista de músicas de exemplo para a palavra atual
- Botão para abrir o modal aparecerá abaixo da palavra gerada no `GameScreen`
- Design consistente com o `TutorialModal` existente (dark theme, rounded)
- Lista de músicas com ícone de 🎵 ao lado

---

#### [MODIFY] [WordDisplay.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/components/WordDisplay.js)

- Adicionar botão "Ver exemplos de músicas" abaixo da palavra
- Receber `onShowExamples` callback e `musicas` array como props

---

### Feature 3 — Timer de 30 Segundos com Beep

Um countdown visual de 30 segundos inicia quando a palavra é gerada. Ao chegar a 0, um beep sonoro toca.

---

#### [NEW] [CountdownTimer.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/components/CountdownTimer.js)

- Componente circular/visual com countdown de 30 → 0
- Animação de cor (verde → amarelo → vermelho conforme o tempo diminui)
- Props: `isRunning`, `onTimeUp` callback
- Nos últimos 5 segundos, destaque visual (pulsação ou mudança de cor)
- Ao chegar em 0, chama `onTimeUp`

---

#### [NEW] [beep.mp3](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/assets/beep.mp3)

- Arquivo de áudio curto (~1 segundo) com som de beep/buzzer

---

#### [MODIFY] [GameScreen.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/screens/GameScreen.js) *(adicional)*

- Importar e usar `CountdownTimer`
- Ao gerar palavra → iniciar timer
- Ao adicionar ponto ou pular rodada → resetar timer
- Ao timer expirar → tocar beep via `expo-audio` e encerrar a rodada
- Importar `expo-audio` para reproduzir o som

---

#### [MODIFY] [TutorialModal.js](file:///c:/Users/conra/Documents/Projetos/Playground/Antigravity/KaraokeApp/src/components/TutorialModal.js)

- Atualizar os textos do tutorial para refletir as novas regras:
  - Jogo por grupos (não participantes individuais)
  - Timer de 30 segundos
  - Exemplos de músicas disponíveis

---

### Dependência Externa

#### Instalar `expo-audio`

```bash
npx expo install expo-audio
```

Essa é a biblioteca oficial do Expo SDK 54 para reprodução de áudio (substitui o `expo-av` deprecated).

---

## Resumo de Arquivos

| Arquivo | Ação | Descrição |
|---|---|---|
| `SetupScreen.js` | MODIFY | 2 campos de grupo + toggle inglês |
| `App.js` | MODIFY | Estado de groups + includeEnglish |
| `GameScreen.js` | MODIFY | Pool misto, timer, modal exemplos, sem turnos |
| `ScoreBoard.js` | MODIFY | 2 grupos lado a lado, sem destaques de turno |
| `WordDisplay.js` | MODIFY | Botão "ver exemplos" |
| `words.js` | MODIFY | 500 PT + 200 EN com 4+ músicas cada |
| `SongExamplesModal.js` | NEW | Modal com lista de músicas de exemplo |
| `CountdownTimer.js` | NEW | Countdown visual de 30s |
| `beep.mp3` | NEW | Som de beep ao fim do timer |
| `TutorialModal.js` | MODIFY | Atualizar textos do tutorial |

---

## Verification Plan

### Manual Verification (via Expo Go no celular)

1. **Executar o app**:
   ```bash
   npx expo start --tunnel
   ```
   Escanear o QR code com Expo Go.

2. **Testar Setup**:
   - Verificar que existem 2 campos para nomes de grupo
   - Verificar que o toggle "Incluir inglês" está presente e funcional
   - Tentar iniciar sem preencher os nomes → deve exibir alerta
   - Preencher ambos e iniciar → deve navegar para a tela do jogo

3. **Testar Geração de Palavras**:
   - Gerar várias palavras e confirmar que não repetem na mesma partida
   - Ativar "Incluir inglês" e verificar que surgem palavras em inglês também
   - Verificar que o botão "Gerar Palavra" é global (sem rotação de turnos)

4. **Testar Exemplos de Músicas**:
   - Gerar uma palavra e clicar em "Ver exemplos"
   - Confirmar que o modal exibe pelo menos 4 músicas reais associadas

5. **Testar Timer**:
   - Gerar uma palavra e observar o countdown de 30 → 0
   - Confirmar que o beep toca quando o timer chega a 0
   - Confirmar que marcar ponto reseta o timer e passa para a próxima rodada

6. **Testar Placar**:
   - Verificar que os 2 grupos aparecem lado a lado
   - Clicar +1 em cada grupo e confirmar que a pontuação incrementa

> [!TIP]
> Como o app é React Native e depende de device real (som, UI nativa), toda a verificação será manual via Expo Go. Não há testes automatizados configurados no projeto atualmente.
