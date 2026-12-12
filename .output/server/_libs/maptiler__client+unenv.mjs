//#region node_modules/unenv/dist/runtime/polyfill/globalthis.mjs
var globalthis_default = globalThis;
//#endregion
//#region node_modules/@maptiler/client/dist/maptiler-client.mjs
var DEFAULT_API_HOST = "api.maptiler.com";
var EU_API_HOST = "api.maptiler.eu";
function tryGettingFetch() {
	if (typeof self !== "undefined") return fetch.bind(self);
	if (typeof globalthis_default !== "undefined" && globalthis_default.fetch) return globalthis_default.fetch;
	return null;
}
var ClientConfig = class {
	constructor() {
		/**
		* MapTiler Cloud API key
		*/
		this._apiKey = "";
		/**
		* The fetch function. To be set if in Node < 18, otherwise
		* will be automatically resolved.
		*/
		this._fetch = tryGettingFetch();
		/**
		* Whether to use the EU-based `api.maptiler.eu` host instead of the default `api.maptiler.com`
		*/
		this._useEuEndpoints = false;
		/**
		* Number of tiles to keep in cache
		*/
		this.tileCacheSize = 200;
	}
	/**
	* Set the MapTiler Cloud API key
	*/
	set apiKey(k) {
		this._apiKey = k;
	}
	/**
	* Get the MapTiler Cloud API key
	*/
	get apiKey() {
		return this._apiKey;
	}
	/**
	* Set a the custom fetch function to replace the default one
	*/
	set fetch(f) {
		this._fetch = f;
	}
	/**
	* Get the fetch fucntion
	*/
	get fetch() {
		return this._fetch;
	}
	/**
	* Switch between the default `api.maptiler.com` host and the EU-based `api.maptiler.eu` host.
	* Set to `false` to switch back to the default.
	*/
	set useEuEndpoints(value) {
		this._useEuEndpoints = value;
	}
	/**
	* Whether the EU-based `api.maptiler.eu` host is currently in use instead of the default `api.maptiler.com`
	*/
	get useEuEndpoints() {
		return this._useEuEndpoints;
	}
	/**
	* The host currently used for the MapTiler API requests (`api.maptiler.com` or `api.maptiler.eu`)
	*/
	get apiHost() {
		return this._useEuEndpoints ? EU_API_HOST : DEFAULT_API_HOST;
	}
	/**
	* The base URL currently used for the MapTiler API requests
	* (`https://api.maptiler.com/` or `https://api.maptiler.eu/`)
	*/
	get apiURL() {
		return `https://${this.apiHost}/`;
	}
};
var config = new ClientConfig();
var NonISOLanguage = {
	/**
	* Language mode to display the labels in the end user's device language.
	*/
	AUTO: {
		code: null,
		flag: "auto",
		name: "Auto",
		latin: false,
		isMode: true,
		geocoding: true
	},
	/**
	* The OSM language using latin script. MapTiler discourages its use as a primary language setting due to the lack of actual linguistic specificity,
	* though it can be an handy fallback. This is not to be confused with the "Classical Latin" language, which is available under the tag `.CLASSICAL_LATIN`.
	*/
	LATIN: {
		code: "latin",
		flag: "name:latin",
		name: "Latin",
		latin: true,
		isMode: false,
		geocoding: false
	},
	/**
	* The OSM language using non-latin script. MapTiler discourages its use as a primary language setting due to the lack of actual linguistic specificity,
	* though it can be an handy fallback.
	*/
	NON_LATIN: {
		code: "nonlatin",
		flag: "name:nonlatin",
		name: "Non Latin",
		latin: false,
		isMode: false,
		geocoding: false
	},
	/**
	* Using the local language generaly (but not always) means that every labels of a given region will use the dominant local language.
	*/
	LOCAL: {
		code: null,
		flag: "name",
		name: "Local",
		latin: true,
		isMode: false,
		geocoding: false
	}
};
var ISOLanguage = {
	/**
	* Albanian language
	*/
	ALBANIAN: {
		code: "sq",
		flag: "name:sq",
		name: "Albanian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Amharic language
	*/
	AMHARIC: {
		code: "am",
		flag: "name:am",
		name: "Amharic",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Arabic language (right-to-left script)
	*/
	ARABIC: {
		code: "ar",
		flag: "name:ar",
		name: "Arabic",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Armenian language
	*/
	ARMENIAN: {
		code: "hy",
		flag: "name:hy",
		name: "Armenian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Azerbaijani language
	*/
	AZERBAIJANI: {
		code: "az",
		flag: "name:az",
		name: "Azerbaijani",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Basque language
	*/
	BASQUE: {
		code: "eu",
		flag: "name:eu",
		name: "Basque",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Belarusian langauge
	*/
	BELARUSIAN: {
		code: "be",
		flag: "name:be",
		name: "Belarusian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Bengali language
	*/
	BENGALI: {
		code: "bn",
		flag: "name:bn",
		name: "Bengali",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Bosnian language
	*/
	BOSNIAN: {
		code: "bs",
		flag: "name:bs",
		name: "Bosnian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Breton language
	*/
	BRETON: {
		code: "br",
		flag: "name:br",
		name: "Breton",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Bulgarian language
	*/
	BULGARIAN: {
		code: "bg",
		flag: "bg",
		name: "Bulgarian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Catalan language
	*/
	CATALAN: {
		code: "ca",
		flag: "name:ca",
		name: "Catalan",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Chinese language
	*/
	CHINESE: {
		code: "zh",
		flag: "name:zh",
		name: "Chinese",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Traditional Chinese language
	*/
	TRADITIONAL_CHINESE: {
		code: "zh-Hant",
		flag: "name:zh-Hant",
		name: "Chinese (traditional)",
		latin: false,
		isMode: false,
		geocoding: false
	},
	/**
	* Simplified Chinese language
	*/
	SIMPLIFIED_CHINESE: {
		code: "zh-Hans",
		flag: "name:zh-Hans",
		name: "Chinese (simplified)",
		latin: false,
		isMode: false,
		geocoding: false
	},
	/**
	* Corsican language
	*/
	CORSICAN: {
		code: "co",
		flag: "name:co",
		name: "Corsican",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Croatian language
	*/
	CROATIAN: {
		code: "hr",
		flag: "name:hr",
		name: "Croatian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Czech language
	*/
	CZECH: {
		code: "cs",
		flag: "name:cs",
		name: "Czech",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Danish language
	*/
	DANISH: {
		code: "da",
		flag: "name:da",
		name: "Danish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Dutch language
	*/
	DUTCH: {
		code: "nl",
		flag: "name:nl",
		name: "Dutch",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* German language
	*/
	GERMAN: {
		code: "de",
		flag: "name:de",
		name: "German",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Greek language
	*/
	GREEK: {
		code: "el",
		flag: "name:el",
		name: "Greek",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* English language
	*/
	ENGLISH: {
		code: "en",
		flag: "name:en",
		name: "English",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Esperanto language
	*/
	ESPERANTO: {
		code: "eo",
		flag: "name:eo",
		name: "Esperanto",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Estonian language
	*/
	ESTONIAN: {
		code: "et",
		flag: "name:et",
		name: "Estonian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Finnish language
	*/
	FINNISH: {
		code: "fi",
		flag: "name:fi",
		name: "Finnish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* French language
	*/
	FRENCH: {
		code: "fr",
		flag: "name:fr",
		name: "French",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Frisian language
	*/
	FRISIAN: {
		code: "fy",
		flag: "name:fy",
		name: "Frisian (West)",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Georgian language
	*/
	GEORGIAN: {
		code: "ka",
		flag: "name:ka",
		name: "Georgian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Hebrew language (right-to-left non-latin script)
	*/
	HEBREW: {
		code: "he",
		flag: "name:he",
		name: "Hebrew",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Hindi language
	*/
	HINDI: {
		code: "hi",
		flag: "name:hi",
		name: "Hindi",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Hungarian language
	*/
	HUNGARIAN: {
		code: "hu",
		flag: "name:hu",
		name: "Hungarian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Icelandic language
	*/
	ICELANDIC: {
		code: "is",
		flag: "name:is",
		name: "Icelandic",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Indonesian language
	*/
	INDONESIAN: {
		code: "id",
		flag: "name:id",
		name: "Indonesian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Irish language
	*/
	IRISH: {
		code: "ga",
		flag: "name:ga",
		name: "Irish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Italian language
	*/
	ITALIAN: {
		code: "it",
		flag: "name:it",
		name: "Italian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Japanese language
	*/
	JAPANESE: {
		code: "ja",
		flag: "name:ja",
		name: "Japanese",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Japanese language in Hiragana form
	*/
	JAPANESE_HIRAGANA: {
		code: "ja-Hira",
		flag: "name:ja-Hira",
		name: "Japanese Hiragana form",
		latin: false,
		isMode: false,
		geocoding: false
	},
	/**
	* Japanese language (latin script)
	*/
	JAPANESE_2018: {
		code: "ja-Latn",
		flag: "name:ja-Latn",
		name: "Japanese (Latin 2018)",
		latin: true,
		isMode: false,
		geocoding: false
	},
	/**
	* Japanese language in Kana form (non-latin script)
	*/
	JAPANESE_KANA: {
		code: "ja_kana",
		flag: "name:ja_kana",
		name: "Japanese (Kana)",
		latin: false,
		isMode: false,
		geocoding: false
	},
	/**
	* Japanse language, romanized (latin script)
	*/
	JAPANESE_LATIN: {
		code: "ja_rm",
		flag: "name:ja_rm",
		name: "Japanese (Latin script)",
		latin: true,
		isMode: false,
		geocoding: false
	},
	/**
	* Kannada language
	*/
	KANNADA: {
		code: "kn",
		flag: "name:kn",
		name: "Kannada",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Kazakh language
	*/
	KAZAKH: {
		code: "kk",
		flag: "name:kk",
		name: "Kazakh",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Korean language
	*/
	KOREAN: {
		code: "ko",
		flag: "name:ko",
		name: "Korean",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Korean language (latin script)
	*/
	KOREAN_LATIN: {
		code: "ko-Latn",
		flag: "name:ko-Latn",
		name: "Korean (Latin script)",
		latin: true,
		isMode: false,
		geocoding: false
	},
	/**
	* Kurdish language
	*/
	KURDISH: {
		code: "ku",
		flag: "name:ku",
		name: "Kurdish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Classical Latin language
	*/
	CLASSICAL_LATIN: {
		code: "la",
		flag: "name:la",
		name: "Latin",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Latvian language
	*/
	LATVIAN: {
		code: "lv",
		flag: "name:lv",
		name: "Latvian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Lithuanian language
	*/
	LITHUANIAN: {
		code: "lt",
		flag: "name:lt",
		name: "Lithuanian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Luxembourgish language
	*/
	LUXEMBOURGISH: {
		code: "lb",
		flag: "name:lb",
		name: "Luxembourgish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Macedonian language
	*/
	MACEDONIAN: {
		code: "mk",
		flag: "name:mk",
		name: "Macedonian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Malayalm language
	*/
	MALAYALAM: {
		code: "ml",
		flag: "name:ml",
		name: "Malayalam",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Maltese language
	*/
	MALTESE: {
		code: "mt",
		flag: "name:mt",
		name: "Maltese",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Norwegian language
	*/
	NORWEGIAN: {
		code: "no",
		flag: "name:no",
		name: "Norwegian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Occitan language
	*/
	OCCITAN: {
		code: "oc",
		flag: "name:oc",
		name: "Occitan",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Persian language
	*/
	PERSIAN: {
		code: "fa",
		flag: "name:fa",
		name: "Persian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Polish language
	*/
	POLISH: {
		code: "pl",
		flag: "name:pl",
		name: "Polish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Portuguese language
	*/
	PORTUGUESE: {
		code: "pt",
		flag: "name:pt",
		name: "Portuguese",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Punjabi language
	*/
	PUNJABI: {
		code: "pa",
		flag: "name:pa",
		name: "Punjabi",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Western Punjabi language
	*/
	WESTERN_PUNJABI: {
		code: "pnb",
		flag: "name:pnb",
		name: "Western Punjabi",
		latin: false,
		isMode: false,
		geocoding: false
	},
	/**
	* Romanian language
	*/
	ROMANIAN: {
		code: "ro",
		flag: "name:ro",
		name: "Romanian",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Romansh language
	*/
	ROMANSH: {
		code: "rm",
		flag: "name:rm",
		name: "Romansh",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Russian language
	*/
	RUSSIAN: {
		code: "ru",
		flag: "name:ru",
		name: "Russian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Serbian language (cyrillic script)
	*/
	SERBIAN_CYRILLIC: {
		code: "sr",
		flag: "name:sr",
		name: "Serbian (Cyrillic script)",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Serbian language (latin script)
	*/
	SERBIAN_LATIN: {
		code: "sr-Latn",
		flag: "name:sr-Latn",
		name: "Serbian (Latin script)",
		latin: true,
		isMode: false,
		geocoding: false
	},
	/**
	* Scottish Gaelic language
	*/
	SCOTTISH_GAELIC: {
		code: "gd",
		flag: "name:gd",
		name: "Scottish Gaelic",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Slovak language
	*/
	SLOVAK: {
		code: "sk",
		flag: "name:sk",
		name: "Slovak",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Slovene language
	*/
	SLOVENE: {
		code: "sl",
		flag: "name:sl",
		name: "Slovene",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Spanish language
	*/
	SPANISH: {
		code: "es",
		flag: "name:es",
		name: "Spanish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Swedish language
	*/
	SWEDISH: {
		code: "sv",
		flag: "name:sv",
		name: "Swedish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Tamil language
	*/
	TAMIL: {
		code: "ta",
		flag: "name:ta",
		name: "Tamil",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Telugu language
	*/
	TELUGU: {
		code: "te",
		flag: "name:te",
		name: "Telugu",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Thai language
	*/
	THAI: {
		code: "th",
		flag: "name:th",
		name: "Thai",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Turkish language
	*/
	TURKISH: {
		code: "tr",
		flag: "name:tr",
		name: "Turkish",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Ukrainian language
	*/
	UKRAINIAN: {
		code: "uk",
		flag: "name:uk",
		name: "Ukrainian",
		latin: false,
		isMode: false,
		geocoding: true
	},
	/**
	* Vietnamese language (latin script)
	*/
	VIETNAMESE: {
		code: "vi",
		flag: "name:vi",
		name: "Vietnamese (Latin script)",
		latin: true,
		isMode: false,
		geocoding: true
	},
	/**
	* Welsh language
	*/
	WELSH: {
		code: "cy",
		flag: "name:cy",
		name: "Welsh",
		latin: true,
		isMode: false,
		geocoding: true
	}
};
var Language = {
	...NonISOLanguage,
	...ISOLanguage
};
function getLanguageInfoFromKey(languageKey, languageDictionary = Language) {
	if (languageKey in languageDictionary) return languageDictionary[languageKey];
	return null;
}
function getLanguageInfoFromCode(languageCode, languageDictionary = Language) {
	for (const lang of Object.values(languageDictionary)) if (lang.code === languageCode) return lang;
	return null;
}
function getLanguageInfoFromFlag(languageFlag, languageDictionary = Language) {
	for (const lang of Object.values(languageDictionary)) if (lang.flag === languageFlag) return lang;
	return null;
}
function isLanguageInfo(obj) {
	return obj !== null && typeof obj === "object" && "code" in obj && "flag" in obj && "name" in obj && "latin" in obj && "isMode" in obj && "geocoding" in obj && (typeof obj.code === "string" || obj.code === null) && typeof obj.flag === "string" && typeof obj.name === "string" && typeof obj.latin === "boolean" && typeof obj.isMode === "boolean" && typeof obj.geocoding === "boolean";
}
function toLanguageInfo(lang, languageDictionary = Language) {
	if (isLanguageInfo(lang)) return getLanguageInfoFromFlag(lang.flag, languageDictionary);
	if (typeof lang !== "string") return null;
	return getLanguageInfoFromKey(lang, languageDictionary) || getLanguageInfoFromCode(lang, languageDictionary) || getLanguageInfoFromFlag(lang, languageDictionary) || null;
}
async function callFetch(resource, options = {}) {
	if (config.fetch === null) throw new Error("The fetch function was not found. If on NodeJS < 18 please specify the fetch function with config.fetch");
	if (new URL(resource).searchParams.get("key").trim() === "") throw new Error("The MapTiler Cloud API key is missing. Set it in `config.apiKey` or get one for free at https://maptiler.com");
	return config.fetch(resource, options);
}
var ServiceError = class extends Error {
	constructor(res, customMessage = "") {
		super(`Call to enpoint ${res.url} failed with the status code ${res.status}. ${customMessage}`);
		this.res = res;
	}
};
var customMessages$3 = { 403: "Key is missing, invalid or restricted" };
async function info(options = {}) {
	const endpoint = new URL(`geolocation/ip.json`, config.apiURL);
	endpoint.searchParams.set("key", options.apiKey ?? config.apiKey);
	if ("elevation" in options) endpoint.searchParams.set("elevation", options.elevation ? "true" : "false");
	const res = await callFetch(endpoint.toString());
	if (!res.ok) throw new ServiceError(res, res.status in customMessages$3 ? customMessages$3[res.status] : "");
	return await res.json();
}
var geolocation = { info };
function expandMapStyle(style) {
	const maptilerDomainRegex = /^maptiler:\/\/(.*)/;
	let match;
	const trimmed = style.trim();
	let expandedStyle;
	if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) expandedStyle = trimmed;
	else if ((match = maptilerDomainRegex.exec(trimmed)) !== null) expandedStyle = `${config.apiURL}maps/${match[1]}/style.json`;
	else expandedStyle = `${config.apiURL}maps/${trimmed}/style.json`;
	return expandedStyle;
}
var MapStyleVariant = class {
	constructor(name, variantType, id, referenceStyle, description, imageURL, deprecated = false, deprecationMessage) {
		this.name = name;
		this.variantType = variantType;
		this.id = id;
		this.referenceStyle = referenceStyle;
		this.description = description;
		this.imageURL = imageURL;
		this.deprecated = deprecated;
		this.deprecationMessage = deprecationMessage;
	}
	/**
	* Get the human-friendly name
	* @returns
	*/
	getName() {
		return this.name;
	}
	getFullName() {
		return `${this.referenceStyle.getName()} ${this.name}`;
	}
	/**
	* Get the variant type (eg. "DEFAULT", "DARK", "PASTEL", etc.)
	* @returns
	*/
	getType() {
		return this.variantType;
	}
	/**
	* Get the MapTiler Cloud id
	* @returns
	*/
	getId() {
		return this.id;
	}
	/**
	* Get the human-friendly description
	*/
	getDescription() {
		return this.description;
	}
	/**
	* Get the reference style this variant belongs to
	* @returns
	*/
	getReferenceStyle() {
		return this.referenceStyle;
	}
	/**
	* Check if a variant of a given type exists for _this_ variants
	* (eg. if this is a "DARK", then we can check if there is a "LIGHT" variant of it)
	* @param variantType
	* @returns
	*/
	hasVariant(variantType) {
		return this.referenceStyle.hasVariant(variantType);
	}
	/**
	* Retrieve the variant of a given type. If not found, will return the "DEFAULT" variant.
	* (eg. _this_ "DARK" variant does not have any "PASTEL" variant, then the "DEFAULT" is returned)
	* @param variantType
	* @returns
	*/
	getVariant(variantType) {
		const variant = this.referenceStyle.getVariant(variantType);
		this.warnIfDeprecated(variant);
		return variant;
	}
	/**
	* Get all the variants for _this_ variants, except _this_ current one
	* @returns
	*/
	getVariants() {
		return this.referenceStyle.getVariants().filter((v) => v !== this).map((v) => {
			this.warnIfDeprecated(v);
			return v;
		});
	}
	/**
	* Get the image URL that represent _this_ variant
	* @returns
	*/
	getImageURL() {
		return this.imageURL;
	}
	/**
	* Get the style as usable by MapLibre, a string (URL) or a plain style description (StyleSpecification)
	* @returns
	*/
	getExpandedStyleURL() {
		return expandMapStyle(this.getId());
	}
	warnIfDeprecated(variant = this) {
		if (!variant.deprecated) return variant;
		if (variant.deprecationMessage) console.warn(variant.deprecationMessage);
		else {
			const name = variant.getFullName();
			console.warn(`Style "${name}" is deprecated and will be removed in a future version.`);
		}
		return variant;
	}
};
var ReferenceMapStyle = class {
	constructor(name, id) {
		this.name = name;
		this.id = id;
		/**
		* Variants that belong to this reference style, key being the reference type
		*/
		this.variants = {};
		/**
		* Variants that belong to this reference style, ordered by relevance
		*/
		this.orderedVariants = [];
	}
	/**
	* Get the human-friendly name of this reference style
	* @returns
	*/
	getName() {
		return this.name;
	}
	/**
	* Get the id of _this_ reference style
	* @returns
	*/
	getId() {
		return this.id;
	}
	/**
	* Add a variant to _this_ reference style
	* @param v
	*/
	addVariant(v) {
		this.variants[v.getType()] = v;
		this.orderedVariants.push(v);
	}
	/**
	* Check if a given variant type exists for this reference style
	* @param variantType
	* @returns
	*/
	hasVariant(variantType) {
		return variantType in this.variants;
	}
	/**
	* Get a given variant. If the given type of variant does not exist for this reference style,
	* then the most relevant default variant is returned instead
	* @param variantType
	* @returns
	*/
	getVariant(variantType) {
		return variantType in this.variants ? this.variants[variantType] : this.orderedVariants[0];
	}
	/**
	* Get the list of variants for this reference style
	* @returns
	*/
	getVariants() {
		return Object.values(this.variants);
	}
	/**
	* Get the defualt variant for this reference style
	* @returns
	*/
	getDefaultVariant() {
		return this.orderedVariants[0].warnIfDeprecated();
	}
};
var MAP_STYLE_CONFIG = [
	{
		referenceStyleID: "STREETS_V2",
		name: "Streets",
		description: "",
		variants: [
			{
				id: "streets-v2",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"streets-v2" is deprecated, use "streets-v4" instead`
			},
			{
				id: "streets-v2-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"streets-v2-dark" is deprecated, use "streets-v4-dark" instead`
			},
			{
				id: "streets-v2-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"streets-v2-light" is deprecated, use "streets-v4-light" instead`
			},
			{
				id: "streets-v2-night",
				name: "Night",
				variantType: "NIGHT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"streets-v2-night" is deprecated, use "streets-v4-night" instead`
			},
			{
				id: "streets-v2-pastel",
				name: "Pastel",
				variantType: "PASTEL",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"streets-v2-pastel" is deprecated, use "streets-v4-pastel" instead`
			}
		]
	},
	{
		referenceStyleID: "STREETS_V4",
		name: "Streets",
		description: "",
		variants: [
			{
				id: "streets-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "streets-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "streets-v4-pastel",
				name: "Pastel",
				variantType: "PASTEL",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "BASE_V4",
		name: "Base",
		description: "",
		variants: [
			{
				id: "base-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "base-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "base-v4-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: ""
			},
			{
				id: "base-v4-ai",
				name: "AI",
				variantType: "AI",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "OUTDOOR_V2",
		name: "Outdoor",
		description: "",
		variants: [{
			id: "outdoor-v2",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: "",
			deprecated: true,
			deprecationMessage: `"outdoor-v2" is deprecated, use "outdoor-v4" instead`
		}, {
			id: "outdoor-v2-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: "",
			deprecated: true,
			deprecationMessage: `"outdoor-v2-dark" is deprecated, use "outdoor-v4-dark" instead`
		}]
	},
	{
		referenceStyleID: "WINTER_V2",
		name: "Winter",
		description: "",
		variants: [{
			id: "winter-v2",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}, {
			id: "winter-v2-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "WINTER_V4",
		name: "Winter",
		description: "",
		variants: [{
			id: "winter-v4",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}, {
			id: "winter-v4-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "SATELLITE_V2",
		name: "Satellite",
		description: "",
		variants: [{
			id: "satellite",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: "",
			deprecated: true,
			deprecationMessage: `"satellite" is deprecated, use "satellite-v4" instead`
		}]
	},
	{
		referenceStyleID: "HYBRID_V2",
		name: "Hybrid",
		description: "",
		variants: [{
			id: "hybrid",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "HYBRID_V4",
		name: "Hybrid",
		description: "",
		variants: [{
			id: "hybrid-v4",
			name: "Default",
			variantType: "DEFAULT",
			imageURL: ""
		}, {
			id: "hybrid-v4-dark",
			name: "Dark",
			variantType: "DARK",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "BASIC_V2",
		name: "Basic",
		description: "",
		variants: [
			{
				id: "basic-v2",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"basic-v2" is deprecated, use "base-v4" instead`
			},
			{
				id: "basic-v2-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecationMessage: `"basic-v2" is deprecated, use "base-v4" instead`
			},
			{
				id: "basic-v2-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"basic-v2" is deprecated, use "base-v4" instead`
			}
		]
	},
	{
		referenceStyleID: "BRIGHT",
		name: "Bright",
		description: "",
		variants: [
			{
				id: "bright-v2",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "bright-v2-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "bright-v2-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: ""
			},
			{
				id: "bright-v2-pastel",
				name: "Pastel",
				variantType: "PASTEL",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "OPENSTREETMAP_V2",
		name: "OpenStreetMap",
		description: "",
		variants: [{
			id: "openstreetmap",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}, {
			id: "openstreetmap-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "TOPO_V2",
		name: "Topo",
		description: "",
		variants: [
			{
				id: "topo-v2",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"topo-v2" is deprecated, use "topo-v4" instead`
			},
			{
				id: "topo-v2-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"topo-v2-dark" is deprecated, use "topo-v4-dark" instead`
			},
			{
				id: "topo-v2-shiny",
				name: "Shiny",
				variantType: "SHINY",
				description: "",
				imageURL: "",
				deprecated: true
			},
			{
				id: "topo-v2-pastel",
				name: "Pastel",
				variantType: "PASTEL",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"topo-v2-pastel" is deprecated, use "topo-v4-pastel" instead`
			},
			{
				id: "topo-v2-topographique",
				name: "Topographique",
				variantType: "TOPOGRAPHIQUE",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"topo-v2-topographique" is deprecated, use "topo-v4-topographique" instead`
			}
		]
	},
	{
		referenceStyleID: "VOYAGER_V2",
		name: "Voyager",
		description: "",
		variants: [
			{
				id: "voyager-v2",
				name: "Default",
				deprecated: true,
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "voyager-v2-darkmatter",
				name: "Darkmatter",
				deprecated: true,
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "voyager-v2-positron",
				name: "Positron",
				deprecated: true,
				variantType: "LIGHT",
				description: "",
				imageURL: ""
			},
			{
				id: "voyager-v2-vintage",
				name: "Vintage",
				deprecated: true,
				variantType: "VINTAGE",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "TONER_V2",
		name: "Toner",
		description: "",
		deprecated: true,
		deprecationMessage: `"toner-v2" is deprecated, and will be no longer be a default style in the future`,
		variants: [
			{
				id: "toner-v2",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"toner-v2" is deprecated, and may be removed in future versions.`
			},
			{
				id: "toner-v2-background",
				name: "Background",
				variantType: "BACKGROUND",
				deprecated: true,
				description: "",
				imageURL: "",
				deprecationMessage: `"toner-v2-background" is deprecated, and may be removed in future versions.`
			},
			{
				id: "toner-v2-lite",
				name: "Lite",
				variantType: "LITE",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"toner-v2-lite" is deprecated, and may be removed in future versions.`
			},
			{
				id: "toner-v2-lines",
				name: "Lines",
				variantType: "LINES",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"toner-v2-lines" is deprecated, and may be removed in future versions.`
			}
		]
	},
	{
		referenceStyleID: "DATAVIZ_V2",
		name: "Dataviz",
		description: "",
		variants: [
			{
				id: "dataviz",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"dataviz" is deprecated, use "dataviz-v4" instead`
			},
			{
				id: "dataviz-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"dataviz-dark" is deprecated, use "dataviz-v4-dark" instead`
			},
			{
				id: "dataviz-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"dataviz-light" is deprecated, use "dataviz-v4-light" instead`
			}
		]
	},
	{
		referenceStyleID: "BACKDROP_V2",
		name: "Backdrop",
		description: "",
		variants: [
			{
				id: "backdrop",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"backdrop" is deprecated, use "backdrop-v4" instead`
			},
			{
				id: "backdrop-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"backdrop-dark" is deprecated, use "backdrop-v4-dark" instead`
			},
			{
				id: "backdrop-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"backdrop-light" is deprecated, use "backdrop-v4-light" instead`
			}
		]
	},
	{
		referenceStyleID: "OCEAN_V2",
		name: "Ocean",
		description: "",
		variants: [{
			id: "ocean",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: "",
			deprecated: true,
			deprecationMessage: `"ocean" is deprecated, use "ocean-v4" instead`
		}]
	},
	{
		referenceStyleID: "AQUARELLE_V2",
		name: "Aquarelle",
		description: "Watercolor map for creative use",
		variants: [
			{
				id: "aquarelle",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"aquarelle" is deprecated, use "aquarelle-v4" instead`
			},
			{
				id: "aquarelle-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"aquarelle-dark" is deprecated, use "aquarelle-v4-dark" instead`
			},
			{
				id: "aquarelle-vivid",
				name: "Vivid",
				variantType: "VIVID",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"aquarelle-vivid" is deprecated, use "aquarelle-v4-vivid" instead`
			}
		]
	},
	{
		referenceStyleID: "LANDSCAPE_V2",
		name: "Landscape",
		description: "Terrain map for data overlays and visualisations",
		variants: [
			{
				id: "landscape",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"landscape" is deprecated, use "landscape-v4" instead`
			},
			{
				id: "landscape-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"landscape-dark" is deprecated, use "landscape-v4-dark" instead`
			},
			{
				id: "landscape-vivid",
				name: "Vivid",
				variantType: "VIVID",
				description: "",
				imageURL: "",
				deprecated: true,
				deprecationMessage: `"landscape-vivid" is deprecated, use "landscape-v4-vivid" instead`
			}
		]
	},
	{
		referenceStyleID: "LANDSCAPE_V4",
		name: "Landscape",
		description: "Terrain map for data overlays and visualisations",
		variants: [
			{
				id: "landscape-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "landscape-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "landscape-v4-vivid",
				name: "Vivid",
				variantType: "VIVID",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "SATELLITE_V4",
		name: "Satellite",
		description: "",
		variants: [{
			id: "satellite-v4",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}, {
			id: "satellite-v4-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "DATAVIZ_V4",
		name: "Dataviz",
		description: "",
		variants: [
			{
				id: "dataviz-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "dataviz-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "dataviz-v4-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "OUTDOOR_V4",
		name: "Outdoor",
		description: "",
		variants: [{
			id: "outdoor-v4",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}, {
			id: "outdoor-v4-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "BACKDROP_V4",
		name: "Backdrop",
		description: "",
		variants: [
			{
				id: "backdrop-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "backdrop-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "backdrop-v4-light",
				name: "Light",
				variantType: "LIGHT",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "AQUARELLE_V4",
		name: "Aquarelle",
		description: "Watercolor map for creative use",
		variants: [
			{
				id: "aquarelle-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "aquarelle-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "aquarelle-v4-vivid",
				name: "Vivid",
				variantType: "VIVID",
				description: "",
				imageURL: ""
			}
		]
	},
	{
		referenceStyleID: "OCEAN_V4",
		name: "Ocean",
		description: "",
		variants: [{
			id: "ocean-v4",
			name: "Default",
			variantType: "DEFAULT",
			description: "",
			imageURL: ""
		}, {
			id: "ocean-v4-dark",
			name: "Dark",
			variantType: "DARK",
			description: "",
			imageURL: ""
		}]
	},
	{
		referenceStyleID: "TOPO_V4",
		name: "Topo",
		description: "",
		variants: [
			{
				id: "topo-v4",
				name: "Default",
				variantType: "DEFAULT",
				description: "",
				imageURL: ""
			},
			{
				id: "topo-v4-dark",
				name: "Dark",
				variantType: "DARK",
				description: "",
				imageURL: ""
			},
			{
				id: "topo-v4-pastel",
				name: "Pastel",
				variantType: "PASTEL",
				description: "",
				imageURL: ""
			},
			{
				id: "topo-v4-topographique",
				name: "Topographique",
				variantType: "TOPOGRAPHIQUE",
				description: "",
				imageURL: ""
			}
		]
	}
];
var defaultReferenceStyleMap = {
	STREETS: "STREETS_V4",
	BASIC: "BASIC_V2",
	BASE: "BASE_V4",
	LANDSCAPE: "LANDSCAPE_V4",
	AQUARELLE: "AQUARELLE_V4",
	SATELLITE: "SATELLITE_V4",
	WINTER: "WINTER_V4",
	HYBRID: "HYBRID_V4",
	OCEAN: "OCEAN_V4",
	OUTDOOR: "OUTDOOR_V4",
	TONER: "TONER_V2",
	TOPO: "TOPO_V4",
	OPENSTREETMAP: "OPENSTREETMAP_V2",
	DATAVIZ: "DATAVIZ_V4",
	BACKDROP: "BACKDROP_V4",
	VOYAGER: "VOYAGER_V2"
};
var mapStylePresetList = [...MAP_STYLE_CONFIG];
function applyVersionToDefaultReferenceStyle(defaultKey, referenceKey) {
	if (mapStylePresetList.find((style) => style.referenceStyleID === defaultKey)) console.warn(`Default reference style ${defaultKey} already exists, it will be overwritten...`);
	const versionedMapStyle = mapStylePresetList.find((style) => style.referenceStyleID === referenceKey);
	if (!versionedMapStyle) throw new Error(`Versioned map style not found for reference style: ${referenceKey}`);
	const defaultStyle = {
		...versionedMapStyle,
		referenceStyleID: defaultKey
	};
	mapStylePresetList.push(defaultStyle);
}
Object.entries(defaultReferenceStyleMap).forEach(([defaultKey, referenceKey]) => {
	applyVersionToDefaultReferenceStyle(defaultKey, referenceKey);
});
function makeReferenceStyleProxy(referenceStyle) {
	return new Proxy(referenceStyle, { get(target, prop, receiver) {
		if (target.hasVariant(prop)) return target.getVariant(prop);
		if (prop.toString().toUpperCase() === prop) return referenceStyle.getDefaultVariant();
		return Reflect.get(target, prop, receiver);
	} });
}
function buildMapStyles() {
	const mapStyle = {};
	for (let i = 0; i < mapStylePresetList.length; i += 1) {
		const refStyleInfo = mapStylePresetList[i];
		const refStyle = makeReferenceStyleProxy(new ReferenceMapStyle(refStyleInfo.name, refStyleInfo.referenceStyleID));
		for (let j = 0; j < refStyleInfo.variants.length; j += 1) {
			const variantInfo = refStyleInfo.variants[j];
			const variant = new MapStyleVariant(variantInfo.name, variantInfo.variantType, variantInfo.id, refStyle, variantInfo.description, variantInfo.imageURL, variantInfo.deprecated);
			refStyle.addVariant(variant);
		}
		mapStyle[refStyleInfo.referenceStyleID] = refStyle;
	}
	return mapStyle;
}
var defaultMapStyle = buildMapStyles().STREETS;
2 * Math.PI * 6371008.8;
//#endregion
export { defaultMapStyle as a, getLanguageInfoFromCode as c, config as i, getLanguageInfoFromFlag as l, MapStyleVariant as n, expandMapStyle as o, ReferenceMapStyle as r, geolocation as s, Language as t, toLanguageInfo as u };
