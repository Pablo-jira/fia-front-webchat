import React, { useState } from "react";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	onFileUpload?: (file: File) => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onFileUpload }) => {
	const [dragging, setDragging] = useState(false);

	const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setDragging(true);
	};

	const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setDragging(false);
	};

	const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setDragging(false);

		if (event.dataTransfer.files && event.dataTransfer.files[0]) {
			const file = event.dataTransfer.files[0];
			onFileUpload?.(file);
			onClose();
		}
	};

	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		if (event.target.files && event.target.files[0]) {
			const file = event.target.files[0];
			onFileUpload?.(file);
			onClose();
		}
	};

	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
			onClick={onClose}>
			<div
				className="bg-[#EDEFF1] rounded-lg shadow-lg w-4/12 p-6"
				onClick={(e) => e.stopPropagation()}>
				<p className="text-black text-center mb-10">
					Arrastra o selecciona un documento de tu ordenador.
				</p>
				<div
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
					className={`border rounded-lg h-24 flex items-center justify-center ${
						dragging
							? "bg-blue-100 border-blue-400"
							: "bg-white border-gray-300"
					} text-[#BABABB]`}>
					Arrastra aquí
				</div>
				<input
					type="file"
					id="fileInput"
					onChange={handleFileSelect}
					className="hidden"
				/>
				<label
					htmlFor="fileInput"
					className="mt-4 py-[10px] px-[70px] bg-[#5AA9FF] text-white rounded-[30px] mx-auto block text-center cursor-pointer">
					Seleccionar
				</label>
			</div>
		</div>
	);
};

export default Modal;
