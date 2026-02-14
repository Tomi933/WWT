import { FilterItem } from '@/shared/api/types/Filter/FilterItem'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

interface ChooseOptionBlockProps {
	item: FilterItem
	formFilterData: SearchRequestFilter
}

const ChooseOptionBlock = ({
	item,
	formFilterData
}: ChooseOptionBlockProps) => {
	const { id: groupId, name, options } = item
	return (
		<div className="flex flex-col gap-6 pt-2 pb-5">
			<h2 className="text-gray-800 text-2xl font-medium ">{name}</h2>
			<div className="grid grid-cols-3 gap-4 ">
				{options.map(option => {
					const inputId: string = `${groupId}-${option.id}`

					return (
						<div
							key={option.id}
							className="flex items-center gap-4"
						>
							<input
								id={inputId}
								type="checkbox"
								name={groupId}
								className="relative w-6 h-6 appearance-none border-2 border-black rounded-sm checked:bg-gray-800 checked:border-gray-800 after:content-[''] after:absolute after:top-1 after:left-2 after:w-2 after:h-3 after:border-r-2 after:border-b-2 after:border-white after:rotate-45 after:opacity-0 checked:after:opacity-100"
								value={option.id}
								defaultChecked={formFilterData.some(
									filter =>
										filter.id === groupId &&
										filter.optionsIds.includes(option.id)
								)}
							/>
							<label htmlFor={inputId}>{option.name}</label>
						</div>
					)
				})}
			</div>
		</div>
	)
}

export { ChooseOptionBlock }
export type { ChooseOptionBlockProps }
