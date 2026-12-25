import type { Lang } from "./prefs";

const pt = {
  brand: { slogan: "O seu conhecimento. O seu marketplace.", tagline: "Marketplace digital global" },
  nav: {
    marketplace: "Marketplace",
    about: "Sobre",
    dashboard: "A minha conta",
    library: "Biblioteca",
    purchases: "Compras",
    profile: "Perfil",
    admin: "Administração",
    menu: "Menu",
    language: "Mudar idioma para inglês",
    themeLight: "Mudar para tema claro",
    themeDark: "Mudar para tema escuro",
  },
  auth: {
    signIn: "Entrar",
    signUp: "Criar conta",
    signOut: "Terminar sessão",
    manage: "Gerir conta e palavra-passe",
    loginTitle: "Entrar no Ebook Pay",
    loginText: "Entre com o seu email — qualquer endereço serve, incluindo @icloud.com, Gmail ou Outlook.",
    registerTitle: "Criar conta no Ebook Pay",
    registerText:
      "Registe-se com qualquer endereço de email, incluindo @icloud.com. Depois de criar a conta, um administrador analisa o pedido antes de poder usar a plataforma.",
    approvalNote: "Todas as contas novas ficam a aguardar aprovação do administrador.",
    forgot: "Esqueceu-se da palavra-passe? Pode recuperá-la na página de entrada, depois de escrever o seu email.",
    haveAccount: "Já tem conta?",
    noAccount: "Ainda não tem conta?",
    alreadyIn: "Já tem sessão iniciada.",
    goDashboard: "Ir para a minha conta",
    errorTitle: "Não foi possível concluir a entrada",
    errorDenied: "O acesso a esta conta está limitado. Fale com o administrador.",
    errorRetry: "Tente novamente.",
  },
  home: {
    badge: "Feito em Angola, aberto ao mundo",
    heroText:
      "Compre e venda e-books, guias e documentos digitais num só lugar. Preços em kwanzas, dólares e euros.",
    searchPlaceholder: "Procurar e-books, guias, temas…",
    search: "Procurar",
    explore: "Explorar o marketplace",
    categories: "Categorias",
    categoriesText: "Encontre conhecimento prático em cada área.",
    recent: "Adicionados recentemente",
    seeAll: "Ver tudo",
    howTitle: "Como funciona",
    how: [
      { title: "Crie a sua conta", text: "Registe-se com o seu email. Cada conta é aprovada pela nossa equipa." },
      { title: "Escolha o que quer aprender", text: "Explore produtos digitais por categoria, em três moedas." },
      { title: "Leia onde quiser", text: "Depois de o pagamento ser confirmado, o produto fica na sua biblioteca." },
    ],
    sellTitle: "Tem conhecimento para partilhar?",
    sellText:
      "O Ebook Pay é um marketplace aberto a criadores independentes. A área de vendedor está em preparação — crie já a sua conta para ser dos primeiros.",
    paymentsTitle: "Pagamentos",
    paymentsText:
      "Multicaixa Express e cartão de crédito ou débito. Os pagamentos ainda estão a ser configurados e só ficam ativos depois de ligados a um prestador real.",
    faqTitle: "Perguntas frequentes",
    faq: [
      {
        q: "O que é o Ebook Pay?",
        a: "É um marketplace de produtos digitais — e-books, guias, cadernos de exercícios e documentos — criado em Angola para clientes e criadores de todo o mundo.",
      },
      {
        q: "Posso criar conta com um email @icloud.com?",
        a: "Sim. Aceitamos qualquer endereço de email válido, incluindo iCloud, Gmail e Outlook.",
      },
      {
        q: "Porque é que a minha conta está a aguardar aprovação?",
        a: "Para manter a plataforma segura, cada conta nova é analisada por um administrador antes de ficar ativa.",
      },
      {
        q: "Em que moedas posso comprar?",
        a: "Os preços podem estar em kwanzas (AOA), dólares (USD) ou euros (EUR), conforme definido por cada vendedor.",
      },
      {
        q: "Como recebo o que comprei?",
        a: "Depois de o pagamento ser confirmado, o produto aparece na sua biblioteca, pronto a descarregar.",
      },
    ],
  },
  market: {
    title: "Marketplace",
    text: "Todos os produtos digitais publicados no Ebook Pay.",
    all: "Todas",
    emptyTitle: "Ainda não há produtos publicados",
    emptyText: "Os primeiros e-books vão aparecer aqui assim que os vendedores começarem a publicar.",
    noResultsTitle: "Sem resultados",
    noResultsText: "Experimente outra pesquisa ou outra categoria.",
    clear: "Limpar filtros",
    promo: "Promoção",
  },
  product: {
    back: "Voltar ao marketplace",
    buy: "Comprar",
    buyUnavailable: "As compras ficam disponíveis assim que os pagamentos estiverem configurados.",
    notFoundTitle: "Produto não encontrado",
    notFoundText: "Este produto não existe ou já não está publicado.",
    digital: "Produto digital · PDF",
  },
  pending: {
    pendingTitle: "A sua conta aguarda aprovação",
    pendingText:
      "Recebemos o seu registo. Um administrador vai analisar a conta e, assim que for aprovada, terá acesso a tudo.",
    rejectedTitle: "O seu registo não foi aprovado",
    rejectedText: "O administrador não aprovou esta conta. Se acha que foi engano, entre em contacto connosco.",
    suspendedTitle: "A sua conta está suspensa",
    suspendedText: "O acesso a esta conta foi suspenso pelo administrador.",
    refresh: "Verificar novamente",
    signedInAs: "Sessão iniciada como",
  },
  dash: {
    welcome: "Olá",
    intro: "Aqui encontra as suas compras e a sua biblioteca.",
    libraryCount: "Produtos na biblioteca",
    purchasesCount: "Compras",
    status: "Estado da conta",
    approved: "Aprovada",
    openLibrary: "Abrir biblioteca",
    openPurchases: "Ver compras",
    editProfile: "Editar perfil",
    libraryTitle: "A minha biblioteca",
    libraryEmptyTitle: "A sua biblioteca está vazia",
    libraryEmptyText: "Os produtos que comprar aparecem aqui depois de o pagamento ser confirmado.",
    purchasesTitle: "As minhas compras",
    purchasesEmptyTitle: "Ainda não fez compras",
    purchasesEmptyText: "Quando comprar um produto, o registo aparece aqui com o número da encomenda.",
    order: "Encomenda",
    date: "Data",
    profileTitle: "O meu perfil",
    fullName: "Nome completo",
    email: "Email",
    country: "País",
    language: "Idioma preferido",
    save: "Guardar",
    saved: "Perfil guardado",
    saveError: "Não foi possível guardar. Verifique o nome e tente novamente.",
    accountSection: "Sessão e segurança",
  },
  admin: {
    title: "Administração",
    intro: "Aprove as contas novas e acompanhe a plataforma.",
    accounts: "Contas",
    manageAccounts: "Gerir contas",
    waiting: "contas a aguardar a sua aprovação",
    statuses: { pending: "Pendentes", approved: "Aprovadas", rejected: "Rejeitadas", suspended: "Suspensas" },
    status: { pending: "Pendente", approved: "Aprovada", rejected: "Rejeitada", suspended: "Suspensa" },
    approve: "Aprovar",
    reject: "Rejeitar",
    suspend: "Suspender",
    reactivate: "Reativar",
    registered: "Registo",
    noName: "Sem nome",
    adminBadge: "Administrador",
    empty: "Não há contas neste estado.",
    updated: "Conta atualizada",
    updateError: "Não foi possível atualizar a conta.",
    adminProtected: "As contas de administrador não podem ser alteradas aqui.",
  },
  common: {
    loading: "A carregar…",
    loadError: "Não foi possível carregar estes dados.",
    retry: "Tentar novamente",
    home: "Página inicial",
    notFoundTitle: "Página não encontrada",
    notFoundText: "A página que procura não existe ou foi movida.",
    errorTitle: "Esta página não carregou",
    errorText: "Algo correu mal do nosso lado. Tente novamente.",
  },
  footer: {
    text: "Marketplace global de produtos digitais, criado em Angola.",
    explore: "Explorar",
    legal: "Legal",
    terms: "Termos e Condições",
    privacy: "Política de Privacidade",
    rights: "Todos os direitos reservados.",
  },
  legal: {
    draft: "Texto provisório, a rever por um jurista antes do lançamento.",
    aboutTitle: "Sobre o Ebook Pay",
    about: [
      {
        h: "A nossa missão",
        p: "O Ebook Pay nasceu em Angola para dar a qualquer pessoa com conhecimento a possibilidade de o transformar num produto digital e de o vender a clientes em todo o mundo.",
      },
      {
        h: "Um marketplace aberto",
        p: "Criadores independentes publicam e-books, guias, cadernos de exercícios e documentos. Os clientes compram com segurança e ficam com acesso permanente à sua biblioteca.",
      },
      {
        h: "Confiança em primeiro lugar",
        p: "Todas as contas são aprovadas por um administrador, os ficheiros são guardados de forma privada e um produto só é entregue depois de o pagamento ser confirmado.",
      },
    ],
    termsTitle: "Termos e Condições",
    terms: [
      {
        h: "1. O serviço",
        p: "O Ebook Pay é um marketplace onde vendedores independentes disponibilizam produtos digitais a clientes. O Ebook Pay não é o autor dos produtos vendidos por terceiros.",
      },
      {
        h: "2. Contas",
        p: "Para usar a plataforma é necessário criar uma conta com informação verdadeira. Cada conta é analisada e pode ser aprovada, rejeitada ou suspensa pela administração.",
      },
      {
        h: "3. Responsabilidades do vendedor",
        p: "O vendedor garante que detém os direitos sobre o conteúdo que publica e que este não viola direitos de autor, marcas ou a lei aplicável.",
      },
      {
        h: "4. Conteúdo proibido",
        p: "Não é permitido conteúdo ilegal, pirateado, enganoso, que incite ao ódio ou à violência, nem esquemas financeiros fraudulentos.",
      },
      {
        h: "5. Pagamentos e comissões",
        p: "Os pagamentos são processados por prestadores externos. Uma encomenda só é considerada paga depois de confirmada pelo prestador. O Ebook Pay retém uma comissão sobre cada venda, indicada ao vendedor.",
      },
      {
        h: "6. Reembolsos",
        p: "Os pedidos de reembolso são analisados caso a caso, de acordo com a política de reembolso em vigor e a lei aplicável.",
      },
    ],
    privacyTitle: "Política de Privacidade",
    privacy: [
      {
        h: "1. Dados que recolhemos",
        p: "Recolhemos os dados necessários para criar e gerir a sua conta: nome, email, país e idioma preferido, bem como o registo das suas compras.",
      },
      {
        h: "2. Como usamos os dados",
        p: "Usamos os dados para dar acesso à plataforma, entregar os produtos comprados, prevenir fraude e cumprir obrigações legais.",
      },
      {
        h: "3. Pagamentos",
        p: "O Ebook Pay não guarda números de cartão nem códigos de segurança. Esses dados são tratados diretamente pelos prestadores de pagamento.",
      },
      {
        h: "4. Partilha de dados",
        p: "Não vendemos os seus dados. Partilhamos apenas o necessário com prestadores que nos ajudam a operar o serviço.",
      },
      {
        h: "5. Os seus direitos",
        p: "Pode pedir para consultar, corrigir ou apagar os seus dados pessoais contactando a administração do Ebook Pay.",
      },
    ],
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  brand: { slogan: "Your Knowledge. Your Marketplace.", tagline: "Global digital marketplace" },
  nav: {
    marketplace: "Marketplace",
    about: "About",
    dashboard: "My account",
    library: "Library",
    purchases: "Purchases",
    profile: "Profile",
    admin: "Admin",
    menu: "Menu",
    language: "Switch language to Portuguese",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
  },
  auth: {
    signIn: "Sign in",
    signUp: "Create account",
    signOut: "Sign out",
    manage: "Manage account and password",
    loginTitle: "Sign in to Ebook Pay",
    loginText: "Sign in with your email — any address works, including @icloud.com, Gmail or Outlook.",
    registerTitle: "Create your Ebook Pay account",
    registerText:
      "Sign up with any email address, including @icloud.com. Once your account is created, an administrator reviews it before you can use the platform.",
    approvalNote: "Every new account waits for the administrator's approval.",
    forgot: "Forgot your password? You can reset it on the sign-in page after entering your email.",
    haveAccount: "Already have an account?",
    noAccount: "No account yet?",
    alreadyIn: "You are already signed in.",
    goDashboard: "Go to my account",
    errorTitle: "Sign-in did not complete",
    errorDenied: "Access to this account is limited. Please contact the administrator.",
    errorRetry: "Please try again.",
  },
  home: {
    badge: "Made in Angola, open to the world",
    heroText: "Buy and sell e-books, guides and digital documents in one place. Prices in kwanzas, dollars and euros.",
    searchPlaceholder: "Search e-books, guides, topics…",
    search: "Search",
    explore: "Explore the marketplace",
    categories: "Categories",
    categoriesText: "Find practical knowledge in every field.",
    recent: "Recently added",
    seeAll: "See all",
    howTitle: "How it works",
    how: [
      { title: "Create your account", text: "Sign up with your email. Every account is approved by our team." },
      { title: "Choose what to learn", text: "Browse digital products by category, in three currencies." },
      { title: "Read anywhere", text: "Once payment is confirmed, the product is added to your library." },
    ],
    sellTitle: "Have knowledge to share?",
    sellText:
      "Ebook Pay is a marketplace open to independent creators. The seller area is being prepared — create your account now to be among the first.",
    paymentsTitle: "Payments",
    paymentsText:
      "Multicaixa Express and credit or debit card. Payments are still being set up and only go live once connected to a real provider.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What is Ebook Pay?",
        a: "A marketplace for digital products — e-books, guides, workbooks and documents — created in Angola for customers and creators worldwide.",
      },
      {
        q: "Can I sign up with an @icloud.com email?",
        a: "Yes. We accept any valid email address, including iCloud, Gmail and Outlook.",
      },
      {
        q: "Why is my account waiting for approval?",
        a: "To keep the platform safe, every new account is reviewed by an administrator before it becomes active.",
      },
      {
        q: "Which currencies can I pay in?",
        a: "Prices can be in kwanzas (AOA), dollars (USD) or euros (EUR), as set by each seller.",
      },
      {
        q: "How do I receive what I bought?",
        a: "Once payment is confirmed, the product appears in your library, ready to download.",
      },
    ],
  },
  market: {
    title: "Marketplace",
    text: "Every digital product published on Ebook Pay.",
    all: "All",
    emptyTitle: "No products published yet",
    emptyText: "The first e-books will show up here as soon as sellers start publishing.",
    noResultsTitle: "No results",
    noResultsText: "Try another search or category.",
    clear: "Clear filters",
    promo: "Sale",
  },
  product: {
    back: "Back to marketplace",
    buy: "Buy",
    buyUnavailable: "Purchases become available as soon as payments are set up.",
    notFoundTitle: "Product not found",
    notFoundText: "This product does not exist or is no longer published.",
    digital: "Digital product · PDF",
  },
  pending: {
    pendingTitle: "Your account is awaiting approval",
    pendingText:
      "We received your registration. An administrator will review the account and, once approved, you will have full access.",
    rejectedTitle: "Your registration was not approved",
    rejectedText: "The administrator did not approve this account. If you think this is a mistake, please contact us.",
    suspendedTitle: "Your account is suspended",
    suspendedText: "Access to this account was suspended by the administrator.",
    refresh: "Check again",
    signedInAs: "Signed in as",
  },
  dash: {
    welcome: "Hello",
    intro: "Your purchases and your library live here.",
    libraryCount: "Products in library",
    purchasesCount: "Purchases",
    status: "Account status",
    approved: "Approved",
    openLibrary: "Open library",
    openPurchases: "View purchases",
    editProfile: "Edit profile",
    libraryTitle: "My library",
    libraryEmptyTitle: "Your library is empty",
    libraryEmptyText: "Products you buy appear here once payment is confirmed.",
    purchasesTitle: "My purchases",
    purchasesEmptyTitle: "No purchases yet",
    purchasesEmptyText: "When you buy a product, the record appears here with its order number.",
    order: "Order",
    date: "Date",
    profileTitle: "My profile",
    fullName: "Full name",
    email: "Email",
    country: "Country",
    language: "Preferred language",
    save: "Save",
    saved: "Profile saved",
    saveError: "Could not save. Check the name and try again.",
    accountSection: "Session and security",
  },
  admin: {
    title: "Administration",
    intro: "Approve new accounts and keep an eye on the platform.",
    accounts: "Accounts",
    manageAccounts: "Manage accounts",
    waiting: "accounts waiting for your approval",
    statuses: { pending: "Pending", approved: "Approved", rejected: "Rejected", suspended: "Suspended" },
    status: { pending: "Pending", approved: "Approved", rejected: "Rejected", suspended: "Suspended" },
    approve: "Approve",
    reject: "Reject",
    suspend: "Suspend",
    reactivate: "Reactivate",
    registered: "Registered",
    noName: "No name",
    adminBadge: "Administrator",
    empty: "No accounts in this state.",
    updated: "Account updated",
    updateError: "Could not update the account.",
    adminProtected: "Administrator accounts cannot be changed here.",
  },
  common: {
    loading: "Loading…",
    loadError: "Could not load this data.",
    retry: "Try again",
    home: "Home",
    notFoundTitle: "Page not found",
    notFoundText: "The page you're looking for doesn't exist or has been moved.",
    errorTitle: "This page didn't load",
    errorText: "Something went wrong on our end. Please try again.",
  },
  footer: {
    text: "Global marketplace for digital products, created in Angola.",
    explore: "Explore",
    legal: "Legal",
    terms: "Terms and Conditions",
    privacy: "Privacy Policy",
    rights: "All rights reserved.",
  },
  legal: {
    draft: "Draft text, to be reviewed by a legal professional before launch.",
    aboutTitle: "About Ebook Pay",
    about: [
      {
        h: "Our mission",
        p: "Ebook Pay was born in Angola to let anyone with knowledge turn it into a digital product and sell it to customers around the world.",
      },
      {
        h: "An open marketplace",
        p: "Independent creators publish e-books, guides, workbooks and documents. Customers buy safely and keep permanent access to their library.",
      },
      {
        h: "Trust first",
        p: "Every account is approved by an administrator, files are stored privately and a product is only delivered after payment is confirmed.",
      },
    ],
    termsTitle: "Terms and Conditions",
    terms: [
      {
        h: "1. The service",
        p: "Ebook Pay is a marketplace where independent sellers offer digital products to customers. Ebook Pay is not the author of products sold by third parties.",
      },
      {
        h: "2. Accounts",
        p: "Using the platform requires an account with truthful information. Each account is reviewed and may be approved, rejected or suspended by the administration.",
      },
      {
        h: "3. Seller responsibilities",
        p: "Sellers guarantee they own the rights to the content they publish and that it does not infringe copyright, trademarks or applicable law.",
      },
      {
        h: "4. Prohibited content",
        p: "Illegal, pirated or misleading content, content inciting hatred or violence, and fraudulent financial schemes are not allowed.",
      },
      {
        h: "5. Payments and commissions",
        p: "Payments are processed by external providers. An order is only considered paid once the provider confirms it. Ebook Pay keeps a commission on each sale, shown to the seller.",
      },
      {
        h: "6. Refunds",
        p: "Refund requests are reviewed case by case, under the refund policy in force and applicable law.",
      },
    ],
    privacyTitle: "Privacy Policy",
    privacy: [
      {
        h: "1. Data we collect",
        p: "We collect the data needed to create and manage your account: name, email, country and preferred language, plus the record of your purchases.",
      },
      {
        h: "2. How we use data",
        p: "We use data to give access to the platform, deliver purchased products, prevent fraud and meet legal obligations.",
      },
      {
        h: "3. Payments",
        p: "Ebook Pay does not store card numbers or security codes. That data is handled directly by the payment providers.",
      },
      {
        h: "4. Sharing data",
        p: "We do not sell your data. We share only what is necessary with providers that help us run the service.",
      },
      {
        h: "5. Your rights",
        p: "You can ask to access, correct or delete your personal data by contacting the Ebook Pay administration.",
      },
    ],
  },
};

export const dictionaries: Record<Lang, Dictionary> = { pt, en };

export function formatPrice(amount: number, currency: string, lang: Lang): string {
  try {
    return new Intl.NumberFormat(lang === "pt" ? "pt-PT" : "en-US", { style: "currency", currency }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "pt" ? "pt-PT" : "en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(
    new Date(iso),
  );
}
