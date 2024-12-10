import React, { useState, useEffect, useRef } from "react";
import InputBox from "./InputBox";
import Modal from "./Modal";
import Message from "./Message";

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
			<div
				className={`flex-1 p-4 overflow-y-auto ${
					!hasConversationStarted ? "hidden" : ""
				}`}>
				<div className="w-8/12 mx-auto">
					{messages.map((msg) => (
						<Message
							key={msg.id}
							text={msg.text}
							sender={msg.sender}
							file={msg.file}
						/>
					))}
					{isBotTyping && (
						<div className="mb-4 flex justify-start">
							<div className="w-1/2 px-4 text-xl py-6 rounded-[20px] bg-white text-[#4D4C4C] animate-pulse">
								<p>Escribiendo...</p>
							</div>
						</div>
					)}
					<div ref={messagesEndRef} />
				</div>
			</div>

			{/* InputBox */}
			<div
				className={`${
					hasConversationStarted
						? "p-4 bg-white"
						: "flex items-center justify-center h-screen"
				}`}>
				<InputBox
					onSend={handleSendMessage}
					onFileUpload={handleFileUpload}
					openModal={() => setIsModalOpen(true)}
					hasConversationStarted={hasConversationStarted}
				/>
			</div>

			{/* Modal para subir archivos */}
			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onFileUpload={handleFileUpload}
			/>
		</div>
	);
};

export default Chat;
