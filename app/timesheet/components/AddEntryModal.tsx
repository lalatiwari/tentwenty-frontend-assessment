interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const AddEntryModal = ({ open, setOpen }: Props) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4b5563]/80">

      <div className="w-[420px] bg-white rounded-md shadow-2xl p-5">

        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-[15px] font-semibold text-gray-800">
            Add New Entry
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        {/* Project */}
        <div className="mb-4">
          <label className="block text-xs font-medium mb-1">
            Select Project *
          </label>

          <select className="w-full h-9 border border-gray-300 rounded px-3 text-sm outline-none">
            <option>Project Name</option>
          </select>
        </div>

        {/* Work Type */}
        <div className="mb-4">
          <label className="block text-xs font-medium mb-1">
            Type Of Work *
          </label>

          <select className="w-full h-9 border border-gray-300 rounded px-3 text-sm outline-none">
            <option>Bug fixes</option>
          </select>
        </div>

        {/* Task */}
        <div className="mb-4">
          <label className="block text-xs font-medium mb-1">
            Task description *
          </label>

          <textarea
            rows={5}
            placeholder="Write text here ..."
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm resize-none outline-none"
          />

          <p className="text-[10px] text-gray-400 mt-1">
            A note for extra info
          </p>
        </div>

        {/* Hours */}
        <div className="mb-5">
          <label className="block text-xs font-medium mb-2">
            Hours *
          </label>

          <div className="flex items-center border border-gray-300 rounded overflow-hidden w-fit">
            <button className="px-3 py-1 bg-gray-100">
              -
            </button>

            <div className="px-5 text-sm">
              12
            </div>

            <button className="px-3 py-1 bg-gray-100">
              +
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-9 rounded text-sm">
            Add entry
          </button>

          <button
            onClick={() => setOpen(false)}
            className="flex-1 border border-gray-300 h-9 rounded text-sm"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddEntryModal;