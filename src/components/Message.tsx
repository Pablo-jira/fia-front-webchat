import React, { useState, useEffect } from "react";
import { AiOutlineFile } from "react-icons/ai";

interface MessageProps {
	text: string;
	sender: "user" | "bot";
	file?: File | string | null;
	onDownloadFileKey?: (fileKey: string) => Promise<string>;
}

const Message: React.FC<MessageProps> = ({
	text,
	sender,
	file,
	onDownloadFileKey,
}) => {
	const lines = text.split("\n");
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);

	const isErrorMessage =
		sender === "bot" &&
		text ===
			"Ups, ha ocurrido un error generando la respuesta. Por favor, intente nuevamente.";

	useEffect(() => {
		if (file instanceof File && file.type.startsWith("image/")) {
			const url = URL.createObjectURL(file);
			setPreviewUrl(url);
			return () => {
				URL.revokeObjectURL(url);
			};
		} else {
			setPreviewUrl(null);
		}
	}, [file]);

	const formatFileSize = (size: number) => {
		if (size < 1024) return `${size} B`;
		if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
		return `${(size / (1024 * 1024)).toFixed(2)} MB`;
	};

	const containerClasses =
		sender === "user"
			? "bg-primary text-white rounded-tr-none"
			: isErrorMessage
			? "bg-red-50 text-red-900 border border-red-500 rounded-tl-none"
			: "bg-primaryBg text-gray-800 rounded-tl-none";

	const handleDownload = async () => {
		if (!file) return;

		if (typeof file === "string") {
			if (!onDownloadFileKey) {
				console.warn(
					"onDownloadFileKey no existe, no se puede descargar el archivo"
				);
				return;
			}
			try {
				const presignedUrl = await onDownloadFileKey(file);
				window.open(presignedUrl, "_blank");
			} catch (err) {
				console.error("Error obteniendo el presigned URL", err);
			}
		} else if (file instanceof File) {
			const url = URL.createObjectURL(file);
			const link = document.createElement("a");
			link.href = url;
			link.download = file.name;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
		}
	};

	const getFileName = (): string => {
		if (typeof file === "string") {
			return file.split("/").pop() || "Archivo";
		} else if (file instanceof File) {
			return file.name;
		}
		return "";
	};

	return (
		<div
			className={`mb-4 flex ${
				sender === "user" ? "justify-end" : "justify-start"
			}`}>
			<div
				className={`w-auto max-w-xs sm:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-md transition-all duration-300 ${containerClasses}`}>
				{file && (
					<div
						onClick={handleDownload}
						className="flex items-center mb-3 cursor-pointer hover:opacity-80 transition-opacity">
						<div
							className={`w-16 h-16 flex-shrink-0 flex items-center justify-center rounded-md ${
								sender === "user" ? "bg-white/20" : "bg-black/10"
							} mr-3`}>
							{previewUrl ? (
								<img
									src={previewUrl}
									alt="Previsualización"
									className="w-full h-full object-cover rounded-md"
								/>
							) : (
								<AiOutlineFile className="text-2xl" />
							)}
						</div>

						<div className="leading-snug">
							<p className="font-semibold">{getFileName()}</p>
							{file instanceof File && (
								<p className="text-sm">
									{formatFileSize(file.size)} -{" "}
									{file.type.split("/")[1] || "archivo"}
								</p>
							)}
						</div>
					</div>
				)}

				{lines.map((line, index) => (
					<p
						key={index}
						className="break-words text-base leading-relaxed">
						{line}
					</p>
				))}
			</div>
		</div>
	);
};

export default Message;
