# 🏗️ ConstrutoraPRO - Landing Page

> **Meu primeiro projeto no GitHub!** 🎉

Uma landing page moderna e responsiva para uma construtora, desenvolvida com foco em **captação de leads** e **conversão de clientes**.

## 📌 Sobre o Projeto

ConstrutoraPRO é uma landing page profissional criada para empresas de construção civil. O projeto foi desenvolvido do zero com o objetivo de ser uma ferramenta eficaz de marketing digital, permitindo que visitantes conheçam os serviços da construtora e entrem em contato facilmente.

Este é um projeto educacional que também funciona como portfólio de desenvolvimento web, demonstrando habilidades em **HTML5, CSS3, JavaScript** e bibliotecas modernas.

## ✨ Principais Features

### 🎯 Conversão e Leads
- ✅ **Formulário de Contato** - Captura dados dos visitantes com validação de email e telefone
- ✅ **Armazenamento em localStorage** - Dados salvos localmente no navegador
- ✅ **Botão WhatsApp Flutuante** - Acesso direto ao atendimento via WhatsApp

### 🎨 Design e Experiência
- ✅ **Design Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- ✅ **Navegação Smooth Scroll** - Navegação suave entre seções
- ✅ **Animações Modernas** - Transições e efeitos visuais atraentes
- ✅ **Cores Corporativas** - Paleta de cores profissional e coerente

### 📊 Conteúdo e Dados
- ✅ **Carrossel de Imagens** - Banner autoplay com 5 segundos de intervalo
- ✅ **Gráficos Interativos** - 4 gráficos mostrando dados sobre profissionais de engenharia no Brasil
- ✅ **Estatísticas da Empresa** - Projetos realizados, taxa de satisfação, anos de experiência
- ✅ **Galeria de Obras** - Espaço para mostrar projetos anteriores

### 🔧 Funcionalidades Técnicas
- ✅ **Validação de Formulário** - JavaScript nativo com validações
- ✅ **Formatação Automática** - Mascara telefônica enquanto digita
- ✅ **Gráficos Responsivos** - Usando Chart.js para visualizações de dados
- ✅ **Menu Sticky** - Navegação sempre visível ao rolar a página

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição | Versão |
|-----------|-----------|--------|
| **HTML5** | Estrutura semântica e moderna | 5 |
| **CSS3** | Estilos, animações e grid layout | 3 |
| **JavaScript** | Interatividade e lógica do cliente | ES6+ |
| **Chart.js** | Biblioteca para gráficos interativos | Última |
| **CSS Grid** | Layout responsivo | - |
| **Flexbox** | Alinhamento e distribuição de elementos | - |

## 📁 Estrutura do Projeto

```
ConstructorLanding/
├── index.html          # Arquivo principal HTML
├── style.css           # Estilos CSS
├── script.js           # Lógica JavaScript
└── assets/             # Pasta para imagens e recursos
```

## 🚀 Como Usar

### 1. **Abrir no Navegador**
Simplesmente abra o arquivo `index.html` em qualquer navegador moderno:
```bash
# Clique duplo em index.html
# Ou arraste o arquivo para o navegador
```

### 2. **Visualizar Localmente**
Se quiser usar um servidor local:
```bash
# Com Python 3
python -m http.server 8000

# Com Python 2
python -m SimpleHTTPServer 8000

# Com Node.js (http-server)
npx http-server
```
Depois acesse: `http://localhost:8000`

## 📱 Compatibilidade

- ✅ Chrome/Chromium (versão 90+)
- ✅ Firefox (versão 88+)
- ✅ Safari (versão 14+)
- ✅ Edge (versão 90+)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 O Que Aprendi Desenvolvendo

Este projeto me permitiu praticar e aprofundar conhecimentos em:

- HTML semântico e estrutura de página
- CSS avançado (Grid, Flexbox, animações, media queries)
- JavaScript vanilla (eventos, DOM manipulation, localStorage)
- Integração de bibliotecas externas (Chart.js)
- Design responsivo mobile-first
- Boas práticas de UX/UI
- Validação de formulários do lado do cliente
- Versionamento com Git e GitHub

## 🔄 Integração com Backend

Para funcionalidade completa, é recomendado conectar o formulário a um backend:

```javascript
// Exemplo: Enviar dados para um servidor
fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dadosLead)
});
```

## 📊 Dados dos Gráficos

Os gráficos mostram informações reais sobre profissionais de engenharia no Brasil (fonte: CONFEA/CREA):

- **1.191.219** profissionais ativos
- **Distribuição por região** com destaque para Sudeste (45%)
- **Especialidades** de engenharia mais comuns
- **Estados com maior concentração** de profissionais
- **Crescimento anual** de 2019 a 2025

## 🎯 Próximas Melhorias Propostas

- [ ] Conectar formulário a um banco de dados real
- [ ] Adicionar autenticação e painel de admin
- [ ] Implementar email automatizado de confirmação
- [ ] Adicionar mais imagens reais na galeria
- [ ] Sistema de agendamento de consultas
- [ ] Integração com Google Analytics
- [ ] Modo dark theme
- [ ] Suporte a múltiplos idiomas

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👤 Autor

**Eduardo Lacerda**
- GitHub: [@Eduardo Lacerda](https://github.com/Eduardo-Lacerda)
- Projeto: Primeiro projeto no GitHub

---

**Desenvolvido com ❤️ e ☕**

*Última atualização: Fevereiro de 2026*
