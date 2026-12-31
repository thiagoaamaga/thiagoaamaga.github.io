(() => {
  let currentLang = "pt";
  let currentCertFilter = "all";

  const i18n = {
    pt: {
      hero_greeting: "Oi, eu sou o", hero_role: "AI Cloud Security Engineer em formação",
      hero_edu: "Engenharia da Computação e Inteligência Artificial — Universidade Federal de São João del-Rei (UFSJ)",
      hero_meta: "Minas Gerais, Brasil · Inglês (Avançado)", hero_seeking: "Busco oportunidade em Cloud/AI Security", hero_cv: "Baixar currículo (PDF)",
      sec_01_eyebrow: "01 · Projetos", sec_01_title: "Projetos principais",
      sec_01_sub: "Clique em um projeto para ver a explicação detalhada e a imagem do sistema.",
      proj1_cat: "Pesquisa Científica", proj1_title: "Iniciação Científica — SIGT-5G/ORAN (Redes 5G, Open RAN e V2X)",
      proj1_desc: "Iniciação científica na UFSJ com análise de dados em Python, confiabilidade e segurança de sistemas conectados de tráfego inteligente.",
      proj2_cat: "SaaS & Impacto Real", proj2_metric: "≈ R$ 1,9M movimentados em 2026",
      proj2_title: "Plataformas SaaS de Gestão para Agricultura Local",
      proj2_desc: "Dois softwares de venda e gestão operacional somando aproximadamente R$ 1,5M em um e R$ 400 mil no outro em 2026.",
      proj3_cat: "Cloud & AI Security", proj3_title: "Laboratório de Segurança em Cloud e Pipelines de IA (em andamento)",
      proj3_desc: "Estudos práticos de fundamentos em nuvem (AWS/Azure), segurança de APIs, DevSecOps e proteção de pipelines MLOps.",
      proj_cta: "Ver detalhes →", proj_more_btn: "Ver todos os projetos →", proj_less_btn: "Ocultar projetos extras ↑",
      mini1_title: "Automação de Dados e Operação Omnichannel", mini1_desc: "Fluxos de controle operacional, indicadores e mitigação de risco em ambiente digital.",
      mini2_title: "Simulações de Rede no Cisco Packet Tracer", mini2_desc: "Topologias base para roteamento, segmentação e análise de tráfego em redes de computadores.",
      sec_02_eyebrow: "02 · Idiomas", sec_02_title: "Idiomas", lang_pt_name: "Português", lang_pt_level: "Fluente / Nativo", lang_en_name: "Inglês", lang_en_level: "Avançado",
      sec_03_eyebrow: "03 · Sobre mim", sec_03_title: "Resumo",
      about_p1: "Direciono minha carreira para AI Cloud Security: a segurança de sistemas de inteligência artificial em nuvem, protegendo modelos, dados, APIs e a infraestrutura onde eles rodam.",
      about_p2: "Minha base técnica inclui Python, C++, algoritmos, redes de computadores e análise de dados; meu foco de estudo é cloud computing e segurança (AWS/Azure, segurança de APIs, DevSecOps e MLOps Security).",
      about_p3: "",
      sec_04_eyebrow: "04 · Skills & Ferramentas", sec_04_title: "Ferramentas e autoavaliação",
      sec_04_sub: "Clique em qualquer ferramenta para ver nível de domínio, fundamentos e projeto relacionado.",
      skills_grp1: "Base atual & uso diário", skills_grp2: "Foco de estudo (Cloud & AI Security)",
      sm_fund_label: "Fundamentos", sm_proj_label: "Projeto relacionado",
      sec_05_eyebrow: "05 · Certificações", sec_05_title: "Certificações e roadmap",
      certs_done_title: "Concluídas", certs_road_title: "Metas para AI Cloud Security Engineer",
      filter_all: "Todas", filter_base: "Base", filter_cloud: "Cloud", filter_security: "Security",
      cert_btn_view: "Ver certificado →", cert_open_direct: "Abrir PDF em nova aba →", cert_validate_ext: "Validação externa ↗",
      cert_status_done: "Concluída", cert_status_goal: "Meta",
      sec_06_eyebrow: "06 · Experiência", sec_06_title: "Experiência",
      exp1_date: "abr 2026 – Presente", exp1_role: "Iniciação Científica · 5G, Open RAN e Sistemas Inteligentes de Tráfego (V2X)",
      exp1_desc: "Pesquisa no projeto SIGT-5G/ORAN, com redes 5G, Open RAN e sistemas inteligentes de tráfego (V2X). Trabalho com análise de dados, Python e confiabilidade e segurança de sistemas conectados.",
      exp2_date: "mar 2024 – Presente", exp2_role: "Analista de Planejamento e Dados",
      exp2_desc: "Analiso dados e automatizo rotinas em ambiente digital; gerencio a operação omnichannel, a expansão internacional e parcerias, com controle operacional de sistemas e dados e olhar para risco e confiabilidade.",
      exp3_date: "dez 2024 – mar 2025", exp3_role: "Instrutor de Programação",
      exp3_desc: "Instrutor de programação, ensinando lógica, algoritmos e desenvolvimento de software para alunos de diferentes idades.",
      exp4_date: "jan 2023 – dez 2023", exp4_role: "Líder Business and Services",
      exp4_desc: "Experiência profissional internacional, com liderança de serviços, atendimento e operação técnica em inglês.",
      exp5_date: "mar 2021 – ago 2022", exp5_role: "Estágio Técnico",
      exp5_desc: "Estágio técnico com desenho e projetos, relatórios, SAP e serviços em unidades hidráulicas, pneumáticas e sondas eletromagnéticas. Base técnica e disciplina industrial.",
      sec_07_eyebrow: "07 · Formação", sec_07_title: "Formação acadêmica",
      edu1_date: "mar 2026 – dez 2029", edu1_role: "Engenharia da Computação e Inteligência Artificial",
      edu2_date: "jan 2020 – ago 2022", edu2_role: "Técnico em Mecânica",
      footer_copy: "© 2026 Thiago Amorim · AI Cloud Security Engineer em formação",
      img_fallback_prefix: "Adicione a imagem em: "
    },
    en: {
      hero_greeting: "Hi, I'm", hero_role: "Aspiring AI Cloud Security Engineer",
      hero_edu: "Computer Engineering and Artificial Intelligence — Federal University of São João del-Rei (UFSJ)",
      hero_meta: "Minas Gerais, Brazil · English (Advanced)", hero_seeking: "Seeking an opportunity in Cloud/AI Security", hero_cv: "Download CV (PDF)",
      sec_01_eyebrow: "01 · Projects", sec_01_title: "Featured projects",
      sec_01_sub: "Click a project to view the detailed explanation and system image.",
      proj1_cat: "Scientific Research", proj1_title: "Undergraduate Research — SIGT-5G/ORAN (5G, Open RAN & V2X)",
      proj1_desc: "Undergraduate research at UFSJ focusing on Python data analysis, reliability, and security of connected intelligent traffic systems.",
      proj2_cat: "SaaS & Real Impact", proj2_metric: "≈ R$ 1.9M processed in 2026",
      proj2_title: "SaaS Management Platforms for Local Farming",
      proj2_desc: "Two sales and operations management platforms totaling approximately R$ 1.5M in one and R$ 400K in the other in 2026.",
      proj3_cat: "Cloud & AI Security", proj3_title: "Cloud Security & AI Pipelines Lab (in progress)",
      proj3_desc: "Hands-on study of cloud fundamentals (AWS/Azure), API security, DevSecOps, and MLOps pipeline protection.",
      proj_cta: "View details →", proj_more_btn: "View all projects →", proj_less_btn: "Hide extra projects ↑",
      mini1_title: "Data Automation & Omnichannel Operations", mini1_desc: "Operational control workflows, KPI tracking, and risk mitigation in digital environments.",
      mini2_title: "Network Simulations in Cisco Packet Tracer", mini2_desc: "Baseline topologies for routing, segmentation, and traffic analysis in computer networks.",
      sec_02_eyebrow: "02 · Languages", sec_02_title: "Languages", lang_pt_name: "Portuguese", lang_pt_level: "Fluent / Native", lang_en_name: "English", lang_en_level: "Advanced",
      sec_03_eyebrow: "03 · About", sec_03_title: "Summary",
      about_p1: "I am steering my career toward AI Cloud Security: securing cloud-based AI systems by protecting models, data, APIs, and the infrastructure they run on.",
      about_p2: "My technical foundation includes Python, C++, algorithms, computer networks, and data analysis; my study focus is cloud computing and security (AWS/Azure, API security, DevSecOps, and MLOps Security).",
      about_p3: "",
      sec_04_eyebrow: "04 · Skills & Tools", sec_04_title: "Tools and self-assessment",
      sec_04_sub: "Click any tool to view proficiency level, fundamentals, and related project.",
      skills_grp1: "Current foundation & daily use", skills_grp2: "Study focus (Cloud & AI Security)",
      sm_fund_label: "Fundamentals", sm_proj_label: "Related project",
      sec_05_eyebrow: "05 · Certifications", sec_05_title: "Certifications & roadmap",
      certs_done_title: "Completed", certs_road_title: "Target roadmap for AI Cloud Security Engineer",
      filter_all: "All", filter_base: "Core", filter_cloud: "Cloud", filter_security: "Security",
      cert_btn_view: "View certificate →", cert_open_direct: "Open PDF in new tab →", cert_validate_ext: "External validation ↗",
      cert_status_done: "Completed", cert_status_goal: "Goal",
      sec_06_eyebrow: "06 · Experience", sec_06_title: "Experience",
      exp1_date: "Apr 2026 – Present", exp1_role: "Undergraduate Research · 5G, Open RAN & Intelligent Traffic Systems (V2X)",
      exp1_desc: "Research on the SIGT-5G/ORAN project covering 5G networks, Open RAN, and V2X intelligent traffic systems. Data analysis, Python, and reliability and security of connected systems.",
      exp2_date: "Mar 2024 – Present", exp2_role: "Planning and Data Analyst",
      exp2_desc: "I analyze data and automate routines in digital environments; I manage omnichannel operations, international expansion, and partnerships, with operational control of systems and data and a focus on risk and reliability.",
      exp3_date: "Dec 2024 – Mar 2025", exp3_role: "Programming Instructor",
      exp3_desc: "Taught programming logic, algorithms, and software development to students of different age groups.",
      exp4_date: "Jan 2023 – Dec 2023", exp4_role: "Business and Services Lead",
      exp4_desc: "International professional experience leading services, customer support, and technical operations in English.",
      exp5_date: "Mar 2021 – Aug 2022", exp5_role: "Technical Internship",
      exp5_desc: "Technical internship covering drawings and projects, reporting, SAP, and servicing hydraulic, pneumatic, and electromagnetic probe units.",
      sec_07_eyebrow: "07 · Education", sec_07_title: "Education",
      edu1_date: "Mar 2026 – Dec 2029", edu1_role: "Computer Engineering and Artificial Intelligence",
      edu2_date: "Jan 2020 – Aug 2022", edu2_role: "Mechanical Technician",
      footer_copy: "© 2026 Thiago Amorim · Aspiring AI Cloud Security Engineer",
      img_fallback_prefix: "Add image at: "
    }
  };

  // Imagens dos projetos: cada projeto tem sua pasta dedicada.
  // Envie a capa para imagens/projetos/<projeto>/capa.png (ver README).
  const projectsData = {
    sigt5g: { img: "imagens/projetos/sigt-5g-oran/capa.png",
      pt: { cat: "Pesquisa Científica", title: "Iniciação Científica — SIGT-5G/ORAN (Redes 5G, Open RAN e V2X)", metric: "", desc: "<strong>Problema:</strong> confiabilidade e segurança de sistemas conectados de tráfego inteligente (V2X) sobre redes 5G e arquitetura Open RAN.<br><br><strong>O que eu fiz:</strong> pesquisa de iniciação científica na UFSJ com análise de dados, utilizando Python e SUMO.<br><br><strong>Tecnologias:</strong> Python, SUMO, redes 5G, Open RAN e V2X.<br><br><strong>Resultado:</strong> pesquisa em andamento na UFSJ.<br><br><strong>Print ou link:</strong> imagem do projeto abaixo." },
      en: { cat: "Scientific Research", title: "Undergraduate Research — SIGT-5G/ORAN (5G, Open RAN & V2X)", metric: "", desc: "<strong>Problem:</strong> reliability and security of connected intelligent traffic systems (V2X) over 5G networks and Open RAN architecture.<br><br><strong>What I did:</strong> undergraduate research at UFSJ with data analysis, using Python and SUMO.<br><br><strong>Technologies:</strong> Python, SUMO, 5G networks, Open RAN, and V2X.<br><br><strong>Result:</strong> ongoing research at UFSJ.<br><br><strong>Screenshot or link:</strong> project image below." } },
    saasagro: { img: "imagens/projetos/saas-agro-associacao/capa.png",
      pt: { cat: "SaaS & Impacto Real", title: "Plataformas SaaS de Gestão para Agricultura Local", metric: "≈ R$ 1,9M movimentados em 2026", desc: "<strong>Problema:</strong> venda e gestão operacional de produtores e vendas associadas na agricultura local.<br><br><strong>O que eu fiz:</strong> desenvolvimento de dois softwares SaaS de venda e gestão operacional para operação real.<br><br><strong>Tecnologias:</strong> plataformas SaaS de venda e gestão operacional.<br><br><strong>Resultado:</strong> aproximadamente R$ 1,5M movimentados em um sistema e R$ 400 mil no outro em 2026, totalizando cerca de R$ 1,9M.<br><br><strong>Print ou link:</strong> imagem do sistema abaixo." },
      en: { cat: "SaaS & Real Impact", title: "SaaS Management Platforms for Local Farming", metric: "≈ R$ 1.9M processed in 2026", desc: "<strong>Problem:</strong> sales and operations management for producers and associated sales in local farming.<br><br><strong>What I did:</strong> built two SaaS sales and operations management platforms for real workflows.<br><br><strong>Technologies:</strong> SaaS sales and operations management platforms.<br><br><strong>Result:</strong> approximately R$ 1.5M processed in one platform and R$ 400K in the other in 2026, totaling about R$ 1.9M.<br><br><strong>Screenshot or link:</strong> system image below." } },
    cloudsec: { img: "imagens/projetos/ai-cloud-security-lab/capa.png",
      pt: { cat: "Cloud & AI Security", title: "Laboratório de Segurança em Cloud e Pipelines de IA (em andamento)", metric: "", desc: "<strong>Problema:</strong> construir base sólida em segurança de nuvem e de pipelines de IA.<br><br><strong>O que eu fiz:</strong> estudos práticos contínuos de fundamentos de nuvem (AWS/Azure), segurança de APIs, DevSecOps e proteção de pipelines de machine learning. Projeto em andamento, ainda sem repositório público concreto.<br><br><strong>Tecnologias:</strong> AWS, Microsoft Azure, segurança de APIs, DevSecOps e MLOps Security.<br><br><strong>Resultado:</strong> em andamento.<br><br><strong>Print ou link:</strong> imagem do projeto abaixo." },
      en: { cat: "Cloud & AI Security", title: "Cloud Security & AI Pipelines Lab (in progress)", metric: "", desc: "<strong>Problem:</strong> building a solid foundation in cloud and AI pipeline security.<br><br><strong>What I did:</strong> ongoing hands-on study of cloud fundamentals (AWS/Azure), API security, DevSecOps, and machine learning pipeline protection. Project in progress, with no concrete public repository yet.<br><br><strong>Technologies:</strong> AWS, Microsoft Azure, API security, DevSecOps, and MLOps Security.<br><br><strong>Result:</strong> in progress.<br><br><strong>Screenshot or link:</strong> project image below." } }
  };

  const skillsData = {
    core: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        pt: { level: "Intermediário", group: "Base atual & uso diário", fundamentals: "Scripts de automação, análise de dados, estruturas de dados, manipulação de arquivos e integração com APIs.", project: "Análise de dados na pesquisa SIGT-5G/ORAN (UFSJ)." },
        en: { level: "Intermediate", group: "Current foundation & daily use", fundamentals: "Automation scripts, data analysis, data structures, file handling, and API integration.", project: "Data analysis for SIGT-5G/ORAN research (UFSJ)." } },
      { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
        pt: { level: "Intermediário", group: "Base atual & uso diário", fundamentals: "Lógica de programação, algoritmos, estruturas de dados e fundamentos de desempenho.", project: "Disciplinas de algoritmos e formação em Engenharia da Computação." },
        en: { level: "Intermediate", group: "Current foundation & daily use", fundamentals: "Programming logic, algorithms, data structures, and performance fundamentals.", project: "Algorithms coursework in Computer Engineering." } },
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        pt: { level: "Intermediário", group: "Base atual & uso diário", fundamentals: "Versionamento de código, branches, commits organizados e publicação via GitHub.", project: "Portfólio pessoal e projetos acadêmicos no GitHub." },
        en: { level: "Intermediate", group: "Current foundation & daily use", fundamentals: "Version control, branching, clean commits, and publishing via GitHub.", project: "Personal portfolio and academic repositories on GitHub." } },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
        pt: { level: "Básico–Intermediário", group: "Base atual & uso diário", fundamentals: "Terminal, permissões de arquivos, gerenciamento de processos e ambiente para redes/cloud.", project: "Laboratórios de estudos em redes e segurança." },
        en: { level: "Basic–Intermediate", group: "Current foundation & daily use", fundamentals: "CLI usage, file permissions, process management, and networking/cloud environments.", project: "Networking and security study labs." } },
      { name: "Excel", logo: "icones/instituicoes/formacao-tecnica.svg",
        pt: { level: "Avançado", group: "Base atual & uso diário", fundamentals: "Fórmulas avançadas, análise de dados, consolidação de indicadores e controle operacional.", project: "Análise de dados e planejamento na Eagle Labs, Inc." },
        en: { level: "Advanced", group: "Current foundation & daily use", fundamentals: "Advanced formulas, data analysis, KPI consolidation, and operational tracking.", project: "Data analysis and planning at Eagle Labs, Inc." } },
      { name: "Cisco Packet Tracer", logo: "icones/instituicoes/cisco.svg",
        pt: { level: "Básico–Intermediário", group: "Base atual & uso diário", fundamentals: "Topologias de rede, endereçamento IP, roteamento básico e análise de tráfego.", project: "Certificação Getting Started with Cisco Packet Tracer e simulações base." },
        en: { level: "Basic–Intermediate", group: "Current foundation & daily use", fundamentals: "Network topologies, IP addressing, basic routing, and traffic analysis.", project: "Getting Started with Cisco Packet Tracer certification and base labs." } }
    ],
    focus: [
      { name: "AWS", logo: "icones/instituicoes/aws.svg",
        pt: { level: "Em estudo", group: "Foco de estudo (Cloud & AI Security)", fundamentals: "IAM, VPC, S3, segurança compartilhada e arquitetura base para cargas de IA em nuvem.", project: "Laboratório de Segurança em Cloud e Pipelines de IA (em andamento)." },
        en: { level: "Studying", group: "Study focus (Cloud & AI Security)", fundamentals: "IAM, VPC, S3, shared responsibility model, and core architecture for cloud AI workloads.", project: "Cloud Security & AI Pipelines Lab (in progress)." } },
      { name: "Microsoft Azure", logo: "icones/instituicoes/azure.svg",
        pt: { level: "Em estudo", group: "Foco de estudo (Cloud & AI Security)", fundamentals: "Fundamentos de nuvem, identidade, governança e segurança de recursos.", project: "Preparação para AZ-900 e arquitetura multi-cloud." },
        en: { level: "Studying", group: "Study focus (Cloud & AI Security)", fundamentals: "Cloud fundamentals, identity, governance, and resource security.", project: "AZ-900 preparation and multi-cloud foundations." } },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
        pt: { level: "Em estudo", group: "Foco de estudo (Cloud & AI Security)", fundamentals: "Containerização de aplicações, isolamento de ambientes e boas práticas de imagem segura.", project: "Ambientes isolados de laboratório para APIs e ML." },
        en: { level: "Studying", group: "Study focus (Cloud & AI Security)", fundamentals: "Application containerization, isolation, and secure image best practices.", project: "Isolated lab environments for APIs and ML." } },
      { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/terraform/terraform-original.svg",
        pt: { level: "Em estudo", group: "Foco de estudo (Cloud & AI Security)", fundamentals: "Infraestrutura como código (IaC), padronização e revisão de segurança antes do deploy.", project: "Provisionamento declarativo no laboratório de nuvem." },
        en: { level: "Studying", group: "Study focus (Cloud & AI Security)", fundamentals: "Infrastructure as Code (IaC), standardization, and pre-deploy security checks.", project: "Declarative provisioning in the cloud security lab." } },
      { name: "FastAPI / APIs Security", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
        pt: { level: "Em estudo", group: "Foco de estudo (Cloud & AI Security)", fundamentals: "Autenticação, autorização, validação de entrada, rate limit e proteção de endpoints de IA.", project: "Estudos de exposição segura de modelos via API." },
        en: { level: "Studying", group: "Study focus (Cloud & AI Security)", fundamentals: "Authentication, authorization, input validation, rate limiting, and AI endpoint protection.", project: "Secure model-serving API studies." } },
      { name: "MLOps Security", logo: "icones/instituicoes/isc2.svg",
        pt: { level: "Em estudo", group: "Foco de estudo (Cloud & AI Security)", fundamentals: "Segurança de dados de treino, integridade de modelos, pipelines CI/CD e DevSecOps.", project: "Laboratório de Segurança em Cloud e Pipelines de IA (em andamento)." },
        en: { level: "Studying", group: "Study focus (Cloud & AI Security)", fundamentals: "Training data security, model integrity, CI/CD pipelines, and DevSecOps.", project: "Cloud Security & AI Pipelines Lab (in progress)." } }
    ]
  };

  /* ======================================================================
     CERTIFICADOS — como adicionar um certificado novo no futuro:
     1) Crie a pasta dedicada do certificado:  certificados/<nome-do-certificado>/
        (no GitHub: Add file > Create new file, nomeando o arquivo como
         certificados/<nome-do-certificado>/.gitkeep)
     2) Envie o PDF para dentro dessa pasta com o nome exato: certificado.pdf
        (resultado: certificados/<nome-do-certificado>/certificado.pdf)
     3) Envie o ícone da instituição para: icones/instituicoes/<instituicao>.svg
        (se a instituição já tiver ícone nessa pasta, reaproveite o arquivo)
     4) Copie uma entrada das listas abaixo (completedCerts ou roadmapCerts)
        e mude: title, issuer, logo (icones/instituicoes/<instituicao>.svg),
        pdf (certificados/<nome-do-certificado>/certificado.pdf),
        externalUrl e, no roadmap, category ("base" | "cloud" | "security").
     Modelo de entrada:
       { title: "Nome do Certificado", issuer: "Instituição",
         logo: "icones/instituicoes/<instituicao>.svg",
         pdf: "certificados/<nome-do-certificado>/certificado.pdf",
         externalUrl: "https://link-de-validacao" },
     "Ver certificado" abre o visualizador embutido (iframe) + link direto
     para o PDF na pasta dedicada; a validação externa é mantida.
     ====================================================================== */
  const completedCerts = [
    { title: "Getting Started with Cisco Packet Tracer", issuer: "Cisco Networking Academy", logo: "icones/instituicoes/cisco.svg", pdf: "certificados/cisco-packet-tracer/certificado.pdf", externalUrl: "https://www.netacad.com/" },
    { title: "Inglês Especializado", issuer: "Certificação de Idiomas", logo: "icones/instituicoes/idiomas.svg", pdf: "certificados/ingles-especializado/certificado.pdf", externalUrl: "https://www.linkedin.com/in/thiagoaamaga" },
    { title: "Excel Avançado", issuer: "Formação Técnica", logo: "icones/instituicoes/formacao-tecnica.svg", pdf: "certificados/excel-avancado/certificado.pdf", externalUrl: "https://www.linkedin.com/in/thiagoaamaga" }
  ];

  const roadmapCerts = [
    { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services (AWS)", category: "cloud", logo: "icones/instituicoes/aws.svg", pdf: "certificados/aws-cloud-practitioner/certificado.pdf", externalUrl: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
    { title: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft", category: "cloud", logo: "icones/instituicoes/azure.svg", pdf: "certificados/azure-az-900/certificado.pdf", externalUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" },
    { title: "AWS Certified AI Practitioner", issuer: "Amazon Web Services (AWS)", category: "cloud", logo: "icones/instituicoes/aws.svg", pdf: "certificados/aws-ai-practitioner/certificado.pdf", externalUrl: "https://aws.amazon.com/certification/certified-ai-practitioner/" },
    { title: "Anthropic Claude Certification", issuer: "Anthropic", category: "base", logo: "icones/instituicoes/anthropic.svg", pdf: "certificados/anthropic-claude/certificado.pdf", externalUrl: "https://www.anthropic.com/" },
    { title: "Certified in Cybersecurity (CC)", issuer: "ISC2", category: "base", logo: "icones/instituicoes/isc2.svg", pdf: "certificados/isc2-cc/certificado.pdf", externalUrl: "https://www.isc2.org/certifications/cc" },
    { title: "CompTIA Security+", issuer: "CompTIA", category: "security", logo: "icones/instituicoes/comptia.svg", pdf: "certificados/comptia-security-plus/certificado.pdf", externalUrl: "https://www.comptia.org/certifications/security" },
    { title: "Kubernetes and Cloud Native Security Associate (KCSA)", issuer: "CNCF / The Linux Foundation", category: "security", logo: "icones/instituicoes/kubernetes.svg", pdf: "certificados/kcsa/certificado.pdf", externalUrl: "https://training.linuxfoundation.org/certification/kubernetes-and-cloud-native-security-associate-kcsa/" },
    { title: "AWS Certified Security – Specialty", issuer: "Amazon Web Services (AWS)", category: "security", logo: "icones/instituicoes/aws.svg", pdf: "certificados/aws-security-specialty/certificado.pdf", externalUrl: "https://aws.amazon.com/certification/certified-security-specialty/" }
  ];

  function applyTranslations() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const moreList = document.getElementById("more-projects-list");
    const toggleBtn = document.getElementById("toggle-more-projects");
    if (toggleBtn && moreList) toggleBtn.textContent = moreList.hidden ? dict.proj_more_btn : dict.proj_less_btn;
    renderSkills();
    renderCertifications();
  }

  function renderSkills() {
    const renderGroup = (containerId, items) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = "";
      items.forEach((skill) => {
        const text = skill[currentLang];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "skill-btn";
        btn.innerHTML = '<span class="skill-left"><img src="' + skill.logo + '" alt="' + skill.name + '" class="skill-logo" loading="lazy" /><span class="skill-name">' + skill.name + '</span></span><span class="skill-level">' + text.level + "</span>";
        btn.addEventListener("click", () => openSkillModal(skill));
        container.appendChild(btn);
      });
    };
    renderGroup("skills-core", skillsData.core);
    renderGroup("skills-focus", skillsData.focus);
  }

  function createCertRow(cert, isDone) {
    const dict = i18n[currentLang];
    const row = document.createElement("div");
    row.className = "cert-row";
    const statusLabel = isDone ? dict.cert_status_done : dict.cert_status_goal;
    const catLabel = cert.category ? " · " + cert.category.toUpperCase() : "";
    row.innerHTML =
      '<div class="cert-left"><img src="' + cert.logo + '" alt="' + cert.issuer + '" class="cert-logo" loading="lazy" />' +
      '<div><p class="cert-title">' + cert.title + '</p><p class="cert-meta">' + cert.issuer + " · " + statusLabel + catLabel + "</p></div></div>" +
      '<div class="cert-actions"><button type="button" class="cert-btn">' + dict.cert_btn_view + "</button>" +
      '<a href="' + cert.pdf + '" target="_blank" rel="noopener noreferrer" class="cert-link">' + dict.cert_open_direct + "</a>" +
      '<a href="' + cert.externalUrl + '" target="_blank" rel="noopener noreferrer" class="cert-link">' + dict.cert_validate_ext + "</a></div>";
    row.querySelector(".cert-btn").addEventListener("click", () => openCertModal(cert));
    return row;
  }

  function renderCertifications() {
    const doneWrap = document.getElementById("certs-completed");
    if (doneWrap) {
      doneWrap.innerHTML = "";
      completedCerts.forEach((c) => doneWrap.appendChild(createCertRow(c, true)));
    }
    const roadWrap = document.getElementById("certs-roadmap");
    if (roadWrap) {
      roadWrap.innerHTML = "";
      const filtered = currentCertFilter === "all" ? roadmapCerts : roadmapCerts.filter((c) => c.category === currentCertFilter);
      filtered.forEach((c) => roadWrap.appendChild(createCertRow(c, false)));
    }
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) { modal.hidden = false; document.body.style.overflow = "hidden"; }
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    if (id === "cert-modal") {
      const iframe = document.getElementById("cm-iframe");
      if (iframe) iframe.src = "";
    }
    const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = "";
  }

  function openProjectModal(key) {
    const proj = projectsData[key];
    if (!proj) return;
    const data = proj[currentLang];
    const dict = i18n[currentLang];
    document.getElementById("pm-cat").textContent = data.cat;
    document.getElementById("pm-title").textContent = data.title;
    const metricEl = document.getElementById("pm-metric");
    if (data.metric) { metricEl.textContent = data.metric; metricEl.hidden = false; }
    else { metricEl.hidden = true; }
    document.getElementById("pm-desc").innerHTML = data.desc;
    const img = document.getElementById("pm-img");
    const fallback = document.getElementById("pm-img-fallback");
    img.style.display = "block";
    fallback.style.display = "none";
    fallback.textContent = dict.img_fallback_prefix + proj.img;
    img.alt = data.title;
    img.src = proj.img;
    openModal("project-modal");
  }

  function openSkillModal(skill) {
    const text = skill[currentLang];
    document.getElementById("sm-group").textContent = text.group;
    document.getElementById("sm-title").textContent = skill.name;
    document.getElementById("sm-level").textContent = text.level;
    document.getElementById("sm-fundamentals").textContent = text.fundamentals;
    document.getElementById("sm-project").textContent = text.project;
    openModal("skill-modal");
  }

  function openCertModal(cert) {
    document.getElementById("cm-issuer").textContent = cert.issuer;
    document.getElementById("cm-title").textContent = cert.title;
    document.getElementById("cm-direct-link").href = cert.pdf;
    document.getElementById("cm-ext-link").href = cert.externalUrl;
    document.getElementById("cm-iframe").src = cert.pdf;
    openModal("cert-modal");
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.getAttribute("data-lang");
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
      applyTranslations();
    });
  });

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.getAttribute("data-project")));
  });

  const toggleMoreBtn = document.getElementById("toggle-more-projects");
  if (toggleMoreBtn) {
    toggleMoreBtn.addEventListener("click", () => {
      const list = document.getElementById("more-projects-list");
      list.hidden = !list.hidden;
      toggleMoreBtn.textContent = list.hidden ? i18n[currentLang].proj_more_btn : i18n[currentLang].proj_less_btn;
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCertFilter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderCertifications();
    });
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(backdrop.id); });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach((m) => { if (!m.hidden) closeModal(m.id); });
    }
  });

  applyTranslations();
})();
