import { useTranslation } from 'react-i18next'

import { useQuery } from '@tanstack/react-query'

import type { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import filterData from '@/shared/temp/filterData.json'

import type { FilterItem } from '../../../shared/api/types/Filter/FilterItem'
import { ConfirmDialog } from '../components/confirmDialog'
import { Modal } from '../components/modal'
import useConfirmFilterStore from '../store/useConfirmFilterStore'
import useFormFilterDataStore from '../store/useFormFilterDataStore'
import useOpenModalStore from '../store/useOpenStore'

export const App = () => {
	const { isOpen, toggleModal } = useOpenModalStore()
	const { formFilterData, setFormFilterData } = useFormFilterDataStore()
	const { pendingFilters, setPendingFilters, clearPendingFilters } =
		useConfirmFilterStore()

	const { t } = useTranslation('filter')

	// Fetching data with useQuery
	const { isPending, error, data } = useQuery({
		queryKey: ['filterData'],
		queryFn: async () => filterData
	})

	if (isPending) {
		return <span>{t('loading')}</span>
	}
	if (error) {
		return <span>{error.message}</span>
	}

	// Handlers
	const handleRequestApply = (selected: SearchRequestFilter) => {
		setPendingFilters(selected)
		toggleModal()
	}

	const handleConfirmApply = () => {
		if (pendingFilters) {
			setFormFilterData(pendingFilters)
		}
		clearPendingFilters()
	}

	const handleCancelApply = () => {
		clearPendingFilters()
	}

	return (
		<section className="w-full h-dvh flex items-center justify-center bg-gray-200">
			<div className="flex flex-col items-center gap-6">
				<div className="p-6 bg-white rounded-lg shadow-lg max-w-md w-full">
					<pre className="text-sm bg-gray-50 p-3 rounded overflow-auto max-h-64 text-gray-700">
						{JSON.stringify(formFilterData, null, 2)}
					</pre>
				</div>

				<button
					onClick={toggleModal}
					className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors font-medium"
				>
					{t('openForm')}
				</button>
			</div>

			{isOpen && data && (
				<Modal
					data={data.filterItems as FilterItem[]}
					toggleModal={toggleModal}
					onRequestApply={handleRequestApply}
					formFilterData={formFilterData}
				/>
			)}

			{pendingFilters && (
				<ConfirmDialog
					onConfirm={handleConfirmApply}
					onCancel={handleCancelApply}
				/>
			)}
		</section>
	)
}
