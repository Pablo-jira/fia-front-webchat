import React from "react";

interface MessageProps {
	text: string;
	sender: "user" | "bot";
	file?: File;
}

const Message: React.FC<MessageProps> = ({ text, sender, file }) => {
	const lines = text.split("\n");

	return (
		<div
			className={`mb-4 flex ${
				sender === "user" ? "justify-end" : "justify-start"
			}`}>
			<div
				className={`w-auto max-w-xs sm:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-md transition-all duration-300 ${
					sender === "user"
						? "bg-primary text-white rounded-tr-none"
						: "bg-primaryBg text-gray-800 rounded-tl-none"
				}`}>
				{/* Renderizar cada línea como un párrafo separado */}
				{lines.map((line, index) => (
					<p
						key={index}
						className="break-words text-base leading-relaxed">
						{line}
					</p>
				))}

				{/* Mostrar enlace de descarga si existe un archivo */}
				{file && (
					<a
						href={URL.createObjectURL(file)}
						download={file.name}
						className="text-sm underline mt-3 block text-blue-300 hover:text-blue-400 transition-colors">
						Descargar archivo
					</a>
				)}
			</div>
		</div>
	);
};

export default Message;
