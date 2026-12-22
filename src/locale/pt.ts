import { Mode, Kind, Period, View } from "../homepage";

export const PT: Record<string, string> = {
	//Mode enum
	[Mode.ReplaceAll]: "Substituir todas as notas abertas",
	[Mode.ReplaceLast]: "Substituir a última nota",
	[Mode.Retain]: "Manter as notas abertas",
	
	//View enum
	//These terms follow the Brazilian Portuguese translation of Obsidian
	[View.Default]: "Visualização padrão",
	[View.Reading]: "Visualização de leitura",
	[View.Source]: "Visualização de edição (código-fonte)",
	[View.LivePreview]: "Visualização de edição (prévia em tempo real)",
	
	//Kind enum
	//These terms follow the Brazilian Portuguese translation of Obsidian
	[Kind.File]: "Arquivo",
	[Kind.Workspace]: "Área de trabalho",
	[Kind.Random]: "Arquivo aleatório",
	[Kind.RandomFolder]: "Arquivo aleatório de uma pasta",
	[Kind.NewNote]: "Nova nota",
	[Kind.Graph]: "Visualização em grafo",
	[Kind.None]: "Nada",
	[Kind.Journal]: "Diário",
	[Kind.DailyNote]: "Nota diária",
	[Kind.WeeklyNote]: "Nota semanal",
	[Kind.MonthlyNote]: "Nota mensal",
	[Kind.YearlyNote]: "Nota anual",
	
	//Period enum
	[Period.Both]: "Ambos",
	[Period.Startup]: "Somente ao iniciar",
	[Period.Manual]: "Somente manualmente",
	
	//Commands
	openHomepage: "Abrir página inicial",
	setToActiveFile: "Usar o arquivo ativo como página inicial",
	copyDebugInfo: "Copiar informações de depuração",
	
	//CLI commands
	cliOpenHomepageDesc: "Abre a página inicial",
	cliOpenHomepageResult: "Página inicial aberta",
	cliReadHomepageDesc: "Lê o conteúdo da página inicial",
	cliReadHomepageIllegible: "A página inicial atual não pode ser exibida, pois não corresponde a um arquivo",
	
	//General UI messages
	pluginUnavailable: `Não é possível abrir a página inicial ativa porque um plugin não está disponível.`,
	journalUnavailable: `Não foi possível encontrar o diário "?0" para usar como página inicial.`,
	workspaceUnavailable: `Não foi possível encontrar a área de trabalho "?0" para usar como página inicial.`,
	noteUnavailable: `Não foi possível encontrar o arquivo "?0" para usar como página inicial.`,
	homepageChanged: `A página inicial foi alterada para "?0".`,
	momentUpgradeNotice: `As notas dependentes de data foram removidas do Homepage. Em vez disso, defina a página inicial como uma nota periódica ou diária.`,
	openingFailed: `Não foi possível abrir a página inicial "?0" devido a um erro.`,
	
	//Settings items
	homepageKind: "Ação da página inicial",
	homepageKindDesc: "Escolha uma ação para a página inicial.",
	openOnStartup: "Abrir ao iniciar",
	openOnStartupDesc: "Abrir a página inicial ao iniciar o Obsidian.",
	openOnStartupWarn: `Isso substituirá a configuração nativa "Arquivo padrão para abrir".`,
	openWhenEmpty: "Abrir quando não houver abas",
	openWhenEmptyDesc: "Abrir a página inicial quando não houver abas abertas.",
	openOnNewTab: "Abrir em novas abas",
	openOnNewTabDesc: "Abrir a página inicial ao abrir uma nova aba.",
	alwaysApply: "Usar ao abrir normalmente",
	alwaysApplyDesc: "Usar as configurações da página inicial ao abri-la normalmente, como a partir de um link ou do explorador de arquivos.",
	separateMobile: "Página inicial separada para dispositivos móveis",
	separateMobileDesc: "Em dispositivos móveis, armazenar a página inicial e suas configurações separadamente.",
	separateMobileWarnPrefix: "As configurações de dispositivos móveis são armazenadas separadamente.",
	separateMobileWarnMobile: "Portanto, as alterações em outras configurações não afetarão computadores. Para editar as configurações de computadores, use um computador.",
	separateMobileWarnDesktop: "Portanto, as alterações em outras configurações não afetarão dispositivos móveis. Para editar as configurações de dispositivos móveis, use um dispositivo móvel.",
	
	commandsGroup: "Comandos",
	commandsDesc: "Selecione os comandos que serão executados ao abrir a página inicial.",
	commandsAddButton: "Adicionar...",
	commandUnavailable: "Este comando não foi encontrado e, por isso, não será executado. Ele pode pertencer a um plugin desativado.",
	commandsReally: "Tem certeza?",
	
	vaultGroup: "Ambiente do cofre",
	openMode: "Método de abertura",
	openModeDesc: "Determina como as abas e visualizações existentes são afetadas ao iniciar.",
	manualOpenMode: "Método de abertura manual",
	manualOpenModeDesc: "Determina como as abas e visualizações existentes são afetadas ao abrir por comandos ou pelo botão da faixa de opções.",
	pin: "Fixar",
	pinDesc: "Fixar a página inicial ao abri-la.",
	hideReleaseNotes: "Ocultar notas de atualização",
	hideReleaseNotesDesc: "Nunca exibir as notas de atualização quando o Obsidian for atualizado.",
	autoCreate: "Criar automaticamente",
	autoCreateDesc: "Quando a página inicial não existir, criar uma nota com o nome dela.",
	autoCreateWarn: "Se este cofre for sincronizado por serviços não oficiais, isso pode fazer com que conteúdo seja sobrescrito.",
	
	openingGroup: "Visualização ao abrir",
	view: "Visualização da página inicial",
	viewDesc: "Escolha em qual visualização abrir a página inicial.",
	revertView: "Reverter visualização ao fechar",
	revertViewDesc: "Restaurar a visualização padrão ao sair da página inicial.",
	autoScroll: "Rolagem automática",
	autoScrollDesc: "Ao abrir a página inicial, rolar até o final e focar na última linha",
	refreshDataview: "Atualizar o Dataview",
	refreshDataviewDesc: "Sempre tentar recarregar as visualizações do Dataview ao abrir a página inicial",
	refreshDataviewWarn: "Requer que a atualização automática do Dataview esteja ativada.",
		
	//Settings UI messages
	"FileDesc": "Insira a nota, base ou canvas que será usado.",
	"WorkspaceDesc": "Insira a área de trabalho do Obsidian que será usada.",
	"New noteDesc": "Insira o prefixo que será usado. Uma nota com esse prefixo será criada a cada sessão do Obsidian.",
	"Graph viewDesc": "A sua visualização em grafo será usada.",
	"NothingDesc": "Nada acontecerá por padrão. Os comandos adicionados ainda terão efeito.",
	"Random fileDesc": "Uma nota, base ou canvas aleatório da sua pasta do Obsidian será selecionado.",
	"Random in folderDesc": "Insira uma pasta. Uma nota, base ou canvas aleatório dela será selecionado.",
	"JournalDesc": "Insira o diário que será usado.",
	"Daily NoteDesc": "A sua nota diária ou nota periódica diária será usada.",
	"Weekly NoteDesc": "A sua nota periódica semanal será usada.",
	"Monthly NoteDesc": "A sua nota periódica mensal será usada.",
	"Yearly NoteDesc": "A sua nota periódica anual será usada.",
	homepageSettingTitle: "Homepage",
	pluginUnavailableSettings: `O plugin necessário para este tipo de página inicial não está disponível.`,
	copyDebugInfoNotice: "Informações de depuração da página inicial copiadas para a área de transferência",
};
