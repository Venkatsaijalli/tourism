/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "_ssr_src_lib_i18n_ts";
exports.ids = ["_ssr_src_lib_i18n_ts"];
exports.modules = {

/***/ "(ssr)/./src/lib/i18n.ts":
/*!*************************!*\
  !*** ./src/lib/i18n.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   changeLanguage: () => (/* binding */ changeLanguage),\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   getCurrentLanguage: () => (/* binding */ getCurrentLanguage),\n/* harmony export */   languages: () => (/* binding */ languages)\n/* harmony export */ });\n/* harmony import */ var i18next__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! i18next */ \"(ssr)/./node_modules/i18next/dist/esm/i18next.js\");\n/* harmony import */ var react_i18next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-i18next */ \"(ssr)/./node_modules/react-i18next/dist/es/index.js\");\n\n\n// Dynamic import function for language resources\nconst loadLanguageResource = async (lang)=>{\n    try {\n        const resource = await __webpack_require__(\"(ssr)/./src/locales lazy recursive ^\\\\.\\\\/.*\\\\.json$\")(`./${lang}.json`);\n        return resource.default || resource;\n    } catch (error) {\n        console.warn(`Failed to load language resource for ${lang}:`, error);\n        return {};\n    }\n};\n// Initialize with basic English resources\nconst resources = {\n    en: {\n        translation: {\n            \"common\": {\n                \"loading\": \"Loading...\",\n                \"error\": \"Error\",\n                \"success\": \"Success\",\n                \"cancel\": \"Cancel\",\n                \"save\": \"Save\",\n                \"delete\": \"Delete\",\n                \"edit\": \"Edit\",\n                \"add\": \"Add\",\n                \"search\": \"Search\",\n                \"filter\": \"Filter\",\n                \"close\": \"Close\",\n                \"back\": \"Back\",\n                \"next\": \"Next\",\n                \"previous\": \"Previous\",\n                \"home\": \"Home\",\n                \"dashboard\": \"Dashboard\",\n                \"profile\": \"Profile\",\n                \"settings\": \"Settings\",\n                \"logout\": \"Logout\",\n                \"login\": \"Login\",\n                \"register\": \"Register\"\n            }\n        }\n    }\n};\ni18next__WEBPACK_IMPORTED_MODULE_0__[\"default\"].use(react_i18next__WEBPACK_IMPORTED_MODULE_1__.initReactI18next).init({\n    resources,\n    lng: 'en',\n    fallbackLng: 'en',\n    interpolation: {\n        escapeValue: false // react already does escaping\n    },\n    // Simplified configuration to avoid loading issues\n    react: {\n        useSuspense: false\n    }\n});\n// Load additional language resources dynamically\nconst loadAdditionalLanguages = async ()=>{\n    const languages = [\n        'hi',\n        'bn',\n        'ta',\n        'te',\n        'mr',\n        'gu',\n        'kn',\n        'ml',\n        'pa',\n        'or'\n    ];\n    for (const lang of languages){\n        try {\n            const resource = await loadLanguageResource(lang);\n            if (resource && Object.keys(resource).length > 0) {\n                i18next__WEBPACK_IMPORTED_MODULE_0__[\"default\"].addResourceBundle(lang, 'translation', resource, true, true);\n            }\n        } catch (error) {\n            console.warn(`Failed to load ${lang} language pack:`, error);\n        }\n    }\n};\n// Load additional languages after initialization\nif (false) {}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (i18next__WEBPACK_IMPORTED_MODULE_0__[\"default\"]);\n// Language configuration\nconst languages = [\n    {\n        code: 'en',\n        name: 'English',\n        nativeName: 'English',\n        flag: '🇺🇸'\n    },\n    {\n        code: 'hi',\n        name: 'Hindi',\n        nativeName: 'हिन्दी',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'bn',\n        name: 'Bengali',\n        nativeName: 'বাংলা',\n        flag: '🇧🇩'\n    },\n    {\n        code: 'ta',\n        name: 'Tamil',\n        nativeName: 'தமிழ்',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'te',\n        name: 'Telugu',\n        nativeName: 'తెలుగు',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'mr',\n        name: 'Marathi',\n        nativeName: 'मराठी',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'gu',\n        name: 'Gujarati',\n        nativeName: 'ગુજરાતી',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'kn',\n        name: 'Kannada',\n        nativeName: 'ಕನ್ನಡ',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'ml',\n        name: 'Malayalam',\n        nativeName: 'മലയാളം',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'pa',\n        name: 'Punjabi',\n        nativeName: 'ਪੰਜਾਬੀ',\n        flag: '🇮🇳'\n    },\n    {\n        code: 'or',\n        name: 'Odia',\n        nativeName: 'ଓଡ଼ିଆ',\n        flag: '🇮🇳'\n    }\n];\n// Helper function to change language\nconst changeLanguage = (languageCode)=>{\n    i18next__WEBPACK_IMPORTED_MODULE_0__[\"default\"].changeLanguage(languageCode);\n    localStorage.setItem('i18nextLng', languageCode);\n};\n// Helper function to get current language\nconst getCurrentLanguage = ()=>{\n    return i18next__WEBPACK_IMPORTED_MODULE_0__[\"default\"].language || 'en';\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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UUFBV0MsWUFBWTtRQUFVQyxNQUFNO0lBQU87SUFDbEU7UUFBRUgsTUFBTTtRQUFNQyxNQUFNO1FBQVFDLFlBQVk7UUFBU0MsTUFBTTtJQUFPO0NBQy9EO0FBRUQscUNBQXFDO0FBQzlCLE1BQU1DLGlCQUFpQixDQUFDQztJQUM3Qi9CLDhEQUFtQixDQUFDK0I7SUFDcEJDLGFBQWFDLE9BQU8sQ0FBQyxjQUFjRjtBQUNyQyxFQUFDO0FBRUQsMENBQTBDO0FBQ25DLE1BQU1HLHFCQUFxQjtJQUNoQyxPQUFPbEMsK0NBQUlBLENBQUNtQyxRQUFRLElBQUk7QUFDMUIsRUFBQyIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFxyYWhpdFxcRG9jdW1lbnRzXFx0b3VyaXNtXFxzcmNcXGxpYlxcaTE4bi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgaTE4biBmcm9tICdpMThuZXh0J1xyXG5pbXBvcnQgeyBpbml0UmVhY3RJMThuZXh0IH0gZnJvbSAncmVhY3QtaTE4bmV4dCdcclxuXHJcbi8vIER5bmFtaWMgaW1wb3J0IGZ1bmN0aW9uIGZvciBsYW5ndWFnZSByZXNvdXJjZXNcclxuY29uc3QgbG9hZExhbmd1YWdlUmVzb3VyY2UgPSBhc3luYyAobGFuZzogc3RyaW5nKSA9PiB7XHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHJlc291cmNlID0gYXdhaXQgaW1wb3J0KGBAL2xvY2FsZXMvJHtsYW5nfS5qc29uYClcclxuICAgIHJldHVybiByZXNvdXJjZS5kZWZhdWx0IHx8IHJlc291cmNlXHJcbiAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgIGNvbnNvbGUud2FybihgRmFpbGVkIHRvIGxvYWQgbGFuZ3VhZ2UgcmVzb3VyY2UgZm9yICR7bGFuZ306YCwgZXJyb3IpXHJcbiAgICByZXR1cm4ge31cclxuICB9XHJcbn1cclxuXHJcbi8vIEluaXRpYWxpemUgd2l0aCBiYXNpYyBFbmdsaXNoIHJlc291cmNlc1xyXG5jb25zdCByZXNvdXJjZXMgPSB7XHJcbiAgZW46IHsgXHJcbiAgICB0cmFuc2xhdGlvbjoge1xyXG4gICAgICBcImNvbW1vblwiOiB7XHJcbiAgICAgICAgXCJsb2FkaW5nXCI6IFwiTG9hZGluZy4uLlwiLFxyXG4gICAgICAgIFwiZXJyb3JcIjogXCJFcnJvclwiLFxyXG4gICAgICAgIFwic3VjY2Vzc1wiOiBcIlN1Y2Nlc3NcIixcclxuICAgICAgICBcImNhbmNlbFwiOiBcIkNhbmNlbFwiLFxyXG4gICAgICAgIFwic2F2ZVwiOiBcIlNhdmVcIixcclxuICAgICAgICBcImRlbGV0ZVwiOiBcIkRlbGV0ZVwiLFxyXG4gICAgICAgIFwiZWRpdFwiOiBcIkVkaXRcIixcclxuICAgICAgICBcImFkZFwiOiBcIkFkZFwiLFxyXG4gICAgICAgIFwic2VhcmNoXCI6IFwiU2VhcmNoXCIsXHJcbiAgICAgICAgXCJmaWx0ZXJcIjogXCJGaWx0ZXJcIixcclxuICAgICAgICBcImNsb3NlXCI6IFwiQ2xvc2VcIixcclxuICAgICAgICBcImJhY2tcIjogXCJCYWNrXCIsXHJcbiAgICAgICAgXCJuZXh0XCI6IFwiTmV4dFwiLFxyXG4gICAgICAgIFwicHJldmlvdXNcIjogXCJQcmV2aW91c1wiLFxyXG4gICAgICAgIFwiaG9tZVwiOiBcIkhvbWVcIixcclxuICAgICAgICBcImRhc2hib2FyZFwiOiBcIkRhc2hib2FyZFwiLFxyXG4gICAgICAgIFwicHJvZmlsZVwiOiBcIlByb2ZpbGVcIixcclxuICAgICAgICBcInNldHRpbmdzXCI6IFwiU2V0dGluZ3NcIixcclxuICAgICAgICBcImxvZ291dFwiOiBcIkxvZ291dFwiLFxyXG4gICAgICAgIFwibG9naW5cIjogXCJMb2dpblwiLFxyXG4gICAgICAgIFwicmVnaXN0ZXJcIjogXCJSZWdpc3RlclwiXHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbmkxOG5cclxuICAudXNlKGluaXRSZWFjdEkxOG5leHQpXHJcbiAgLmluaXQoe1xyXG4gICAgcmVzb3VyY2VzLFxyXG4gICAgbG5nOiAnZW4nLCAvLyBkZWZhdWx0IGxhbmd1YWdlXHJcbiAgICBmYWxsYmFja0xuZzogJ2VuJyxcclxuICAgIFxyXG4gICAgaW50ZXJwb2xhdGlvbjoge1xyXG4gICAgICBlc2NhcGVWYWx1ZTogZmFsc2UgLy8gcmVhY3QgYWxyZWFkeSBkb2VzIGVzY2FwaW5nXHJcbiAgICB9LFxyXG5cclxuICAgIC8vIFNpbXBsaWZpZWQgY29uZmlndXJhdGlvbiB0byBhdm9pZCBsb2FkaW5nIGlzc3Vlc1xyXG4gICAgcmVhY3Q6IHtcclxuICAgICAgdXNlU3VzcGVuc2U6IGZhbHNlXHJcbiAgICB9XHJcbiAgfSlcclxuXHJcbi8vIExvYWQgYWRkaXRpb25hbCBsYW5ndWFnZSByZXNvdXJjZXMgZHluYW1pY2FsbHlcclxuY29uc3QgbG9hZEFkZGl0aW9uYWxMYW5ndWFnZXMgPSBhc3luYyAoKSA9PiB7XHJcbiAgY29uc3QgbGFuZ3VhZ2VzID0gWydoaScsICdibicsICd0YScsICd0ZScsICdtcicsICdndScsICdrbicsICdtbCcsICdwYScsICdvciddXHJcbiAgXHJcbiAgZm9yIChjb25zdCBsYW5nIG9mIGxhbmd1YWdlcykge1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcmVzb3VyY2UgPSBhd2FpdCBsb2FkTGFuZ3VhZ2VSZXNvdXJjZShsYW5nKVxyXG4gICAgICBpZiAocmVzb3VyY2UgJiYgT2JqZWN0LmtleXMocmVzb3VyY2UpLmxlbmd0aCA+IDApIHtcclxuICAgICAgICBpMThuLmFkZFJlc291cmNlQnVuZGxlKGxhbmcsICd0cmFuc2xhdGlvbicsIHJlc291cmNlLCB0cnVlLCB0cnVlKVxyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICBjb25zb2xlLndhcm4oYEZhaWxlZCB0byBsb2FkICR7bGFuZ30gbGFuZ3VhZ2UgcGFjazpgLCBlcnJvcilcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi8vIExvYWQgYWRkaXRpb25hbCBsYW5ndWFnZXMgYWZ0ZXIgaW5pdGlhbGl6YXRpb25cclxuaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnKSB7XHJcbiAgbG9hZEFkZGl0aW9uYWxMYW5ndWFnZXMoKVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBpMThuXHJcblxyXG4vLyBMYW5ndWFnZSBjb25maWd1cmF0aW9uXHJcbmV4cG9ydCBjb25zdCBsYW5ndWFnZXMgPSBbXHJcbiAgeyBjb2RlOiAnZW4nLCBuYW1lOiAnRW5nbGlzaCcsIG5hdGl2ZU5hbWU6ICdFbmdsaXNoJywgZmxhZzogJ/Cfh7rwn4e4JyB9LFxyXG4gIHsgY29kZTogJ2hpJywgbmFtZTogJ0hpbmRpJywgbmF0aXZlTmFtZTogJ+CkueCkv+CkqOCljeCkpuClgCcsIGZsYWc6ICfwn4eu8J+HsycgfSxcclxuICB7IGNvZGU6ICdibicsIG5hbWU6ICdCZW5nYWxpJywgbmF0aXZlTmFtZTogJ+CmrOCmvuCmguCmsuCmvicsIGZsYWc6ICfwn4en8J+HqScgfSxcclxuICB7IGNvZGU6ICd0YScsIG5hbWU6ICdUYW1pbCcsIG5hdGl2ZU5hbWU6ICfgrqTgrq7grr/grrTgr40nLCBmbGFnOiAn8J+HrvCfh7MnIH0sXHJcbiAgeyBjb2RlOiAndGUnLCBuYW1lOiAnVGVsdWd1JywgbmF0aXZlTmFtZTogJ+CwpOCxhuCwsuCxgeCwl+CxgScsIGZsYWc6ICfwn4eu8J+HsycgfSxcclxuICB7IGNvZGU6ICdtcicsIG5hbWU6ICdNYXJhdGhpJywgbmF0aXZlTmFtZTogJ+CkruCksOCkvuCkoOClgCcsIGZsYWc6ICfwn4eu8J+HsycgfSxcclxuICB7IGNvZGU6ICdndScsIG5hbWU6ICdHdWphcmF0aScsIG5hdGl2ZU5hbWU6ICfgqpfgq4HgqpzgqrDgqr7gqqTgq4AnLCBmbGFnOiAn8J+HrvCfh7MnIH0sXHJcbiAgeyBjb2RlOiAna24nLCBuYW1lOiAnS2FubmFkYScsIG5hdGl2ZU5hbWU6ICfgspXgsqjgs43gsqjgsqEnLCBmbGFnOiAn8J+HrvCfh7MnIH0sXHJcbiAgeyBjb2RlOiAnbWwnLCBuYW1lOiAnTWFsYXlhbGFtJywgbmF0aXZlTmFtZTogJ+C0ruC0suC0r+C0vuC0s+C0gicsIGZsYWc6ICfwn4eu8J+HsycgfSxcclxuICB7IGNvZGU6ICdwYScsIG5hbWU6ICdQdW5qYWJpJywgbmF0aXZlTmFtZTogJ+CoquCpsOConOCovuCorOCpgCcsIGZsYWc6ICfwn4eu8J+HsycgfSxcclxuICB7IGNvZGU6ICdvcicsIG5hbWU6ICdPZGlhJywgbmF0aXZlTmFtZTogJ+Csk+CsoeCsvOCsv+CshicsIGZsYWc6ICfwn4eu8J+HsycgfVxyXG5dXHJcblxyXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gY2hhbmdlIGxhbmd1YWdlXHJcbmV4cG9ydCBjb25zdCBjaGFuZ2VMYW5ndWFnZSA9IChsYW5ndWFnZUNvZGU6IHN0cmluZykgPT4ge1xyXG4gIGkxOG4uY2hhbmdlTGFuZ3VhZ2UobGFuZ3VhZ2VDb2RlKVxyXG4gIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdpMThuZXh0TG5nJywgbGFuZ3VhZ2VDb2RlKVxyXG59XHJcblxyXG4vLyBIZWxwZXIgZnVuY3Rpb24gdG8gZ2V0IGN1cnJlbnQgbGFuZ3VhZ2VcclxuZXhwb3J0IGNvbnN0IGdldEN1cnJlbnRMYW5ndWFnZSA9ICgpID0+IHtcclxuICByZXR1cm4gaTE4bi5sYW5ndWFnZSB8fCAnZW4nXHJcbn1cclxuIl0sIm5hbWVzIjpbImkxOG4iLCJpbml0UmVhY3RJMThuZXh0IiwibG9hZExhbmd1YWdlUmVzb3VyY2UiLCJsYW5nIiwicmVzb3VyY2UiLCJkZWZhdWx0IiwiZXJyb3IiLCJjb25zb2xlIiwid2FybiIsInJlc291cmNlcyIsImVuIiwidHJhbnNsYXRpb24iLCJ1c2UiLCJpbml0IiwibG5nIiwiZmFsbGJhY2tMbmciLCJpbnRlcnBvbGF0aW9uIiwiZXNjYXBlVmFsdWUiLCJyZWFjdCIsInVzZVN1c3BlbnNlIiwibG9hZEFkZGl0aW9uYWxMYW5ndWFnZXMiLCJsYW5ndWFnZXMiLCJPYmplY3QiLCJrZXlzIiwibGVuZ3RoIiwiYWRkUmVzb3VyY2VCdW5kbGUiLCJjb2RlIiwibmFtZSIsIm5hdGl2ZU5hbWUiLCJmbGFnIiwiY2hhbmdlTGFuZ3VhZ2UiLCJsYW5ndWFnZUNvZGUiLCJsb2NhbFN0b3JhZ2UiLCJzZXRJdGVtIiwiZ2V0Q3VycmVudExhbmd1YWdlIiwibGFuZ3VhZ2UiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(ssr)/./src/lib/i18n.ts\n");

/***/ }),

/***/ "(ssr)/./src/locales lazy recursive ^\\.\\/.*\\.json$":
/*!***********************************************************!*\
  !*** ./src/locales/ lazy ^\.\/.*\.json$ namespace object ***!
  \***********************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./bn.json": [
		"(ssr)/./src/locales/bn.json",
		"_ssr_src_locales_bn_json"
	],
	"./en.json": [
		"(ssr)/./src/locales/en.json",
		"_ssr_src_locales_en_json"
	],
	"./gu.json": [
		"(ssr)/./src/locales/gu.json",
		"_ssr_src_locales_gu_json"
	],
	"./hi.json": [
		"(ssr)/./src/locales/hi.json",
		"_ssr_src_locales_hi_json"
	],
	"./kn.json": [
		"(ssr)/./src/locales/kn.json",
		"_ssr_src_locales_kn_json"
	],
	"./ml.json": [
		"(ssr)/./src/locales/ml.json",
		"_ssr_src_locales_ml_json"
	],
	"./mr.json": [
		"(ssr)/./src/locales/mr.json",
		"_ssr_src_locales_mr_json"
	],
	"./or.json": [
		"(ssr)/./src/locales/or.json",
		"_ssr_src_locales_or_json"
	],
	"./pa.json": [
		"(ssr)/./src/locales/pa.json",
		"_ssr_src_locales_pa_json"
	],
	"./ta.json": [
		"(ssr)/./src/locales/ta.json",
		"_ssr_src_locales_ta_json"
	],
	"./te.json": [
		"(ssr)/./src/locales/te.json",
		"_ssr_src_locales_te_json"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return __webpack_require__.e(ids[1]).then(() => {
		return __webpack_require__.t(id, 3 | 16);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = "(ssr)/./src/locales lazy recursive ^\\.\\/.*\\.json$";
module.exports = webpackAsyncContext;

/***/ })

};
;