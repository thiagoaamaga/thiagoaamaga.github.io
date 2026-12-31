# Portfólio — Thiago Amorim

Site pessoal de Thiago Amorim (AI Cloud Security Engineer em formação), publicado com GitHub Pages em https://thiagoaamaga.github.io/

## Estrutura de pastas

Cada imagem, PDF e ícone tem uma pasta dedicada. Os caminhos antigos (`imagens/perfil.jpg`, `imagens/projetos/*.png` e `certificados/*.pdf`) **não valem mais** — use somente os caminhos novos abaixo.

```
index.html                  página principal
css/style.css               estilos (branco puro, Newsreader, azul #1D4ED8)
js/script.js                tradução PT/EN, modais e visualizador de certificados | curriculo/curriculo.pdf     currículo em PDF (enviar aqui; botão Baixar currículo no topo)
icones/
  email.svg  linkedin.svg  github.svg  lattes.svg   ícones de contato
  instituicoes/             ícones das instituições (um SVG por instituição)
    aws.svg  azure.svg  anthropic.svg  isc2.svg  comptia.svg
    kubernetes.svg  cisco.svg  idiomas.svg  formacao-tecnica.svg
imagens/
  perfil/
    perfil.jpg              foto de perfil (enviar aqui)
  projetos/
    sigt-5g-oran/capa.png               capa do Projeto 1 (enviar aqui)
    saas-agro-associacao/capa.png       capa do Projeto 2 (enviar aqui)
    ai-cloud-security-lab/capa.png      capa do Projeto 3 (enviar aqui)
certificados/
  cisco-packet-tracer/certificado.pdf
  ingles-especializado/certificado.pdf
  excel-avancado/certificado.pdf
  aws-cloud-practitioner/certificado.pdf
  azure-az-900/certificado.pdf
  aws-ai-practitioner/certificado.pdf
  anthropic-claude/certificado.pdf
  isc2-cc/certificado.pdf
  comptia-security-plus/certificado.pdf
  kcsa/certificado.pdf
  aws-security-specialty/certificado.pdf
```

## Onde colocar cada arquivo (passo a passo)

No GitHub, entre na pasta indicada, clique em **Add file → Upload files**, envie o arquivo com o **nome exato** e confirme o commit. Enquanto o arquivo não existir, o site mostra um fallback ("TA" na foto, o caminho esperado no modal do projeto e 404 dentro do visualizador do certificado).

### Foto de perfil

- Envie para: `imagens/perfil/perfil.jpg`

### Imagens dos projetos principais

| Arquivo exato | Onde aparece |
| --- | --- |
| `imagens/projetos/sigt-5g-oran/capa.png` | Projeto 1 — SIGT-5G/ORAN (modal do projeto) |
| `imagens/projetos/saas-agro-associacao/capa.png` | Projeto 2 — Plataformas SaaS para Agricultura Familiar (modal) |
| `imagens/projetos/ai-cloud-security-lab/capa.png` | Projeto 3 — Laboratório de Segurança em Cloud e Pipelines de IA (modal) |

### Certificados (PDF)

Na seção Certificações, **Ver certificado →** abre um visualizador de PDF embutido na página (modal com iframe) apontando para o PDF na pasta dedicada do certificado, com também **Abrir PDF em nova aba →** (link direto) e **Validação externa ↗** (link do emissor/LinkedIn). Envie cada PDF para a pasta do certificado, com o nome exato `certificado.pdf`:

Concluídas:

- `certificados/cisco-packet-tracer/certificado.pdf` — Getting Started with Cisco Packet Tracer
- `certificados/ingles-especializado/certificado.pdf` — Inglês Especializado
- `certificados/excel-avancado/certificado.pdf` — Excel Avançado

Roadmap (enviar quando concluir cada uma):

- `certificados/aws-cloud-practitioner/certificado.pdf` — AWS Certified Cloud Practitioner
- `certificados/azure-az-900/certificado.pdf` — Microsoft Azure Fundamentals (AZ-900)
- `certificados/aws-ai-practitioner/certificado.pdf` — AWS Certified AI Practitioner
- `certificados/anthropic-claude/certificado.pdf` — Anthropic Claude Certification
- `certificados/isc2-cc/certificado.pdf` — Certified in Cybersecurity (CC)
- `certificados/comptia-security-plus/certificado.pdf` — CompTIA Security+
- `certificados/kcsa/certificado.pdf` — Kubernetes and Cloud Native Security Associate (KCSA)
- `certificados/aws-security-specialty/certificado.pdf` — AWS Certified Security – Specialty

### Ícones das instituições

O lugar oficial do ícone de cada instituição é `icones/instituicoes/<instituicao>.svg` (ex.: `icones/instituicoes/aws.svg`). Os selos atuais são monogramas simples desenhados para o site; para trocar por outro ícone, basta substituir o arquivo mantendo o mesmo nome. Ícones existentes: `aws.svg`, `azure.svg`, `anthropic.svg`, `isc2.svg`, `comptia.svg`, `kubernetes.svg`, `cisco.svg`, `idiomas.svg` e `formacao-tecnica.svg`.

### Como adicionar um certificado novo no futuro

1. Crie a pasta dedicada: **Add file → Create new file** e nomeie o arquivo como `certificados/<nome-do-certificado>/.gitkeep`.
2. Entre nessa pasta e envie o PDF com o nome exato `certificado.pdf` (**Add file → Upload files**).
3. Envie o ícone da instituição para `icones/instituicoes/<instituicao>.svg` (se a instituição já tiver ícone lá, reaproveite).
4. Em `js/script.js`, copie uma entrada de `completedCerts` (concluídas) ou `roadmapCerts` (metas) e mude `title`, `issuer`, `logo` (`icones/instituicoes/<instituicao>.svg`), `pdf` (`certificados/<nome-do-certificado>/certificado.pdf`), `externalUrl` e, no roadmap, `category` (`"base"`, `"cloud"` ou `"security"`). Há um modelo comentado no próprio `js/script.js`, acima das listas.

## Publicação

GitHub Pages a partir da branch `main` (raiz). Para usar domínio próprio depois: Settings → Pages → Custom domain e apontar o DNS (registros A do GitHub Pages / CNAME `www` para `thiagoaamaga.github.io`).
