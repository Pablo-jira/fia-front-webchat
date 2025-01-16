// Chat.tsx
import React, { useState, useEffect, useRef } from "react";
import InputBox from "./InputBox";
import Modal from "./Modal";
import Message from "./Message";
import { motion, AnimatePresence } from "framer-motion";

import "../App.css";

export interface MessageType {
	id: number;
	text: string;
	sender: "user" | "bot";
	file?: File;
	createdAt?: string;
	messageId?: string;
}

interface ChatProps {
	/** Mensajes que queremos mostrar inicialmente cuando se abre un chat */
	initialMessages?: MessageType[];
	/** Mensaje que envía el bot asíncronamente */
	botMessage?: MessageType | null;
	/** Indica si el bot está "escribiendo..." */
	isBotTyping: boolean;
	/** Título del chat, para mostrar en la parte superior */
	chatTitle?: string;
	/** Callback para volver a la lista de chats */
	onBack?: () => void;
	/** Función para enviar un nuevo mensaje al bot (o a la API) */
	sendMessage: (text: string, file?: File) => void;
}

const Chat: React.FC<ChatProps> = ({
	initialMessages = [],
	botMessage,
	isBotTyping,
	chatTitle,
	onBack,
	sendMessage,
}) => {
	const [messages, setMessages] = useState<MessageType[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [hasConversationStarted, setHasConversationStarted] = useState(false);

	const messagesEndRef = useRef<HTMLDivElement>(null);

	/**
	 * Montamos los mensajes iniciales (si existen)
	 */
	useEffect(() => {
		if (initialMessages.length > 0) {
			setMessages(initialMessages);
			setHasConversationStarted(true);
		}
	}, [initialMessages]);

	/**
	 * Cuando llega un `botMessage` nuevo, lo agregamos.
	 */
	useEffect(() => {
		if (botMessage) {
			setMessages((prevMessages) => [...prevMessages, botMessage]);
		}
	}, [botMessage]);

	/**
	 * Hace scroll al final cada que cambien los mensajes
	 */
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);

	/**
	 * Lógica para enviar mensajes
	 */
	const handleSendMessage = (text: string, file?: File) => {
		if (!hasConversationStarted) {
			setHasConversationStarted(true);
		}

		const newMessage: MessageType = {
			id: Date.now(),
			text,
			sender: "user",
			file,
		};
		setMessages((prev) => [...prev, newMessage]);
		sendMessage(text, file);
	};

	const handleFileUpload = (file: File) => {
		handleSendMessage("Archivo enviado", file);
	};

	return (
		<div className="flex flex-col h-screen">
			{/* Encabezado: título del chat y botón de Volver */}
			<div className="bg-white p-4 flex items-center justify-between shadow-md">
				{chatTitle && <h2 className="text-xl font-semibold">{chatTitle}</h2>}
				{onBack && (
					<button
						onClick={onBack}
						className="px-4 py-2 border rounded hover:bg-gray-200">
						Volver
					</button>
				)}
			</div>

			{/* Sección de mensajes */}
			<motion.div
				className={`flex-1 p-4 overflow-y-auto ${
					!hasConversationStarted ? "hidden" : ""
				}`}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration: 0.5, ease: "easeOut" }}>
				<div className="w-8/12 mx-auto">
					<AnimatePresence>
						{messages.map((msg) => (
							<motion.div
								key={msg.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ duration: 0.3 }}>
								<Message
									text={msg.text}
									sender={msg.sender}
									file={msg.file}
								/>
							</motion.div>
						))}
					</AnimatePresence>

					{isBotTyping && (
						<motion.div
							className="mb-4 flex justify-start"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.3 }}>
							<div className="w-1/2 px-4 py-6 rounded-[20px] bg-secondaryBg flex space-x-2">
								<span
									className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce"
									style={{ animationDelay: "0s" }}></span>
								<span
									className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce"
									style={{ animationDelay: "0.2s" }}></span>
								<span
									className="inline-block w-2 h-2 bg-gray-400 rounded-full animate-bounce"
									style={{ animationDelay: "0.4s" }}></span>
							</div>
						</motion.div>
					)}

					<div ref={messagesEndRef} />
				</div>
			</motion.div>

			{/* Caja de texto / Input para enviar mensajes */}
			<motion.div
				className={`${
					hasConversationStarted
						? "p-4 bg-white"
						: "flex items-center justify-center h-screen"
				}`}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.5, ease: "easeOut" }}>
				<InputBox
					onSend={handleSendMessage}
					onFileUpload={handleFileUpload}
					openModal={() => setIsModalOpen(true)}
					hasConversationStarted={hasConversationStarted}
				/>
			</motion.div>

			{/* Modal para adjuntar archivos */}
			<AnimatePresence>
				{isModalOpen && (
					<motion.div
						className="fixed inset-0 flex items-center justify-center"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.9 }}
						transition={{ duration: 0.3 }}>
						<Modal
							isOpen={isModalOpen}
							onClose={() => setIsModalOpen(false)}
							onFileUpload={handleFileUpload}
						/>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Chat;
