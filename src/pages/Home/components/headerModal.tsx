import { useTranslation } from 'react-i18next'

type HeaderModalProps = {
	text: string
	onCancel: () => void
}

const HeaderModal = ({ text, onCancel }: HeaderModalProps) => {
	const { t } = useTranslation('filter')

	return (
		<header className="flex items-center justify-between w-full mb-10">
			<h2 className="text-center flex-1 text-[40px] font-medium">
				{t(`${text}`)}
			</h2>
			<button
				type="button"
				onClick={onCancel}
				className="text-2xl w-6 h-6 font-light leading-none hover:opacity-70"
				// eslint-disable-next-line i18next/no-literal-string
			>
				✕
			</button>
		</header>
	)
}

export { HeaderModal }
export type { HeaderModalProps }
