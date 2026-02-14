import { initReactI18next } from 'react-i18next'

import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import { I18N_DEFAULT_NS } from './i18nConstants'
import { resources } from './locales'

i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources: resources,
		returnNull: false,
		fallbackLng: 'en',
		interpolation: {
			escapeValue: false
		},
		defaultNS: I18N_DEFAULT_NS
	})
