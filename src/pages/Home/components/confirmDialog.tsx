import { useTranslation } from 'react-i18next'

import { HeaderModal } from './headerModal'

type ConfirmDialogProps = {
	onConfirm: () => void
	onCancel: () => void
}

const ConfirmDialog = ({ onConfirm, onCancel }: ConfirmDialogProps) => {
	const { t } = useTranslation('filter')

	return (
		<div
			className="w-screen h-screen fixed inset-0 p-20 flex items-center justify-center backdrop-blur-xs"
			onClick={onCancel}
		>
			<div
				className="w-full rounded-2xl bg-white p-8"
				onClick={e => e.stopPropagation()}
			>
				<HeaderModal
					text="confirmTitle"
					onCancel={onCancel}
				/>

				<div className="flex items-center justify-center gap-8 mt-30">
					<button
						type="button"
						onClick={onCancel}
						className="w-[280px] h-16 px-[49px] py-[10px] border-2 border-gray-800 rounded-2xl"
					>
						{t('useOldFilter')}
					</button>
					<button
						type="button"
						onClick={onConfirm}
						className="w-[280px] h-16 px-[49px] py-[10px] bg-orange-500 text-white rounded-2xl"
					>
						{t('applyNewFilter')}
					</button>
				</div>
			</div>
		</div>
	)
}

export { ConfirmDialog }
export type { ConfirmDialogProps }
