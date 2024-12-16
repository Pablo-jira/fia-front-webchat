import React, { useState, useEffect, useRef } from "react";
import InputBox from "./InputBox";
import Modal from "./Modal";
import Message from "./Message";
import { motion, AnimatePresence } from "framer-motion";

import "../App.css";

interface MessageType {
	id: number;
	text: string;
	sender: "user" | "bot";
	file?: File;
}

interface ChatProps {
	sendMessage: (text: string, file?: File) => void;
	botMessage?: MessageType | null;
	isBotTyping: boolean;
}

const Chat: React.FC<ChatProps> = ({
	sendMessage,
	botMessage,
	isBotTyping,
}) => {
	const [messages, setMessages] = useState<MessageType[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [hasConversationStarted, setHasConversationStarted] = useState(false);

	const messagesEndRef = useRef<HTMLDivElement>(null);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	useEffect(() => {
		if (botMessage) {
			setMessages((prevMessages) => [...prevMessages, botMessage]);
		}
	}, [botMessage]);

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
		setMessages((prevMessages) => [...prevMessages, newMessage]);
		sendMessage(text, file);
	};

	const handleFileUpload = (file: File) => {
		handleSendMessage("Archivo enviado", file);
	};

	return (
		<div className="flex flex-col h-screen">
			{/* Área de mensajes */}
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

			{/* InputBox */}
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

			{/* Modal para subir archivos */}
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
