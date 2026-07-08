// ===========================================================
// CASA NATALY RODRIGUES — main.js
// ===========================================================
(function(){
  "use strict";

  const WA_NUMBER = "5513974139126";
  const supportsHover = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ---------- WebP support (for JS-driven image swaps not covered by <picture>) ---------- */
  const supportsWebP = (() => {
    try {
      const c = document.createElement("canvas");
      if(!c.getContext || !c.getContext("2d")) return false;
      return c.toDataURL("image/webp").indexOf("image/webp") === 5;
    } catch(e){ return false; }
  })();
  const pickImg = (path) => supportsWebP ? path.replace(/\.jpg$/i, ".webp") : path;

  /* ---------- Elegant preloader ---------- */
  document.body.classList.add("is-loading");
  const preloader = document.getElementById("preloader");
  const hidePreloader = () => {
    if(!preloader) return;
    preloader.classList.add("done");
    document.body.classList.remove("is-loading");
    setTimeout(() => preloader.remove(), 900);
  };
  if(document.readyState === "complete"){
    setTimeout(hidePreloader, 500);
  } else {
    window.addEventListener("load", () => setTimeout(hidePreloader, 500));
  }
  // safety net so the site never stays locked behind the loader
  setTimeout(hidePreloader, 3200);

  /* ---------- Navbar scroll state (+ smart hide/show) ---------- */
  const nav = document.querySelector(".nav");
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if(y > 60){ nav.classList.add("scrolled"); }
    else{ nav.classList.remove("scrolled"); }

    if(y > lastY && y > 240){
      nav.classList.add("nav-hidden");
    } else {
      nav.classList.remove("nav-hidden");
    }
    lastY = y;
  };
  document.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  const burger = document.querySelector(".nav-burger");
  const drawer = document.querySelector(".mobile-drawer");
  burger?.addEventListener("click", () => {
    burger.classList.toggle("active");
    drawer.classList.toggle("open");
  });
  drawer?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    burger.classList.remove("active");
    drawer.classList.remove("open");
  }));

  /* ---------- Kinetic headline word-splitting ---------- */
  document.querySelectorAll(".kinetic").forEach(el => {
    const text = el.textContent;
    el.innerHTML = text.split(" ").map((w,i) => `<span class="word" style="--wi:${i}">${w}</span>`).join(" ");
  });

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll(".reveal, .reveal-blur, .img-reveal, .divider, .kinetic");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold:.18, rootMargin:"0px 0px -8% 0px" });
  revealEls.forEach(el => io.observe(el));

  /* stagger index assignment */
  document.querySelectorAll(".stagger").forEach(group => {
    [...group.children].forEach((child, i) => child.style.setProperty("--i", i));
  });

  /* ---------- Subtle parallax on hero + section media ---------- */
  const parallaxEls = document.querySelectorAll("[data-parallax]");
  let ticking = false;
  function updateParallax(){
    const y = window.scrollY;
    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || .15;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height/2 - window.innerHeight/2) * speed;
      el.style.transform = `translate3d(0, ${offset * -0.12}px, 0)`;
    });
    ticking = false;
  }
  document.addEventListener("scroll", () => {
    if(!ticking){ window.requestAnimationFrame(updateParallax); ticking = true; }
  }, { passive:true });
  updateParallax();

  /* ---------- Service data ---------- */
  const SERVICES = {
    coloracao: {
      title:"Coloração Global",
      cat:"Cor & Iluminação",
      img:"images/cat-cabelos.jpg",
      desc:"Na Casa Nataly Rodrigues, a cor é pensada para realçar sua beleza natural, respeitando os limites do fio e garantindo um resultado bonito no salão e, principalmente, depois da lavagem. Cada cabelo responde de uma forma — por isso, nossos serviços de cor são personalizados, nunca padronizados.",
      benefits:["Cobertura uniforme e duradoura","Brilho e luminosidade natural","Fórmula personalizada para o seu fio","Preservação da estrutura capilar"],
      care:["Aguarde 48h para a primeira lavagem","Use shampoo e máscara específicos para cabelos coloridos","Evite exposição solar direta nos primeiros dias","Hidratação de manutenção a cada 15 dias"],
      steps:[
        ["Diagnóstico","Avaliação do fio, histórico químico e objetivo de cor."],
        ["Teste de mechas","Quando necessário, avaliamos resistência e tom-limite com segurança."],
        ["Aplicação","Técnica personalizada, sem padronização de fórmula."],
        ["Finalização","Nutrição pós-cor e escova de valorização do resultado."]
      ]
    },
    mechas: {
      title:"Mechas",
      cat:"Cor & Iluminação",
      img:"images/hero-mechas.jpg",
      desc:"Iluminar é técnica. Manter saudável é compromisso. Trabalhamos mechas tradicionais, iluminadas e personalizadas com produtos de padrão ouro do mercado, aliados à técnica e experiência da equipe para entregar excelência em resultados.",
      benefits:["Efeito iluminado e multitonal","Transição natural entre raiz e comprimento","Técnica adaptada ao formato do rosto","Resultado que se sustenta no crescimento"],
      care:["Teste de mechas prévio para clientes novas","Uso de matizador para manter o tom","Hidratação intensiva semanal","Evitar água muito quente no banho"],
      steps:[
        ["Teste de mechas","Avaliamos resistência do fio e histórico químico oculto."],
        ["Definição de técnica","Escolha entre iluminação tradicional, balayage ou personalizada."],
        ["Aplicação em camadas","Respeitando os limites seguros de cada fio."],
        ["Tonalização final","Ajuste do tom exato desejado, com brilho e uniformidade."]
      ]
    },
    correcao: {
      title:"Correção de Cor",
      cat:"Cor & Iluminação",
      img:"images/cat-cabelos.jpg",
      desc:"Para cabelos que carregam histórico de tinturas, mechas ou colorações mal-sucedidas, a correção de cor é conduzida com escuta técnica e paciência — priorizando sempre a saúde do fio acima da pressa por resultado imediato.",
      benefits:["Neutralização de tons indesejados","Recuperação da uniformidade da cor","Plano de tratamento seguro e gradual","Acompanhamento personalizado"],
      care:["Processo pode ser conduzido em mais de uma sessão","Reconstrução capilar entre etapas","Evitar novos processos químicos durante a correção","Uso de produtos de manutenção indicados pela equipe"],
      steps:[
        ["Avaliação aprofundada","Histórico completo de processos químicos anteriores."],
        ["Plano de correção","Definição de etapas seguras, sem comprometer o fio."],
        ["Execução gradual","Correção conduzida com testes de resistência a cada etapa."],
        ["Estabilização","Tonalização final e protocolo de manutenção em casa."]
      ]
    },
    tonalizacao: {
      title:"Tonalização",
      cat:"Cor & Iluminação",
      img:"images/hero-mechas.jpg",
      desc:"O acabamento que faz a diferença entre uma cor comum e uma cor impecável. A tonalização ajusta nuances, neutraliza o amarelamento e devolve profundidade e brilho ao resultado final.",
      benefits:["Neutraliza tons amarelados ou alaranjados","Intensifica o brilho e a profundidade da cor","Prolonga a durabilidade do resultado","Processo rápido e de baixo impacto ao fio"],
      care:["Manutenção recomendada a cada 3–4 semanas","Uso de shampoo matizador em casa","Evitar sol forte sem proteção térmica","Hidratação regular para preservar o brilho"],
      steps:[
        ["Análise do tom atual","Identificação do reflexo a ser corrigido ou intensificado."],
        ["Escolha do matizador","Seleção da tonalidade exata para o resultado desejado."],
        ["Aplicação","Tempo de ação controlado para o efeito ideal."],
        ["Selagem do brilho","Finalização com produto de alta performance."]
      ]
    },
    alisamento: {
      title:"Alisamentos",
      cat:"Alisamentos & Alinhamento",
      img:"images/hero-alisamento.jpg",
      desc:"Saúde, leveza e segurança são os pilares do nosso trabalho. Entendemos que alisar o cabelo não significa comprometer sua integridade. Oferecemos alisamentos específicos e seguros, inclusive para fios loiros — sem amarelamento e sem escurecimento indesejado.",
      benefits:["Redução de volume com fio saudável","Alisamentos seguros para loiros e descoloridos","Preservação da tonalidade e da estrutura do fio","Resultado com mais brilho e maciez"],
      care:["Respeitar o intervalo mínimo indicado entre processos","Usar produtos livres de sulfato no dia a dia","Evitar novos processos químicos no mesmo período","Hidratação de reposição lipídica mensal"],
      steps:[
        ["Diagnóstico capilar","Avaliação da estrutura, histórico e objetivo de alisamento."],
        ["Escolha da técnica","Definição do produto adequado — inclusive para loiros."],
        ["Aplicação controlada","Tempo de ação monitorado para preservar a saúde do fio."],
        ["Selagem e finalização","Escova de alta performance para o resultado final."]
      ]
    },
    alinhamento: {
      title:"Alinhamentos",
      cat:"Alisamentos & Alinhamento",
      img:"images/hero-alisamento.jpg",
      desc:"Quer disciplinar o cabelo sem perder a personalidade dele? Nossas técnicas de alinhamento ajustam a estrutura em poucos graus, reduzindo frizz e volume, mantendo o movimento natural e a identidade dos fios — sem o efeito completamente liso.",
      benefits:["Redução de frizz e volume excessivo","Mais controle e leveza no dia a dia","Preserva o movimento natural do cabelo","Sem efeito alisado — você continua sendo você"],
      care:["Evitar prender o cabelo nas primeiras 72h","Uso de finalizadores térmicos leves","Escovação com escova de cerdas naturais","Manutenção a cada 3 a 4 meses"],
      steps:[
        ["Diagnóstico de textura","Avaliação do volume, frizz e objetivo de controle."],
        ["Ajuste em graus","Alinhamento parcial, sem alterar a estrutura total do fio."],
        ["Aplicação e tempo de ação","Processo respeitando a saúde e a identidade do cabelo."],
        ["Finalização natural","Escova de baixo impacto, valorizando o movimento."]
      ]
    },
    tratamentos: {
      title:"Tratamentos Capilares",
      cat:"Saúde Capilar",
      img:"images/interior-produtos.jpg",
      desc:"Hidratação intensiva, nutrição profunda, reconstrução e protocolos com ozônio e laser — tratamentos personalizados para devolver saúde, força e brilho aos fios, inclusive protocolos exclusivos para cabelos loiros.",
      benefits:["Reposição de água, óleos e proteínas do fio","Redução de quebra e pontas duplas","Brilho e maciez duradouros","Protocolos exclusivos para loiras"],
      care:["Frequência recomendada conforme diagnóstico","Finalizar sempre com proteção térmica","Evitar excesso de calor no dia a dia","Repetir o protocolo indicado pela equipe"],
      steps:[
        ["Diagnóstico do fio","Identificação da necessidade — hidratação, nutrição ou reconstrução."],
        ["Protocolo indicado","Escolha entre tratamento clássico, ozônio ou laser."],
        ["Aplicação e ação","Tempo de penetração ideal para cada ativo."],
        ["Selagem","Finalização que prolonga o efeito do tratamento."]
      ]
    },
    corte: {
      title:"Corte Feminino",
      cat:"Corte & Finalização",
      img:"images/hero-corte.jpg",
      desc:"Mais do que um corte. Um cuidado pensado para você. Aqui, o corte de cabelo não é um procedimento isolado — ele faz parte de um olhar técnico, estético e humano sobre quem você é, sua rotina e a forma como deseja se sentir.",
      benefits:["Análise de formato de rosto e textura","Corte fácil de cuidar no dia a dia","Lavagem profissional inclusa","Finalização completa com escova"],
      care:["Aparar pontas a cada 8–10 semanas","Usar leave-in para manter o formato","Escovar com o cabelo levemente úmido","Evitar prender o cabelo molhado"],
      steps:[
        ["Análise genuína","Formato do rosto, textura, movimento e estilo de vida."],
        ["Projeto de corte","Definição do resultado alinhado à sua rotina."],
        ["Execução técnica","Corte estruturado fio a fio."],
        ["Escova de valorização","Finalização pensada para realçar o movimento."]
      ],
      price:"R$ 200,00"
    },
    escova: {
      title:"Escova",
      cat:"Corte & Finalização",
      img:"images/hero-corte.jpg",
      desc:"A escova certa transforma o resultado de qualquer serviço. Trabalhamos a finalização com foco em movimento, brilho e durabilidade — respeitando a textura natural de cada fio.",
      benefits:["Brilho e alinhamento imediatos","Durabilidade prolongada do movimento","Proteção térmica em todas as etapas","Acabamento de salão que dura dias"],
      care:["Proteger com touca ou lenço de cetim à noite","Evitar umidade excessiva no ambiente","Retocar apenas as raízes entre lavagens","Usar finalizador leve para prolongar o efeito"],
      steps:[
        ["Preparação do fio","Produtos de proteção térmica antes da secagem."],
        ["Secagem estruturada","Modelagem em mechas com escova adequada ao formato."],
        ["Ajuste do movimento","Chapinha ou babyliss conforme o resultado desejado."],
        ["Finalização","Sérum de brilho e fixação leve."]
      ]
    },
    modelagem: {
      title:"Modelagem",
      cat:"Corte & Finalização",
      img:"images/hero-mechas.jpg",
      desc:"Ondulações, cachos definidos ou volume estruturado — a modelagem é feita sob medida para eventos ou para o seu dia a dia, com técnica que preserva a saúde do fio.",
      benefits:["Cachos ou ondas com longa duração","Volume controlado e natural","Indicado para peles e cabelos sensíveis","Ideal para eventos e ocasiões especiais"],
      care:["Evitar tocar o cabelo em excesso após o serviço","Dormir com fronha de cetim para preservar o formato","Usar apenas produtos leves por cima","Reaplicar spray de fixação se necessário"],
      steps:[
        ["Diagnóstico do look","Definição do estilo — ondulado, cacheado ou liso volumoso."],
        ["Preparação térmica","Produtos de proteção antes da modelagem."],
        ["Modelagem fio a fio","Técnica de babyliss ou ferro modelador."],
        ["Fixação","Spray de longa duração sem pesar o fio."]
      ]
    },
    bronze: {
      title:"Bronze Natural",
      cat:"Bronze & Pele Iluminada",
      img:"images/hero-bronze.jpg",
      desc:"O bronze natural realça o tom da pele de forma uniforme, elegante e saudável, sem exposição aos raios UV. Por meio de produtos veganos e técnica personalizada, entrega uma aparência dourada e iluminada, respeitando a saúde da pele.",
      benefits:["Tom dourado uniforme sem exposição solar","Produtos veganos e seguros","Não mancha roupas nem estofados","Durabilidade média de 5 a 12 dias"],
      care:["Chegar com a pele limpa, sem cremes ou óleos","Evitar molhar ou suar durante 5 a 8h após aplicação","Primeiro banho com água morna, sem esfregar","Hidratar a pele diariamente após o primeiro banho"],
      steps:[
        ["Preparo da pele","Esfoliação e limpeza para melhor fixação."],
        ["Aplicação personalizada","Técnica exclusiva para tom uniforme e natural."],
        ["Tempo de ação","5 a 8 horas de fixação, sem contato com água."],
        ["Primeiro banho","Água morna, sem esponjas — resultado revelado."]
      ],
      price:"a partir de R$ 129,90"
    },
    sobrancelhas: {
      title:"Sobrancelhas",
      cat:"Olhar",
      img:"images/cat-olhar.jpg",
      desc:"Design de sobrancelhas, brow lamination, tintura e spa — cuidado completo para um olhar mais expressivo e alinhado ao formato do seu rosto.",
      benefits:["Simetria e design sob medida","Fios alinhados com brow lamination","Cor uniforme com tintura profissional","Fortalecimento com spa de sobrancelhas"],
      care:["Evitar molhar por 6h após tintura","Não usar maquiagem na região por 24h","Pentear os fios diariamente após lamination","Hidratar com sérum próprio para sobrancelhas"],
      steps:[
        ["Diagnóstico de formato","Análise do rosto e estrutura óssea."],
        ["Design personalizado","Marcação e alinhamento dos fios."],
        ["Tintura ou lamination","Conforme o resultado desejado."],
        ["Finalização","Spa nutritivo para fortalecer os fios."]
      ]
    },
    lash: {
      title:"Lash Lifting",
      cat:"Olhar",
      img:"images/cat-olhar.jpg",
      desc:"Curvatura natural e alongamento visual dos cílios, sem uso de extensões. O lash lifting realça o olhar com um efeito leve e duradouro.",
      benefits:["Efeito rímel automático","Sem manutenção diária","Resultado natural e duradouro","Fortalecimento incluso no procedimento"],
      care:["Evitar molhar os olhos nas primeiras 24h","Não usar máscara de cílios no primeiro dia","Evitar sauna e piscina nas primeiras 48h","Usar sérum de crescimento entre sessões"],
      steps:[
        ["Preparação","Limpeza e proteção da pálpebra."],
        ["Curvatura","Aplicação do molde e produto de curvatura."],
        ["Nutrição","Tintura opcional e fortalecimento dos fios."],
        ["Finalização","Remoção do molde e ajuste final do olhar."]
      ]
    },
    estetica_facial: {
      title:"Estética Facial",
      cat:"Rosto",
      img:"images/cat-labios.jpg",
      desc:"Limpeza de pele, microagulhamento, peelings, jato de plasma e tratamento para melasma — protocolos faciais para uma pele mais saudável, uniforme e luminosa.",
      benefits:["Renovação celular e textura mais uniforme","Redução de manchas e melasma","Estímulo de colágeno natural","Protocolos personalizados por tipo de pele"],
      care:["Uso obrigatório de protetor solar após o procedimento","Evitar exposição solar direta por alguns dias","Manter a pele hidratada diariamente","Seguir o intervalo indicado entre sessões"],
      steps:[
        ["Avaliação da pele","Diagnóstico do tipo de pele e objetivo do tratamento."],
        ["Limpeza profunda","Preparação da pele para o procedimento escolhido."],
        ["Protocolo ativo","Peeling, microagulhamento ou jato de plasma, conforme indicação."],
        ["Finalização calmante","Máscara e proteção para recuperação da pele."]
      ]
    },
    massagem: {
      title:"Massagens",
      cat:"Corpo & Bem-Estar",
      img:"images/cat-corporal.jpg",
      desc:"Massagem redutora de medidas com foco em bem-estar, circulação e relaxamento muscular — um momento de pausa e cuidado com o corpo.",
      benefits:["Redução de medidas e retenção","Relaxamento muscular profundo","Melhora da circulação sanguínea","Sensação de leveza imediata"],
      care:["Boa hidratação antes e depois da sessão","Evitar refeições pesadas antes do procedimento","Respeitar o intervalo entre sessões","Manter rotina de exercícios como complemento"],
      steps:[
        ["Anamnese","Identificação de objetivos e áreas de foco."],
        ["Preparação","Aplicação de óleos ou ativos redutores."],
        ["Massagem modeladora","Técnica manual com foco em medidas e circulação."],
        ["Finalização","Hidratação e sensação de leveza."]
      ]
    },
    drenagem: {
      title:"Drenagem",
      cat:"Corpo & Bem-Estar",
      img:"images/cat-corporal.jpg",
      desc:"Drenagem linfática e drenagem pós-parto conduzidas com técnica manual especializada, auxiliando na redução de inchaço e na recuperação do corpo.",
      benefits:["Redução de inchaço e retenção de líquido","Auxílio na recuperação pós-parto","Estímulo ao sistema linfático","Sensação de leveza e bem-estar"],
      care:["Beber bastante água após a sessão","Evitar sal em excesso no dia do procedimento","Repetir conforme protocolo indicado","Usar roupas confortáveis no dia"],
      steps:[
        ["Avaliação","Identificação da necessidade — geral ou pós-parto."],
        ["Preparação","Aplicação de óleo específico para deslize."],
        ["Drenagem manual","Movimentos técnicos que seguem o fluxo linfático."],
        ["Finalização","Hidratação e orientações de manutenção em casa."]
      ]
    },
    botox: {
      title:"Botox",
      cat:"Rosto",
      img:"images/cat-labios.jpg",
      desc:"Aplicação de toxina botulínica realizada com técnica precisa, suavizando linhas de expressão e devolvendo naturalidade ao rosto, sempre respeitando a expressividade de cada cliente.",
      benefits:["Suavização de linhas de expressão","Resultado natural, sem perda de expressividade","Prevenção do aprofundamento de rugas","Procedimento rápido, com retorno imediato à rotina"],
      care:["Evitar deitar-se nas primeiras 4h","Não praticar exercícios físicos no mesmo dia","Evitar massagear a região tratada","Retorno de avaliação em 15 dias"],
      steps:[
        ["Avaliação facial","Mapeamento da musculatura e pontos de aplicação."],
        ["Marcação","Definição precisa das áreas a serem tratadas."],
        ["Aplicação","Procedimento pontual, com agulhas finas."],
        ["Orientações finais","Cuidados pós-procedimento e retorno de avaliação."]
      ]
    },
    microagulhamento: {
      title:"Microagulhamento",
      cat:"Rosto",
      img:"images/cat-labios.jpg",
      desc:"Estímulo de colágeno através de microlesões controladas, indicado para textura da pele, cicatrizes de acne, poros dilatados e sinais de flacidez.",
      benefits:["Estímulo natural de colágeno e elastina","Melhora de textura e poros dilatados","Auxílio na redução de cicatrizes de acne","Pele mais firme e uniforme"],
      care:["Uso rigoroso de protetor solar por 7 dias","Evitar maquiagem nas primeiras 24h","Não se expor ao sol nos dias seguintes","Hidratação intensa durante a recuperação"],
      steps:[
        ["Avaliação da pele","Diagnóstico e definição da profundidade de agulhamento."],
        ["Assepsia e anestesia tópica","Preparação da pele para o conforto do procedimento."],
        ["Microagulhamento","Aplicação em toda a área tratada."],
        ["Máscara reparadora","Calmante e finalização protetora."]
      ]
    },
    unhas: {
      title:"Unhas",
      cat:"Especialidades da Casa",
      img:"images/cat-unhas.jpg",
      desc:"Manicure, pedicure, spa dos pés e unhas de gel — cuidado completo para mãos e pés, com o mesmo padrão de excelência da Casa Nataly Rodrigues.",
      benefits:["Higienização e cutilagem cuidadosas","Esmaltação de longa duração","Spa dos pés relaxante","Unhas de gel com acabamento impecável"],
      care:["Usar hidratante nas mãos diariamente","Evitar produtos de limpeza sem luvas","Retoque de gel a cada 15–20 dias","Manter cutículas hidratadas"],
      steps:[
        ["Higienização","Preparação e cutilagem cuidadosa."],
        ["Modelagem","Formato personalizado das unhas."],
        ["Esmaltação ou gel","Aplicação de acordo com a escolha da cliente."],
        ["Finalização","Óleo de cutícula e acabamento final."]
      ]
    },
    depilacao: {
      title:"Depilação",
      cat:"Especialidades da Casa",
      img:"images/cat-unhas.jpg",
      desc:"Depilação facial e corporal com técnica que prioriza o conforto e a pele saudável, incluindo o design de sobrancelhas por depilação.",
      benefits:["Pele lisa e uniforme por mais tempo","Técnica que minimiza o desconforto","Redução progressiva da força do pelo","Cuidado especial para peles sensíveis"],
      care:["Esfoliar a pele um dia antes do procedimento","Evitar sol direto por 24h após a depilação","Hidratar a pele diariamente","Usar roupas leves no dia do procedimento"],
      steps:[
        ["Avaliação da pele","Identificação de sensibilidade e área a ser tratada."],
        ["Preparação","Limpeza e aplicação de produto pré-depilação."],
        ["Depilação","Técnica adequada para cada região do corpo."],
        ["Finalização calmante","Produto pós-depilação para acalmar a pele."]
      ]
    }
  };

  /* ---------- Modal render/open/close ---------- */
  const modal = document.getElementById("serviceModal");
  const modalPanel = modal.querySelector(".service-modal-panel");

  function renderService(key){
    const s = SERVICES[key];
    if(!s) return;
    const waMsg = encodeURIComponent(`Olá! Gostaria de reservar a experiência "${s.title}" na Casa Nataly Rodrigues.`);
    modalPanel.innerHTML = `
      <div class="modal-close"><button aria-label="Fechar" data-close>&times;</button></div>
      <div class="modal-hero"><img src="${pickImg(s.img)}" alt="${s.title} — Casa Nataly Rodrigues" loading="lazy"></div>
      <div class="modal-body">
        <div class="eyebrow modal-eyebrow">${s.cat}</div>
        <h3 class="modal-title">${s.title}</h3>
        <p class="modal-desc">${s.desc}</p>
        <div class="modal-cols">
          <div class="modal-block">
            <h4>Benefícios</h4>
            <ul>${s.benefits.map(b=>`<li>${b}</li>`).join("")}</ul>
          </div>
          <div class="modal-block">
            <h4>Cuidados</h4>
            <ul>${s.care.map(c=>`<li>${c}</li>`).join("")}</ul>
          </div>
        </div>
        <div class="modal-block">
          <h4>Como funciona</h4>
          <div class="modal-steps">
            ${s.steps.map(([t,d])=>`<div class="modal-step"><div><strong>${t}</strong><p>${d}</p></div></div>`).join("")}
          </div>
        </div>
        ${s.price ? `<p style="font-family:var(--serif);font-style:italic;font-size:20px;margin-bottom:26px;">${s.price}</p>` : ""}
        <a class="btn btn-primary" data-magnetic target="_blank" rel="noopener" href="https://wa.me/${WA_NUMBER}?text=${waMsg}">
          Reservar esta experiência <span class="arrow">→</span>
        </a>
      </div>
    `;
    modalPanel.querySelector("[data-close]").addEventListener("click", closeModal);
  }

  let lastFocused = null;
  function openModal(key){
    lastFocused = document.activeElement;
    renderService(key);
    modal.classList.add("open");
    modal.setAttribute("role","dialog");
    modal.setAttribute("aria-modal","true");
    document.body.style.overflow = "hidden";
    modalPanel.scrollTop = 0;
    const closeBtn = modalPanel.querySelector("[data-close]");
    if(closeBtn) closeBtn.focus();
  }
  function closeModal(){
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if(lastFocused) lastFocused.focus();
  }
  modal.querySelector(".service-modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeModal(); });

  document.querySelectorAll("[data-service]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(el.dataset.service);
    });
  });

  /* ---------- Testimonial carousel ---------- */
  const track = document.querySelector(".testi-slides");
  const dotsWrap = document.querySelector(".testi-dots");
  if(track){
    const slides = [...track.children];
    let index = 0;
    slides.forEach((_,i) => {
      const b = document.createElement("button");
      if(i===0) b.classList.add("active");
      b.addEventListener("click", () => go(i));
      dotsWrap.appendChild(b);
    });
    function go(i){
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index*100}%)`;
      [...dotsWrap.children].forEach((d,di)=>d.classList.toggle("active", di===index));
    }
    let auto = setInterval(()=>go(index+1), 6000);
    track.parentElement.addEventListener("mouseenter", ()=>clearInterval(auto));
    track.parentElement.addEventListener("mouseleave", ()=>{ auto = setInterval(()=>go(index+1), 6000); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach((item, i) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    const aId = `faq-answer-${i}`;
    a.id = aId;
    q.setAttribute("aria-expanded", "false");
    q.setAttribute("aria-controls", aId);
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(o => {
        o.classList.remove("open");
        o.querySelector(".faq-a").style.maxHeight = null;
        o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if(!isOpen){
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Before / After slider ---------- */
  const baWrap = document.querySelector(".ba-wrap");
  if(baWrap){
    const after = baWrap.querySelector(".ba-after");
    const line = baWrap.querySelector(".ba-line");
    const handle = baWrap.querySelector(".ba-handle");
    let dragging = false;

    function setPos(clientX){
      const rect = baWrap.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      after.style.width = pct + "%";
      line.style.left = pct + "%";
      handle.style.left = pct + "%";
    }
    baWrap.addEventListener("mousedown", (e)=>{ dragging = true; setPos(e.clientX); });
    window.addEventListener("mousemove", (e)=>{ if(dragging) setPos(e.clientX); });
    window.addEventListener("mouseup", ()=> dragging = false);
    baWrap.addEventListener("touchstart", (e)=>{ dragging = true; setPos(e.touches[0].clientX); }, {passive:true});
    baWrap.addEventListener("touchmove", (e)=>{ if(dragging) setPos(e.touches[0].clientX); }, {passive:true});
    baWrap.addEventListener("touchend", ()=> dragging = false);
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value;
      const message = form.message.value.trim();
      let text = `Olá! Meu nome é ${name}.`;
      if(service) text += ` Tenho interesse no serviço: ${service}.`;
      if(message) text += ` ${message}`;
      text += ` Meu telefone: ${phone}.`;
      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- Service index — floating image preview follows cursor ---------- */
  const serviceIndex = document.getElementById("serviceIndex");
  const servicePreview = document.getElementById("servicePreview");
  if(serviceIndex && servicePreview && supportsHover){
    let pmx=0, pmy=0, prx=0, pry=0, previewActive=false;
    const loadedImgs = {};

    function ensureImg(src){
      src = pickImg(src);
      if(loadedImgs[src]) return loadedImgs[src];
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      servicePreview.appendChild(img);
      loadedImgs[src] = img;
      return img;
    }

    serviceIndex.addEventListener("mousemove", (e) => { pmx = e.clientX; pmy = e.clientY; });

    serviceIndex.querySelectorAll(".service-row").forEach(row => {
      row.addEventListener("mouseenter", () => {
        previewActive = true;
        servicePreview.classList.add("active");
        const src = row.dataset.img;
        Object.values(loadedImgs).forEach(im => im.classList.remove("show"));
        ensureImg(src).classList.add("show");
      });
    });
    serviceIndex.addEventListener("mouseleave", () => {
      previewActive = false;
      servicePreview.classList.remove("active");
    });

    (function previewLoop(){
      prx += (pmx-prx) * 0.16;
      pry += (pmy-pry) * 0.16;
      if(previewActive){
        servicePreview.style.transform = `translate(${prx}px, ${pry}px) translate(-50%,-60%) scale(1)`;
      }
      requestAnimationFrame(previewLoop);
    })();
  }

  /* ---------- Current year ---------- */
  const yearEl = document.getElementById("year");
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Custom cursor ---------- */
  if(supportsHover){
    document.documentElement.classList.add("has-cursor");
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    let mx=0,my=0, rx=0, ry=0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
    });
    (function loop(){
      rx += (mx-rx) * 0.18;
      ry += (my-ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();

    const hoverables = document.querySelectorAll(
      "a, button, .gallery-item, .insta-item, .spec-card, [data-cursor]"
    );
    hoverables.forEach(el => {
      const label = el.getAttribute("data-cursor") ||
        (el.classList.contains("gallery-item") ? "Ver" :
         el.classList.contains("insta-item") ? "Instagram" :
         el.classList.contains("spec-card") ? "Ver" : "");
      el.addEventListener("mouseenter", () => {
        ring.classList.add("hovering");
        if(label){
          ring.innerHTML = `<span class="cursor-label">${label}</span>`;
        }
      });
      el.addEventListener("mouseleave", () => {
        ring.classList.remove("hovering");
        ring.innerHTML = "";
      });
    });

    // darker sections -> lighter ring
    document.querySelectorAll(".bg-brown").forEach(sec => {
      sec.addEventListener("mouseenter", () => ring.classList.add("on-dark"));
      sec.addEventListener("mouseleave", () => ring.classList.remove("on-dark"));
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if(supportsHover){
    document.querySelectorAll("[data-magnetic]").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width/2;
        const relY = e.clientY - rect.top - rect.height/2;
        btn.style.transform = `translate(${relX*0.28}px, ${relY*0.4}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = "translate(0,0)"; });
    });
  }

  /* ---------- Philosophy sticky image swap ---------- */
  const philoImg = document.getElementById("philoImg");
  const philoItems = document.querySelectorAll(".philo-item");
  if(philoImg && philoItems.length){
    philoImg.setAttribute("src", pickImg(philoImg.getAttribute("src")));
    const philoIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const src = pickImg(entry.target.dataset.philoImg);
          if(src && philoImg.getAttribute("src") !== src){
            philoImg.style.opacity = "0";
            setTimeout(() => {
              philoImg.setAttribute("src", src);
              philoImg.style.opacity = "1";
            }, 220);
          }
        }
      });
    }, { threshold:.55 });
    philoItems.forEach(item => philoIO.observe(item));
  }

  /* ---------- Gallery lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  if(lightbox){
    const lbImg = lightbox.querySelector("img");
    const galleryItems = [...document.querySelectorAll(".gallery-item[data-lightbox]")];
    let lbIndex = 0;
    let lbLastFocused = null;
    function openLb(i){
      lbLastFocused = document.activeElement;
      lbIndex = (i + galleryItems.length) % galleryItems.length;
      const item = galleryItems[lbIndex];
      lbImg.setAttribute("src", pickImg(item.dataset.lightbox));
      lbImg.setAttribute("alt", item.querySelector("img").alt);
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      lightbox.querySelector("[data-lb-close]").focus();
    }
    function closeLb(){
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      if(lbLastFocused) lbLastFocused.focus();
    }
    galleryItems.forEach((item, i) => {
      item.addEventListener("click", () => openLb(i));
      item.addEventListener("keydown", (e) => {
        if(e.key === "Enter" || e.key === " "){
          e.preventDefault();
          openLb(i);
        }
      });
    });
    lightbox.querySelector("[data-lb-close]").addEventListener("click", closeLb);
    lightbox.querySelector("[data-lb-prev]").addEventListener("click", () => openLb(lbIndex-1));
    lightbox.querySelector("[data-lb-next]").addEventListener("click", () => openLb(lbIndex+1));
    lightbox.addEventListener("click", (e) => { if(e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if(!lightbox.classList.contains("open")) return;
      if(e.key === "Escape") closeLb();
      if(e.key === "ArrowRight") openLb(lbIndex+1);
      if(e.key === "ArrowLeft") openLb(lbIndex-1);
    });
  }

})();
