import type { Messages } from './en';

export const fr: Messages = {
	'lang.label': 'Langue',

	// Main page
	'page.interactPrompt': 'Le navigateur exige une première interaction avant de pouvoir jouer du son.',
	'page.interact': 'Interagir',

	// Built-in !commands and mod whisper (sent to Twitch chat)
	'builtin.messages': 'Messages : {list}',
	'builtin.sounds': 'Sons : {list}',
	'builtin.none': 'Aucune commande disponible.',
	'builtin.modWhisper': 'Pour les modérateurs, il y a aussi : {list}',

	// Discord message (sent by the server)
	'discord.sharedLink': '**{username}** a partagé un lien :',

	// Shared
	'common.volume': 'Volume — {percent} %',
	'common.preview': 'Écouter',
	'common.close': 'Fermer',

	// Chat panel
	'chat.title': 'Chat Parser',
	'chat.logout': 'Se déconnecter',
	'chat.login': 'Se connecter avec Twitch',
	'chat.channelPlaceholder': 'Nom de la chaîne',
	'chat.connect': 'Connexion',
	'chat.disconnect': 'Déconnexion',
	'chat.invalidChannel': 'Nom de chaîne invalide : « {channel} »',
	'chat.forwardDiscord': 'Transférer les liens sur Discord',
	'chat.alerts': 'Alertes',
	'chat.subscription': 'Abonnement',
	'chat.noSound': '— aucun —',
	'chat.watching': 'Commandes surveillées :',
	'chat.ignoredUsers': 'Utilisateurs ignorés :',
	'chat.ignore': 'Ignorer {username}',
	'chat.unignore': 'Ne plus ignorer {username}',
	'chat.connectedTo': 'Connecté à #{channel}',
	'chat.notConnected': 'Non connecté',
	'chat.matchCount_one': '{count} commande',
	'chat.matchCount_other': '{count} commandes',
	'chat.noMatches': 'Aucune commande déclenchée pour l\'instant.',
	'chat.subCount_one': '{count} abonnement',
	'chat.subCount_other': '{count} abonnements',
	'chat.months': '{count} mois',
	'chat.subType.sub': 'abonnement',
	'chat.subType.resub': 'réabonnement',
	'chat.subType.subgift': 'abonnement offert',
	'chat.subType.anonsubgift': 'abonnement offert anonyme',
	'chat.subType.submysterygift': 'abonnements offerts en lot',
	'chat.urlCount_one': '{count} lien détecté',
	'chat.urlCount_other': '{count} liens détectés',
	'chat.noUrls': 'Aucun lien pour l\'instant.',

	// Commands panel
	'commands.title': 'Commandes',
	'commands.add': '+ Ajouter',
	'commands.save': 'Enregistrer',
	'commands.saving': 'Enregistrement…',
	'commands.saveFailed': 'Échec de l\'enregistrement.',
	'commands.auto': 'auto',
	'commands.untitled': 'sans nom',
	'commands.expand': 'Déplier',
	'commands.collapse': 'Replier',
	'commands.triggerPlaceholder': 'déclencheur',
	'commands.delete': 'Supprimer la commande',
	'commands.type': 'Type',
	'commands.type.message': 'message',
	'commands.type.sound': 'son',
	'commands.cooldown': 'Délai (secondes)',
	'commands.messagePlaceholder': 'Texte du message',
	'commands.permission.everyone': 'tout le monde',
	'commands.permission.moderator': 'modérateur',
	'commands.permission.broadcaster': 'streamer',

	// Media panel
	'media.title': 'Médias',
	'media.upload': '+ Envoyer un fichier',
	'media.uploading': 'Envoi…',
	'media.empty': 'Aucun média pour l\'instant.',
	'media.confirm': 'Valider',
	'media.cancel': 'Annuler',
	'media.play': 'Écouter',
	'media.rename': 'Renommer',
	'media.addCommand': 'Créer une commande',
	'media.delete': 'Supprimer',
	'media.confirmDelete': 'Supprimer « {filename} » ?',
	'media.usedBy': 'Impossible de supprimer « {filename} » — utilisé par : {commands}',

	// Remote help dialog
	'remoteHelp.button': 'Télécommande',
	'remoteHelp.title': 'Télécommande',
	'remoteHelp.intro': 'Les sons déclenchés à distance sont joués par cette page : garde-la ouverte, avec « Interagir » cliqué. Les déclenchements à distance ignorent les délais et les permissions.',
	'remoteHelp.localhost': 'Tu as ouvert le dashboard sur {host} : sur un autre appareil, remplace-le par l\'adresse IP de ce serveur (ex. 192.168.1.20).',
	'remoteHelp.phone': 'Téléphone',
	'remoteHelp.phoneHelp': 'Ouvre cette adresse sur ton téléphone (même réseau). Elle affiche un bouton par commande son activée.',
	'remoteHelp.streamDeck': 'Stream Deck',
	'remoteHelp.step1': 'Glisse une action Système → Site web sur une touche',
	'remoteHelp.step2': 'Colle l\'URL du son ci-dessous',
	'remoteHelp.step3': 'Active l\'option pour ouvrir l\'URL en arrière-plan, sinon un navigateur s\'ouvre à chaque appui',
	'remoteHelp.step4': 'Choisis le titre et l\'icône de la touche',
	'remoteHelp.noSounds': 'Aucune commande son activée pour l\'instant.',
	'remoteHelp.footer': 'Les commandes ajoutées ou renommées ne marchent qu\'une fois enregistrées. Ouvrir une URL dans un navigateur permet de la tester.',
	'remoteHelp.copy': 'Copier',
	'remoteHelp.copied': 'Copié',

	// Remote page (phone)
	'remote.title': 'Sons',
	'remote.idle': 'Appuie sur un son pour le jouer',
	'remote.sent': '!{trigger} envoyé',
	'remote.nobody': 'Le dashboard n\'est pas ouvert',
	'remote.error': 'Échec de l\'envoi',
	'remote.empty': 'Aucune commande son activée.'
};
