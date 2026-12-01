# Iago Freire - Portfólio

Portfólio pessoal desenvolvido com React, TypeScript e Vite.

## 🚀 Sobre

Site de portfólio profissional apresentando minhas experiências, habilidades e projetos como Software Engineer Fullstack (React, Next.js, Node.js, TypeScript).

## 💻 Tecnologias

- **React 19** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool moderna e rápida
- **Lucide React** - Biblioteca de ícones
- **CSS Modules** - Estilização componentizada

## 📁 Estrutura do Projeto

```
src/
├── components/     # Componentes reutilizáveis
├── sections/       # Seções da página principal
├── data/           # Dados estáticos
├── types/          # Tipos TypeScript
└── App.tsx         # Componente principal
```

Veja `ESTRUTURA.md` para mais detalhes sobre a arquitetura.

## 🎯 Funcionalidades

- ✅ Design moderno e responsivo
- ✅ Navegação suave entre seções
- ✅ Animações e transições
- ✅ Timeline de experiências profissionais
- ✅ Portfólio de projetos do GitHub
- ✅ Seção de habilidades técnicas
- ✅ Links para redes sociais

## 🛠️ Executando o Projeto

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🌐 Rodando no próprio computador (Cloudflare Tunnel)

O `iniciar.bat` sobe o site neste computador, sem servidor na nuvem:

1. Instala o Node.js e o `cloudflared` com o `winget`, se faltarem.
2. Atualiza o código com `git pull` (se a pasta veio do `git clone`), confere o `.env.local`
   (copie de `.env.local.example`) e roda `npm install` e `npm run build`.
3. Roda `scripts/setup-tunnel.cjs`: pede o login na Cloudflare pelo navegador na primeira vez,
   **cria o tunnel** `iagofreire-site` se não existir ou **baixa as credenciais** se ele já existir,
   aponta o DNS e gera o `cloudflared.yml` (fica fora do git).
4. Abre duas janelas: `scripts/serve.mjs` (servidor do `dist/` na porta 4173, com as regras de
   cache do `public/_headers`) e o tunnel. Para desligar, feche as duas.

Se `iagofreire.dev` ainda tiver um registro DNS antigo (o do servidor), o tunnel não mexe nele.
Para trocar, rode uma vez:

```powershell
$env:SITE_OVERWRITE_DNS = "1"; node scripts/setup-tunnel.cjs
```

Outras variáveis: `SITE_HOSTNAME`, `SITE_TUNNEL`, `SITE_PORT`.
Rode o site em **um computador por vez** com o mesmo tunnel.

## 📝 Licença

© 2026 Iago Freire. Todos os direitos reservados.

## 📧 Contato

- **Email**: iago_rocha@live.com
- **LinkedIn**: [iagofreire](https://www.linkedin.com/in/iagofreire)
- **GitHub**: [IagoFreire](https://github.com/IagoFreire)
