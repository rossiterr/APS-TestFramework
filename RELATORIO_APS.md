# Relatório - APS Testes Automatizados e Adequação de Testes

## 1) Linguagem e framework escolhidos

- **Linguagem:** JavaScript (Node.js)
- **Framework:** Jest

### Justificativa

Escolhi a linguagem JavaScript pois é a que mais se aproxima da tecnologia que utilizo em meu estágio. Com isso, utilizei Jest como framework, onde facilita validações de retorno, exceções e cobertura de caminhos condicionais com boa legibilidade. Além disso, ele é amplamente utilizado na industria.

---

## 2) Classes de equivalência identificadas (técnicas funcionais)

As entradas relevantes e suas classes de equivalência foram:

### Idade (`age`)

- **Inválida:** `< 16`
- **Válida com revisão manual:** `16..17`
- **Válida sem necessidade de revisão:** `>= 18`

### GPA (`gpa`)

- **Inválida:** `< 0` ou `> 10`
- **Válida com rejeição:** `< 6.0`
- **Válida com revisão manual:** `6.0 <= gpa < 7.0`
- **Válida sem necessidade de revisão:** `>= 7.0`

### Frequência (`attendanceRate`)

- **Inválida:** `< 0` ou `> 100`
- **Válida com rejeição:** `< 75.0`
- **Válida com revisão manual:** `75.0 <= attendance < 80.0`
- **Válida sem necessidade de revisão:** `>= 80.0`

### Cursos obrigatórios (`hasRequiredCourses`)

- `false`: rejeição
- `true`: sem rejeição por este critério

### Histórico disciplinar (`disciplinaryRecord`)

- `true`: rejeição
- `false`: sem rejeição por este critério

---

## 3) Valores limite considerados

Foram priorizados limites das decisões:

- `gpa = 5.9` (fronteira entre rejeição e revisão)
- `gpa = 6.0` (fronteira entre rejeição e revisão)
- `gpa = 6.9` (fronteira entre revisão e aprovação)
- `gpa = 7.0` (fronteira entre revisão e aprovação)
- `attendanceRate = 74.9` (fronteira entre rejeição e revisão)
- `attendanceRate = 75.0` (fronteira entre rejeição e revisão)
- `attendanceRate = 79.9` (fronteira entre revisão e aprovação)
- `attendanceRate = 80.0` (fronteira entre revisão e aprovação)

Também foi exercitada parte da fronteira de idade no fluxo de revisão (`age = 17`) e rejeição (`age = 15`).

---

## 4) Decisões/branches relevantes do código (técnicas estruturais)

Decisões identificadas:

1. `age < 16` / `age <= 17` / caso contrário
2. `gpa < 6.0` / `gpa < 7.0` / caso contrário
3. `attendanceRate < 75.0` / `attendanceRate < 80.0` / caso contrário
4. `!hasRequiredCourses`
5. `disciplinaryRecord`
6. Decisão final por prioridade:
   - se há motivos de rejeição → `REJECTED`
   - senão, se há motivos de revisão → `MANUAL_REVIEW`
   - senão → `APPROVED`
7. Validações de entrada com exceção (`validateInputs`).

---

## 5) Quais testes cobrem essas decisões

Arquivo: `ScholarshipEligibilityEvaluator.test.js`

- **APPROVED:** teste de candidato plenamente elegível
- **MANUAL_REVIEW:** teste com `age=17`
- **REJECTED (motivos diferentes):**
  - idade abaixo do mínimo
  - GPA abaixo do mínimo
  - frequência abaixo do mínimo
  - cursos obrigatórios não concluídos
  - histórico disciplinar
- **Valores limite:**
  - `gpa=5.9`
  - `gpa=6.0`
  - `gpa=6.9`
  - `gpa=7.0`
  - `attendanceRate=74.9`
  - `attendanceRate=75.0`
  - `attendanceRate=79.9`
  - `attendanceRate=80.0`
- **Entradas inválidas:**
  - `gpa=NaN`
  - `attendanceRate=NaN`
- **Fluxo estrutural:** teste que garante prioridade de `REJECTED` sobre `MANUAL_REVIEW` quando ambas condições existem simultaneamente.

---

## 6) Análise de adequação da suíte

A suíte é adequada para o escopo da atividade porque cobre:

- todas as saídas possíveis (`APPROVED`, `REJECTED`, `MANUAL_REVIEW`)
- múltiplos motivos de rejeição em decisões distintas
- validação de entradas inválidas
- principais fronteiras numéricas
- um caminho estrutural de prioridade de decisão final

Isso fornece boa confiança comportamental e estrutural para a lógica atual.

### Resultado de execução atual

Na configuração atual da suíte (com os testes de `NaN` como testes normais), o resultado é:

- **Total:** 18 testes
- **Aprovados:** 16
- **Falhos:** 2

Os dois casos que falham são:

- `entrada inválida: gpa = NaN deveria lançar erro`
- `entrada inválida: attendanceRate = NaN deveria lançar erro`

Essas falhas evidenciam um defeito real no sistema-base: `validateInputs` não bloqueia `NaN`.

---

## 7) Conclusões

1. **Quais classes de equivalência foram identificadas?**
   - Faixas de idade, GPA, frequência, e classes booleanas para cursos/histórico, além de entradas inválidas para GPA/frequência.

2. **Quais valores limite foram considerados?**
   - `gpa=6.0`, `gpa=7.0`, `attendanceRate=75.0`, `attendanceRate=80.0` (e fronteiras de idade exercitadas no fluxo).

3. **Quais decisões importantes do código foram testadas?**
   - Todos os `if/else` principais por regra e a decisão final com prioridade de rejeição.

4. **A suíte pode ser considerada adequada? Por quê?**
   - Sim,  pois cobre saídas, fronteiras, entradas inválidas e caminhos relevantes; além disso, conseguiu revelar defeito real de validação (`NaN`) por meio de testes falhos.

5. **Que tipos de falhas ainda poderiam passar despercebidos?**
   - Falhas em requisitos não modelados, combinações raras não testadas e regressões futuras fora das premissas atuais.