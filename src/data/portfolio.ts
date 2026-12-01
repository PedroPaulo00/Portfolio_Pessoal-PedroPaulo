/**
 * CONTEÚDO DO PORTFÓLIO — edite aqui.
 *
 * Bilíngue: todo texto corrido é `{ pt: '…', en: '…' }`. O TypeScript recusa
 * texto em uma língua só (nomes próprios iguais nas duas, como "GitHub", podem
 * ser string). O idioma exibido segue o navegador do visitante ou a escolha dele.
 *
 * - URLs opcionais ausentes = botão/link não exibido (nunca "#").
 * - Imagens: coloque arquivos em src/assets/ e importe-os aqui.
 */
import somFundo from '../assets/audio/som-fundo-loop.mp3';
import logo from '../assets/brands/logo.png';
import arquivosIcon from '../assets/desktop/arquivos.png';
import bonziIcon from '../assets/desktop/bonzi.png';
import bonziSurf from '../assets/desktop/bonzi-surf.webp';
import clippyAssistant from '../assets/desktop/clippy-assistente.webp';
import clippyIcon from '../assets/desktop/clippy.png';
import computadorIcon from '../assets/desktop/computador.png';
import cs16Icon from '../assets/desktop/cs16.png';
import lixeiraContent from '../assets/desktop/lixeira-conteudo.webp';
import lixeiraIcon from '../assets/desktop/lixeira.png';
import mediaPlayerIcon from '../assets/desktop/media-player.png';
import mediaPlayerVideo1 from '../assets/video/media-player-1.mp4';
import mediaPlayerVideo2 from '../assets/video/media-player-2.mp4';
import mediaPlayerVideo3 from '../assets/video/media-player-3.mp4';
import mediaPlayerVideo4 from '../assets/video/media-player-4.mp4';
import minecraftIcon from '../assets/desktop/minecraft.png';
import msnIcon from '../assets/desktop/msn.png';
import theSimsIcon from '../assets/desktop/thesims.png';
import aquanauta1 from '../assets/projetos/aquanauta-1.webp';
import aquanauta2 from '../assets/projetos/aquanauta-2.webp';
import aquanauta3 from '../assets/projetos/aquanauta-3.webp';
import aquanautaThumb from '../assets/projetos/aquanauta-thumb.webp';
import florDigital1 from '../assets/projetos/flor-digital-1.webp';
import florDigital2 from '../assets/projetos/flor-digital-2.webp';
import florDigital3 from '../assets/projetos/flor-digital-3.webp';
import florDigitalThumb from '../assets/projetos/flor-digital-thumb.webp';
import photo from '../assets/profile/foto.webp';
import fotoTcc from '../assets/profile/foto-tcc.webp';
import aquanautaLogo from '../assets/projetos/logos/aquanauta.png';
import diaraLogo from '../assets/projetos/logos/diara.png';
import foldaeroLogo from '../assets/projetos/logos/foldaero.png';
import sistrafaLogo from '../assets/projetos/logos/sistrafa.png';
// Flor Digital: recorte de A Noite Estrelada (gerado por `npm run images`).
import florDigitalLogo from '../assets/projetos/logos/flordigital.png';
import sistrafa1 from '../assets/projetos/sistrafa-1.webp';
import sistrafa2 from '../assets/projetos/sistrafa-2.webp';
import sistrafa3 from '../assets/projetos/sistrafa-3.webp';
import sistrafa4 from '../assets/projetos/sistrafa-4.webp';
import sistrafa5 from '../assets/projetos/sistrafa-5.webp';
import sistrafa6 from '../assets/projetos/sistrafa-6.webp';
import sistrafa7 from '../assets/projetos/sistrafa-7.webp';
import sistrafa8 from '../assets/projetos/sistrafa-8.webp';
import sistrafa9 from '../assets/projetos/sistrafa-9.webp';
import sistrafa10 from '../assets/projetos/sistrafa-10.webp';
import sistrafaThumb from '../assets/projetos/sistrafa-thumb.webp';
import type { PortfolioData } from '../types/portfolio';
import { FAVORITE_ARTISTS, FAVORITE_TRACKS } from './spotifyFavorites';

const florAlt1 = {
  pt: 'Buquê de flores em arte ASCII nas cores de A Noite Estrelada, de Van Gogh, sob um céu de redemoinhos, estrelas e lua, com a frase "Dizem que Van Gogh enxergava beleza até nas noites mais escuras...".',
  en: 'An ASCII-art flower bouquet in the colors of Van Gogh’s The Starry Night, under a sky of swirls, stars and a moon, with the line "Dizem que Van Gogh enxergava beleza até nas noites mais escuras..." ("They say Van Gogh saw beauty even in the darkest nights...").',
};

export const portfolio: PortfolioData<'source'> = {
  profile: {
    name: 'Pedro Paulo de Lima',
    role: {
      pt: 'Desenvolvedor de Sites e Aplicativos | Graduando em Ciência da Computação',
      en: 'Web & App Developer | Computer Science Undergraduate',
    },
    tagline: {
      pt: 'Estudo Ciência da Computação na UNICENTRO e crio sites e aplicativos. O que mais gosto de fazer são sites e landing pages para profissionais e pequenos negócios, como consultórios e lojas: páginas bonitas, rápidas e fáceis de usar no celular, que mostrem bem o seu trabalho. Também faço aplicativos com visual próprio, como o Aquanauta e o FoldAero. E este portfólio dá uma boa ideia do capricho que coloco em cada projeto.',
      en: 'I’m studying Computer Science at UNICENTRO and I build websites and apps. What I enjoy most is making websites and landing pages for professionals and small businesses, like clinics and shops: good-looking, fast pages that are easy to use on a phone and show your work well. I also make apps with their own look, like Aquanauta and FoldAero. And this portfolio gives you a good idea of the care I put into every project.',
    },
    logo: { src: logo, alt: { pt: '', en: '' } },
    photo: { src: photo, alt: { pt: 'Foto de Pedro Paulo de Lima', en: 'Photo of Pedro Paulo de Lima' } },
  },

  sections: [
    {
      id: 'inicio',
      label: { pt: 'Início', en: 'Home' },
      description: {
        pt: 'Apresentação e atalhos para o portfólio.',
        en: 'Introduction and shortcuts to the portfolio.',
      },
    },
    {
      id: 'servicos',
      label: { pt: 'Serviços', en: 'Services' },
      title: { pt: 'O que eu posso fazer por você', en: 'What I can do for you' },
      description: {
        pt: 'Sites, aplicativos, sistemas e ajuda com o computador, sob medida para o seu negócio.',
        en: 'Websites, apps, systems and computer help, tailored to your business.',
      },
    },
    {
      id: 'projetos',
      label: { pt: 'Projetos', en: 'Projects' },
      description: { pt: 'Trabalhos acadêmicos e pessoais.', en: 'Academic and personal work.' },
    },
    {
      id: 'sobre',
      label: { pt: 'Sobre', en: 'About' },
      description: {
        pt: 'Formação, trajetória, conquistas e perfil de desenvolvedor.',
        en: 'Education, background, achievements and developer profile.',
      },
    },
    {
      id: 'tecnologias',
      label: { pt: 'Tecnologias', en: 'Technologies' },
      description: {
        pt: 'Linguagens, frameworks e ferramentas com que trabalho.',
        en: 'Languages, frameworks and tools I work with.',
      },
    },
    {
      id: 'spotify',
      label: { pt: 'Spotify', en: 'Spotify' },
      title: { pt: 'O que estou ouvindo', en: 'What I’m listening to' },
      description: {
        pt: 'Música é a minha maior paixão e está presente em todos os meus dias. Veja o que estou ouvindo agora!',
        en: 'Music is my biggest passion and it’s part of every single day. See what I’m listening to right now!',
      },
    },
    {
      id: 'contato',
      label: { pt: 'Contato', en: 'Contact' },
      description: { pt: 'E-mail, GitHub e redes.', en: 'Email, GitHub and social media.' },
    },
  ],

  projects: [
    {
      id: 'aquanauta',
      logo: aquanautaLogo,
      color: '#1fa89a', // cor mais presente no logo/capturas: tinge o fundo do card
      name: { pt: 'Aquanauta (TCC)', en: 'Aquanauta (Undergraduate thesis)' },
      category: 'academico',
      summary: {
        pt: 'Aplicativo para computador que criei no meu TCC para ajudar quem passa o dia na frente da tela a cuidar da saúde. Ele acompanha o tempo de uso, tem ciclos Pomodoro, lembra a hora de beber água, alongar e descansar os olhos, e ainda tem uma agenda para organizar a rotina.',
        en: 'A desktop app I built for my undergraduate thesis to help people who spend the whole day in front of a screen take care of their health. It tracks screen time, runs Pomodoro cycles, reminds you to drink water, stretch and rest your eyes, and has a planner for your routine.',
      },
      stack: ['Electron', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'localStorage'],
      status: 'concluido',
      // Artigo do TCC (Google Drive): o botão pede confirmação antes de abrir.
      articleUrl: 'https://drive.google.com/file/d/1U15mf-N3OZpTMGDtZW2CBChxeqQ5ujMi/view',
      repositoryUrl: 'https://github.com/PedroPaulo00/TCC_AQUANAUTA',
      demoUrl: 'https://tcc-aquanauta.vercel.app/',
      thumbnail: {
        src: aquanautaThumb,
        alt: {
          pt: 'Capturas do Aquanauta: janela principal, cadastro de medicamento e notificação de hidratação.',
          en: 'Aquanauta screenshots: main window, medication form and hydration notification.',
        },
      },
      gallery: [
        {
          src: aquanauta1,
          alt: {
            pt: 'Janela principal do Aquanauta, com o mascote, o temporizador Pomodoro e os lembretes de hidratação, alongamento e descanso dos olhos.',
            en: 'Aquanauta main window, with the mascot, the Pomodoro timer and the hydration, stretching and eye-rest reminders.',
          },
        },
        {
          src: aquanauta2,
          alt: {
            pt: 'Janela "Adicionar Medicamento", com nome, dose, horários, dias da semana e observações.',
            en: '"Add Medication" window, with name, dose, times, weekdays and notes.',
          },
        },
        {
          src: aquanauta3,
          alt: {
            pt: 'Notificação de hidratação: "Hora de beber água! Mantenha-se hidratado."',
            en: 'Hydration notification: "Time to drink water! Stay hydrated."',
          },
        },
      ],
      details: {
        pt: 'Projeto de TCC em Ciência da Computação na UNICENTRO, feito em Electron, com o código dividido em módulos JavaScript independentes. Tem monitoramento de atividade, notificações que aparecem na hora certa, Pomodoro configurável, agenda, controle de medicamentos e um mascote interativo.\n\nA interface usa gradientes, transparências e animações inspirados no Frutiger Aero e no Windows Vista/7. Os dados ficam guardados no próprio computador, sem precisar de internet.\n\nFui construindo aos poucos, testando à mão e fazendo eu mesmo uma avaliação com base nas dez heurísticas de Nielsen. Os testes com usuários de verdade ficam para uma próxima etapa.',
        en: 'Undergraduate thesis project in Computer Science at UNICENTRO, built with Electron and split into independent JavaScript modules. It has activity monitoring, notifications that show up at the right moment, a configurable Pomodoro timer, a planner, medication tracking and an interactive mascot.\n\nThe interface uses gradients, transparency and animations inspired by Frutiger Aero and Windows Vista/7. All data is stored locally, so no internet connection is needed.\n\nI built it step by step, with manual testing and a heuristic evaluation I ran myself, based on Nielsen’s ten heuristics. Testing with real users is left for a next stage.',
      },
    },
    {
      id: 'sistrafa',
      logo: sistrafaLogo,
      color: '#14c98c', // verde do lobo-guará do logo e das capturas: tinge o fundo do card
      name: { pt: 'SISTRAFA (Estágio-Pesquisa)', en: 'SISTRAFA (Research internship)' },
      category: 'academico',
      summary: {
        pt: 'App (PWA e Android) que fiz no meu estágio-pesquisa para ajudar policiais e bombeiros a atender ocorrências com animais silvestres: avaliação de risco passo a passo, orientações de manejo explicando o porquê de cada uma, fotos com registro de integridade e relatório em PDF, tudo funcionando sem internet.',
        en: 'An app (PWA and Android) I built during my research internship to help police officers and firefighters handle wildlife incidents: step-by-step risk assessment, handling guidance that explains the reason for each step, photos with integrity records and a PDF report, all working offline.',
      },
      stack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'PWA',
        'Service Worker',
        'IndexedDB',
        'localStorage',
        'jsPDF',
        'Web Crypto',
        { pt: 'API do iNaturalist', en: 'iNaturalist API' },
        'Android (WebView)',
        'Java',
      ],
      status: 'em-andamento',
      repositoryUrl: 'https://github.com/PedroPaulo00/SISTRAFA_EstagioPesquisa',
      thumbnail: {
        src: sistrafaThumb,
        alt: {
          pt: 'Telas do SISTRAFA: início, pergunta da avaliação de risco, checklist operacional e ficha da jararaca no guia de fauna.',
          en: 'SISTRAFA screens: home, a risk-assessment question, the operational checklist and the jararaca entry in the wildlife guide.',
        },
      },
      gallery: [
        {
          src: sistrafa1,
          alt: {
            pt: 'Tela inicial com o atalho "Situação de risco", o botão "Nova ocorrência" e os acessos às ocorrências, ao guia, aos contatos e ao perfil.',
            en: 'Home screen with the "Risk situation" shortcut, the "New incident" button and links to incidents, the guide, contacts and profile.',
          },
        },
        {
          src: sistrafa2,
          alt: {
            pt: 'Avaliação de risco: uma pergunta por vez, com "Sim", "Não" e "Não sei", e a orientação de segurança destacada conforme a resposta.',
            en: 'Risk assessment: one question at a time, with "Yes", "No" and "Don’t know", and safety guidance highlighted according to the answer.',
          },
        },
        {
          src: sistrafa3,
          alt: {
            pt: 'Checklist operacional da avaliação inicial e da segurança da equipe, baseado em protocolo de atuação policial.',
            en: 'Operational checklist for the initial assessment and team safety, based on a police field protocol.',
          },
        },
        {
          src: sistrafa6,
          alt: {
            pt: 'Cadastro de animais em lote: espécies com quantidade, identificação a confirmar e orientações para aves.',
            en: 'Batch animal registration: species with quantities, identification still to confirm and guidance for birds.',
          },
        },
        {
          src: sistrafa7,
          alt: {
            pt: 'Foto salva no aparelho com data, hora, legenda e local, e as opções de recortar, editar dados e excluir.',
            en: 'Photo saved on the device with date, time, caption and location, and options to crop, edit details and delete.',
          },
        },
        {
          src: sistrafa8,
          alt: {
            pt: 'Horários do atendimento: início e conclusão de cada uma das oito etapas, duração total e pausas.',
            en: 'Incident timeline: start and end of each of the eight steps, total duration and pauses.',
          },
        },
        {
          src: sistrafa5,
          alt: {
            pt: 'Orientações apresentadas na revisão da ocorrência, cada uma com a justificativa ("Por quê").',
            en: 'Guidance shown when reviewing the incident, each with its justification ("Why").',
          },
        },
        {
          src: sistrafa9,
          alt: {
            pt: 'Primeira página do relatório em PDF gerado no aparelho, com identificação, local e respostas da avaliação de risco (dados fictícios).',
            en: 'First page of the PDF report generated on the device, with identification, location and risk-assessment answers (sample data).',
          },
        },
        {
          src: sistrafa4,
          alt: {
            pt: 'Ficha da jararaca no guia de fauna, com nível de risco, como reconhecer e cuidados no manejo.',
            en: 'Jararaca (lancehead viper) entry in the wildlife guide, with risk level, identification tips and handling precautions.',
          },
        },
        {
          src: sistrafa10,
          alt: {
            pt: 'Tela inicial no tema claro, o "modo sol", com contraste reforçado para usar o celular sob luz forte.',
            en: 'Home screen in the light theme, the "sun mode", with stronger contrast for using the phone in bright sunlight.',
          },
        },
      ],
      details: {
        pt: 'Estágio-pesquisa do curso de Ciência da Computação da UNICENTRO, em parceria com o Laboratório de Anatomia Patológica Veterinária. Ocorrências com animais silvestres costumam ser atendidas por agentes sem formação em manejo de fauna, muitas vezes em locais sem conexão.\n\nO SISTRAFA divide o atendimento em oito etapas, com uma pergunta por vez (as próximas dependem da resposta), um checklist de 29 itens baseado em protocolo de atuação policial e 22 regras que geram orientações, cada uma com a sua justificativa. Dá para cadastrar animais individuais ou em lotes (30 aves apreendidas numa única ficha, por exemplo), registrar fotografias com metadados Exif e código SHA-256 (preservando o arquivo original), anotar os horários de cada etapa e quem recebeu os animais, consultar um guia de 29 espécies do Paraná complementado pela API do iNaturalist e gerar o relatório em PDF no próprio aparelho.\n\nFiz tudo em HTML, CSS e JavaScript puros, sem servidor de dados: Service Worker, localStorage e IndexedDB fazem o app funcionar sem internet, e todos os dados ficam só no celular. Também há uma versão para Android, um invólucro em Java que usa a câmera, a localização e a pasta de downloads do aparelho.\n\nNa versão 0.9.0 entraram o "modo sol" (texto com contraste de 7:1 para usar sob luz forte), um modo leve automático para celulares simples, cópia de segurança com fotos conferidas pelo SHA-256, PIN guardado com PBKDF2, política de segurança de conteúdo (CSP) e testes automatizados versionados para as regras, os dados, o uso sem conexão, o PDF e a segurança.\n\nOs próximos passos são a revisão do conteúdo por especialistas e os testes em campo. O trabalho virou um artigo científico.',
        en: 'Research internship in the Computer Science program at UNICENTRO, in partnership with the Veterinary Pathology Laboratory. Wildlife incidents are often handled by officers with no training in animal handling, frequently in places without a connection.\n\nSISTRAFA organizes each incident into eight steps, with conditional questions shown one at a time, a 29-item checklist based on a police field protocol and 22 rules that produce guidance together with its justification. It records individual animals or batches (30 seized birds in a single entry, for example), stores photos with Exif metadata and a SHA-256 hash (keeping the original file), logs the time of each step and who received the animals, includes a guide to 29 species from Paraná complemented by the iNaturalist API, and generates the PDF report on the device.\n\nIt is built with plain HTML, CSS and JavaScript, with no data server: a Service Worker, localStorage and IndexedDB make it work offline, and all data stays on the phone. There is also an Android version, a Java wrapper that uses the device’s camera, location and downloads folder.\n\nVersion 0.9.0 added a "sun mode" (7:1 text contrast for bright light), an automatic lightweight mode for basic phones, backups with photos verified by SHA-256, a PIN stored with PBKDF2, a Content Security Policy and versioned automated tests for the rules, data, offline use, the PDF and security.\n\nThe next steps are content review by specialists and field testing. The work resulted in a scientific paper.',
      },
    },
    {
      id: 'diara',
      logo: diaraLogo,
      color: '#1e9bf0', // cor mais presente no logo/capturas: tinge o fundo do card
      name: 'Diara (PET-Saúde Digital - GT04)',
      category: 'academico',
      summary: {
        pt: 'Aplicativo para monitoramento e controle da glicose e do diabetes, desenvolvido em equipe no PET-Saúde Digital (GT 04). Dá para registrar medições, refeições e medicamentos, ver gráficos e receber lembretes para acompanhar o tratamento no dia a dia.',
        en: 'An app for monitoring and managing blood glucose and diabetes, built as a team in the PET-Saúde Digital program (GT 04). You can log glucose readings, meals and medication, see charts and get reminders to keep up with the treatment day to day.',
      },
      stack: [
        'Flutter',
        'Dart',
        'Firebase Authentication',
        'Cloud Firestore',
        'fl_chart',
        { pt: 'Notificações locais', en: 'Local notifications' },
        { pt: 'Widget de tela inicial', en: 'Home-screen widget' },
      ],
      status: 'em-andamento',
      details: {
        pt: 'Projeto do Grupo Tutorial 04 do PET-Saúde Digital, desenvolvido em Flutter com Firebase (autenticação e Cloud Firestore). O app permite registrar medições de glicose, refeições, medicamentos e anotações; acompanhar o histórico e gráficos de evolução; configurar lembretes com notificações; e exportar os dados em CSV e PDF para compartilhar com profissionais de saúde.\n\nMinhas contribuições incluem o widget de tela inicial com a última medição de glicose, o login com Google e por SMS e a nova identidade do aplicativo, com o nome Diara e o logotipo.',
        en: 'A project from Tutorial Group 04 of the PET-Saúde Digital program, built with Flutter and Firebase (authentication and Cloud Firestore). The app records glucose readings, meals, medication and notes; shows history and trend charts; schedules reminders with notifications; and exports data as CSV and PDF to share with health professionals.\n\nMy contributions include the home-screen widget showing the latest glucose reading, sign-in with Google and by SMS, and the app’s new identity, with the Diara name and logo.',
      },
    },
    {
      id: 'foldaero',
      logo: foldaeroLogo,
      color: '#79b829', // cor mais presente no logo/capturas: tinge o fundo do card
      name: 'FoldAero',
      category: 'pessoal',
      summary: {
        pt: 'Galeria de fotos, vídeos e GIFs para Android e iOS, com interface inspirada nos Windows XP, Vista e 7. Tudo fica guardado só no celular, bem organizado e com aquele visual nostálgico.',
        en: 'A photo, video and GIF gallery for Android and iOS, with an interface inspired by Windows XP, Vista and 7. Everything stays on your phone, neatly organized and with that nostalgic look.',
      },
      stack: [
        'JavaScript',
        'HTML5',
        'CSS3',
        'Capacitor',
        'Android',
        'iOS',
        { pt: 'Plugin nativo próprio', en: 'Custom native plugin' },
      ],
      status: 'em-andamento',
      repositoryUrl: 'https://github.com/PedroPaulo00/FoldAero',
      details: {
        pt: 'Primeiro aplicativo da AquariusFresh Lab, projeto independente de desenvolvimento de software. O app organiza mídias armazenadas no próprio dispositivo, sem enviá-las para servidores. Usa o Capacitor para combinar interface web e recursos nativos: leitura da galeria, criação de miniaturas, abertura de vídeos, renomeação e exclusão com confirmação do sistema.\n\nO mais difícil tem sido lidar com as diferenças entre o Android e o iOS sem perder o visual Frutiger Aero.',
        en: 'The first app from AquariusFresh Lab, an independent software development project. The app organizes media stored on the device itself, without uploading it to servers. It uses Capacitor to combine a web interface with native features: reading the gallery, generating thumbnails, opening videos, and renaming and deleting with system confirmation.\n\nThe hardest part has been dealing with the differences between Android and iOS without losing the Frutiger Aero look.',
      },
    },
    {
      id: 'flordigital',
      logo: florDigitalLogo,
      color: '#2a46a8', // azul-ultramar do logo (A Noite Estrelada): tinge o fundo do card
      name: 'Flor Digital',
      category: 'pessoal',
      summary: {
        pt: 'Experiência interativa na web inspirada em A Noite Estrelada, de Van Gogh: um buquê de flores em 3D feito de caracteres ASCII floresce sob um céu de redemoinhos animados, enquanto uma pequena história se escreve na tela e termina numa surpresa.',
        en: 'An interactive web experience inspired by Van Gogh’s The Starry Night: a 3D flower bouquet made of ASCII characters blooms under a sky of animated swirls while a short story types itself on screen and ends in a surprise.',
      },
      stack: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Canvas',
        'MediaPipe',
        { pt: 'Câmera (getUserMedia)', en: 'Camera (getUserMedia)' },
      ],
      status: 'concluido',
      repositoryUrl: 'https://github.com/PedroPaulo00/FlorDigital_s2',
      demoUrl: 'https://a-noite-estrelada.vercel.app/',
      thumbnail: { src: florDigitalThumb, alt: florAlt1 },
      gallery: [
        { src: florDigital1, alt: florAlt1 },
        {
          src: florDigital2,
          alt: {
            pt: 'O buquê ASCII com o botão "Uma última estrela...", que abre a surpresa.',
            en: 'The ASCII bouquet with the "Uma última estrela..." ("One last star...") button, which opens the surprise.',
          },
        },
        {
          src: florDigital3,
          alt: {
            pt: 'A Noite Estrelada recriada em caracteres ASCII coloridos, com a frase "Não sei pintar um céu estrelado, mas sei programar um pra você." e o botão "Clique aqui pra ver a estrela mais bonita do universo!".',
            en: 'The Starry Night recreated in colored ASCII characters, with the line "Não sei pintar um céu estrelado, mas sei programar um pra você." ("I can’t paint a starry sky, but I can code one for you.") and the button "Clique aqui pra ver a estrela mais bonita do universo!" ("Click here to see the most beautiful star in the universe!").',
          },
        },
      ],
      details: {
        pt: 'Projeto pessoal feito por diversão, todo em HTML, CSS e JavaScript puros, desenhado em Canvas. As flores são modeladas em 3D e convertidas em caracteres ASCII a cada quadro, com a paleta da pintura: azul-ultramar, amarelo-limão, turquesa e o verde do cipreste. O céu tem redemoinhos que se movem como pinceladas, estrelas que pulsam, estrelas cadentes e a lua.\n\nA história aparece digitada em etapas ("Dizem que Van Gogh enxergava beleza até nas noites mais escuras..." e "Então pensei em te dar um pedacinho desse céu.") até o botão "Uma última estrela...". Ele revela A Noite Estrelada inteira em ASCII, com uma panorâmica lenta, e convida a abrir a câmera: um modelo de segmentação do MediaPipe separa a pessoa do fundo e a transforma numa estrela, com halo dourado e céu noturno. A imagem fica só no aparelho, sem gravar nem enviar nada.\n\nO enquadramento se adapta a qualquer tela, do celular ao monitor, e quem pede menos animação no sistema vê uma versão mais calma.',
        en: 'A personal project made for fun, built with plain HTML, CSS and JavaScript and drawn on Canvas. The flowers are modeled in 3D and turned into ASCII characters every frame, using the painting’s palette: ultramarine blue, lemon yellow, turquoise and the cypress green. The sky has swirls that move like brushstrokes, pulsing stars, shooting stars and the moon.\n\nThe story types itself out in steps ("They say Van Gogh saw beauty even in the darkest nights..." and "So I thought I’d give you a little piece of that sky.") until the "One last star..." button. It reveals the whole Starry Night in ASCII with a slow pan and invites you to open the camera: a MediaPipe segmentation model separates the person from the background and turns them into a star, with a golden halo and a night sky. The image stays on the device, nothing is recorded or sent.\n\nThe framing adapts to any screen, from phones to monitors, and people who ask their system for less motion get a calmer version.',
      },
    },
  ],

  about: {
    paragraphs: [
      {
        pt: 'Meu interesse por tecnologia começou na infância e ganhou força com o exemplo da minha irmã, doutora e professora de Ciência da Computação. Na graduação, na UNICENTRO, passei por várias áreas da Computação e acabei me encontrando na criação de sites, de aplicativos e no design de interfaces. No TCC, criei o Aquanauta, um aplicativo desktop de bem-estar digital com monitoramento de atividade, lembretes, organização da rotina e uma interface inspirada no Frutiger Aero.',
        en: 'My interest in technology started in childhood and grew with the example of my sister, who has a PhD and teaches Computer Science. During my degree at UNICENTRO I tried out different areas of computing and connected most with building websites, developing apps and interface design. For my thesis I built Aquanauta, a digital well-being desktop app with activity monitoring, reminders, routine planning and a Frutiger Aero-inspired interface.',
      },
      {
        pt: 'Costumo trabalhar por partes: planejo a estrutura, construo uma coisa de cada vez, testo e vou ajustando até ficar do jeito certo. Gosto de código organizado, fácil de mexer depois, e de interfaces caprichadas que funcionem em qualquer tela. Uso ferramentas de IA no dia a dia, mas sempre reviso e entendo o que elas sugerem antes de usar. Num site, penso em quem vai visitar: a informação certa logo de cara, um visual que combine com o negócio e um caminho fácil até o contato, seja pelo WhatsApp, por um agendamento ou pelo endereço no mapa.',
        en: 'I like to work in parts: I plan the structure, build one thing at a time, test it and keep adjusting until it feels right. I like organized code that’s easy to change later, and careful interfaces that work on any screen. I use AI tools every day, but I always review and understand what they suggest before using it. On a website, I think about the visitor: the right information up front, a look that fits the business and an easy path to getting in touch, whether by WhatsApp, a booking or the address on a map.',
      },
      {
        pt: 'Fora do código, minha maior paixão é a música: ela está comigo em quase tudo o que faço, inclusive enquanto programo. Por isso este portfólio tem uma seção com o que ando ouvindo no Spotify.',
        en: 'Outside of code, my biggest passion is music: it’s with me in almost everything I do, including while I program. That’s why this portfolio has a section showing what I’ve been listening to on Spotify.',
      },
    ],
    // Ficha rápida (cartão no topo do Sobre). Item sem `value` não aparece:
    // preencha onde nasceu e onde mora quando quiser mostrar.
    facts: [
      {
        kind: 'born',
        label: { pt: 'Natural de', en: 'Hometown' },
        value: { pt: 'Guarapuava, Paraná - Brasil', en: 'Guarapuava, Paraná - Brazil' },
      },
      {
        kind: 'study',
        label: { pt: 'Estudo', en: 'Studying' },
        value: { pt: 'Ciência da Computação na UNICENTRO', en: 'Computer Science at UNICENTRO' },
      },
      {
        kind: 'focus',
        label: { pt: 'Foco', en: 'Focus' },
        value: {
          pt: 'Sites, landing pages, aplicativos e design de interfaces',
          en: 'Websites, landing pages, apps and interface design',
        },
      },
      {
        kind: 'languages',
        label: { pt: 'Idiomas', en: 'Languages' },
        value: { pt: 'Português, inglês e espanhol', en: 'Portuguese, English and Spanish' },
      },
      {
        kind: 'passion',
        label: { pt: 'Maior paixão', en: 'Greatest passion' },
        value: { pt: 'Música', en: 'Music' },
      },
    ],
    // Carrossel de fotos do Sobre. Vazio = vagas "foto em breve". Para adicionar:
    // coloque a imagem em src/assets/, importe no topo e acrescente { src, alt }.
    photos: [],
    education: {
      course: {
        pt: 'Bacharelado em Ciência da Computação — Universidade Estadual do Centro-Oeste (UNICENTRO)',
        en: 'Bachelor’s degree in Computer Science — Universidade Estadual do Centro-Oeste (UNICENTRO), Brazil',
      },
      stage: {
        pt: '4º ano da graduação · previsão de conclusão: julho de 2027',
        en: '4th year · expected graduation: July 2027',
      },
    },
    highlights: [
      { pt: 'Estágio na área de TI — Campo Real (2024)', en: 'IT internship — Campo Real (2024)' },
      {
        pt: 'Campeão paranaense da Olimpíada Brasileira de Robótica (OBR), 2013',
        en: 'Paraná state champion, Brazilian Robotics Olympiad (OBR), 2013',
      },
      { pt: '8º lugar na etapa nacional da OBR, 2013', en: '8th place in the OBR national stage, 2013' },
      {
        pt: 'Desenvolvimento do Aquanauta como TCC em Ciência da Computação',
        en: 'Built Aquanauta as my Computer Science undergraduate thesis',
      },
    ],
    interests: [
      { pt: 'UI/UX e Interação Humano-Computador', en: 'UI/UX and Human-Computer Interaction' },
      { pt: 'Criação de sites e landing pages', en: 'Websites and landing pages' },
      { pt: 'Desenvolvimento mobile', en: 'Mobile development' },
      { pt: 'Aplicações desktop', en: 'Desktop applications' },
      { pt: 'Design responsivo', en: 'Responsive design' },
      { pt: 'Nostalgia Digital', en: 'Digital nostalgia' },
      { pt: 'Inteligência artificial aplicada ao desenvolvimento', en: 'AI applied to software development' },
      {
        pt: 'Interfaces skeuomórficas, Frutiger Aero e glassmorphism',
        en: 'Skeuomorphic interfaces, Frutiger Aero and glassmorphism',
      },
    ],
    languages: [
      { flag: 'br', label: { pt: 'Português (nativo)', en: 'Portuguese (native)' } },
      { flag: 'us', label: { pt: 'Inglês (fluente)', en: 'English (fluent)' } },
      { flag: 'es', label: { pt: 'Espanhol (compreensão)', en: 'Spanish (reading and listening)' } },
    ],
  },

  skills: [
    {
      title: { pt: 'Linguagens', en: 'Languages' },
      items: ['JavaScript', 'TypeScript', 'Dart', 'Java', 'Python', 'C', 'C++', 'HTML5', 'CSS3'],
    },
    {
      title: { pt: 'Frameworks e bibliotecas', en: 'Frameworks and libraries' },
      items: ['Flutter', 'React', 'Spring', 'Electron', 'Node.js', 'Capacitor'],
    },
    {
      title: { pt: 'Ferramentas', en: 'Tools' },
      items: [
        'Git',
        'GitHub',
        'Docker',
        'Figma',
        'Visual Studio Code',
        'Claude Code',
        'OpenAI Codex',
        'ChatGPT',
        'Gemini',
      ],
    },
    {
      title: { pt: 'Bancos de dados e infraestrutura', en: 'Databases and infrastructure' },
      items: ['Firebase', 'PostgreSQL', 'localStorage'],
    },
    {
      title: { pt: 'Design e IHC', en: 'Design and HCI' },
      items: [
        { pt: 'Prototipação de interfaces', en: 'Interface prototyping' },
        { pt: 'Responsividade', en: 'Responsive design' },
        'Glassmorphism',
        { pt: 'Skeuomorfismo', en: 'Skeuomorphism' },
        'Frutiger Aero',
        { pt: 'Heurísticas de usabilidade', en: 'Usability heuristics' },
      ],
    },
  ],

  // Serviços (seção #servicos). `featured: true` = cartão maior, com selo de destaque.
  // Ícones disponíveis: sites, apps, sistemas, automacao, design, formatacao.
  services: {
    items: [
      {
        id: 'sites',
        icon: 'sites',
        featured: true,
        title: { pt: 'Sites e landing pages', en: 'Websites and landing pages' },
        summary: {
          pt: 'Um site bonito, rápido e fácil de usar no celular, que apresenta o seu trabalho e leva o visitante direto até você.',
          en: 'A good-looking, fast website that is easy to use on a phone, presents your work and takes visitors straight to you.',
        },
        includes: [
          { pt: 'Visual sob medida, com a identidade do seu negócio', en: 'Custom design with your business identity' },
          {
            pt: 'Funciona bem no celular, no tablet e no computador',
            en: 'Works well on phones, tablets and computers',
          },
          { pt: 'Botão de WhatsApp, mapa e redes sociais', en: 'WhatsApp button, map and social media' },
          { pt: 'Preparado para aparecer no Google', en: 'Ready to show up on Google' },
          { pt: 'Ajuda com domínio e hospedagem', en: 'Help with domain and hosting' },
        ],
        idealFor: {
          pt: 'consultórios, clínicas, lojas, restaurantes e profissionais autônomos',
          en: 'medical practices, clinics, shops, restaurants and freelancers',
        },
      },
      {
        id: 'apps',
        icon: 'apps',
        title: { pt: 'Aplicativos', en: 'Apps' },
        summary: {
          pt: 'Apps para Android e iOS, ou que rodam direto no navegador, com uma interface caprichada.',
          en: 'Apps for Android and iOS, or that run right in the browser, with a polished interface.',
        },
        includes: [
          { pt: 'Android, iOS e web (PWA)', en: 'Android, iOS and web (PWA)' },
          { pt: 'Login, notificações e uso sem internet', en: 'Sign-in, notifications and offline use' },
          { pt: 'Dados guardados com segurança', en: 'Data stored securely' },
        ],
      },
      {
        id: 'sistemas',
        icon: 'sistemas',
        title: { pt: 'Sistemas sob medida', en: 'Custom systems' },
        summary: {
          pt: 'Ferramentas web para o dia a dia do seu negócio, no lugar de planilhas soltas e cadernos.',
          en: 'Web tools for your day-to-day business, instead of scattered spreadsheets and notebooks.',
        },
        includes: [
          { pt: 'Cadastros de clientes, produtos e serviços', en: 'Customer, product and service records' },
          { pt: 'Agendamentos e controle de pedidos', en: 'Bookings and order tracking' },
          { pt: 'Relatórios e exportação em PDF', en: 'Reports and PDF export' },
        ],
      },
      {
        id: 'automacao',
        icon: 'automacao',
        title: { pt: 'Automação de processos', en: 'Process automation' },
        summary: {
          pt: 'Aquela tarefa repetitiva que toma horas toda semana pode virar um clique.',
          en: 'That repetitive task that takes hours every week can become a single click.',
        },
        includes: [
          { pt: 'Planilhas e relatórios automáticos', en: 'Automatic spreadsheets and reports' },
          { pt: 'Organização e conversão de arquivos', en: 'File organization and conversion' },
          { pt: 'Scripts e integrações entre sistemas', en: 'Scripts and integrations between systems' },
        ],
      },
      {
        id: 'design',
        icon: 'design',
        title: { pt: 'Design de interfaces', en: 'Interface design' },
        summary: {
          pt: 'Protótipos e telas pensadas para quem vai usar, ou um visual novo para um site antigo.',
          en: 'Prototypes and screens designed for the people who will use them, or a fresh look for an old website.',
        },
        includes: [
          { pt: 'Protótipos navegáveis no Figma', en: 'Clickable prototypes in Figma' },
          { pt: 'Redesenho de sites e apps', en: 'Website and app redesign' },
          { pt: 'Avaliação de usabilidade', en: 'Usability review' },
        ],
      },
      {
        id: 'formatacao',
        icon: 'formatacao',
        title: { pt: 'Formatação e manutenção', en: 'Formatting and maintenance' },
        summary: {
          pt: 'Computador lento ou com problema? Formato, instalo e deixo tudo funcionando de novo.',
          en: 'Slow or troubled computer? I format it, install what you need and get everything working again.',
        },
        includes: [
          { pt: 'Formatação e instalação do Windows', en: 'Formatting and Windows installation' },
          { pt: 'Programas, drivers e atualizações', en: 'Software, drivers and updates' },
          { pt: 'Backup dos seus arquivos e limpeza', en: 'File backup and cleanup' },
        ],
      },
    ],
    steps: [
      {
        title: { pt: 'Conversa', en: 'Chat' },
        text: {
          pt: 'Você me conta o que precisa, pelo WhatsApp ou por e-mail.',
          en: 'You tell me what you need, by WhatsApp or email.',
        },
      },
      {
        title: { pt: 'Proposta', en: 'Proposal' },
        text: {
          pt: 'Mando uma proposta clara, com o que vai ser feito, prazo e valor.',
          en: 'I send a clear proposal with the scope, timeline and price.',
        },
      },
      {
        title: { pt: 'Desenvolvimento', en: 'Development' },
        text: {
          pt: 'Construo o projeto e mostro prévias para você acompanhar e opinar.',
          en: 'I build the project and share previews so you can follow along and give feedback.',
        },
      },
      {
        title: { pt: 'Entrega e suporte', en: 'Delivery and support' },
        text: {
          pt: 'Entrego tudo funcionando e continuo por perto para ajustes.',
          en: 'I deliver everything working and stay around for adjustments.',
        },
      },
    ],
    cta: {
      title: { pt: 'Vamos tirar sua ideia do papel?', en: 'Shall we bring your idea to life?' },
      text: {
        pt: 'Me chame para conversar. O orçamento é sem compromisso.',
        en: 'Reach out for a chat. Quotes are free, with no commitment.',
      },
    },
  },

  contact: {
    intro: {
      pt: 'Precisa de um site ou de uma landing page para o seu consultório, loja ou negócio? Faço páginas sob medida, bonitas, rápidas e pensadas para o celular. Também estou aberto a oportunidades de trabalho e parcerias com sites e aplicativos. Me chame para conversar sobre a sua ideia!',
      en: 'Need a website or a landing page for your practice, shop or business? I build custom pages that look good, load fast and are designed for phones. I’m also open to job opportunities and partnerships on websites and apps. Reach out to talk about your idea!',
    },
    email: 'pppedro95@gmail.com',
    secondaryEmail: 'pedropaulo0720@outlook.com',
    // Sem `url`, o canal não aparece. Falta: LinkedIn e currículo (veja docs/Pendencias_Futuras.docx).
    links: [
      { label: 'WhatsApp', url: 'https://wa.me/5542998665139', display: '+55 (42) 9 9866-5139' },
      { label: 'GitHub', url: 'https://github.com/PedroPaulo00' },
      { label: 'Instagram', url: 'https://www.instagram.com/pedropaulo.mp3/' },
      // Facebook: quando o perfil existir, troque `soon: true` por url: 'https://facebook.com/...'.
      { label: 'Facebook', soon: true },
      { label: 'LinkedIn' },
      { label: { pt: 'Currículo (PDF)', en: 'Résumé (PDF)' } },
    ],
  },

  // Perfil e atividade do Spotify, servidos pela função /api/spotify (veja docs/GUIA.md).
  // Público: perfil, tocando agora, últimas músicas e os meus preferidos (top 14 músicas e top 10 artistas, escolhidos à mão).
  // Destaque com foto no Início: a apresentação do TCC.
  featured: {
    image: {
      src: fotoTcc,
      alt: {
        pt: 'Pedro Paulo de Lima em pé diante da projeção com o título do TCC, Aquanauta, durante a apresentação',
        en: 'Pedro Paulo de Lima standing in front of the projected title of his thesis, Aquanauta, during the presentation',
      },
    },
    title: { pt: 'Apresentação do meu TCC', en: 'Presenting my thesis' },
    text: {
      pt: 'O dia em que apresentei o Aquanauta no curso de Ciência da Computação da UNICENTRO: um aplicativo que ajuda quem passa muito tempo no computador a cuidar da saúde.',
      en: 'The day I presented Aquanauta in the Computer Science program at UNICENTRO: an app that helps people who spend long hours at the computer take care of their health.',
    },
  },

  spotify: {
    enabled: true,
    endpoint: '/api/spotify',
    refreshSeconds: 30,
    showPlaylists: false,
    showFollowers: false,
    // Meus preferidos (aba Spotify): a lista fica em src/data/spotifyFavorites.ts,
    // lida também pelo servidor (ele só busca no Spotify o que estiver lá).
    favorites: {
      endpoint: '/api/spotify-favorites',
      tracks: FAVORITE_TRACKS,
      artists: FAVORITE_ARTISTS,
    },
  },

  // Som de fundo: som-fundo-loop.mp3 é o trecho 1:19–3:24 da música original
  // (src/assets/originais/audio/som_fundo_novo.mp3), cortado sem reencodar para
  // baixar e ocupar menos memória. O corte começa em 78,994 s do original, então o
  // loop de 1:20 a 3:23 do original (80 a 203 s) fica em 1,006 a 124,006 s aqui.
  sound: {
    src: somFundo,
    loop: [1.006, 124.006],
    defaultVolume: 50,
  },

  // Ícones da área de trabalho (coluna à esquerda, telas ≥ 1024 px). Sem `href`,
  // o ícone é só cenário. Para torná-lo clicável, informe uma URL ou '#secao'.
  // Ícones com `image` usam a imagem própria no lugar do desenho de `kind`.
  // As imagens saem de src/assets/originais/ via `npm run images`.
  desktopIcons: [
    {
      id: 'lixeira',
      label: { pt: 'Lixeira', en: 'Recycle Bin' },
      kind: 'lixeira',
      image: lixeiraIcon,
      content: { image: lixeiraContent, alt: { pt: 'Escudo do Corinthians', en: 'Corinthians crest' } },
    },
    { id: 'computador', label: { pt: 'Meu computador', en: 'Computer' }, kind: 'computador', image: computadorIcon },
    { id: 'arquivos', label: { pt: 'Arquivos', en: 'Files' }, kind: 'arquivos', image: arquivosIcon },
    { id: 'msn', label: 'MSN', kind: 'template', image: msnIcon, app: 'messenger' },
    {
      id: 'media-player',
      label: 'Media Player',
      kind: 'template',
      image: mediaPlayerIcon,
      app: 'media-player',
      // Para mais vídeos: coloque o .mp4 em src/assets/video/, importe acima e
      // acrescente aqui (anterior/próximo seguem esta ordem).
      playlist: [mediaPlayerVideo1, mediaPlayerVideo2, mediaPlayerVideo3, mediaPlayerVideo4],
    },
    { id: 'the-sims-2', label: 'The Sims 2', kind: 'template', image: theSimsIcon },
    { id: 'cs-16', label: 'CS 1.6', kind: 'template', image: cs16Icon },
    { id: 'minecraft', label: 'Minecraft', kind: 'template', image: minecraftIcon },
    {
      id: 'bonzi',
      label: 'BonziBuddy',
      kind: 'template',
      image: bonziIcon,
      surf: { image: bonziSurf, alt: { pt: 'BonziBuddy surfando', en: 'BonziBuddy surfing' } },
    },
    { id: 'clippy', label: 'Clippy', kind: 'template', image: clippyIcon, assistant: clippyAssistant },
  ],

  // Política de privacidade (rota #privacidade). Revise se algo mudar no site
  // (ex.: um formulário de contato ou outra ferramenta de estatísticas).
  privacy: {
    updated: '2026-11-30',
    intro: {
      pt: 'Este portfólio foi feito para ser visitado sem que você precise entregar dados pessoais. Esta página explica o que é guardado, por quem e por quê, de acordo com a Lei Geral de Proteção de Dados (LGPD).',
      en: 'This portfolio is designed so you can visit it without handing over personal data. This page explains what is stored, by whom and why, in line with Brazil’s General Data Protection Law (LGPD).',
    },
    sections: [
      {
        title: { pt: 'O que fica no seu navegador', en: 'What stays in your browser' },
        paragraphs: [
          {
            pt: 'O site guarda no seu navegador só preferências e diversão: tema, modo do vidro, idioma, volume da música e dos efeitos, o modo de exibição dos projetos, o histórico de navegação entre as seções, os segredos que você já achou e se a sua visita já foi contada nesta sessão. Nada disso sai do seu aparelho, e você pode apagar tudo limpando os dados do site no navegador. Não uso cookies.',
            en: 'The site keeps only preferences and fun stuff in your browser: theme, glass mode, language, music and effects volume, the projects view mode, the navigation history between sections, the secrets you have found and whether your visit has already been counted in this session. None of it leaves your device, and you can delete it all by clearing the site data in your browser. I do not use cookies.',
          },
        ],
      },
      {
        title: { pt: 'Estatísticas de visitas', en: 'Visit statistics' },
        paragraphs: [
          {
            pt: 'Uso o Vercel Web Analytics para contar visitas e saber quais seções são mais vistas. Ele não usa cookies, não identifica você e não acompanha sua navegação em outros sites: registra, de forma agregada, a seção visitada, o país, o tipo de navegador e de aparelho e o site de onde você veio.',
            en: 'I use Vercel Web Analytics to count visits and see which sections get the most views. It uses no cookies, does not identify you and does not follow you across other sites: it records, in aggregate, the section visited, the country, the browser and device type, and the referring site.',
          },
          {
            pt: 'O contador de visitas da página inicial guarda apenas o total. Para não contar a mesma pessoa várias vezes, o servidor guarda por até 6 horas um código gerado a partir do endereço IP com uma chave secreta que só o servidor conhece (não o endereço em si, e sem a chave não dá para chegar ao endereço a partir dele), que depois é apagado automaticamente. O banco de dados desse contador fica na Upstash.',
            en: 'The visit counter on the home page stores only the total. To avoid counting the same person several times, the server keeps, for up to 6 hours, a code derived from the IP address with a secret key that only the server knows (not the address itself, and without the key the address cannot be worked out from it), which is then deleted automatically. The counter’s database is hosted by Upstash.',
          },
        ],
      },
      {
        title: { pt: 'Hospedagem', en: 'Hosting' },
        paragraphs: [
          {
            pt: 'O site é hospedado pela Vercel. Como em qualquer servidor, ela recebe dados técnicos das requisições, como endereço IP e navegador, para entregar as páginas e protegê-las contra abusos, conforme a política de privacidade da própria Vercel.',
            en: 'The site is hosted by Vercel. As with any server, it receives technical request data, such as IP address and browser, to deliver the pages and protect them against abuse, under Vercel’s own privacy policy.',
          },
          {
            pt: 'A Vercel e a Upstash são empresas estrangeiras, e os servidores delas podem ficar fora do Brasil. Por isso, esses dados técnicos e o código temporário do contador podem ser tratados em outros países, como permite a LGPD (art. 33), sob as garantias contratuais e as políticas de privacidade dessas empresas.',
            en: 'Vercel and Upstash are foreign companies, and their servers may be located outside Brazil. So this technical data and the temporary counter code may be processed in other countries, as allowed by the LGPD (art. 33), under these companies’ contractual safeguards and privacy policies.',
          },
        ],
      },
      {
        title: { pt: 'Spotify', en: 'Spotify' },
        paragraphs: [
          {
            pt: 'A seção Spotify mostra dados públicos da minha própria conta, como perfil e músicas ouvidas. Nenhum dado seu é enviado ao Spotify pelo site, mas as capas dos álbuns são carregadas diretamente dos servidores do Spotify, que recebem os dados técnicos dessa requisição. Para a animação acompanhar o ritmo da música que estou ouvindo, o servidor do site consulta o andamento dela no Deezer; só o nome da música vai nessa consulta, nada sobre você.',
            en: 'The Spotify section shows public data from my own account, such as my profile and the songs I listened to. The site sends none of your data to Spotify, but album covers are loaded directly from Spotify’s servers, which receive the technical data of that request. So the animation can follow the rhythm of the song I am listening to, the site’s server looks up its tempo on Deezer; only the song’s name goes in that request, nothing about you.',
          },
        ],
      },
      {
        title: { pt: 'Links externos', en: 'External links' },
        paragraphs: [
          {
            pt: 'Os links para WhatsApp, GitHub, Instagram, demonstrações de projetos e outros serviços levam a sites de terceiros, que têm políticas de privacidade próprias. As prévias de músicas da aba Spotify usam o player do próprio Spotify, que só é carregado quando você pede uma prévia e segue a política de privacidade do Spotify.',
            en: 'Links to WhatsApp, GitHub, Instagram, project demos and other services lead to third-party sites, which have their own privacy policies. The song previews in the Spotify tab use Spotify’s own player, which only loads when you ask for a preview and follows Spotify’s privacy policy.',
          },
        ],
      },
      {
        title: { pt: 'Base legal e seus direitos', en: 'Legal basis and your rights' },
        paragraphs: [
          {
            pt: 'O pouco que é tratado aqui (o código temporário do contador de visitas e os dados técnicos de acesso que chegam à hospedagem) serve só para o site funcionar, ficar protegido contra abusos e contar visitas, com base no legítimo interesse (LGPD, art. 7º, IX). Você pode pedir informações sobre os seus dados, correção ou exclusão pelo e-mail abaixo.',
            en: 'The little that is processed here (the temporary visit-counter code and the technical access data that reaches the hosting) is used only to run the site, protect it against abuse and count visits, based on legitimate interest (LGPD, art. 7, IX). You can ask about your data, or ask for it to be corrected or deleted, at the email below.',
          },
        ],
      },
      {
        title: { pt: 'Contato', en: 'Contact' },
        paragraphs: [
          {
            pt: 'Para dúvidas sobre esta política ou sobre seus dados, escreva para pppedro95@gmail.com.',
            en: 'For questions about this policy or about your data, write to pppedro95@gmail.com.',
          },
        ],
      },
    ],
  },
};
