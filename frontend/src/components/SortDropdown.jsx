import Dropdown from "./common/Dropdown";

const SORT_OPTIONS = [
    { value: 'date-desc', label: 'Newest First', sort: 'date', order: 'desc' },
    { value: 'date-asc', label: 'Oldest First', sort: 'date', order: 'asc' },
    { value: 'id-desc', label: 'Highest ID First', sort: 'id', order: 'desc' },
    { value: 'id-asc', label: 'Lowest ID First', sort: 'id', order: 'asc' },
];

const SortDropdown = ({ sort, order, onChange }) => {
    const currentValue = `${sort}-${order}`;

    const handleChange = (e) => {
        const option = SORT_OPTIONS.find(opt => opt.value === e.target.value);
        if (option) {
            onChange(option.sort, option.order);
        }
    };

    return (
        <div className="flex items-center gap-2 p-4">
            <label htmlFor="sort-select" className="text-sm font-medium">
                Sort:
            </label>
            <Dropdown
                id="sort-select"
                value={currentValue}
                onChange={handleChange}
                options={SORT_OPTIONS}
            />
        </div>
    );
};

export default SortDropdown;