import { create } from 'zustand'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

interface FormFilterDataState {
	formFilterData: SearchRequestFilter
	setFormFilterData: (formFilterData: SearchRequestFilter) => void
}

const useFormFilterDataStore = create<FormFilterDataState>()(set => ({
	formFilterData: [],
	setFormFilterData: data => set({ formFilterData: data })
}))

export default useFormFilterDataStore
