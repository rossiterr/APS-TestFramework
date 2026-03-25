# Relatório: Testes Automatizados e Adequação de Testes - Rodrigo Rossiter Guimarães Filho

## 1) Linguagem e framework escolhidos

- **Linguagem:** JavaScript (Node.js)
- **Framework:** Jest

### Justificativa

Escolhi a linguagem JavaScript pois é a que mais se aproxima da tecnologia que utilizo em meu estágio. Com isso, utilizei Jest como framework, onde facilita validações de retorno, exceções e cobertura de caminhos condicionais com boa legibilidade. Além disso, ele é amplamente utilizado na industria.

---

## 2) Classes de equivalência identificadas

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

## 3) Valores limite - Teste de Fronteira

Foi priorizado a seguinte fronteira entre rejeição e revisão:

- `attendanceRate = 74.9` 
- `attendanceRate = 75.0` 
- `attendanceRate = 75.1`
- `attendanceRate = 79.9` 
- `attendanceRate = 80.0` 
- `attendanceRate = 80.1`

Vale ressaltar que a fronteira de `attendanceRate` ainda está incompleta, visto que não há testes cobrindo valores inválidos como `attendanceRate` < 0.0 e `attendanceRate` > 100.0.

Também foi exercitada parte da fronteira de idade no fluxo de revisão (`age = 17`) e rejeição (`age = 15`), e também parte da fronteira de gpa (`gpa = 5.9`).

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

Arquivo: `tests/ScholarshipEligibilityEvaluator.test.js`

- **APPROVED:** teste de candidato plenamente elegível
- **MANUAL_REVIEW:** teste com `age=17`
- **REJECTED (motivos diferentes):**
  - idade abaixo do mínimo
  - GPA abaixo do mínimo
  - frequência abaixo do mínimo (teste de fronteira de `attendanceRate=74.9`)
  - cursos obrigatórios não concluídos
  - histórico disciplinar
- **Teste de fronteira:**
  - `attendanceRate=74.9`
  - `attendanceRate=75.0`
  - `attendanceRate=75.1`
  - `attendanceRate=79.9`
  - `attendanceRate=80.0`
  - `attendanceRate=80.1`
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

- **Total:** 15 testes
- **Aprovados:** 13
- **Falhos:** 2

Os dois casos que falham são:

- `entrada inválida: gpa = NaN deveria lançar erro`
- `entrada inválida: attendanceRate = NaN deveria lançar erro`

Essas falhas evidenciam um defeito real no sistema-base: `validateInputs` não bloqueia `NaN`.

---

## 7) Que tipos de falhas ainda poderiam passar despercebidos?

Combinações específicas que não foram testadas juntas, outras falhas a partir de tipos inválidos ou com valores extremos, entre outras.