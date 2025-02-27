import React, { useState, useEffect } from "react";
import {
	AiOutlineSend,
	AiOutlineUpload,
	AiOutlineClose,
	AiOutlineFile,
} from "react-icons/ai";

interface InputBoxProps {
	placeholder?: string;
	onSend: (text: string, file?: File) => void;
	openModal: () => void;
	hasConversationStarted: boolean;
	attachedFile?: File | null;
	onRemoveFile?: () => void;
	message: string;
	setMessage: React.Dispatch<React.SetStateAction<string>>;
	botVersion: boolean;
	onToggleBotVersion: () => void;
}

const InputBox: React.FC<InputBoxProps> = ({
	placeholder = "Escribe tu consulta...",
	onSend,
	openModal,
	hasConversationStarted,
	attachedFile,
	onRemoveFile,
	message,
	setMessage,
	botVersion,
	onToggleBotVersion,
}) => {
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);

	useEffect(() => {
		if (attachedFile && attachedFile.type.startsWith("image/")) {
			const url = URL.createObjectURL(attachedFile);
			setPreviewUrl(url);
			return () => URL.revokeObjectURL(url);
		} else {
			setPreviewUrl(null);
		}
	}, [attachedFile]);

	const formatFileSize = (size: number) => {
		if (size < 1024) return `${size} B`;
		else if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
		else return `${(size / (1024 * 1024)).toFixed(2)} MB`;
	};

	const handleSubmit = () => {
		if (message.trim() !== "" || attachedFile) {
			onSend(message.trim(), attachedFile || undefined);
			setMessage("");
		}
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSubmit();
		}
	};

	return (
		<div className="w-8/12 mx-auto">
			<div
				className={`rounded-2xl ${
					hasConversationStarted
						? "bg-primaryBg shadow-md"
						: "border-4 border-primary shadow-lg"
				} py-4 px-5 transition-all duration-300`}>
				{attachedFile && (
					<div className="mb-4 p-4 border border-gray-300 rounded-lg flex items-center bg-white shadow-sm relative">
						<div className="w-16 h-16 flex-shrink-0 flex items-center justify-center border border-gray-200 rounded-md bg-gray-50">
							{previewUrl ? (
								<img
									src={previewUrl}
									alt="Previsualización"
									className="w-full h-full object-cover rounded-md"
								/>
							) : (
								<AiOutlineFile className="text-3xl text-gray-400" />
							)}
						</div>
						<div className="ml-4">
							<p className="font-medium text-gray-800">{attachedFile.name}</p>
							<p className="text-sm text-gray-500">
								{formatFileSize(attachedFile.size)}
							</p>
							<p className="text-sm text-gray-500 capitalize">
								{attachedFile.type.split("/")[1] || "archivo"}
							</p>
						</div>
						<button
							onClick={onRemoveFile}
							className="absolute top-2 right-2 text-gray-600 hover:text-gray-800">
							<AiOutlineClose />
						</button>
					</div>
				)}

				<textarea
					placeholder={placeholder}
					className={`w-full h-24 resize-none rounded-lg outline-none text-lg px-4 py-2 transition-all ${
						hasConversationStarted
							? "bg-primaryBg text-gray-700"
							: "bg-transparent text-gray-600"
					}`}
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					onKeyDown={handleKeyDown}
				/>

				<div className="flex items-center justify-between mt-4">
					<div className="flex items-center space-x-2">
						<button
							onClick={openModal}
							className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
								hasConversationStarted
									? "border-2 border-gray-700 hover:scale-110"
									: "border-2 border-primary hover:scale-110"
							}`}>
							<AiOutlineUpload
								className={`text-lg ${
									hasConversationStarted ? "text-gray-800" : "text-primary"
								}`}
							/>
						</button>
						<button
							type="button"
							onClick={onToggleBotVersion}
							className={`flex items-center justify-center w-32 h-12 rounded-full transition-all duration-300
    ${
			botVersion
				? "bg-primary text-white hover:bg-primaryHover hover:scale-105"
				: "border-2 border-primary text-primary hover:scale-110"
		}
  `}
							title="Activar/Desactivar versión del bot">
							Memoria
						</button>
					</div>
					<button
						type="button"
						onClick={handleSubmit}
						className="flex items-center justify-center w-12 h-12 bg-primary text-white rounded-full hover:bg-primaryHover hover:scale-105 transition-all duration-300">
						<AiOutlineSend className="text-xl" />
					</button>
				</div>
			</div>
			{!hasConversationStarted && (
				<div className="mt-6 grid grid-cols-2 gap-4">
					<button
						onClick={() =>
							onSend("¿Qué plazo hay para presentar el próximo trimestre?")
						}
						className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						¿Qué plazo hay para presentar el próximo trimestre?
					</button>
					<button
						onClick={() =>
							onSend("¿Qué gastos puedo deducir en mi actividad económica?")
						}
						className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						¿Qué gastos puedo deducir en mi actividad económica?
					</button>
					<button
						onClick={() =>
							onSend(
								"¿Cuando empieza el plazo para presentar mi declaración de IRPF?"
							)
						}
						className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						¿Cuando empieza el plazo para presentar mi declaración de IRPF?
					</button>
					<button
						onClick={() =>
							onSend(
								"¿Cómo tributan los ingresos recibidos de clientes fuera de la Unión Europea?"
							)
						}
						className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						¿Cómo tributan los ingresos recibidos de clientes fuera de la Unión
						Europea?
					</button>
				</div>
			)}
		</div>
	);
};

export default InputBox;
