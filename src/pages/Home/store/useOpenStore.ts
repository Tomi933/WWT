import { create } from 'zustand'

interface OpenModalState {
	isOpen: boolean
	toggleModal: () => void
}

const useOpenModalStore = create<OpenModalState>()(set => ({
	isOpen: false,
	toggleModal: () => set(prev => ({ isOpen: !prev.isOpen }))
}))

export default useOpenModalStore
