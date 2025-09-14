# 📘 Documentação — core-api (Pessoas, Perfis e Documentos)

## 🧭 Objetivo

A **core-api** é responsável pelo registro e modelagem de pessoas, incluindo seus perfis (aluno, pai, funcionário), endereço, dados pessoais e documentos escolares formais.

Ela serve como base de referência para todas as demais APIs do sistema (auth, academic, finance, message, reports).

---

## 🧱 Entidades Principais

### 🧍 Person

Registro base de qualquer indivíduo no sistema: aluno, responsável, funcionário ou administrador.

| Campo        | Tipo    | Descrição                        |
| ------------ | ------- | -------------------------------- |
| id           | UUID    | Identificador único              |
| name         | string  | Nome completo                    |
| cpf          | string  | CPF (único)                      |
| phone        | string  | Telefone celular ou fixo         |
| birthday     | Date    | Data de nascimento               |
| gender       | enum    | MALE, FEMALE                     |
| nationality  | string  | Nacionalidade                    |
| contacts     | JSON\[] | Lista com e-mail, WhatsApp, etc. |
| person\_type | enum    | ADMIN, STUDENT, EMPLOYEE, PARENT |
| address\_id  | UUID    | FK para AddressModel             |

### 📍 Address

Endereço físico vinculado à pessoa.

| Campo        | Tipo   | Descrição            |
| ------------ | ------ | -------------------- |
| street       | string | Rua ou avenida       |
| number       | string | Número da residência |
| district     | string | Bairro               |
| complement   | string | Complemento          |
| reference    | string | Ponto de referência  |
| postal\_code | string | CEP                  |
| city\_id     | UUID   | FK para City         |
| state\_id    | UUID   | FK para State        |
| country      | string | País                 |

### 🏙️ City e State

Utilizadas por Address.

* **City**: name, state\_id
* **State**: name, uf (sigla)

### 👨‍👩‍👧 Perfis derivados de Person

Perfis são criados para vincular dados específicos conforme o tipo de pessoa.

#### 🎓 StudentProfile

Representa um aluno vinculado a uma person.

| Campo                | Tipo   | Descrição                  |
| -------------------- | ------ | -------------------------- |
| person\_id           | UUID   | FK para Person             |
| registration\_number | string | RA ou código interno       |
| parent\_id           | UUID   | Responsável legal (pessoa) |
| notes                | string | Observações gerais         |

#### 👨‍🏫 EmployeeProfile

Perfil de funcionário, especialmente professores e administrativos.

| Campo      | Tipo | Descrição                         |
| ---------- | ---- | --------------------------------- |
| person\_id | UUID | FK para Person                    |
| role       | enum | Teacher                           |
| sector     | enum | administrative, pedagogical, etc. |

#### 👪 ParentProfile

Responsável financeiro e/ou legal do aluno.

| Campo      | Tipo   | Descrição          |
| ---------- | ------ | ------------------ |
| person\_id | UUID   | FK para Person     |
| notes      | string | Observações gerais |

---

## 📄 Documentação Escolar

### 🧾 DocumentTemplate

Modelos reutilizáveis (HTML/EJS) de documentos escolares.

| Campo              | Tipo   | Descrição                        |
| ------------------ | ------ | -------------------------------- |
| name               | string | Nome do template (ex: Boletim)   |
| type               | enum   | DECLARATION, CERTIFICATE, etc.   |
| content            | text   | Código HTML/EJS com placeholders |
| default\_watermark | string | Caminho opcional de marca d’água |

### 📑 GeneratedDocument

Documento gerado com base em um DocumentTemplate.

| Campo                 | Tipo   | Descrição                        |
| --------------------- | ------ | -------------------------------- |
| template\_id          | UUID   | FK para DocumentTemplate         |
| person\_id            | UUID   | Destinatário                     |
| data                  | JSONB  | Dados utilizados na renderização |
| file\_url             | string | URL ou path do arquivo gerado    |
| status                | enum   | GENERATED, SIGNED, CANCELLED     |
| created\_by\_user\_id | UUID   | Usuário que gerou o doc          |

### 📄 EnrollmentCertificate

Declaração de matrícula.

| Campo          | Tipo   | Descrição                          |
| -------------- | ------ | ---------------------------------- |
| enrollment\_id | UUID   | FK para Enrollment (academic-api)  |
| observation    | string | Campo opcional de anotação         |
| period         | string | Período do curso (manhã, tarde...) |

### 📝 AcademicHistory

Histórico escolar com notas e turmas.

| Campo              | Tipo    | Descrição              |
| ------------------ | ------- | ---------------------- |
| student\_id        | UUID    | Referência ao aluno    |
| grades             | JSONB   | Notas por disciplina   |
| school\_class\_ids | UUID\[] | Referência às turmas   |
| observations       | string  | Observações adicionais |

---

## 🔗 Relacionamentos

| Origem            | Relacionamento | Destino          |
| ----------------- | -------------- | ---------------- |
| Person            | belongsTo      | Address          |
| Address           | belongsTo      | City, State      |
| StudentProfile    | belongsTo      | Person, Parent   |
| EmployeeProfile   | belongsTo      | Person           |
| ParentProfile     | belongsTo      | Person           |
| GeneratedDocument | belongsTo      | Person, Template |
| EnrollmentCert.   | FK             | Enrollment       |
| AcademicHistory   | FK             | student\_id      |

---

## 📌 Observações Técnicas

* `PersonType` determina o perfil da pessoa, mas os dados específicos ficam nas tabelas de perfil.
* `contacts` é flexível via JSONB (permite múltiplos canais).
* O campo `grades` em `AcademicHistory` pode ser adaptado ao padrão da academic-api se necessário.
* `GeneratedDocument` é base para controle de qualquer documento gerado.
