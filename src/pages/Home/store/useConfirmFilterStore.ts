import { create } from 'zustand'

import type { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

interface ConfirmFilterState {
	pendingFilters: SearchRequestFilter | null
	setPendingFilters: (filters: SearchRequestFilter) => void
	clearPendingFilters: () => void
}

const useConfirmFilterStore = create<ConfirmFilterState>(set => ({
	pendingFilters: null,
	setPendingFilters: filters => set({ pendingFilters: filters }),
	clearPendingFilters: () => set({ pendingFilters: null })
}))

export default useConfirmFilterStore
