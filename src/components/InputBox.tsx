import React, { useState } from "react";
import { AiOutlineSend, AiOutlineUpload } from "react-icons/ai";

interface InputBoxProps {
	placeholder?: string;
	onFileUpload?: (file: File) => void;
	onSend: (text: string) => void;
	openModal: () => void;
	hasConversationStarted: boolean;
}

const InputBox: React.FC<InputBoxProps> = ({
	placeholder = "Escribe tu mensaje...",
	onSend,
	openModal,
	hasConversationStarted,
}) => {
	const [message, setMessage] = useState("");

	const handleSubmit = () => {
		if (message.trim() !== "") {
			onSend(message.trim());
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
			{/* Input Box */}
			<div
				className={`rounded-2xl ${
					hasConversationStarted
						? "bg-gray-50 shadow-md"
						: "border-4 border-[#3853B9] shadow-lg"
				} py-4 px-5 transition-all duration-300`}>
				<textarea
					placeholder={placeholder}
					className={`w-full h-24 resize-none rounded-lg outline-none text-lg px-4 py-2 transition-all ${
						hasConversationStarted
							? "bg-gray-50 text-gray-700"
							: "bg-transparent text-gray-600"
					}`}
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					onKeyDown={handleKeyDown}
				/>
				<div className="flex items-center justify-between mt-4">
					{/* Upload Button */}
					<button
						onClick={openModal}
						className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
							hasConversationStarted
								? "border-2 border-gray-700 hover:scale-110"
								: "border-2 border-[#3853B9] hover:scale-110"
						}`}>
						<AiOutlineUpload
							className={`text-lg ${
								hasConversationStarted ? "text-gray-800" : "text-[#3853B9]"
							}`}
						/>
					</button>
					{/* Submit Button */}
					<button
						type="button"
						onClick={handleSubmit}
						className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-blue-700 hover:scale-105 transition-all duration-300">
						<AiOutlineSend className="text-xl" />
					</button>
				</div>
			</div>

			{/* Buttons Section */}
			{!hasConversationStarted && (
				<div className="mt-6 grid grid-cols-2 gap-4">
					<button className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						Estrategias fiscales en base a estos documentos
					</button>
					<button className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						Plazos y posibilidades
					</button>
					<button className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						Gestión del IVA en base a la actividad
					</button>
					<button className="py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-600 hover:bg-gray-100 transition-all duration-300">
						¿En qué puedo ayudarte?
					</button>
				</div>
			)}
		</div>
	);
};

export default InputBox;
