# **APS – Testes Automatizados e Adequação de Testes**

## **Objetivo**

Aplicar conceitos de teste de software por meio da implementação de uma suíte de testes automatizados, utilizando um framework na linguagem de sua preferência.

A atividade deve integrar:

* técnicas funcionais e estruturais de geração de testes

* análise de adequação da suíte

---

## **Contexto**

Foi disponibilizado um sistema chamado **Scholarship Eligibility Evaluator**, gerado por LLM (podendo ou não conter bugs intencionais 🙂) que determina se um candidato está:

* `APPROVED`

* `REJECTED`

* `MANUAL_REVIEW`

O sistema está disponível em diferentes linguagens. Cada aluno deve escolher:

* uma linguagem

* um framework de teste compatível

---

## **Tarefas**

### **1\. Escolha tecnológica**

Escolher:

* linguagem de programação

* framework de teste (ex: pytest, JUnit, Jest)

---

### **2\. Projeto dos testes**

Os testes devem ser projetados a partir de **duas perspectivas**:

### **Técnicas funcionais**

* classes de equivalência

* análise de valor limite

### **Técnicas estruturais**

* identificação de decisões (if/else) relevantes

* identificação de diferentes fluxos de execução

* criação de testes que exercitem diferentes caminhos do código

---

### **3\. Implementação**

Implementar uma suíte de testes automatizados que cubra:

* casos de `APPROVED`

* casos de `REJECTED`

* casos de `MANUAL_REVIEW`

* entradas inválidas

* valores de fronteira

* diferentes decisões e caminhos do código

---

### **4\. Execução**

Executar os testes e garantir que podem ser reproduzidos facilmente.

---

### **5\. Análise de adequação**

Discutir:

* como os testes foram derivados da especificação (funcional)

* como os testes cobrem a estrutura do código (estrutural)

* limitações da suíte

* por que alta cobertura não garante ausência de defeitos

---

## **Entregáveis**

### **1\. Código dos testes**

---

### **2\. Instruções de execução (README)**

Deve conter:

* como executar os testes

* um comando principal (ex: `pytest`, `mvn test`, `npm test`)

---

### **3\. Relatório (1–3 páginas)**

Deve incluir:

* linguagem e framework escolhidos (com justificativa)

* classes de equivalência identificadas

* valores limite considerados

* decisões/branches relevantes do código

* quais testes cobrem essas decisões

* análise de adequação da suíte

---

## **Requisitos mínimos**

A suíte deve incluir, no mínimo:

* 1 caso de `APPROVED`

* 1 caso de `MANUAL_REVIEW`

* 3 casos de `REJECTED` (por motivos diferentes)

* 2 casos de entrada inválida

* 4 casos de valor limite

* testes que exercitem diferentes decisões do código

---

## **Critérios de avaliação**

* Uso de técnicas funcionais (20%)

* Uso de técnicas estruturais (30%)

* Implementação da suíte (20%)

* Análise de adequação (20%)

* Execução e reprodutibilidade (10%)

---

## **Observações**

* Não é permitido alterar a lógica do sistema-base

* O foco da atividade é **teste**, não implementação

* Quantidade de testes não garante qualidade

* A suíte deve refletir tanto a especificação quanto a estrutura do código

---

## **Perguntas para o relatório**

1. Quais classes de equivalência foram identificadas?

2. Quais valores limite foram considerados?

3. Quais decisões importantes do código foram testadas?

4. A suíte pode ser considerada adequada? Por quê?

5. Que tipos de falhas ainda poderiam passar despercebidos?

