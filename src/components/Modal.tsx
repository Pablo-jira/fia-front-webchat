import React, { useEffect, useState } from "react";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	onFileUpload?: (file: File) => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onFileUpload }) => {
	const [dragging, setDragging] = useState(false);
	const [show, setShow] = useState(false);

	useEffect(() => {
		setShow(true);
	}, []);

	const handleClose = () => {
		setShow(false);
		setTimeout(() => {
			onClose();
		}, 500);
	};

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
			handleClose();
		}
	};

	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		if (event.target.files && event.target.files[0]) {
			const file = event.target.files[0];
			onFileUpload?.(file);
			handleClose();
		}
	};

	if (!isOpen) return null;

	return (
		<div
			className={`
        fixed inset-0 flex items-center justify-center
        bg-black bg-opacity-70 z-50 transition-opacity duration-500
        ${show ? "opacity-100" : "opacity-0"}
      `}
			onClick={handleClose}>
			<div
				className={`
          bg-white rounded-xl shadow-xl w-11/12 max-w-lg p-8 relative
          transform transition-all duration-500 ${
						show ? "scale-100" : "scale-95"
					}
        `}
				onClick={(e) => e.stopPropagation()}>
				<h2 className="text-lg font-semibold text-center text-gray-800 mb-6">
					Subir Documento
				</h2>
				<p className="text-center text-gray-600 mb-4">
					Arrastra un documento o selecciona un archivo desde tu ordenador.
				</p>

				<div
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
					className={`
            border-2 border-dashed rounded-lg h-32 flex items-center justify-center
            transition-all duration-300 ${
							dragging
								? "bg-blue-50 border-blue-400"
								: "bg-gray-100 border-gray-300"
						}
          `}>
					<span
						className={`text-sm ${
							dragging ? "text-blue-500" : "text-gray-500"
						}`}>
						{dragging ? "Suelta el archivo aquí" : "Arrastra aquí tu archivo"}
					</span>
				</div>

				<input
					type="file"
					id="fileInput"
					onChange={handleFileSelect}
					className="hidden"
				/>
				<label
					htmlFor="fileInput"
					className="mt-6 py-2 px-6 bg-blue-500 text-white text-sm font-medium rounded-full cursor-pointer hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 block mx-auto text-center transition-all duration-300">
					Seleccionar archivo
				</label>

				<button
					onClick={handleClose}
					className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none transition-all duration-300">
					&times;
				</button>
			</div>
		</div>
	);
};

export default Modal;
