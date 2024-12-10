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
				className={`w-full px-4 py-6 rounded-[20px] ${
					sender === "user"
						? "bg-[#E5E4E4] text-[#4D4C4C]"
						: "bg-white text-[#4D4C4C]"
				}`}>
				{/* Renderizar cada línea como un párrafo separado */}
				{lines.map((line, index) => (
					<p
						key={index}
						className="break-words text-lg">
						{line}
					</p>
				))}
				{/* Mostrar enlace de descarga si existe un archivo */}
				{file && (
					<a
						href={URL.createObjectURL(file)}
						download={file.name}
						className="text-sm underline mt-2 block">
						Descargar archivo
					</a>
				)}
			</div>
		</div>
	);
};

export default Message;
