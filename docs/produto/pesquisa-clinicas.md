# Pesquisa de Mercado — Clínicas de Estética

**Projeto:** BellaData · **Checkpoint:** 02 (Discovery)
**Tempo estimado:** 5 minutos · **17 perguntas**
**Papel de quem responde:** `[ ] Gestor(a) / Administrador(a)` · `[ ] Recepção` · `[ ] Profissional / Esteticista`

---

## Perfil

**1. Quantos profissionais atendem na clínica?**
- [ ] 1
- [ ] 2–5
- [ ] 6–10
- [ ] Mais de 10

**2. A clínica realiza procedimentos invasivos (preenchimento, toxina botulínica, microagulhamento etc.)?**
- [ ] Sim *(direciona para a questão 10 após a documentação)*
- [ ] Não *(pode pular a questão 10)*

---

## Agendamento e faltas

**3. Como os agendamentos são feitos hoje?** *(marque todos que se aplicam)*
- [ ] Agenda de papel
- [ ] Planilha (Excel, Google Sheets)
- [ ] WhatsApp / telefone com anotação manual
- [ ] Sistema ou aplicativo para clínicas
- [ ] Outro: __________

**4. Já aconteceu de dois pacientes serem marcados no mesmo horário do mesmo profissional?**
- [ ] Nunca
- [ ] Raramente (menos de 1× por mês)
- [ ] Às vezes (1–4× por mês)
- [ ] Com frequência (mais de 4× por mês)

**5. Em média, nos últimos meses, qual é a taxa de pacientes que faltam sem avisar?**
- [ ] Menos de 5%
- [ ] Entre 5% e 15%
- [ ] Entre 15% e 30%
- [ ] Mais de 30%
- [ ] Não sei informar *(se marcar esta opção, responda abaixo)*
  - **Percepção sobre as faltas sem aviso:**
  - [ ] Ocorrem pouco (raramente atrapalha a agenda)
  - [ ] Ocorrem com frequência moderada
  - [ ] Ocorrem muito (é um problema recorrente)

**6. A clínica faz confirmação de presença antes do atendimento? Se sim, como?**
- [ ] Sim, por WhatsApp
- [ ] Sim, por telefone
- [ ] Sim, por SMS / sistema automático
- [ ] Sim, por mais de um canal
- [ ] Não fazemos confirmação
- [ ] Outro: __________

**7. Quando o paciente avisa que não vai, o que acontece com o horário?**
- [ ] Fica vazio
- [ ] Tentamos encaixar outro paciente
- [ ] Remarcamos para outro dia
- [ ] Outro: __________

---

## Documentação e contratos

**8. Como a ficha do paciente (anamnese) é registrada?**
- [ ] Papel
- [ ] Documento digital (Word, PDF)
- [ ] Sistema próprio
- [ ] Não fazemos anamnese formal

**9. A clínica registra fotos de antes e depois (para acompanhamento/prontuário)?**
- [ ] Sim, sempre
- [ ] Às vezes
- [ ] Não

**10. *(Se realiza procedimentos invasivos)* Como os contratos/termos para procedimentos invasivos são feitos hoje?**
- [ ] Papel impresso, assinado à caneta
- [ ] Assinatura digital em sistema ou app
- [ ] Não usamos contratos formais

---

## Validação da proposta

> *"Estamos desenvolvendo um app web (abre no navegador, sem baixar na loja) para clínicas de estética com: agenda online sem marcação duplicada, lembrete automático 24h antes por WhatsApp com confirmação Sim/Não, prontuário com fotos, e contrato com assinatura digital na tela do celular."*

**11. Qual funcionalidade resolveria o maior problema da sua clínica?**
- [ ] Agenda sem marcação duplicada
- [ ] Lembrete automático com confirmação de presença
- [ ] Prontuário digital com fotos antes/depois
- [ ] Contrato com assinatura digital
- [ ] Nenhuma dessas

**12. Falta alguma funcionalidade que você consideraria essencial?**

> __________

---

## Assistente de IA no WhatsApp

> *"Estamos incluindo um assistente de IA no WhatsApp para os profissionais da clínica. Entre um atendimento e outro, o profissional pode perguntar pelo WhatsApp coisas como 'Quem é meu próximo cliente?', 'Qual procedimento das 15h?' ou 'Como está minha agenda hoje?' e receber a resposta na hora, sem precisar abrir o sistema."*

**13. Entre um atendimento e outro, como o profissional consulta a agenda ou informações do próximo cliente?**
- [ ] Abre o sistema no computador da clínica
- [ ] Abre o sistema no celular
- [ ] Pergunta à recepção (pessoalmente, WhatsApp ou telefone)
- [ ] Consulta a agenda de papel
- [ ] Outro: __________

**14. Esse assistente no WhatsApp seria útil para os profissionais da sua clínica?**
- [ ] Muito útil
- [ ] Útil
- [ ] Indiferente
- [ ] Pouco útil ou desnecessário

**15. Que tipo de informação o profissional mais precisaria consultar rapidamente?** *(marque todas que se aplicam)*
- [ ] Agenda do dia (horários e clientes)
- [ ] Qual procedimento será realizado
- [ ] Se o cliente confirmou presença
- [ ] Histórico do cliente (atendimentos anteriores)
- [ ] Outro: __________

---

## Adoção

**16. Se esse app existisse hoje, você usaria?**
- [ ] Com certeza
- [ ] Provavelmente sim
- [ ] Talvez
- [ ] Provavelmente não
- [ ] Certamente não

**17. Quanto a clínica pagaria por mês (valor total da assinatura) por esse tipo de solução?**
- [ ] Até R$ 99
- [ ] R$ 100–199
- [ ] R$ 200–399
- [ ] R$ 400 ou mais
- [ ] Precisaria testar antes de decidir

---

## Mapeamento: perguntas → artefatos do projeto

| Perguntas | Alimenta | Observação |
|---|---|---|
| Papel do respondente | Recorte da análise | Diferencia percepção da gestão/recepção vs. rotina direta do profissional (especialmente em 13–15). |
| 1–2 | Validação do segmento de primeiros clientes (Lean Canvas) | Cruzar porte (1) com ticket (17). |
| 3–4 | Dor de agendamento e marcação duplicada | — |
| 5–6 | **Métrica principal:** taxa de faltas (linha de base) | Quando não souber o percentual na 5, registra percepção qualitativa da frequência de faltas. |
| 7 | Insumo para PD02 (cancelamento) e PD03 (resposta ao lembrete) | Cobre desistência avisada; regras de prazo/não resposta ainda dependem de definição da clínica. |
| 8–9 | Validação de uso atual (insumo para PD05 e HU16) | Não define os campos fixos da anamnese (PD05). |
| 10 | Validação do processo atual (insumo para PD06 e PD08) | Não define bloqueio vs. alerta (PD06) nem requisitos jurídicos (PD08). |
| 11–12 | **Priorização MoSCoW** | Compara os 4 pilares do MVP; a utilidade do assistente de IA é avaliada separadamente em 14. |
| 13–15 | **AI Canvas** — assistente de IA no WhatsApp (HU26) | Atenção: pela RN21, dados clínicos (anamnese, fotos, contratos) não são enviados no WhatsApp; demanda por "Histórico" em 15 deve ser lida sob essa restrição. |
| 16–17 | Lean Canvas (receita e adoção) | — |
