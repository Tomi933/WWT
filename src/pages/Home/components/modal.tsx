import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { Fragment } from 'react/jsx-runtime'

import { FilterItem, FilterType } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

import useFormFilterDataStore from '../store/useFormFilterDataStore'
import { ChooseOptionBlock } from './chooseOptionBlock'
import { HeaderModal } from './headerModal'

type ModalProps = {
	data: FilterItem[]
	toggleModal: () => void
	onRequestApply: (selected: SearchRequestFilter) => void
	formFilterData: SearchRequestFilter
}

const Line = () => <div className="w-full h-[2px] bg-gray-400" />

const Modal = ({
	data,
	toggleModal,
	onRequestApply,
	formFilterData
}: ModalProps) => {
	const { t } = useTranslation('filter')
	const { setFormFilterData } = useFormFilterDataStore()

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		const formData = new FormData(event.currentTarget)
		const grouped = new Map<string, string[]>()

		for (const [id, value] of formData.entries()) {
			const list = grouped.get(id) ?? []
			list.push(String(value))
			grouped.set(id, list)
		}

		const selected = Array.from(grouped.entries()).map(([id, optionsIds]) => ({
			id,
			type: FilterType.OPTION,
			optionsIds: optionsIds
		}))

		onRequestApply(selected)
	}

	const handleClear = useCallback(() => {
		setFormFilterData([])
		toggleModal()
	}, [setFormFilterData, toggleModal])

	return (
		<div
			className="w-screen h-screen fixed inset-0 p-20 flex items-center justify-center backdrop-blur-xs"
			onClick={toggleModal}
		>
			<div
				className="w-full max-h-full overflow-auto rounded-2xl bg-white px-[31px] py-10"
				onClick={e => e.stopPropagation()}
			>
				<form
					className="flex flex-col gap-6"
					onSubmit={handleSubmit}
				>
					<HeaderModal
						text="filterTitle"
						onCancel={toggleModal}
					/>
					<Line />

					{data.map((item: FilterItem) =>
						item.type === FilterType.OPTION ? (
							<Fragment key={item.id}>
								<ChooseOptionBlock
									item={item}
									formFilterData={formFilterData}
								/>
								<Line />
							</Fragment>
						) : null
					)}

					<div className="grid grid-cols-[1fr_auto_1fr] items-center w-full mb-4">
						<button
							type="submit"
							className="col-start-2 justify-self-center px-[72px] py-[20px] bg-orange-500 text-white rounded-2xl"
						>
							{t('apply')}
						</button>
						<button
							type="button"
							onClick={handleClear}
							className="col-start-3 justify-self-end text-[16px] font-medium text-[#078691] underline hover:opacity-70"
						>
							{t('clearAllParameters')}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export { Modal }
export type { ModalProps }
